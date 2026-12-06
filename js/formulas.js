/* Formulas: flip-card daily review (in order), library, progress, and owner-managed shared formulas. */
(function(){
const H=Hub, S=H.Store, SH=H.Shared, esc=H.esc, app=document.getElementById('app');
if(!H.requireAuth())return;
document.title='Formulas · '+(H.C.SITE_NAME||'');
const DB=window.FDB, T=DB.topics;
const SUBJ_NAMES={MD:'Machine Design',PPE:'Power Plant Eng.',IPE:'Industrial Plant Eng.',Mathematics:'Mathematics',Thermodynamics:'Thermodynamics',Other:'Other'};
const CODES=Object.keys(SUBJ_NAMES);
const DAYS={again:1,hard:2,good:4,easy:10,know:30};
const CH=25; // images are stored in small files: data/fi/<n>.js (25 images each)
const pad=n=>String(n).padStart(4,'0');
const today=()=>H.today();
function addDays(d,n){const t=new Date(d+'T00:00:00');t.setDate(t.getDate()+n);const p=x=>String(x).padStart(2,'0');return t.getFullYear()+'-'+p(t.getMonth()+1)+'-'+p(t.getDate())}

/* ---------- images (lazy packs) ---------- */
const imgs={}, loading={};
window.FImg={put(o){Object.assign(imgs,o);hydrate()}};
function need(i){const c=Math.floor(i/CH);if(imgs[i]||loading[c])return;loading[c]=1;const sc=document.createElement('script');sc.src='data/fi/'+c+'.js';sc.onload=()=>{sc.remove()};sc.onerror=()=>{sc.remove();setTimeout(()=>{delete loading[c];hydrate()},4000)};document.head.appendChild(sc)}
function hydrate(){document.querySelectorAll('img.fi[data-i]').forEach(el=>{if(el.closest('details.orig:not([open])'))return;const i=el.dataset.i;if(imgs[i]){el.src='data:image/png;base64,'+imgs[i];el.removeAttribute('data-i')}else need(i)})}
function tex(){document.querySelectorAll('.tex[data-tex]').forEach(el=>{const t=el.dataset.tex;el.removeAttribute('data-tex');if(window.katex){try{katex.render(t,el,{throwOnError:true,displayMode:true});return}catch(e){}}el.textContent=t;el.classList.add('plain')})}
function imgsHtml(c,lazy){return c.imgs.map(i=>{if(!lazy)need(i);return `<div class="fiw"><img class="fi" data-i="${i}" alt="formula" style="width:${Math.round(DB.iw[i]*1.5)}px"></div>`}).join('')}
const FT=window.FTEX||{};
function body2(c){ // the "answer" side of a card
  if(c.custom)return `<div class="tex" data-tex="${esc(c.eq)}"></div>${c.vars?`<div class="vars">${esc(c.vars)}</div>`:''}${c.notes?`<div class="vars">${esc(c.notes)}</div>`:''}`;
  const t=FT[c.id];
  if(t)return t.map(x=>`<div class="tex" data-tex="${esc(x)}"></div>`).join('')+(c.consts?`<div class="vars">${esc(c.consts)}</div>`:'')+`<details class="orig"><summary>See original image</summary>${imgsHtml(c,true)}</details>`;
  return imgsHtml(c)+(c.consts?`<div class="vars">${esc(c.consts)}</div>`:'');
}
document.addEventListener('toggle',e=>{if(e.target.classList&&e.target.classList.contains('orig')&&e.target.open){e.target.querySelectorAll('img.fi[data-i]').forEach(el=>need(el.dataset.i));hydrate()}},true);
const after=()=>{hydrate();tex();if(st.tab==='today'&&st.q)st.q.slice(1,6).forEach(c=>{if(!FT[c.id])c.imgs.forEach(need)})};

/* ---------- card model (fixed order: original tracker order, then shared formulas) ---------- */
const BASE=DB.cards.map((r,k)=>{const subj=T[r[0]][0];return{id:subj+'-'+pad(r[4]),subj,tk:String(r[0]),tname:T[r[0]][1],name:r[1],imgs:r[2],consts:r[3],custom:false,ord:k}});
function all(){
  const out=BASE.slice();
  SH.list().forEach((x,k)=>out.push({id:x.id,subj:x.s||'Other',tk:'x:'+(x.t||'Custom'),tname:x.t||'Custom',name:x.nm||'(untitled)',imgs:[],consts:'',eq:x.e||'',vars:x.v||'',notes:x.a||'',custom:true,ord:BASE.length+k}));
  return out;
}
const lvl=id=>{const e=S.card(id);return e.n?(e.l||'W'):'N'};
const LN={W:'Weak',F:'Familiar',M:'Mastered',N:'New'};
const pill=l=>`<span class="pill ${l}">${LN[l]}</span>`;

/* ---------- state ---------- */
const qs=new URLSearchParams(location.search);
const st={tab:'today',subj:'all',topic:'all',flip:false,cur:null,q:null,total:0,done:0,lib:{q:'',subj:'all',topic:'all',lv:'all',n:40,open:null},edit:null};
const site=qs.get('site')||qs.get('subject');
if(site&&/^(MESL|PIPE|MDSP)$/.test(site))st.subj='g:'+site;
if(qs.get('topic')!==null&&T[+qs.get('topic')]){st.topic=qs.get('topic');st.subj=T[+st.topic][0]}
const inFocus=c=>{
  if(st.subj!=='all'){if(st.subj.startsWith('g:')){if(H.SITE[c.subj]!==st.subj.slice(2))return false}else if(c.subj!==st.subj)return false}
  return st.topic==='all'||c.tk===String(st.topic)};
const newPer=()=>S.settings().n||20;

/* ---------- spaced repetition (always in order) ---------- */
function ensureNew(){
  const t=today(),pool=all().filter(inFocus);let got=pool.filter(c=>S.card(c.id).i===t).length;
  for(const c of pool){if(got>=newPer())break;if(!S.card(c.id).n){S.setCard(c.id,{n:t,i:t,l:'W',r:0});got++}}
}
function queue(){
  const t=today();
  return all().filter(c=>{const e=S.card(c.id);return e.n&&e.n<=t&&inFocus(c)}).sort((a,b)=>S.card(a.id).n.localeCompare(S.card(b.id).n)||a.ord-b.ord);
}
const newLevel=(cur,k)=>k==='again'?'W':k==='hard'?'F':k==='good'?(cur==='W'?'F':'M'):'M';
function rate(id,k){const e=S.card(id),t=today();S.setCard(id,{l:newLevel(e.l||'W',k),n:addDays(t,DAYS[k]),t,r:(e.r||0)+1});st.done++}

/* ---------- shell ---------- */
const TABS=[['today','Today'],['library','Library'],['progress','Progress'],['add','Add']];
function shell(body){
  const s=H.stats(),t=today(),due=all().filter(c=>{const e=S.card(c.id);return e.n&&e.n<=t}).length;
  app.innerHTML=H.header()+`<a class="back" href="index.html">← All subjects</a>
  <div class="hero-row" style="margin-top:6px"><div><h1 class="hero" style="font-size:clamp(28px,5vw,40px)">Formulas</h1>
  <p class="sub" style="margin-top:6px">${s.m} of ${s.n} mastered · ${due} due today</p><p class="sync" id="syncStatus" style="margin-top:4px"></p></div>
  <div class="ring" style="--p:${s.pm.toFixed(1)}"><div><div><b>${Math.round(s.pm)}%</b><br><span>mastered</span></div></div></div></div>
  <div class="bar" style="margin:6px 0 18px"><i class="m" style="width:${s.pm}%"></i><i class="l" style="width:${s.pl}%"></i></div>
  <div class="tabs">${TABS.map(([k,l])=>`<button data-t="${k}" class="${st.tab===k?'on':''}">${l}</button>`).join('')}</div>
  <div id="body">${body}</div>`;
  H.bindHeader();
  app.querySelectorAll('.tabs button').forEach(b=>b.onclick=()=>{st.tab=b.dataset.t;st.flip=false;st.cur=null;st.q=null;st.edit=null;go()});
  const el=document.getElementById('syncStatus');if(el)el.textContent=S.statusText(S.status());
}
function opts(arr,sel){return arr.map(([v,l])=>`<option value="${esc(v)}"${String(v)===String(sel)?' selected':''}>${esc(l)}</option>`).join('')}
function subjOpts(sel,withAll=true){return opts([...(withAll?[['all','All subjects'],['g:MESL','MESL (all)'],['g:PIPE','PIPE (all)'],['g:MDSP','MDSP (all)']]:[]),...CODES.map(c=>[c,SUBJ_NAMES[c]])],sel)}
function topicList(subj){
  const seen={},l=[];all().forEach(c=>{if(subj!=='all'&&(subj.startsWith('g:')?H.SITE[c.subj]!==subj.slice(2):c.subj!==subj))return;if(!seen[c.tk]){seen[c.tk]=1;l.push([c.tk,c.tname,c.subj])}});return l}
function topicOpts(subj,sel){return opts([['all','All topics'],...topicList(subj).map(x=>[x[0],x[1]])],sel)}
function go(){({today:tabToday,library,progress,add})[st.tab]();after()}

/* ---------- today: flip cards ---------- */
function tabToday(){
  if(!st.q){ensureNew();st.q=queue();st.total=st.q.length;st.done=0}
  const q=st.q;
  let b=`<details class="panel focus"><summary>Focus &amp; daily settings</summary>
    <div class="frow" style="margin-top:12px"><select class="input" id="fs">${subjOpts(st.subj)}</select><select class="input" id="ft">${topicOpts(st.subj,st.topic)}</select></div>
    <div class="frow" style="margin-top:10px;align-items:center"><label class="chk">New formulas per day <input class="input mini" type="number" id="fn" min="0" max="200" value="${newPer()}"></label></div>
    <p class="sub" style="font-size:13px;margin-top:8px">New formulas are always introduced in order, starting from the first one you haven’t studied.</p>
    <div class="frow" style="margin-top:10px"><button class="btn ghost sm" id="more">+ 10 more new</button><button class="btn ghost sm" id="know">I already know everything in this focus</button></div></details>`;
  if(!q.length){
    b+=`<div class="empty"><h3 class="serif" style="font-size:22px">All caught up 🎉</h3><p class="sub" style="margin:8px auto 14px">${st.done?`You reviewed ${st.done} card${st.done===1?'':'s'}. `:''}Nothing is due in this focus.</p><button class="btn acc" id="more2">Study 10 more</button></div>`;
  }else{
    const c=q[0];st.cur=c;
    const pos=st.total-q.length+1;
    b+=`<div class="prog"><span>Card ${Math.min(pos,st.total)} of ${st.total}</span><div class="pb"><i style="width:${(st.total-q.length)/st.total*100}%"></i></div></div>
    <div class="fl ${st.flip?'on':''}" id="fl"><div class="in">
      <div class="face"><div class="rtop"><span class="qtag">${esc(SUBJ_NAMES[c.subj]||c.subj)} · ${esc(c.tname)}</span>${pill(lvl(c.id))}</div><h2 class="rname">${esc(c.name)}</h2><div class="hint">Tap to flip</div></div>
      <div class="face back"><div class="rtop"><span class="qtag">${esc(c.name)}</span></div>${body2(c)}<div class="hint">Tap to flip back</div></div></div></div>
    <div class="rate ${st.flip?'':'dis'}">${[['again','Again'],['hard','Hard'],['good','Good'],['easy','Easy']].map(([k,l])=>`<button data-k="${k}" class="r-${k}" ${st.flip?'':'disabled'}><b>${l}</b><span>${DAYS[k]===1?'1 day':DAYS[k]+' days'}</span></button>`).join('')}</div>
    <p class="kbd" style="text-align:center;margin-top:8px">Keys: <kbd>Space</kbd> flip · <kbd>1</kbd>–<kbd>4</kbd> rate</p>`;
  }
  shell(b);
  const $=id=>document.getElementById(id);
  const reset=()=>{st.q=null;st.cur=null;st.flip=false;go()};
  $('fs').onchange=e=>{st.subj=e.target.value;st.topic='all';reset()};$('ft').onchange=e=>{st.topic=e.target.value;reset()};
  $('fn').onchange=e=>{S.setSettings({n:Math.max(0,Math.min(200,+e.target.value||0))});reset()};
  const more=()=>{const t=today(),pool=all().filter(inFocus).filter(c=>!S.card(c.id).n).slice(0,10);if(!pool.length)return H.toast('No new formulas left in this focus');pool.forEach(c=>S.setCard(c.id,{n:t,i:t,l:'W',r:0}));reset()};
  $('more').onclick=more;const m2=$('more2');if(m2)m2.onclick=more;
  $('know').onclick=()=>{const pool=all().filter(inFocus).filter(c=>!S.card(c.id).n);if(!pool.length)return H.toast('Nothing new left in this focus');if(!confirm(`Mark ${pool.length} unseen formulas as known? They come back in 30 days.`))return;const t=today();pool.forEach(c=>S.setCard(c.id,{l:'M',n:addDays(t,30),t,i:t,r:1}));H.toast(pool.length+' marked as known');reset()};
  const fl=$('fl');if(fl)fl.onclick=e=>{if(e.target.classList.contains('fi'))return;flip()};
  document.querySelectorAll('.rate button').forEach(x=>x.onclick=()=>doRate(x.dataset.k));
}
function flip(){const fl=document.getElementById('fl');if(!fl)return;st.flip=!st.flip;fl.classList.toggle('on',st.flip);document.querySelectorAll('.rate button').forEach(x=>x.disabled=!st.flip);document.querySelector('.rate').classList.toggle('dis',!st.flip)}
function doRate(k){if(!st.cur||!st.flip)return;rate(st.cur.id,k);st.q.shift();st.cur=null;st.flip=false;go();window.scrollTo({top:0})}
document.addEventListener('keydown',e=>{
  if(st.tab!=='today'||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName||''))return;
  if(e.key===' '){e.preventDefault();if(st.cur)flip()}
  else if(st.flip&&'1234'.includes(e.key)&&e.key.length===1)doRate(['again','hard','good','easy'][+e.key-1]);
});

/* ---------- library ---------- */
function library(){
  const L=st.lib,q=L.q.trim().toLowerCase();
  const list=all().filter(c=>(L.subj==='all'||(L.subj.startsWith('g:')?H.SITE[c.subj]===L.subj.slice(2):c.subj===L.subj))&&(L.topic==='all'||c.tk===String(L.topic))&&(L.lv==='all'||lvl(c.id)===L.lv)&&(!q||(c.name+' '+c.tname+' '+(c.consts||'')+' '+(c.eq||'')+' '+((FT[c.id]||[]).join(' '))).toLowerCase().includes(q)));
  const shown=list.slice(0,L.n);
  shell(`<div class="tools"><input class="input search" id="lq" placeholder="Search formulas…" value="${esc(L.q)}"><select class="input" id="ls">${subjOpts(L.subj)}</select><select class="input" id="lt">${topicOpts(L.subj,L.topic)}</select>
    <select class="input" id="ll">${opts([['all','Any level'],['N','New'],['W','Weak'],['F','Familiar'],['M','Mastered']],L.lv)}</select></div>
    <p class="sync" style="margin-bottom:10px">${list.length} formula${list.length===1?'':'s'}</p>
    <div class="list">${shown.map(lib1).join('')||'<div class="empty">Nothing matches.</div>'}</div>
    ${list.length>shown.length?`<div style="text-align:center;margin-top:16px"><button class="btn ghost" id="lmore">Show more (${list.length-shown.length})</button></div>`:''}`);
  const $=id=>document.getElementById(id);
  let tm;$('lq').oninput=e=>{L.q=e.target.value;clearTimeout(tm);tm=setTimeout(()=>{L.n=40;library();after();const i=$('lq');i.focus();i.setSelectionRange(L.q.length,L.q.length)},250)};
  $('ls').onchange=e=>{L.subj=e.target.value;L.topic='all';L.n=40;go()};$('lt').onchange=e=>{L.topic=e.target.value;L.n=40;go()};$('ll').onchange=e=>{L.lv=e.target.value;L.n=40;go()};
  const m=$('lmore');if(m)m.onclick=()=>{L.n+=40;go()};
  document.querySelectorAll('.fcard[data-id]').forEach(el=>{
    const id=el.dataset.id;
    el.querySelector('.fh').onclick=()=>{L.open=L.open===id?null:id;go()};
    el.querySelectorAll('[data-lv]').forEach(b=>b.onclick=()=>{const t=today(),d={W:1,F:4,M:14}[b.dataset.lv];S.setCard(id,{l:b.dataset.lv,n:addDays(t,d),t,i:S.card(id).i||t,r:S.card(id).r||0});go()});
    const nt=el.querySelector('textarea');if(nt)nt.onchange=()=>S.setCard(id,{m:nt.value.trim()||null});
    const ed=el.querySelector('[data-edit]');if(ed)ed.onclick=()=>{st.edit=id;st.tab='add';go()};
  });
}
function lib1(c){
  const l=lvl(c.id),open=st.lib.open===c.id,e=S.card(c.id);
  return `<div class="fcard" data-id="${esc(c.id)}"><div class="fh"><div><div class="cat">${esc(SUBJ_NAMES[c.subj]||c.subj)} · ${esc(c.tname)}</div><h3>${esc(c.name)}</h3></div>${pill(l)}</div>
  ${open?`<div class="fb">${body2(c)}<textarea class="input mynote" rows="2" placeholder="Your note…">${esc(e.m||'')}</textarea>
    <div class="frow" style="margin-top:10px"><button class="btn sm ghost" data-lv="W">Weak · 1d</button><button class="btn sm ghost" data-lv="F">Familiar · 4d</button><button class="btn sm good" data-lv="M">Mastered · 14d</button>${c.custom&&SH.admin()?'<button class="btn sm ghost" data-edit>Edit</button>':''}</div></div>`:''}</div>`;
}

/* ---------- progress ---------- */
function progress(){
  const cs=all();
  const bar=(m,f,w,n)=>`<div class="bar"><i class="m" style="width:${n?m/n*100:0}%"></i><i class="f" style="width:${n?f/n*100:0}%"></i><i class="w" style="width:${n?w/n*100:0}%"></i></div>`;
  const agg=list=>{let m=0,f=0,w=0;list.forEach(c=>{const l=lvl(c.id);if(l==='M')m++;else if(l==='F')f++;else if(l==='W')w++});return{m,f,w,n:list.length}};
  const subs=CODES.map(code=>[code,agg(cs.filter(c=>c.subj===code))]).filter(x=>x[1].n);
  const tps=topicList('all').map(([k,name,subj])=>[k,name,agg(cs.filter(c=>c.tk===k))]);
  const weak=tps.filter(x=>x[2].w+x[2].f>0).sort((a,b)=>b[2].w-a[2].w||b[2].f-a[2].f).slice(0,5);
  const sh=!!S.settings().share;
  shell(`<div class="panel"><h3 class="ph">By subject</h3>${subs.map(([c,a])=>`<div class="prow"><div class="pt"><b>${esc(SUBJ_NAMES[c])}</b><span>${a.m} / ${a.n} mastered</span></div>${bar(a.m,a.f,a.w,a.n)}</div>`).join('')}
   <p class="legend"><i class="m"></i>Mastered <i class="f"></i>Familiar <i class="w"></i>Weak</p></div>
   ${weak.length?`<div class="panel" style="margin-top:14px"><h3 class="ph">Needs work</h3>${weak.map(([k,n,a])=>`<div class="prow wk"><div class="pt"><b>${esc(n)}</b><span>${a.w} weak · ${a.f} familiar</span></div><button class="btn sm ghost" data-tp="${esc(k)}">Study</button></div>`).join('')}</div>`:''}
   <div class="panel" style="margin-top:14px"><h3 class="ph">By topic</h3>${tps.map(([k,n,a])=>`<div class="prow"><div class="pt"><b>${esc(n)}</b><span>${a.m} / ${a.n}</span></div>${bar(a.m,a.f,a.w,a.n)}</div>`).join('')}</div>
   <div class="panel" style="margin-top:14px"><h3 class="ph">Class board</h3><label class="chk"><input type="checkbox" id="sh" ${sh?'checked':''}> Show my progress on the class board (totals only)</label><div id="bd" style="margin-top:12px"></div></div>
   <div class="panel" style="margin-top:14px"><h3 class="ph">Backup</h3><div class="frow"><button class="btn ghost sm" id="bj">Download backup</button><button class="btn ghost sm" id="bc">Download CSV</button><label class="btn ghost sm" style="cursor:pointer">Restore<input type="file" id="bi" accept=".json,application/json" hidden></label><button class="btn ghost sm" id="br" style="color:var(--bad)">Reset my progress</button></div></div>`);
  document.querySelectorAll('[data-tp]').forEach(b=>b.onclick=()=>{const k=b.dataset.tp;const c=cs.find(x=>x.tk===k);st.subj=c.subj;st.topic=k;st.tab='today';st.q=null;st.cur=null;go()});
  const $=id=>document.getElementById(id);
  $('sh').onchange=async e=>{S.setSettings({share:e.target.checked?1:0});await S.flush();board()};
  if(sh)board();
  $('bj').onclick=()=>download('formula-progress-'+today()+'.json',JSON.stringify(S.doc()),'application/json');
  $('bc').onclick=()=>{const q=v=>'"'+String(v==null?'':v).replace(/"/g,'""')+'"';const rows=[['Subject','Topic','Name','Level','Next review','Last reviewed','Reviews','Note']];
    cs.forEach(c=>{const e=S.card(c.id);rows.push([SUBJ_NAMES[c.subj]||c.subj,c.tname,c.name,LN[lvl(c.id)],e.n||'',e.t||'',e.r||0,e.m||''])});download('formula-progress-'+today()+'.csv','﻿'+rows.map(r=>r.map(q).join(',')).join('\n'),'text/csv')};
  $('bi').onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{try{const d=JSON.parse(r.result);if(!d||typeof d!=='object'||!d.c)throw 0;if(!confirm('Restore this backup? It is merged into your current progress.'))return;S.replaceFrom(d);H.toast('Backup restored');st.q=null;go()}catch(x){H.toast('That file isn’t a valid backup')}};r.readAsText(f)};
  $('br').onclick=()=>{if(confirm('Reset ALL your formula progress? This can’t be undone.')){S.resetAll();st.q=null;H.toast('Progress reset');go()}};
}
function download(name,text,type){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)}
async function board(){
  const el=document.getElementById('bd');if(!el||!S.settings().share){if(el)el.innerHTML='';return}
  el.innerHTML='<p class="sync">Loading…</p>';
  const s=H.session(),r=await H.api('board',{username:s.u,token:s.t}),e2=document.getElementById('bd');if(!e2||st.tab!=='progress')return;
  if(!r.ok){e2.innerHTML='<p class="sync">Couldn’t load the board.</p>';return}
  const rows=(r.rows||[]).sort((a,b)=>b.mastered-a.mastered||b.familiar-a.familiar);
  e2.innerHTML=rows.map((x,i)=>`<div class="brow ${x.u===s.u?'me':''}"><span class="rk">${i+1}</span><b>${esc(x.u)}</b><span class="bs">${x.mastered} mastered · ${x.familiar} familiar · ${x.weak} weak</span></div>`).join('')||'<p class="sync">No one has shared yet.</p>';
}

