/* Renders a subject hub page from window.HUB_DATA[<body data-subject>] */
(function(){
const H=Hub,esc=H.esc,key=document.body.dataset.subject,D=(window.HUB_DATA||{})[key];
if(!H.requireAuth())return;
const app=document.getElementById('app');
document.title=key+' — '+(H.C.SITE_NAME||'Review Hub');
const label={quiz:'Quiz',pdf:'PDF',doc:'Word',link:'Link'};
const cta={quiz:'Start →',pdf:'Open PDF →',doc:'Download →',link:'Open →'};
function render(q){
  q=(q||'').toLowerCase();
  const fs=H.stats(key);
  const secs=D.sections.map(sec=>{
    const items=sec.items.filter(i=>!q||(i.title+' '+(i.desc||'')).toLowerCase().includes(q));
    if(q&&!items.length)return '';
    return `<div class="sec-title"><h2>${esc(sec.title)}</h2><span class="sync">${sec.items.length}</span></div>`+
    (items.length?`<div class="grid">${items.map(i=>{const t=i.type||'link';const ext=(t==='pdf'||t==='doc'||t==='link')?' target="_blank" rel="noopener"':'';const dl=t==='doc'?' download':'';
      return `<a class="card" href="${esc(i.href)}"${ext}${dl}><span class="tag ${t}">${label[t]||'Link'}</span><h3>${esc(i.title)}</h3>${i.desc?`<p>${esc(i.desc)}</p>`:''}<div class="meta"><span></span><span>${cta[t]||'Open →'}</span></div></a>`}).join('')}</div>`
      :`<div class="empty">Nothing here yet.<br>Add items in <b>data/hub-data.js</b> under “${esc(sec.title)}”.</div>`);
  }).join('');
  document.getElementById('list').innerHTML=secs||'<div class="empty">No resources match your search.</div>';
  document.getElementById('fbar').innerHTML=fs.n?`<a class="card dark" href="formulas.html?site=${key}" style="flex-direction:row;align-items:center;justify-content:space-between;gap:16px"><div><div class="num">${key} FORMULAS</div><h3 style="margin-top:4px">${fs.m} of ${fs.n} memorized</h3></div><div style="flex:1;max-width:240px"><div class="bar" style="background:rgba(255,255,255,.18)"><i class="m" style="width:${fs.pm}%"></i><i class="l" style="width:${fs.pl}%"></i></div></div><span style="font-weight:700;font-size:13px;white-space:nowrap">Practice →</span></a>`:'';
}
if(!D){document.getElementById('app').innerHTML='<div class="wrap"><p>Unknown subject.</p></div>';return}
app.innerHTML=H.header()+`<a class="back" href="index.html">← All subjects</a>
  <h1 class="hero">${esc(D.name)}${D.full?`<br><span style="font-size:.5em;letter-spacing:-.4px;color:var(--mute)">${esc(D.full)}</span>`:''}</h1>
  <p class="sub" style="margin-bottom:18px">${esc(D.blurb||'')}</p>
  <div class="tools"><input class="input search" id="q" type="search" placeholder="Search ${esc(key)} resources…"></div>
  <div id="fbar" style="margin-bottom:6px"></div><div id="list"></div>`;
H.bindHeader();render();
document.getElementById('q').oninput=e=>render(e.target.value);
H.Prog.load();Promise.all([H.Prog.pull(),H.Shared.load()]).then(r=>{if(r[0]||r[1])render(document.getElementById("q").value)});
})();
