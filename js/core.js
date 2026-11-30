/* Shared client code: storage, auth, progress sync, header. */
(function () {
  'use strict';
  const C = window.HUB_CONFIG || {};
  const PREVIEW = !C.API_URL;
  const SKEY = 'hub-session';

  /* ---------- safe storage ---------- */
  const LS = {
    get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
    del(k) { try { localStorage.removeItem(k); } catch (e) {} }
  };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ---------- hashing (preview mode only; the real server hashes itself) ---------- */
  async function sha(s) {
    if (window.crypto && crypto.subtle) {
      const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
      return Array.from(new Uint8Array(b)).map(x => x.toString(16).padStart(2, '0')).join('');
    }
    let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return String(h);
  }
  const rnd = () => Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2);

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
    if (action === 'progress_get') return { ok: true, data: LS.get('hub-local-prog-' + u, {}) };
    if (action === 'progress_set') {
      const merged = mergeProg(LS.get('hub-local-prog-' + u, {}), p.data || {});
      LS.set('hub-local-prog-' + u, merged); return { ok: true, data: merged };
    }
    if (action === 'logout') return { ok: true };
    return { ok: false, error: 'unknown' };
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
  function goHome() { location.replace('index.html'); }
  function signOut() {
    const s = session();
    if (s) api('logout', { username: s.u, token: s.t });
    LS.del(SKEY); goHome();
  }
  function requireAuth() { if (!session()) { goHome(); return false; } return true; }

  /* ---------- progress: { formulaId: [box, timestamp] }, box -1 = reset ---------- */
  function mergeProg(a, b) {
    const out = Object.assign({}, a);
    for (const k in b) if (!out[k] || (b[k][1] || 0) > (out[k][1] || 0)) out[k] = b[k];
    return out;
  }
  const pKey = () => { const s = session(); return s ? 'hub-prog-' + s.u : null; };
  let prog = {}, timer = null, status = 'idle', onStatus = null;
  function setStatus(s) { status = s; if (onStatus) onStatus(s); const el = document.getElementById('syncStatus'); if (el) el.textContent = statusText(s); }
  const statusText = s => ({ idle: '', saving: 'Saving…', synced: '✓ Synced to your account', offline: 'Offline — saved on this device', preview: 'Preview mode — saved on this device only' }[s] || '');
  function loadLocal() { const k = pKey(); prog = k ? LS.get(k, {}) : {}; }
  function saveLocal() { const k = pKey(); if (k) LS.set(k, prog); }
  async function pull() {
    const s = session(); if (!s) return false;
    loadLocal();
    const r = await api('progress_get', { username: s.u, token: s.t });
    if (r.error === 'auth') { LS.del(SKEY); goHome(); return false; }
    if (!r.ok) { setStatus(PREVIEW ? 'preview' : 'offline'); return false; }
    prog = mergeProg(prog, r.data || {}); saveLocal();
    setStatus(PREVIEW ? 'preview' : 'synced');
    if (JSON.stringify(prog) !== JSON.stringify(r.data || {})) push(true);
    return true;
  }
  async function pushNow() {
    const s = session(); if (!s) return;
    setStatus('saving');
    const r = await api('progress_set', { username: s.u, token: s.t, data: prog });
    if (r.error === 'auth') { LS.del(SKEY); goHome(); return; }
    if (r.ok) { prog = mergeProg(prog, r.data || {}); saveLocal(); setStatus(PREVIEW ? 'preview' : 'synced'); }
    else setStatus(PREVIEW ? 'preview' : 'offline');
  }
  function push(now) { clearTimeout(timer); if (now) pushNow(); else timer = setTimeout(pushNow, 1200); }
  const Prog = {
    box(id) { const v = prog[id]; return v ? v[0] : -1; },
    set(id, box) { prog[id] = [box, Date.now()]; saveLocal(); setStatus('saving'); push(); },
    all() { return prog; },
    load: loadLocal, pull,
    onStatus(fn) { onStatus = fn; },
    status() { return status; }, statusText
  };
  window.addEventListener('pagehide', () => { if (status === 'saving') pushNow(); });

  /* ---------- formula stats (shared by index, hubs, formulas page) ---------- */
  const MEM = 3; // box >= 3 counts as memorized
  function stats(subject) {
    const list = (window.FORMULAS || []).filter(f => !subject || f.subject === subject);
    let m = 0, l = 0;
    list.forEach(f => { const b = Prog.box(f.id); if (b >= MEM) m++; else if (b >= 0) l++; });
    return { n: list.length, m, l, nw: list.length - m - l, pm: list.length ? m / list.length * 100 : 0, pl: list.length ? l / list.length * 100 : 0 };
  }

  /* ---------- header ---------- */
  function header(opts) {
    opts = opts || {};
    const s = session();
    return `<header class="top"><a class="brand" href="index.html"><div class="logo">${esc((C.SITE_NAME || 'ME').split(/\s+/).map(w => w[0]).join('').slice(0, 2).toUpperCase())}</div><b>${esc(C.SITE_NAME || 'Review Hub')}</b></a>
      <div class="chips">${s ? `<span class="chip">👤 ${esc(s.u)}</span><button class="chip" id="signout">Sign out</button>` : ''}</div></header>`;
  }
  function bindHeader() { const b = document.getElementById('signout'); if (b) b.onclick = signOut; }
  function toast(t) { const d = document.createElement('div'); d.className = 'toast'; d.textContent = t; document.body.appendChild(d); setTimeout(() => d.remove(), 2400); }

  window.Hub = { C, PREVIEW, LS, esc, api, session, setSession, signOut, requireAuth, Prog, stats, MEM, header, bindHeader, toast, mergeProg };
  document.title = (document.title && !/^\s*$/.test(document.title)) ? document.title : (C.SITE_NAME || 'Review Hub');
})();
