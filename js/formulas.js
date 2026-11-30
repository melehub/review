/* Formula tracker: spaced-repetition review, library, progress, custom formulas, class board, backup. */
(function(){
const H=Hub, S=H.Store, esc=H.esc, app=document.getElementById('app');
if(!H.requireAuth())return;
document.title='Formula Tracker · '+(H.C.SITE_NAME||'');
const DB=window.FDB, T=DB.topics;
const SUBJ_NAMES={MD:'Machine Design',PPE:'Power Plant Eng.',IPE:'Industrial Plant Eng.',Mathematics:'Mathematics',Thermodynamics:'Thermodynamics',Other:'Other'};
const CODES=Object.keys(SUBJ_NAMES), WEIGHT={MD:.4,PPE:.35,IPE:.25};
const DAYS={again:1,hard:2,good:4,easy:10,know:30};
const PACK={M:'MD',P:'PPE',I:'IPE'};
const pad=n=>String(n).padStart(4,'0');
const today=()=>H.today();
function addDays(d,n){const t=new Date(d+'T00:00:00');t.setDate(t.getDate()+n);const p=x=>String(x).padStart(2,'0');return t.getFullYear()+'-'+p(t.getMonth()+1)+'-'+p(t.getDate())}

/* ---------- images (lazy packs) ---------- */
const imgs={}, loading={};
window.FImg={put(o){Object.assign(imgs,o);hydrate()}};
function need(i){const L=DB.pk[i];if(!L||imgs[i]||loading[L])return;loading[L]=1;const s=document.createElement('script');s.src='data/fimg-'+PACK[L]+'.js';s.onerror=()=>{delete loading[L]};document.head.appendChild(s)}
function hydrate(){document.querySelectorAll('img.fi[data-i]').forEach(el=>{const i=el.dataset.i;if(imgs[i]){el.src='data:image/png;base64,'+imgs[i];el.removeAttribute('data-i');el.classList.add('ld')}else need(i)})}
function imgHtml(c){return c.imgs.map(i=>{need(i);return `<div class="fiw"><img class="fi" data-i="${i}" alt="formula" style="width:${Math.round(DB.iw[i]*1.5)}px" loading="lazy"></div>`}).join('')}

/* ---------- card model ---------- */
const BASE=DB.cards.map(r=>{const subj=T[r[0]][0];return{id:subj+'-'+pad(r[4]),subj,topic:r[0],tname:T[r[0]][1],name:r[1],imgs:r[2],consts:r[3],custom:false}});
const baseById={};BASE.forEach(c=>baseById[c.id]=c);
function all(){
  const out=BASE.slice(), X=S.doc().x||{};
  Object.keys(X).forEach(id=>{const x=X[id];if(!x||x.d)return;out.push({id,subj:x.s||'Other',topic:-1,tname:x.t||'Custom',name:x.nm||'(untitled)',imgs:[],consts:'',eq:x.e||'',vars:x.v||'',notes:x.a||'',custom:true})});
  return out;
}
const lvl=id=>{const e=S.card(id);return e.n?(e.l||'W'):'N'};
const LN={W:'Weak',F:'Familiar',M:'Mastered',N:'New'};
const pill=l=>`<span class="pill ${l}">${LN[l]}</span>`;

/* ---------- state ---------- */
const qs=new URLSearchParams(location.search);
const st={tab:'review',subj:'all',topic:'all',mix:true,others:true,shown:false,cur:null,done:0,lib:{q:'',subj:'all',topic:'all',lv:'all',n:40,open:null},board:null,cardsSession:0};
const site=qs.get('site')||qs.get('subject');
if(site&&/^(MESL|PIPE|MDSP)$/.test(site))st.subj='g:'+site;
if(qs.get('topic')!==null&&T[+qs.get('topic')]){st.topic=+qs.get('topic');st.subj=T[st.topic][0]}
const inFocus=c=>{
  if(st.subj!=='all'){if(st.subj.startsWith('g:')){if(H.SITE[c.subj]!==st.subj.slice(2))return false}else if(c.subj!==st.subj)return false}
  if(st.topic!=='all'&&c.topic!==st.topic)return false;return true};
const newPer=()=>S.settings().n||20;

/* ---------- spaced repetition ---------- */
function ensureNew(){
  const t=today(), pool=all().filter(inFocus), n=newPer();
  let got=pool.filter(c=>S.card(c.id).i===t).length;
  const unseen={};pool.forEach(c=>{if(!S.card(c.id).n)(unseen[c.subj]=unseen[c.subj]||[]).push(c)});
  while(got<n){
    const ks=Object.keys(unseen).filter(k=>unseen[k].length);if(!ks.length)break;
    let k;
    if(st.mix&&ks.length>1){const w=ks.map(x=>WEIGHT[x]||.2),tot=w.reduce((a,b)=>a+b,0);let r=Math.random()*tot;k=ks[ks.length-1];for(let i=0;i<ks.length;i++){r-=w[i];if(r<=0){k=ks[i];break}}}
    else k=ks[0];
    const c=unseen[k].shift();S.setCard(c.id,{n:t,i:t,l:'W',r:0});got++;
  }
}
function queue(){
  const t=today();let pool=all().filter(c=>{const e=S.card(c.id);return e.n&&e.n<=t});
  if(!st.others)pool=pool.filter(inFocus);else pool=pool.filter(c=>inFocus(c)||(S.card(c.id).i!==t&&true));
  return pool.sort((a,b)=>S.card(a.id).n.localeCompare(S.card(b.id).n)||Math.random()-.5);
}
function newLevel(cur,k){return k==='again'?'W':k==='hard'?'F':k==='good'?(cur==='W'?'F':'M'):'M'}
function rate(id,k){const e=S.card(id);const t=today();S.setCard(id,{l:newLevel(e.l||'W',k),n:addDays(t,DAYS[k]),t,r:(e.r||0)+1});st.done++}

/* ---------- shell ---------- */
const TABS=[['review','Review'],['library','Library'],['progress','Progress'],['add','Add'],['class','Class'],['backup','Backup']];
function shell(body){
  const s=H.stats(),t=today(),due=all().filter(c=>{const e=S.card(c.id);return e.n&&e.n<=t}).length;
  app.innerHTML=H.header()+`<a class="back" href="index.html">← All subjects</a>
  <div class="hero-row" style="margin-top:6px"><div><h1 class="hero" style="font-size:clamp(28px,5vw,40px)">Formula <em>tracker</em></h1><p class="sync" id="syncStatus"></p></div>
  <div class="ring" style="--p:${s.pm.toFixed(1)}"><div><div><b>${Math.round(s.pm)}%</b><br><span>mastered</span></div></div></div></div>
  <div class="tiles"><div class="tile"><b>${s.n}</b><span>Total</span></div><div class="tile g"><b>${s.m}</b><span>Mastered</span></div><div class="tile i"><b>${s.f}</b><span>Familiar</span></div><div class="tile r"><b>${s.w}</b><span>Weak</span></div><div class="tile a"><b>${due}</b><span>Due today</span></div></div>
  <div class="tabs">${TABS.map(([k,l])=>`<button data-t="${k}" class="${st.tab===k?'on':''}">${l}</button>`).join('')}</div>
  <div id="body">${body}</div>`;
  H.bindHeader();
  app.querySelectorAll('.tabs button').forEach(b=>b.onclick=()=>{st.tab=b.dataset.t;st.shown=false;st.cur=null;go()});
  const el=document.getElementById('syncStatus');if(el)el.textContent=S.statusText(S.status());
}
function opts(arr,sel){return arr.map(([v,l])=>`<option value="${esc(v)}"${String(v)===String(sel)?' selected':''}>${esc(l)}</option>`).join('')}
function subjOpts(sel,withAll=true){return opts([...(withAll?[['all','All subjects'],['g:MESL','MESL (all)'],['g:PIPE','PIPE (all)'],['g:MDSP','MDSP (all)']]:[]),...CODES.map(c=>[c,SUBJ_NAMES[c]])],sel)}
function topicOpts(subj,sel){const l=[['all','All topics']];T.forEach((t,i)=>{if(subj==='all'||(subj.startsWith('g:')?H.SITE[t[0]]===subj.slice(2):t[0]===subj))l.push([i,t[1]])});return opts(l,sel)}

function go(){({review,library,progress,add,class:klass,backup})[st.tab]()}

/* ---------- review ---------- */
function review(){
  if(!st.cur){ensureNew();st.q=queue()}
  const q=st.q||[];
  let body=`<details class="panel focus" ${q.length?'':'open'}><summary>Focus &amp; daily settings</summary>
    <div class="frow" style="margin-top:12px"><select class="input" id="fs">${subjOpts(st.subj)}</select><select class="input" id="ft">${topicOpts(st.subj,st.topic)}</select></div>
    <div class="frow" style="margin-top:10px;align-items:center"><label class="chk"><input type="checkbox" id="fm" ${st.mix?'checked':''}> Mix subjects 40/35/25</label><label class="chk"><input type="checkbox" id="fo" ${st.others?'checked':''}> Include due cards from other topics</label>
    <label class="chk">New per day <input class="input mini" type="number" id="fn" min="0" max="200" value="${newPer()}"></label></div>
    <div class="frow" style="margin-top:12px"><button class="btn ghost sm" id="more">+ Add 10 more new</button><button class="btn ghost sm" id="know">I already know everything in this focus</button></div></details>`;
  if(!q.length){
    body+=`<div class="empty"><h3 class="serif" style="font-size:22px">All caught up 🎉</h3><p class="sub" style="margin:8px auto 14px">${st.done?`You reviewed ${st.done} card${st.done===1?'':'s'} this session. `:''}Nothing is due in this focus. Add more new cards or come back tomorrow.</p><button class="btn acc" id="more2">Add 10 more new cards</button></div>`;
  } else {
    const c=q[0],e=S.card(c.id);st.cur=c;
    const sc=c.custom?`<div class="fbox eq">${esc(c.eq||'')}</div>${c.vars?`<div class="vars">${esc(c.vars)}</div>`:''}`:imgHtml(c)+(c.consts?`<div class="vars">${esc(c.consts)}</div>`:'');
    const lab=k=>{const d=DAYS[k];return d===1?'1 day':d+' days'};
    body+=`<div class="rc"><div class="rtop"><span class="qtag">${esc(SUBJ_NAMES[c.subj]||c.subj)} · ${esc(c.tname)}</span>${pill(lvl(c.id))}</div>
      <h2 class="rname">${esc(c.name)}</h2>
      <div class="rbody ${st.shown?'':'hidden'}" id="rb">${sc}</div>
      ${st.shown?'':`<button class="reveal" id="show">Tap to show the formula<br><small>Try recalling it first · Space</small></button>`}
      ${st.shown?`<textarea class="input mynote" id="nt" placeholder="Your note (saved automatically)…" rows="2">${esc(e.m||'')}</textarea>`:''}</div>
      <div class="rate ${st.shown?'':'dis'}">${[['again','Again','1'],['hard','Hard','2'],['good','Good','3'],['easy','Easy','4']].map(([k,l,n])=>`<button data-k="${k}" class="r-${k}" ${st.shown?'':'disabled'}><b>${l}</b><span>${lab(k)}</span></button>`).join('')}</div>
      <p class="kbd" style="text-align:center;margin-top:8px">${q.length} left in this queue · keys <kbd>Space</kbd> <kbd>1</kbd>–<kbd>4</kbd></p>`;
  }
  shell(body);bind();hydrate();
  if(st.q&&st.q[1])st.q[1].imgs.forEach(need);
  const $=id=>document.getElementById(id);
  const fs=$('fs');if(fs){
    const reset=()=>{st.cur=null;st.shown=false;go()};
    fs.onchange=()=>{st.subj=fs.value;st.topic='all';reset()};$('ft').onchange=e=>{st.topic=e.target.value==='all'?'all':+e.target.value;reset()};
    $('fm').onchange=e=>{st.mix=e.target.checked};$('fo').onchange=e=>{st.others=e.target.checked;reset()};
    $('fn').onchange=e=>{S.setSettings({n:Math.max(0,Math.min(200,+e.target.value||0))});reset()};
    const more=()=>{const t=today(),pool=all().filter(inFocus).filter(c=>!S.card(c.id).n).slice(0,10);if(!pool.length)return H.toast('No new cards left in this focus');pool.forEach(c=>S.setCard(c.id,{n:t,i:t,l:'W',r:0}));st.cur=null;st.shown=false;st.q=null;go()};
    $('more').onclick=more;
    $('know').onclick=()=>{const pool=all().filter(inFocus).filter(c=>!S.card(c.id).n);if(!pool.length)return H.toast('Nothing new left in this focus');if(!confirm(`Mark ${pool.length} unseen formulas as known? They will come back in 30 days.`))return;const t=today();pool.forEach(c=>S.setCard(c.id,{l:'M',n:addDays(t,30),t,i:t,r:1}));H.toast(pool.length+' marked as known');reset()};
    const m2=$('more2');if(m2)m2.onclick=more;
  }
  const sh=$('show');if(sh)sh.onclick=reveal;
  document.querySelectorAll('.rate button').forEach(b=>b.onclick=()=>doRate(b.dataset.k));
  const nt=$('nt');if(nt)nt.onchange=()=>S.setCard(st.cur.id,{m:nt.value.trim()||null});
  function bind(){}
}
function reveal(){st.shown=true;review()}
function doRate(k){if(!st.cur||!st.shown)return;const nt=document.getElementById('nt');if(nt&&nt.value.trim()!==(S.card(st.cur.id).m||''))S.setCard(st.cur.id,{m:nt.value.trim()||null});rate(st.cur.id,k);st.q.shift();st.cur=null;st.shown=false;review();window.scrollTo({top:0})}
document.addEventListener('keydown',e=>{
  if(st.tab!=='review'||/INPUT|TEXTAREA|SELECT/.test((e.target.tagName||'')))return;
  if(e.key===' '){e.preventDefault();if(st.cur&&!st.shown)reveal()}
  else if(st.shown&&'1234'.includes(e.key)&&e.key)doRate(['again','hard','good','easy'][+e.key-1]);
});

/* ---------- library ---------- */
function library(){
  const L=st.lib,q=L.q.trim().toLowerCase();
  let list=all().filter(c=>(L.subj==='all'||(L.subj.startsWith('g:')?H.SITE[c.subj]===L.subj.slice(2):c.subj===L.subj))&&(L.topic==='all'||c.topic===+L.topic)&&(L.lv==='all'||lvl(c.id)===L.lv)&&(!q||(c.name+' '+c.tname+' '+(c.consts||'')+' '+(c.eq||'')).toLowerCase().includes(q)));
  const shown=list.slice(0,L.n);
  shell(`<div class="tools"><input class="input search" id="lq" placeholder="Search formulas…" value="${esc(L.q)}"><select class="input" id="ls">${subjOpts(L.subj)}</select><select class="input" id="lt">${topicOpts(L.subj,L.topic)}</select>
    <select class="input" id="ll">${opts([['all','Any level'],['N','New'],['W','Weak'],['F','Familiar'],['M','Mastered']],L.lv)}</select></div>
    <p class="sync" style="margin-bottom:10px">${list.length} formula${list.length===1?'':'s'}</p>
    <div class="list">${shown.map(c=>lib1(c)).join('')||'<div class="empty">Nothing matches.</div>'}</div>
    ${list.length>shown.length?`<div style="text-align:center;margin-top:16px"><button class="btn ghost" id="lmore">Show more (${list.length-shown.length})</button></div>`:''}`);
  const $=id=>document.getElementById(id);
  let tm;$('lq').oninput=e=>{L.q=e.target.value;clearTimeout(tm);tm=setTimeout(()=>{L.n=40;library();const i=$('lq');i.focus();i.setSelectionRange(L.q.length,L.q.length)},250)};
  $('ls').onchange=e=>{L.subj=e.target.value;L.topic='all';L.n=40;library()};$('lt').onchange=e=>{L.topic=e.target.value;L.n=40;library()};$('ll').onchange=e=>{L.lv=e.target.value;L.n=40;library()};
  const m=$('lmore');if(m)m.onclick=()=>{L.n+=40;library()};
  document.querySelectorAll('.fcard[data-id]').forEach(el=>{
    const id=el.dataset.id;
    el.querySelector('.fh').onclick=()=>{L.open=L.open===id?null:id;library()};
    el.querySelectorAll('[data-lv]').forEach(b=>b.onclick=()=>{const t=today(),d={W:1,F:4,M:14}[b.dataset.lv];S.setCard(id,{l:b.dataset.lv,n:addDays(t,d),t,i:S.card(id).i||t,r:S.card(id).r||0});library()});
    const nt=el.querySelector('textarea');if(nt)nt.onchange=()=>S.setCard(id,{m:nt.value.trim()||null});
    const ed=el.querySelector('[data-edit]');if(ed)ed.onclick=()=>{st.edit=id;st.tab='add';go()};
    const dl=el.querySelector('[data-del]');if(dl)dl.onclick=()=>{if(confirm('Delete this custom formula?')){S.setCustom(id,{d:1});L.open=null;library()}};
  });
  hydrate();
}
function lib1(c){
  const l=lvl(c.id),open=st.lib.open===c.id,e=S.card(c.id);
  return `<div class="fcard" data-id="${esc(c.id)}"><div class="fh"><div><div class="cat">${esc(SUBJ_NAMES[c.subj]||c.subj)} · ${esc(c.tname)}</div><h3>${esc(c.name)}</h3></div>${pill(l)}</div>
  ${open?`<div class="fb">${c.custom?`<div class="fbox eq">${esc(c.eq)}</div>${c.vars?`<div class="vars">${esc(c.vars)}</div>`:''}${c.notes?`<div class="vars">${esc(c.notes)}</div>`:''}`:imgHtml(c)+(c.consts?`<div class="vars">${esc(c.consts)}</div>`:'')}
    <textarea class="input mynote" rows="2" placeholder="Your note…">${esc(e.m||'')}</textarea>
    <div class="frow" style="margin-top:10px"><button class="btn sm ghost" data-lv="W">Weak · 1d</button><button class="btn sm ghost" data-lv="F">Familiar · 4d</button><button class="btn sm good" data-lv="M">Mastered · 14d</button>${c.custom?'<button class="btn sm ghost" data-edit>Edit</button><button class="btn sm ghost" data-del style="color:var(--bad)">Delete</button>':''}</div></div>`:''}</div>`;
}

/* ---------- progress ---------- */
function progress(){
  const cs=all(),rows=[];
  const bar=(m,f,w,n)=>`<div class="bar"><i class="m" style="width:${n?m/n*100:0}%"></i><i class="f" style="width:${n?f/n*100:0}%"></i><i class="w" style="width:${n?w/n*100:0}%"></i></div>`;
  const agg=list=>{let m=0,f=0,w=0;list.forEach(c=>{const l=lvl(c.id);if(l==='M')m++;else if(l==='F')f++;else if(l==='W')w++});return{m,f,w,n:list.length}};
  const subs=CODES.map(code=>{const l=cs.filter(c=>c.subj===code);return[code,agg(l)]}).filter(x=>x[1].n);
  const tps=T.map((t,i)=>[i,t,agg(cs.filter(c=>c.topic===i))]).filter(x=>x[2].n);
  const weak=tps.filter(x=>x[2].w+x[2].f>0).sort((a,b)=>b[2].w-a[2].w||b[2].f-a[2].f).slice(0,5);
  shell(`<div class="panel"><h3 class="ph">By subject</h3>${subs.map(([c,a])=>`<div class="prow"><div class="pt"><b>${esc(SUBJ_NAMES[c])}</b><span>${a.m} / ${a.n} mastered</span></div>${bar(a.m,a.f,a.w,a.n)}</div>`).join('')}
   <p class="legend"><i class="m"></i>Mastered <i class="f"></i>Familiar <i class="w"></i>Weak</p></div>
   ${weak.length?`<div class="panel" style="margin-top:14px"><h3 class="ph">Needs work</h3>${weak.map(([i,t,a])=>`<div class="prow wk"><div class="pt"><b>${esc(t[1])}</b><span>${a.w} weak · ${a.f} familiar</span></div><button class="btn sm ghost" data-tp="${i}">Study</button></div>`).join('')}</div>`:''}
   <div class="panel" style="margin-top:14px"><h3 class="ph">By topic</h3>${tps.map(([i,t,a])=>`<div class="prow"><div class="pt"><b>${esc(t[1])}</b><span>${a.m} / ${a.n}</span></div>${bar(a.m,a.f,a.w,a.n)}</div>`).join('')}</div>`);
  document.querySelectorAll('[data-tp]').forEach(b=>b.onclick=()=>{st.topic=+b.dataset.tp;st.subj=T[st.topic][0];st.tab='review';st.cur=null;go()});
}

/* ---------- add / edit custom ---------- */
function add(){
  const id=st.edit,x=id?S.doc().x[id]:null;st.edit=null;
  shell(`<form class="panel" id="af"><h3 class="ph">${x?'Edit formula':'Add your own formula'}</h3>
   <div class="frow"><div class="field" style="flex:1;min-width:160px"><label>Subject</label><select class="input" id="as">${opts(CODES.map(c=>[c,SUBJ_NAMES[c]]),x?x.s:'Other')}</select></div>
   <div class="field" style="flex:1;min-width:160px"><label>Topic</label><input class="input" id="at" value="${esc(x?x.t:'')}" placeholder="e.g. Heat transfer" required></div></div>
   <div class="field"><label>Name</label><input class="input" id="an" value="${esc(x?x.nm:'')}" placeholder="e.g. Fourier's law" required></div>
   <div class="field"><label>Formula</label><textarea class="input" id="ae" rows="2" placeholder="q = -k A dT/dx" required>${esc(x?x.e:'')}</textarea></div>
   <div class="field"><label>Variables (optional)</label><textarea class="input" id="av" rows="2" placeholder="q = heat rate, k = conductivity…">${esc(x?x.v:'')}</textarea></div>
   <div class="field"><label>Notes (optional)</label><textarea class="input" id="aa" rows="2">${esc(x?x.a:'')}</textarea></div>
   <button class="btn acc">${x?'Save changes':'Add formula'}</button></form>`);
  document.getElementById('af').onsubmit=e=>{
    e.preventDefault();const g=i=>document.getElementById(i).value.trim();
    const nid=id||'U-'+Date.now().toString(36)+Math.random().toString(36).slice(2,5),t=today();
    S.setCustom(nid,{s:g('as'),t:g('at'),nm:g('an'),e:g('ae'),v:g('av')||null,a:g('aa')||null,d:null});
    if(!id)S.setCard(nid,{n:t,i:t,l:'W',r:0});
    H.toast(id?'Saved':'Added — it’s in your review queue');st.q=null;st.cur=null;st.tab='library';st.lib.q=g('an');go();
  };
}

/* ---------- class board ---------- */
async function klass(){
  const sh=!!S.settings().share;
  shell(`<div class="panel"><h3 class="ph">Class board</h3><p class="sub" style="font-size:14px">Compare progress with classmates. Only totals are shown — never your notes or formulas. It’s off until you turn it on.</p>
  <label class="chk" style="margin-top:12px"><input type="checkbox" id="sh" ${sh?'checked':''}> Show my progress on the class board</label></div>
  <div class="panel" style="margin-top:14px" id="bd"><p class="sync">${sh?'Loading…':'Turn sharing on to see the board.'}</p></div>`);
  document.getElementById('sh').onchange=async e=>{S.setSettings({share:e.target.checked?1:0});await S.flush();klass()};
  if(!sh)return;
  const s=H.session(),r=await H.api('board',{username:s.u,token:s.t}),el=document.getElementById('bd');if(!el||st.tab!=='class')return;
  if(!r.ok){el.innerHTML='<p class="sync">Couldn’t load the board right now.</p>';return}
  const rows=(r.rows||[]).sort((a,b)=>b.mastered-a.mastered||b.familiar-a.familiar);
  el.innerHTML=`<h3 class="ph">Mastered formulas</h3>`+(rows.length?rows.map((x,i)=>`<div class="brow ${x.u===s.u?'me':''}"><span class="rk">${i+1}</span><b>${esc(x.u)}</b><span class="bs">${x.mastered} mastered · ${x.familiar} familiar · ${x.weak} weak</span></div>`).join(''):'<p class="sync">No one has shared yet.</p>');
}

/* ---------- backup ---------- */
function download(name,text,type){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)}
function backup(){
  shell(`<div class="panel"><h3 class="ph">Backup &amp; restore</h3><p class="sub" style="font-size:14px">Your progress is saved to your account automatically. A backup file is just extra safety.</p>
  <div class="frow" style="margin-top:14px"><button class="btn ghost" id="bj">Download backup (JSON)</button><button class="btn ghost" id="bc">Download spreadsheet (CSV)</button><label class="btn ghost" style="cursor:pointer">Restore from backup<input type="file" id="bi" accept=".json,application/json" hidden></label></div></div>
  <div class="panel" style="margin-top:14px"><h3 class="ph">Danger zone</h3><p class="sub" style="font-size:14px">Resets every formula back to New and removes your custom formulas.</p><button class="btn ghost" id="br" style="margin-top:12px;color:var(--bad)">Reset all progress</button></div>`);
  const $=id=>document.getElementById(id);
  $('bj').onclick=()=>download('formula-progress-'+today()+'.json',JSON.stringify(S.doc()),'application/json');
  $('bc').onclick=()=>{const q=v=>'"'+String(v==null?'':v).replace(/"/g,'""')+'"';const rows=[['Subject','Topic','Name','Level','Next review','Last reviewed','Reviews','Note']];
    all().forEach(c=>{const e=S.card(c.id);rows.push([SUBJ_NAMES[c.subj]||c.subj,c.tname,c.name,LN[lvl(c.id)],e.n||'',e.t||'',e.r||0,e.m||''])});download('formula-progress-'+today()+'.csv','﻿'+rows.map(r=>r.map(q).join(',')).join('\n'),'text/csv')};
  $('bi').onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{try{const d=JSON.parse(r.result);if(!d||typeof d!=='object'||!d.c)throw 0;if(!confirm('Restore this backup? It will be merged into your current progress.'))return;S.replaceFrom(d);H.toast('Backup restored');st.q=null;st.cur=null;backup()}catch(x){H.toast('That file isn’t a valid backup')}};r.readAsText(f)};
  $('br').onclick=()=>{if(confirm('Reset ALL formula progress? This can’t be undone.')){S.resetAll();st.q=null;st.cur=null;H.toast('Progress reset');backup()}};
}

/* lightbox */
const lb=document.getElementById('lb');
document.addEventListener('click',e=>{if(e.target.classList&&e.target.classList.contains('fi')&&e.target.src){lb.querySelector('img').src=e.target.src;lb.classList.remove('hidden')}else if(lb.contains(e.target)||e.target===lb)lb.classList.add('hidden')});
document.addEventListener('keydown',e=>{if(e.key==='Escape')lb.classList.add('hidden')});

S.load();go();
S.onStatus(()=>{});
S.pull().then(ok=>{if(ok&&!st.cur&&st.tab!=='add'){st.q=null;go()}});
})();
