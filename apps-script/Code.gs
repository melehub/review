/**
 * ME Review Hub — Google Sheets backend (Google Apps Script)
 *
 * Paste this whole file into Extensions > Apps Script of a NEW Google Sheet,
 * then Deploy > New deployment > Web app (Execute as: Me, Who has access: Anyone).
 * See README.md for the step-by-step.
 *
 * Sheets (created automatically on first call):
 *   Users     username | salt | passwordHash | createdAt
 *   Sessions  token | username | expiresAt
 *   Progress  username | json | updatedAt
 *
 * Passwords are never stored: only a per-user random salt + an iterated
 * SHA-256 hash. Keep the Sheet private (don't share it with students).
 */

var SESSION_DAYS = 30;
var HASH_ROUNDS = 1000;
var MAX_FAILS = 5;          // wrong passwords allowed...
var LOCK_SECONDS = 600;     // ...before that username is locked for 10 min
var USER_RE = /^[a-z][a-z0-9_.]{2,23}$/; // must start with a letter (stops Sheets turning it into a number)

function doGet() { return out_({ ok: true, service: 'ME Review Hub API' }); }

function doPost(e) {
  try {
    var req = JSON.parse(e.postData.contents);
    switch (req.action) {
      case 'signup':       return out_(signup_(req));
      case 'login':        return out_(login_(req));
      case 'logout':       return out_(logout_(req));
      case 'progress_get': return out_(progressGet_(req));
      case 'progress_set': return out_(progressSet_(req));
      default:             return out_({ ok: false, error: 'unknown' });
    }
  } catch (err) {
    return out_({ ok: false, error: 'server' });
  }
}

/* ---------- actions ---------- */

function signup_(req) {
  var username = String(req.username || '').toLowerCase().trim();
  var password = String(req.password || '');
  if (!USER_RE.test(username)) return { ok: false, error: 'bad_username' };
  if (password.length < 6 || password.length > 64) return { ok: false, error: 'bad_password' };

  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var users = sheet_('Users');
    if (findRow_(users, 1, username) > 0) return { ok: false, error: 'taken' };
    var salt = Utilities.getUuid();
    users.appendRow([username, salt, 'h:' + hash_(password, salt), new Date()]);
    return { ok: true, username: username, token: newSession_(username) };
  } finally { lock.releaseLock(); }
}

function login_(req) {
  var username = String(req.username || '').toLowerCase().trim();
  var password = String(req.password || '');
  if (!USER_RE.test(username) || !password) return { ok: false, error: 'bad_login' };

  var cache = CacheService.getScriptCache();
  var failKey = 'fail_' + username;
  if (Number(cache.get(failKey) || 0) >= MAX_FAILS) return { ok: false, error: 'locked' };

  var users = sheet_('Users');
  var row = findRow_(users, 1, username);
  var good = false;
  if (row > 0) {
    var rec = users.getRange(row, 1, 1, 3).getValues()[0];
    good = 'h:' + hash_(password, String(rec[1])) === String(rec[2]);
  } else {
    hash_(password, 'dummy-salt'); // keep timing similar for unknown users
  }
  if (!good) {
    cache.put(failKey, String(Number(cache.get(failKey) || 0) + 1), LOCK_SECONDS);
    return { ok: false, error: 'bad_login' };
  }
  cache.remove(failKey);
  return { ok: true, username: username, token: newSession_(username) };
}

function logout_(req) {
  var s = sheet_('Sessions');
  var row = findRow_(s, 1, String(req.token || ''));
  if (row > 0 && String(s.getRange(row, 2).getValue()) === String(req.username || '').toLowerCase()) s.deleteRow(row);
  return { ok: true };
}

function progressGet_(req) {
  var user = auth_(req);
  if (!user) return { ok: false, error: 'auth' };
  var p = sheet_('Progress');
  var row = findRow_(p, 1, user);
  var data = {};
  if (row > 0) { try { data = JSON.parse(p.getRange(row, 2).getValue() || '{}'); } catch (e) { data = {}; } }
  return { ok: true, data: data };
}

