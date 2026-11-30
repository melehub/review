/* Formula tracker + memorizer */
(function () {
  'use strict';
  const H = Hub, esc = H.esc;
  if (!H.requireAuth()) return;
  document.title = 'Formulas — ' + (H.C.SITE_NAME || 'Review Hub');
  const app = document.getElementById('app');
  const F = (window.FORMULAS || []).slice();
  const SUBJECTS = ['MESL', 'PIPE', 'MDSP'];
  const qs = new URLSearchParams(location.search);
  const st = { tab: 'lib', subject: SUBJECTS.includes(qs.get('subject')) ? qs.get('subject') : 'all', status: 'all', q: '' };
  let S = null; // study session

  /* ---------- helpers ---------- */
  const box = f => H.Prog.box(f.id);
  const statusOf = f => { const b = box(f); return b >= H.MEM ? 'memorized' : b >= 0 ? 'learning' : 'new'; };
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  function filtered() {
    const q = st.q.toLowerCase();
    return F.filter(f => (st.subject === 'all' || f.subject === st.subject) && (st.status === 'all' || statusOf(f) === st.status) &&
      (!q || (f.name + ' ' + f.category + ' ' + (f.vars || '')).toLowerCase().includes(q)));
  }
  function renderMath(root) {
    (root || document).querySelectorAll('[data-tex]').forEach(el => {
      if (window.katex) { try { katex.render(el.dataset.tex, el, { displayMode: true, throwOnError: false }); return; } catch (e) {} }
      el.textContent = el.dataset.tex; el.style.fontFamily = 'monospace';
    });
  }
  window.__katexReady = () => renderMath(document);
  const tex = l => `<div data-tex="${esc(l)}"></div>`;
  const grade = (f, ok) => H.Prog.set(f.id, ok ? Math.max(box(f), 0) + 1 : 0);

  /* ---------- shell ---------- */
  function shell() {
    app.innerHTML = H.header() + `<a class="back" href="index.html">← All subjects</a>
      <div class="hero-row" style="margin-bottom:18px"><div><h1 class="hero">Formulas</h1>
        <p class="sub">Browse, flip and test yourself. A formula counts as memorized after you get it right 3 times in a row.</p>
        <p class="sync" id="syncStatus" style="margin-top:8px">${H.Prog.statusText(H.Prog.status())}</p></div><div id="ring"></div></div>
      <div class="panel" id="stats"></div>
      <div class="tools"><div class="seg" id="subj"></div>
        <select class="input" id="status" style="width:auto"><option value="all">All status</option><option value="new">New</option><option value="learning">Learning</option><option value="memorized">Memorized</option></select>
        <input class="input search" id="q" type="search" placeholder="Search formulas…"></div>
      <div class="tools"><div class="seg" id="tabs"><button data-t="lib">Library</button><button data-t="cards">Flashcards</button><button data-t="pick">Pick the formula</button></div></div>
      <div id="main"></div>`;
    H.bindHeader();
    document.getElementById('status').value = st.status;
    document.getElementById('q').value = st.q;
    document.getElementById('subj').innerHTML = ['all'].concat(SUBJECTS).map(s => `<button data-s="${s}">${s === 'all' ? 'All' : s}</button>`).join('');
    document.getElementById('subj').onclick = e => { const b = e.target.closest('button'); if (b) { st.subject = b.dataset.s; S = null; refresh(); } };
    document.getElementById('tabs').onclick = e => { const b = e.target.closest('button'); if (b) { st.tab = b.dataset.t; S = null; refresh(); } };
    document.getElementById('status').onchange = e => { st.status = e.target.value; S = null; refresh(); };
    document.getElementById('q').oninput = e => { st.q = e.target.value; S = null; clearTimeout(shell.t); shell.t = setTimeout(refresh, 150); };
    H.Prog.onStatus(() => {});
  }
  function top() {
    const all = H.stats();
    document.getElementById('ring').innerHTML = all.n ? `<div class="ring" style="--p:${all.pm.toFixed(1)}"><div><div><b>${Math.round(all.pm)}%</b><br><span>memorized</span></div></div></div>` : '';
    document.getElementById('stats').innerHTML = all.n ? SUBJECTS.map(s => { const x = H.stats(s); return x.n ? `<div class="subrow"><span>${s}</span><div class="bar"><i class="m" style="width:${x.pm}%"></i><i class="l" style="width:${x.pl}%"></i></div><span>${x.m}/${x.n}</span></div>` : ''; }).join('') +
      `<div class="sync" style="margin-top:8px">${all.m} memorized · ${all.l} learning · ${all.nw} new</div>` : '<div class="empty" style="border:0;padding:6px">No formulas yet. Add them in <b>data/formulas-data.js</b>.</div>';
    document.querySelectorAll('#subj button').forEach(b => b.classList.toggle('on', b.dataset.s === st.subject));
    document.querySelectorAll('#tabs button').forEach(b => b.classList.toggle('on', b.dataset.t === st.tab));
  }
  function refresh() { top(); if (S) study(); else if (st.tab === 'lib') library(); else begin(); }

  /* ---------- library ---------- */
  function library() {
    const list = filtered();
    document.getElementById('main').innerHTML = list.length ? `<div class="list">${list.map(f => { const s = statusOf(f); return `<div class="fcard" data-id="${esc(f.id)}">
      <div class="top"><div><h3>${esc(f.name)}</h3><div class="cat">${esc(f.subject)} · ${esc(f.category || '')}</div></div><span class="pill ${s}">${s}</span></div>
      <div class="fbox">${tex(f.latex)}</div>${f.vars ? `<div class="vars">${esc(f.vars)}</div>` : ''}
      <div class="frow"><button class="btn sm good" data-act="mem">I know this</button><button class="btn sm ghost" data-act="learn">Still learning</button>${s !== 'new' ? '<button class="btn sm ghost" data-act="reset">Reset</button>' : ''}</div></div>`; }).join('')}</div>`
      : `<div class="empty">${F.length ? 'No formulas match these filters.' : 'No formulas yet — add them in <b>data/formulas-data.js</b>.'}</div>`;
    renderMath(document.getElementById('main'));
    document.getElementById('main').onclick = e => {
      const b = e.target.closest('[data-act]'); if (!b) return;
      const f = F.find(x => x.id === b.closest('.fcard').dataset.id), a = b.dataset.act;
      H.Prog.set(f.id, a === 'mem' ? H.MEM : a === 'learn' ? 1 : -1);
      top(); library();
    };
  }

  /* ---------- study sessions ---------- */
  function begin() {
    const list = filtered();
    const main = document.getElementById('main');
    if (!list.length) { main.innerHTML = '<div class="empty">No formulas match these filters.</div>'; return; }
    if (st.tab === 'pick' && list.length < 2) { main.innerHTML = '<div class="empty">“Pick the formula” needs at least 2 formulas in the filter.</div>'; return; }
    const todo = shuffle(list.filter(f => box(f) < H.MEM)), done = shuffle(list.filter(f => box(f) >= H.MEM));
    main.innerHTML = `<div class="panel"><b>${list.length} formula${list.length === 1 ? '' : 's'}</b> in this session — ${todo.length} not memorized yet (shown first).<div class="row" style="justify-content:flex-start"><button class="btn acc" id="go">Start ${st.tab === 'cards' ? 'flashcards' : 'quiz'}</button></div>
      <p class="fine">${st.tab === 'cards' ? 'See the name, recall the formula, flip to check. Keys: Space flips · ← missed · → got it.' : 'See the name, choose the right formula from four. Keys: 1–4 to answer · Enter for next.'}</p></div>`;
    document.getElementById('go').onclick = () => { S = { list: todo.concat(done), i: 0, res: [], flipped: false, ans: false }; study(); };
  }
  function bar() {
    const n = S.list.length, ok = S.res.filter(v => v === true).length, no = S.res.filter(v => v === false).length;
    return `<div class="sbar"><button class="x" id="exit" title="Exit">✕</button><div class="pb"><i class="g" style="width:${ok / n * 100}%"></i><i class="r" style="width:${no / n * 100}%"></i></div><span class="cnt">${Math.min(S.i + 1, n)}/${n}</span></div>`;
  }
  function study() {
    const main = document.getElementById('main');
    if (S.i >= S.list.length) return results();
    const f = S.list[S.i];
    if (st.tab === 'cards') {
      main.innerHTML = bar() + `<div class="flip" id="flip"><div class="in">
        <div class="face"><span class="qtag">${esc(f.subject)} · ${esc(f.category || '')}</span><div class="qtext">${esc(f.name)}</div><div class="hint">Recall the formula, then tap to flip</div></div>
        <div class="face back"><span class="qtag">Formula</span><div class="fbox" style="background:#fff">${tex(f.latex)}</div>${f.vars ? `<div class="vars">${esc(f.vars)}</div>` : ''}<div class="hint">Did you get it?</div></div></div></div>
        <div class="actions"><span class="kbd"><kbd>Space</kbd> flip · <kbd>←</kbd> missed · <kbd>→</kbd> got it</span><span style="display:flex;gap:10px"><button class="btn ghost" data-g="0">Missed it</button><button class="btn" data-g="1">Got it</button></span></div>`;
      renderMath(main);
      document.getElementById('flip').onclick = e => e.currentTarget.classList.toggle('on');
      main.querySelectorAll('[data-g]').forEach(b => b.onclick = () => answer(b.dataset.g === '1'));
    } else {
      const same = F.filter(x => x.id !== f.id && x.latex !== f.latex);
      const pool = shuffle(same.filter(x => x.category === f.category)).concat(shuffle(same.filter(x => x.subject === f.subject && x.category !== f.category)), shuffle(same.filter(x => x.subject !== f.subject)));
      const opts = [f]; pool.forEach(x => { if (opts.length < 4 && !opts.some(o => o.latex === x.latex)) opts.push(x); });
      S.opts = shuffle(opts); S.ans = false;
      main.innerHTML = bar() + `<div class="qcard"><span class="qtag">${esc(f.subject)} · ${esc(f.category || '')}</span><div class="qtext">${esc(f.name)}</div>
        <div class="opts">${S.opts.map((o, k) => `<button class="opt" data-k="${k}">${tex(o.latex)}</button>`).join('')}</div><div id="after"></div></div>`;
      renderMath(main);
      main.querySelectorAll('.opt').forEach(b => b.onclick = () => pick(+b.dataset.k));
    }
    document.getElementById('exit').onclick = () => { S = null; refresh(); };
  }
  function answer(ok) { // flashcards
    const f = S.list[S.i]; grade(f, ok); S.res[S.i] = ok; S.i++; top(); study(); window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  function pick(k) { // multiple choice
    if (S.ans) return; S.ans = true;
    const f = S.list[S.i], ok = S.opts[k].id === f.id;
    grade(f, ok); S.res[S.i] = ok; top();
    document.querySelectorAll('.opt').forEach((b, j) => { b.disabled = true; if (S.opts[j].id === f.id) b.classList.add('ok'); else if (j === k) b.classList.add('no'); else b.classList.add('dim'); });
    const last = S.i === S.list.length - 1;
    document.getElementById('after').innerHTML = `<div class="nextbar"><button class="btn" id="next">${last ? 'See results' : 'Next'} →</button></div>`;
    document.getElementById('next').onclick = next;
    const pb = document.querySelector('.pb'); if (pb) pb.outerHTML = bar().match(/<div class="pb">[\s\S]*?<\/div>/)[0];
  }
  function next() { S.i++; study(); window.scrollTo({ top: 0, behavior: 'smooth' }); }
  function results() {
    const ok = S.res.filter(Boolean).length, n = S.list.length, p = Math.round(ok / n * 100);
    const missed = S.list.filter((f, i) => S.res[i] === false);
    document.getElementById('main').innerHTML = `<div class="res"><div class="ring" style="--p:${p}"><div><div><b>${p}%</b></div></div></div><h2>${p === 100 ? 'Perfect run!' : p >= 80 ? 'Sharp work.' : p >= 50 ? 'Getting there.' : 'Good start — repetition is the plan.'}</h2>
      <p class="sub" style="margin:0 auto">${ok} of ${n} correct</p>
      <div class="row">${missed.length ? '<button class="btn acc" id="retry">Retry the ' + missed.length + ' I missed</button>' : ''}<button class="btn ghost" id="done">Back to library</button></div></div>`;
    const r = document.getElementById('retry');
    if (r) r.onclick = () => { S = { list: shuffle(missed), i: 0, res: [], flipped: false, ans: false }; study(); };
    document.getElementById('done').onclick = () => { S = null; st.tab = 'lib'; refresh(); };
  }
  document.addEventListener('keydown', e => {
    if (!S || S.i >= S.list.length || /INPUT|SELECT|TEXTAREA/.test((e.target.tagName || ''))) return;
    if (st.tab === 'cards') {
      if (e.key === ' ') { e.preventDefault(); const fl = document.getElementById('flip'); if (fl) fl.classList.toggle('on'); }
      else if (e.key === 'ArrowLeft') answer(false); else if (e.key === 'ArrowRight') answer(true);
    } else if (!S.ans) { if ('1234'.includes(e.key) && S.opts[+e.key - 1]) pick(+e.key - 1); }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); next(); }
  });

  shell(); top(); library();
  H.Prog.load();
  H.Prog.pull().then(ok => { if (ok && !S) refresh(); const el = document.getElementById('syncStatus'); if (el) el.textContent = H.Prog.statusText(H.Prog.status()); });
})();