/* ---------- add / edit shared formulas (owner only; everyone sees them) ---------- */
function add(){
  if(!SH.admin()){shell(`<div class="empty"><h3 class="serif" style="font-size:20px">Only the site owner adds formulas</h3><p class="sub" style="margin:8px auto 0">Formulas the owner adds appear here for everyone, in the Library and in Today’s review.</p></div>`);return}
  const id=st.edit,x=id?SH.list().find(i=>i.id===id):null;
  shell(`<form class="panel" id="af"><h3 class="ph">${x?'Edit formula':'Add a formula for everyone'}</h3>
   <div class="frow"><div class="field" style="flex:1;min-width:160px"><label>Subject</label><select class="input" id="as">${opts(CODES.map(c=>[c,SUBJ_NAMES[c]]),x?x.s:'Other')}</select></div>
   <div class="field" style="flex:1;min-width:160px"><label>Topic</label><input class="input" id="at" value="${esc(x?x.t:'')}" placeholder="e.g. Heat transfer" list="tl" required><datalist id="tl">${topicList('all').map(t=>`<option value="${esc(t[1])}">`).join('')}</datalist></div></div>
   <div class="field"><label>Formula name (front of the card)</label><input class="input" id="an" value="${esc(x?x.nm:'')}" placeholder="e.g. Fourier’s law" required></div>
   <div class="field"><label>Formula (LaTeX)</label><textarea class="input" id="ae" rows="2" placeholder="q = -kA\\frac{dT}{dx}" required>${esc(x?x.e:'')}</textarea><div class="tprev" id="pv"></div></div>
   <div class="field"><label>Variables / constants (optional)</label><textarea class="input" id="av" rows="2" placeholder="q = heat rate, k = conductivity…">${esc(x?x.v:'')}</textarea></div>
   <div class="field"><label>Notes (optional)</label><textarea class="input" id="aa" rows="2">${esc(x?x.a:'')}</textarea></div>
   <div class="frow"><button class="btn acc" id="sv">${x?'Save changes':'Add formula'}</button>${x?'<button type="button" class="btn ghost" id="dl" style="color:var(--bad)">Delete</button><button type="button" class="btn ghost" id="cn">Cancel</button>':''}</div></form>
   <p class="sub" style="font-size:13px;margin-top:12px">Tip: write fractions as <code>\\frac{a}{b}</code>, powers as <code>x^2</code>, subscripts as <code>P_1</code>, Greek as <code>\\rho</code>. You can edit or delete a formula later from the Library.</p>`);
  const $=id=>document.getElementById(id),g=i=>$(i).value.trim();
  const prev=()=>{const pv=$('pv');pv.dataset.tex=g('ae');pv.className='tprev tex';if(!g('ae')){pv.textContent='';return}tex()};
  $('ae').oninput=prev;prev();
  $('af').onsubmit=async e=>{
    e.preventDefault();const b=$('sv');b.disabled=true;b.textContent='Saving…';
    const r=await SH.save({id:id||undefined,s:g('as'),t:g('at'),nm:g('an'),e:g('ae'),v:g('av'),a:g('aa')});
    if(!r.ok){b.disabled=false;b.textContent=x?'Save changes':'Add formula';return H.toast(r.error==='forbidden'?'Only the owner can add formulas':'Couldn’t save — check your connection')}
    if(!id){const t=today();S.setCard(r.item.id,{n:t,i:t,l:'W',r:0})}
    H.toast(id?'Saved':'Added for everyone');st.edit=null;st.q=null;st.tab='library';st.lib.q=g('an');st.lib.subj='all';st.lib.topic='all';st.lib.lv='all';go();
  };
  if(x){$('cn').onclick=()=>{st.edit=null;st.tab='library';go()};
    $('dl').onclick=async()=>{if(!confirm('Delete this formula for everyone?'))return;const r=await SH.del(id);if(!r.ok)return H.toast('Couldn’t delete');H.toast('Deleted');st.edit=null;st.q=null;st.tab='library';go()}}
}

/* lightbox */
const lb=document.getElementById('lb');
document.addEventListener('click',e=>{if(e.target.classList&&e.target.classList.contains('fi')&&e.target.src){lb.querySelector('img').src=e.target.src;lb.classList.remove('hidden')}else if(lb.contains(e.target)||e.target===lb)lb.classList.add('hidden')});
document.addEventListener('keydown',e=>{if(e.key==='Escape')lb.classList.add('hidden')});

S.load();go();
Promise.all([S.pull(),SH.load()]).then(([a,b])=>{if((a||b)&&!st.flip&&st.tab!=='add'&&!document.activeElement.matches('input,textarea,select')){st.q=null;st.cur=null;go()}});
})();