function progressSet_(req) {
  var user = auth_(req);
  if (!user) return { ok: false, error: 'auth' };
  var incoming = req.data;
  if (!incoming || typeof incoming !== 'object') return { ok: false, error: 'bad_data' };

  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var p = sheet_('Progress');
    var row = findRow_(p, 1, user);
    var stored = {};
    if (row > 0) { try { stored = JSON.parse(p.getRange(row, 2).getValue() || '{}'); } catch (e) { stored = {}; } }
    var merged = merge_(stored, incoming);
    var json = JSON.stringify(merged);
    if (json.length > 45000) return { ok: false, error: 'too_big' };
    if (row > 0) p.getRange(row, 2, 1, 2).setValues([[json, new Date()]]);
    else p.appendRow([user, json, new Date()]);
    return { ok: true, data: merged };
  } finally { lock.releaseLock(); }
}

/* ---------- helpers ---------- */

// progress is { id: [box, timestamp] }; keep whichever entry is newer
function merge_(a, b) {
  var out = {};
  var k;
  for (k in a) if (isEntry_(a[k])) out[k] = a[k];
  for (k in b) {
    if (!isEntry_(b[k])) continue;
    if (!out[k] || b[k][1] > out[k][1]) out[k] = [Math.max(-1, Math.min(9, Math.floor(b[k][0]))), Math.floor(b[k][1])];
  }
  return out;
}
function isEntry_(v) { return Object.prototype.toString.call(v) === '[object Array]' && v.length === 2 && isFinite(v[0]) && isFinite(v[1]); }

function auth_(req) {
  var token = String(req.token || ''), username = String(req.username || '').toLowerCase();
  if (!token || !username) return null;
  var s = sheet_('Sessions');
  var row = findRow_(s, 1, token);
  if (row < 1) return null;
  var rec = s.getRange(row, 1, 1, 3).getValues()[0];
  if (String(rec[1]) !== username) return null;
  if (new Date(rec[2]).getTime() < Date.now()) { s.deleteRow(row); return null; }
  return username;
}

function newSession_(username) {
  var s = sheet_('Sessions');
  purgeExpired_(s);
  var token = Utilities.getUuid() + Utilities.getUuid();
  s.appendRow([token, username, new Date(Date.now() + SESSION_DAYS * 864e5)]);
  return token;
}

function purgeExpired_(s) {
  var n = s.getLastRow();
  if (n < 2) return;
  var vals = s.getRange(2, 3, n - 1, 1).getValues();
  for (var i = vals.length - 1; i >= 0; i--) {
    if (new Date(vals[i][0]).getTime() < Date.now()) s.deleteRow(i + 2);
  }
}

function hash_(password, salt) {
  var h = password + '|' + salt;
  for (var i = 0; i < HASH_ROUNDS; i++) h = hex_(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, h + salt, Utilities.Charset.UTF_8));
  return h;
}
function hex_(bytes) {
  var s = '';
  for (var i = 0; i < bytes.length; i++) { var b = (bytes[i] + 256) % 256; s += (b < 16 ? '0' : '') + b.toString(16); }
  return s;
}

function sheet_(name) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(name);
  if (!sh) {
    sh = ss.insertSheet(name);
    var heads = { Users: ['username', 'salt', 'passwordHash', 'createdAt'], Sessions: ['token', 'username', 'expiresAt'], Progress: ['username', 'json', 'updatedAt'] };
    sh.appendRow(heads[name]);
    sh.setFrozenRows(1);
  }
  return sh;
}

// 1-based row where column `col` equals `value` exactly, or 0
function findRow_(sh, col, value) {
  var n = sh.getLastRow();
  if (n < 2) return 0;
  var vals = sh.getRange(2, col, n - 1, 1).getValues();
  for (var i = 0; i < vals.length; i++) if (String(vals[i][0]) === value) return i + 2;
  return 0;
}

function out_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

/** Run once from the editor if you want the three sheets created before the first sign-up. */
function setup() { sheet_('Users'); sheet_('Sessions'); sheet_('Progress'); }
