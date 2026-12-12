/* Shared client code: storage, auth, progress store + sync, header. */
(function () {
  'use strict';
  const C = window.HUB_CONFIG || {};
  const PREVIEW = !C.API_URL;
  const SKEY = 'hub-session';

  /* ---------- safe storage ---------- */
  const LS = {
    get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } },
    del(k) { try { localStorage.removeItem(k); } catch (e) {} }
  };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ---------- progress document ----------
     doc = { c: { cardId: {l:'W'|'F'|'M', n:nextDate, t:lastDate, r:reviews, i:introDate, m:notes, u:updatedMs} },
             x: { customId: {s:subject, t:topic, nm:name, e:equation, v:variables, a:application, d:deleted, u} },
             s: { n:newPerDay, share:0|1, u } }
     Every entry carries u (updated time). When two copies disagree the newer u wins. */
  function mergeDoc(a, b) {
    const out = { c: Object.assign({}, a.c), x: Object.assign({}, a.x), s: a.s || {} };
    ['c', 'x'].forEach(k => { const src = (b && b[k]) || {}; for (const id in src) if (!out[k][id] || (src[id].u || 0) > (out[k][id].u || 0)) out[k][id] = src[id]; });
    if (b && b.s && (b.s.u || 0) > (out.s.u || 0)) out.s = b.s;
    return out;
  }
  const emptyDoc = () => ({ c: {}, x: {}, s: {} });

  /* ---------- hashing (preview mode only; the real server hashes itself) ---------- */
  async function sha(s) {
    if (window.crypto && crypto.subtle) {
      const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
      return Array.from(new Uint8Array(b)).map(x => x.toString(16).padStart(2, '0')).join('');
    }
    let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return String(h);
  }
  const rnd = () => Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2);
  const todayStr = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };

  /* ---------- preview-mode fake server (localStorage) ---------- */
  async function localApi(action, p) {
    const users = LS.get('hub-local-users', {});
    if (action === 'signup') {
      const u = String(p.username || '').toLowerCase();
      if (users[u]) return { ok: false, error: 'taken' };
      const salt = rnd();
      users[u] = { salt, hash: await sha(p.password + salt) };
      LS.set('hub-local-users', users);
      const token = rnd(); LS.set('hub-local-token-' + u, token);
      return { ok: true, username: u, token };
    }
    if (action === 'login') {
      const u = String(p.username || '').toLowerCase(), rec = users[u];
      if (!rec || (await sha(p.password + rec.salt)) !== rec.hash) return { ok: false, error: 'bad_login' };
      const token = rnd(); LS.set('hub-local-token-' + u, token);
      return { ok: true, username: u, token };
    }
    const u = String(p.username || '').toLowerCase();
    if (LS.get('hub-local-token-' + u) !== p.token) return { ok: false, error: 'auth' };
    if (action === 'section_unlock') {
      if (!p.sectionPassword) return { ok: false, error: 'bad_section_pass' };
      return { ok: true, sectionGrant: 'preview-grant-' + rnd() };
    }
    if (action === 'progress_get') return { ok: true, data: LS.get('hub-local-doc-' + u, emptyDoc()) };
    if (action === 'progress_set') {
      LS.set('hub-local-doc-' + u, mergeDoc(LS.get('hub-local-doc-' + u, emptyDoc()), p.data || {})); return { ok: true };
    }
    if (action === 'board') {
      const rows = [];
      Object.keys(users).forEach(name => {
        const d = LS.get('hub-local-doc-' + name, emptyDoc());
        if (d.s && d.s.share) rows.push(boardRow(name, d, todayStr()));
      });
      return { ok: true, rows };
    }
    if (action === 'shared_get') return { ok: true, items: LS.get('hub-local-shared', []), admin: true };
    if (action === 'shared_set') {
      const list = LS.get('hub-local-shared', []), it = p.item || {};
      const c = { s: it.s || 'Other', t: it.t || '', nm: it.nm || '', e: it.e || '', v: it.v || '', a: it.a || '' };
      if (!c.nm || !c.e) return { ok: false, error: 'bad_item' };
      const i = list.findIndex(x => x.id === it.id);
      if (i >= 0) { c.id = it.id; list[i] = c; } else { c.id = 'S-' + Date.now().toString(36) + rnd().slice(0, 3); list.push(c); }
      LS.set('hub-local-shared', list); return { ok: true, item: c };
    }
    if (action === 'shared_del') { LS.set('hub-local-shared', LS.get('hub-local-shared', []).filter(x => x.id !== p.id)); return { ok: true }; }
    if (action === 'logout') return { ok: true };
    return { ok: false, error: 'unknown' };
  }
  function boardRow(name, d, today) {
    const r = { u: name, mastered: 0, familiar: 0, weak: 0, started: 0, due: 0, md: 0, ppe: 0, ipe: 0 };
    for (const id in d.c) {
      const e = d.c[id]; if (!e || !e.n) continue;
      r.started++; if (e.n <= today) r.due++;
      if (e.l === 'M') { r.mastered++; const k = id.split('-')[0].toLowerCase(); if (k in r) r[k]++; } else if (e.l === 'F') r.familiar++; else r.weak++;
    }
    return r;
  }

  /* ---------- API ---------- */
  async function api(action, payload) {
    const body = Object.assign({ action }, payload || {});
    if (PREVIEW) return localApi(action, body);
    try {
      // text/plain avoids a CORS preflight, which Apps Script can't answer
      const r = await fetch(C.API_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(body), redirect: 'follow' });
      return await r.json();
    } catch (e) { return { ok: false, error: 'network' }; }
  }

  /* ---------- session ---------- */
  const session = () => LS.get(SKEY, null);
  function setSession(username, token) { LS.set(SKEY, { u: username, t: token }); }
  function goHome() { location.replace(location.pathname.includes('/quizzes/') ? '../index.html' : 'index.html'); }
  function signOut() {
    const s = session();
    if (s) api('logout', { username: s.u, token: s.t });
    LS.del(SKEY); goHome();
  }
  function requireAuth() { if (!session()) { goHome(); return false; } return true; }

  /* ---------- store: local copy + background sync ---------- */
  let doc = emptyDoc(), dirty = { c: {}, x: {}, s: 0 }, timer = null, status = 'idle', version = 0, listeners = [];
  const dk = () => { const s = session(); return s ? 'hub-doc-' + s.u : null; };
  const yk = () => { const s = session(); return s ? 'hub-dirty-' + s.u : null; };
  const statusText = s => ({ idle: '', saving: 'Saving…', synced: '✓ Synced to your account', offline: 'Offline — saved on this device', preview: 'Preview mode — saved on this device only', full: '⚠ Storage full — download a backup' }[s] || '');
  function setStatus(s) { status = s; const el = document.getElementById('syncStatus'); if (el) el.textContent = statusText(s); listeners.forEach(f => f(s)); }
  function loadLocal() { const k = dk(); doc = k ? LS.get(k, emptyDoc()) : emptyDoc(); doc.c = doc.c || {}; doc.x = doc.x || {}; doc.s = doc.s || {}; dirty = k ? LS.get(yk(), { c: {}, x: {}, s: 0 }) : { c: {}, x: {}, s: 0 }; }
  function persist() { const k = dk(); if (!k) return; if (!LS.set(k, doc) ) setStatus('full'); LS.set(yk(), dirty); }
  function delta() {
    const d = { c: {}, x: {}, s: null };
    Object.keys(dirty.c).forEach(id => { if (doc.c[id]) d.c[id] = doc.c[id]; });
    Object.keys(dirty.x).forEach(id => { if (doc.x[id]) d.x[id] = doc.x[id]; });
    if (dirty.s && doc.s && doc.s.u) d.s = doc.s;
    return d;
  }
  const hasDirty = () => Object.keys(dirty.c).length || Object.keys(dirty.x).length || dirty.s;
  async function pushNow() {
    const s = session(); if (!s || !hasDirty()) return;
    setStatus('saving');
    const v = version, sent = delta();
    const r = await api('progress_set', { username: s.u, token: s.t, data: sent });
    if (r.error === 'auth') { LS.del(SKEY); goHome(); return; }
    if (r.ok) {
      if (v === version) dirty = { c: {}, x: {}, s: 0 };
      else { Object.keys(sent.c).forEach(id => { if (doc.c[id] && doc.c[id].u === sent.c[id].u) delete dirty.c[id]; }); Object.keys(sent.x).forEach(id => { if (doc.x[id] && doc.x[id].u === sent.x[id].u) delete dirty.x[id]; }); }
      persist(); setStatus(PREVIEW ? 'preview' : 'synced');
    } else setStatus(PREVIEW ? 'preview' : 'offline');
  }
  function queuePush(now) { clearTimeout(timer); if (now) pushNow(); else timer = setTimeout(pushNow, 2000); }
  async function pull() {
    const s = session(); if (!s) return false;
    loadLocal();
    const r = await api('progress_get', { username: s.u, token: s.t });
    if (r.error === 'auth') { LS.del(SKEY); goHome(); return false; }
    if (!r.ok) { setStatus(PREVIEW ? 'preview' : 'offline'); return false; }
    const remote = r.data || emptyDoc();
    // anything we hold that is newer than the server's copy still needs pushing
    ['c', 'x'].forEach(k => { for (const id in doc[k]) if (!remote[k] || !remote[k][id] || (doc[k][id].u || 0) > (remote[k][id].u || 0)) dirty[k][id] = 1; });
    if (doc.s && doc.s.u && (!remote.s || (doc.s.u || 0) > (remote.s.u || 0))) dirty.s = 1;
    doc = mergeDoc(doc, remote); version++; persist();
    setStatus(PREVIEW ? 'preview' : 'synced');
    if (hasDirty()) queuePush(true);
    return true;
  }
  function touch(kind, id, patch) {
    const bag = doc[kind]; const e = bag[id] || (bag[id] = {});
    Object.keys(patch).forEach(k => { if (patch[k] === undefined || patch[k] === null) delete e[k]; else e[k] = patch[k]; });
    e.u = Date.now(); dirty[kind][id] = 1; version++; persist(); setStatus('saving'); queuePush();
  }
  const Store = {
    load: loadLocal, pull,
    doc: () => doc,
    card: id => doc.c[id] || {},
    setCard: (id, patch) => touch('c', id, patch),
    setCustom: (id, patch) => touch('x', id, patch),
    settings: () => doc.s || {},
    setSettings(patch) { doc.s = Object.assign({}, doc.s, patch, { u: Date.now() }); dirty.s = 1; version++; persist(); setStatus('saving'); queuePush(); },
    replaceFrom(imported) { // restore a backup on top of what we have (imported entries win)
      const now = Date.now();
      ['c', 'x'].forEach(k => { const src = (imported && imported[k]) || {}; for (const id in src) { doc[k][id] = Object.assign({}, src[id], { u: now }); dirty[k][id] = 1; } });
      if (imported && imported.s) { doc.s = Object.assign({}, imported.s, { u: now }); dirty.s = 1; }
      version++; persist(); queuePush(true);
    },
    resetAll() { const now = Date.now(); Object.keys(doc.c).forEach(id => { if (id.indexOf('LIB') === 0) return; /* keep Library progress (LIB- and LIBP-) */ doc.c[id] = { u: now }; dirty.c[id] = 1; }); Object.keys(doc.x).forEach(id => { doc.x[id] = { d: 1, u: now }; dirty.x[id] = 1; }); version++; persist(); queuePush(true); },
    flush: pushNow,
    onStatus(fn) { listeners.push(fn); },
    status: () => status, statusText
  };
  window.addEventListener('pagehide', () => { if (hasDirty()) pushNow(); });

  /* ---------- shared formulas (added by the owner, same for everyone) ---------- */
  const SH = { list: LS.get('hub-shared', []), admin: LS.get('hub-shared-admin', false) };
  const shMap = () => { const m = {}; SH.list.forEach(x => m[x.id] = x); return m; };
  const Shared = {
    list: () => SH.list, admin: () => SH.admin,
    async load() {
      const s = session(); if (!s) return false;
      const r = await api('shared_get', { username: s.u, token: s.t });
      if (r.error === 'auth') { LS.del(SKEY); goHome(); return false; }
      if (!r.ok) return false;
      SH.list = r.items || []; SH.admin = !!r.admin; LS.set('hub-shared', SH.list); LS.set('hub-shared-admin', SH.admin); return true;
    },
    async save(item) {
      const s = session(); const r = await api('shared_set', { username: s.u, token: s.t, item });
      if (r.ok) { const i = SH.list.findIndex(x => x.id === r.item.id); if (i >= 0) SH.list[i] = r.item; else SH.list.push(r.item); LS.set('hub-shared', SH.list); }
      return r;
    },
    async del(id) {
      const s = session(); const r = await api('shared_del', { username: s.u, token: s.t, id });
      if (r.ok) { SH.list = SH.list.filter(x => x.id !== id); LS.set('hub-shared', SH.list); }
      return r;
    }
  };

  /* ---------- formula stats, grouped by site subject ---------- */
  const SITE = { MD: 'MDSP', PPE: 'PIPE', IPE: 'PIPE', Mathematics: 'MESL', Thermodynamics: 'MESL', Other: 'MESL' };
  function stats(site) {
    const T = window.FTOTALS || {}, sm = shMap();
    let n = 0, m = 0, f = 0, w = 0;
    Object.keys(T).forEach(code => { if (!site || SITE[code] === site) n += T[code]; });
    SH.list.forEach(x => { if (!site || SITE[x.s || 'Other'] === site) n++; });
    for (const id in doc.c) {
      const e = doc.c[id]; if (!e || !e.n) continue;
      let code = id.split('-')[0];
      if (code === 'S') { const x = sm[id]; if (!x) continue; code = x.s || 'Other'; }
      else if (!T[code]) continue;
      if (site && SITE[code] !== site) continue;
      if (e.l === 'M') m++; else if (e.l === 'F') f++; else w++;
    }
    const l = f + w;
    return { n, m, f, w, l, nw: Math.max(0, n - m - l), pm: n ? m / n * 100 : 0, pl: n ? l / n * 100 : 0 };
  }

  /* ---------- header ---------- */
  function header() {
    const s = session();
    const prefix = location.pathname.includes('/quizzes/') ? '../' : '';
    return `<header class="top"><a class="brand" href="${prefix}index.html"><div class="logo">${esc((C.SITE_NAME || 'ME').split(/\s+/).map(w => w[0]).join('').slice(0, 2).toUpperCase())}</div><b>${esc(C.SITE_NAME || 'Review Hub')}</b></a>
      <div class="chips">${s ? `<a class="chip" href="${prefix}ih-section.html" title="Inhouse Protected Sets">🔒</a><span class="chip">👤 ${esc(s.u)}</span><button class="chip" id="signout">Sign out</button>` : ''}</div></header>`;
  }
  function bindHeader() { const b = document.getElementById('signout'); if (b) b.onclick = signOut; }
  function toast(t) { const d = document.createElement('div'); d.className = 'toast'; d.textContent = t; document.body.appendChild(d); setTimeout(() => d.remove(), 2400); }

  window.Hub = { C, PREVIEW, LS, esc, api, session, setSession, signOut, requireAuth, Store, Prog: Store, stats, SITE, Shared, header, bindHeader, toast, today: todayStr, mergeDoc };
})();
