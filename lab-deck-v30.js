/* Pi Lab v30 — step deck + rails.
 * Replaces the long-scroll phase view (lab-phase-v26.js) with a swipeable,
 * one-step-per-card deck, and turns the Labs grid into horizontal rails.
 * Progress still flows through lab-v20.js's hidden layout so completion,
 * the dashboard, and the Progress page all stay in sync. */
(()=>{
'use strict';
const app=document.querySelector('#app');if(!app||!window.PI_LAB)return;
const D=window.PI_LAB;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const reduce=()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Deck position + quiz picks. Same key as v26 so returning builders resume in place.
const KEY='pi-lab-phase-v26';
let S={step:{},quiz:{}};try{S={...S,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch{}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};
const record=()=>{try{return JSON.parse(localStorage.getItem('pi-lab-v21')||'{}')}catch{return{}}};
const k=(c,i)=>`${c.id}:${i}`;
const isDone=(c,i,r=record())=>!!(r.checks?.[k(c,i)]?.every(Boolean)&&c.lessons[i].check&&r.answers?.[k(c,i)]===c.lessons[i].check.answer);
const doneCount=(c,r=record())=>c.lessons.filter((_,i)=>isDone(c,i,r)).length;
const cover=c=>c.cover||c.lessons.find(l=>l.image)?.image||'';
const course=id=>D.courses.find(c=>c.id===id);

/* ---------- steps ---------- */
const stop=['with','that','this','your','from','into','only','before','after','completed','required'];
const tokens=m=>String(m).toLowerCase().replace(/[^a-z0-9 ]/g,' ').split(/\s+/).filter(x=>x.length>3&&!stop.includes(x));
const materialsFor=(c,l,i)=>{const all=c.materials||[];if(i===0)return all;const hay=[l.title,l.goal,l.success,...(l.actions||[]).flat(),...(l.commands||[]).flat()].join(' ').toLowerCase();const hit=all.filter(m=>tokens(m).some(t=>hay.includes(t)));return hit.length?hit:all};
const steps=(c,l,i)=>{
  const mats=materialsFor(c,l,i);
  let no=0;
  const out=[
    {type:'overview'},
    ...(mats.length?[{type:'materials',materials:mats}]:[]),
    ...(l.actions||[]).map((a,ai)=>({type:'action',ai,title:a[0],detail:a[1],steps:Array.isArray(a[2])?a[2]:[],cmds:Array.isArray(a[3])?a[3]:[]})),
    ...(l.commands||[]).filter(x=>!(l.actions||[]).some(a=>Array.isArray(a[3])&&a[3].some(y=>y[1]===x[1]))).map(x=>({type:'command',title:x[0],command:x[1],expected:x[2]})),
    {type:'finish'}
  ];
  out.forEach(x=>{if(x.type!=='overview')x.no=++no});
  out.total=no;
  return out;
};

/* ---------- navigation through the v20 engine ---------- */
const layout=()=>app.querySelector('.learning-layout');
const go=view=>app.querySelector(`header [data-view="${view}"]`)?.click();
function openLab(id,lesson=0){
  go('labs');
  if(!app.querySelector(`.card [data-open="${CSS.escape(id)}"]`))app.querySelector('[data-filter="All"]')?.click();
  app.querySelector(`.card [data-open="${CSS.escape(id)}"]`)?.click();
  if(lesson)app.querySelector(`.learning-layout [data-lesson="${lesson}"]`)?.click();
  window.scrollTo(0,0);
}
const currentCourse=()=>{const t=app.querySelector('.course-banner .eyebrow')?.textContent?.trim();return D.courses.find(c=>c.title===t)};
const lessonIndex=()=>{const m=(app.querySelector('.lesson-meta span')?.textContent||'').match(/LESSON\s+(\d+)/i);return m?Math.max(0,+m[1]-1):0};

/* ---------- small pieces ---------- */
const trace=(c,active,r,cls='')=>{
  const n=c.lessons.length,fill=n>1?(active/(n-1))*100:100;
  return `<div class="trace ${cls}" style="--n:${n};--f:${fill/100}"><div class="trace-rail"><i class="trace-fill"></i>${c.lessons.map((l,i)=>`<button class="pad ${isDone(c,i,r)?'done':''} ${i===active?'active':''}" style="--i:${i}" data-pad="${i}" aria-label="Phase ${i+1}: ${esc(l.title)}${isDone(c,i,r)?' (verified)':''}" ${i===active?'aria-current="step"':''}><span>${isDone(c,i,r)?'':i+1}</span></button>`).join('')}</div></div>`;
};
const miniTrace=(c,r)=>`<div class="mini-trace" aria-hidden="true">${c.lessons.map((_,i)=>`<i class="${isDone(c,i,r)?'on':''}"></i>`).join('')}</div>`;

/* ---------- the deck ---------- */
function visualFor(l){
  if(l.kind==='photo'&&l.image)return `<figure class="deck-visual"><img src="${esc(l.image)}" alt="${esc(l.alt||'')}" loading="lazy"><figcaption>${esc(l.caption||'')}</figcaption></figure>`;
  const d=realMap();
  return d?`<div class="deck-visual is-map">${d.outerHTML}</div>`:'';
}
function quizMarkup(c,l,i){
  if(!l.check)return '';
  const r=record(),stored=r.answers?.[k(c,i)],locked=stored!==undefined;
  const picked=locked?stored:S.quiz[k(c,i)],answered=Number.isInteger(picked),right=answered&&picked===l.check.answer;
  return `<div class="quiz ${right?'is-right':''}" data-quiz-box><p class="card-kicker">Quick check</p><p class="quiz-q">${esc(l.check.q)}</p><div class="quiz-options">${l.check.options.map((o,n)=>{
    const state=answered?(n===picked?(right?'right':'wrong'):(right&&n===l.check.answer?'right':'')):'';
    return `<button class="${state}" data-quiz="${n}" ${locked||right?'disabled':''}>${esc(o)}</button>`}).join('')}</div>${answered?`<p class="quiz-why">${right?'':'Not quite. '}${esc(l.check.why)}</p>`:''}</div>`;
}
function explainer(n){
  // The workspace layer writes a plain-language "What this does" line for each command in the hidden layout.
  return layout()?.querySelectorAll('main .commands .command')[n]?.querySelector('.command-explainer')?.textContent?.replace(/^What this does:\s*/,'')||'';
}
const realMap=()=>{const d=layout()?.querySelector('main .diagram');return d&&d.querySelector('strong')?.textContent.trim()!=='Step diagram'?d:null};
function walkthrough(l){
  // Step-map lessons: show the phase walkthrough on every card, not just the first.
  if(l.kind==='photo'&&l.image)return '';
  const d=realMap();
  return d?`<div class="deck-visual is-map is-inline">${d.outerHTML}</div>`:'';
}
// Each step shows a diagram drawn from its own text (lab-step-viz-v31.js).
// The phase photo appears once, on the overview card.
let stepViz='';
function photoStrip(){return stepViz}
function card(s,n,list,c,l,i){
  stepViz=window.PI_STEP_VIZ?window.PI_STEP_VIZ(s,`${c.id}:${i}:${s.ai}`):'';
  const head=label=>`<p class="card-kicker">${label}</p>`,of=`Step ${s.no} of ${list.total}`;
  let inner='';
  if(s.type==='overview'){
    const links=(l.links||c.links||[]).slice(0,4);
    const cv=(window.PI_COVER_VIZ||{})[`${c.id}:${i}`],ca=cv!=null&&l.actions&&l.actions[cv],cover=ca&&window.PI_STEP_VIZ?window.PI_STEP_VIZ({type:'action',title:ca[0],detail:ca[1],steps:ca[2]||[],cmds:ca[3]||[]},`${c.id}:${i}:${cv}`):'';
    inner=`${cover||visualFor(l)}<div class="card-body">${head(l.time?`About ${esc(l.time)}`:'Overview')}<p class="card-lede">${esc(l.goal||'')}</p>${c.id==='mirror'&&i===0?'<p class="card-warn">Keep the Pi unplugged, and don’t assemble anything into the frame yet.</p>':''}<h3 class="card-sub">In this phase</h3><ol class="roadmap">${list.slice(1).map((x,m)=>`<li><button data-goto="${m+1}"><b>${x.no}</b><span>${esc(x.type==='materials'?'Gather your materials':x.type==='finish'?'Check your result':x.title)}</span></button></li>`).join('')}</ol>${links.length?`<h3 class="card-sub">Official sources</h3><div class="card-links">${links.map(x=>`<a href="${esc(x[1])}" target="_blank" rel="noopener">${esc(x[0])}</a>`).join('')}</div>`:''}</div>`;
  }
  else if(s.type==='materials')inner=`<div class="card-body">${head(of)}<h2>Gather your materials</h2><p class="card-copy-text">Get everything below within reach before you begin this phase.</p><ul class="parts">${s.materials.map(m=>`<li>${esc(m)}</li>`).join('')}</ul></div>${photoStrip(l)}`;
  else if(s.type==='action')inner=`<div class="card-body">${head(of)}<h2>${esc(s.title)}</h2><p class="card-copy-text">${esc(s.detail)}</p>${s.steps.length?`<ol class="substeps">${s.steps.map(x=>`<li>${esc(x)}</li>`).join('')}</ol>`:''}${s.cmds.map(x=>`<div class="inline-cmd"><p class="inline-cmd-label">${esc(x[0])}</p><div class="cmd"><pre>${esc(x[1])}</pre><button data-copy-text="${esc(x[1])}">Copy</button></div><p class="expect"><b>Then look for</b>${esc(x[2])}</p></div>`).join('')}${walkthrough(l)}</div>${photoStrip(l)}`;
  else if(s.type==='command'){const ci=list.filter(x=>x.type==='command').indexOf(s),why=explainer(ci);inner=`<div class="card-body">${head(`${of} · in Terminal`)}<h2>${esc(s.title)}</h2><div class="cmd"><pre>${esc(s.command)}</pre><button data-copy="${n}">Copy</button></div>${why?`<p class="card-why"><b>What this does</b>${esc(why)}</p>`:''}<p class="expect"><b>Then look for</b>${esc(s.expected)}</p>${walkthrough(l)}</div>${photoStrip(l)}`}
  else inner=`<div class="card-body">${head(`${of} · check your result`)}<h2>${esc(l.success||'Confirm the expected result before continuing.')}</h2><p class="card-copy-text">If you see this, you're ready to move on.</p>${(l.troubleshoot||[]).length?`<div class="fixes"><p class="card-kicker">If it didn't work</p>${l.troubleshoot.map(x=>`<details><summary>${esc(x[0])}</summary><p>${esc(x[1])}</p></details>`).join('')}</div>`:''}${quizMarkup(c,l,i)}</div>`;
  return `<article class="step-card is-${s.type}" data-card="${n}" aria-roledescription="step" aria-label="${n+1} of ${list.length}">${inner}</article>`;
}
function helpSheet(c,l){
  const t=l.troubleshoot||[],links=l.links||c.links||[];
  return `<dialog class="sheet" data-sheet><div class="sheet-inner"><div class="sheet-grip"></div><div class="sheet-head"><h2>Help for this phase</h2><button data-sheet-close aria-label="Close">Close</button></div>${(c.safety||[]).length?`<h3>Safety</h3><ul>${c.safety.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}${t.length?`<h3>If something goes wrong</h3>${t.map(x=>`<details><summary>${esc(x[0])}</summary><p>${esc(x[1])}</p></details>`).join('')}`:''}${links.length?`<h3>Official sources</h3>${links.map(x=>`<a href="${esc(x[1])}" target="_blank" rel="noopener">${esc(x[0])}</a>`).join('')}`:''}<button class="sheet-print" data-print-lab>Print this lab</button></div></dialog>`;
}

let deckState=null; // {c,i,list,idx}
/* Keep the screen on while a step card is open, so gloves-on work isn't interrupted. */
let wake=null;
async function stayAwake(){try{if(!('wakeLock' in navigator)||document.hidden||wake)return;if(!app.querySelector('.deck-track'))return;wake=await navigator.wakeLock.request('screen');wake.addEventListener('release',()=>{wake=null})}catch{wake=null}}
const letSleep=()=>{if(wake&&!app.querySelector('.deck-track')){wake.release().catch(()=>{});wake=null}};
document.addEventListener('visibilitychange',stayAwake);
new MutationObserver(()=>{letSleep();stayAwake()}).observe(app,{childList:true,subtree:true});
function renderDeck(){
  const c=currentCourse(),lay=layout();if(!c||!lay)return;
  const i=lessonIndex(),l=c.lessons[i];if(!l)return;
  const r=record(),sig=`${c.id}:${i}:${doneCount(c,r)}:${r.answers?.[k(c,i)]}`;
  let host=app.querySelector('.deck');
  if(host&&(host.dataset.sig===sig||host.dataset.sig==='finished'))return;
  // Retire the v26 view if it is still loaded.
  app.querySelector('.phase-app')?.remove();
  lay.classList.add('phase-old');
  const list=steps(c,l,i),idx=Math.max(0,Math.min(+(S.step[k(c,i)]||0),list.length-1));
  const fresh=!host;
  if(!host){host=document.createElement('section');host.className='deck';lay.insertAdjacentElement('beforebegin',host)}
  host.dataset.sig=sig;
  const justDone=sessionStorage.getItem('pi-lab-just-done');sessionStorage.removeItem('pi-lab-just-done');
  host.innerHTML=`
  <div class="deck-top"><button class="deck-back" data-deck-labs>Labs</button><p class="deck-lab">${esc(c.title)}</p><button class="deck-help" data-sheet-open>Help</button></div>
  <div class="deck-phases" role="navigation" aria-label="Phases">${trace(c,i,r,fresh&&!reduce()?'is-drawing':'')}</div>
  <div class="deck-head"><p>Phase ${i+1} of ${c.lessons.length}${isDone(c,i,r)?' · verified':''}</p><h1>${esc(l.title)}</h1></div>
  <div class="deck-track" tabindex="0" aria-label="Steps">${list.map((s,n)=>card(s,n,list,c,l,i)).join('')}</div>
  <div class="deck-controls"><button class="ctl-prev" data-deck-prev>Back</button><div class="dots" aria-hidden="true">${list.map((_,n)=>`<i data-dot="${n}"></i>`).join('')}</div><button class="ctl-next" data-deck-next>Next</button></div>
  ${helpSheet(c,l)}`;
  if(justDone!==null)host.querySelector(`.pad[data-pad="${justDone}"]`)?.classList.add('just-done');
  deckState={c,i,l,list,idx,host};
  const track=host.querySelector('.deck-track');
  requestAnimationFrame(()=>{
    const el=track.children[idx];if(el)track.scrollLeft=el.offsetLeft-(track.clientWidth-el.clientWidth)/2;
    const ph=host.querySelector('.deck-phases'),pa=host.querySelector('.pad.active');if(ph&&pa)ph.scrollLeft=pa.offsetLeft-ph.clientWidth/2+pa.clientWidth/2;
    setActive(idx,true);
  });
  let ticking=false;
  track.addEventListener('scroll',()=>{if(ticking)return;ticking=true;requestAnimationFrame(()=>{ticking=false;const mid=track.scrollLeft+track.clientWidth/2;let best=0,dist=1e9;[...track.children].forEach((el,n)=>{const d=Math.abs(el.offsetLeft+el.clientWidth/2-mid);if(d<dist){dist=d;best=n}});setActive(best)})},{passive:true});
}
function setActive(n,force){
  const st=deckState;if(!st)return;
  if(!force&&n===st.idx)return;
  st.idx=n;S.step[k(st.c,st.i)]=n;save();
  const {host,list,c,i}=st;
  [...host.querySelectorAll('.step-card')].forEach((el,m)=>{el.classList.toggle('is-active',m===n);el.classList.toggle('is-past',m<n)});
  host.querySelectorAll('[data-dot]').forEach((el,m)=>{el.classList.toggle('on',m===n);el.classList.toggle('seen',m<n)});
  host.querySelector('[data-deck-prev]').disabled=n===0&&i===0;
  const next=host.querySelector('[data-deck-next]'),last=n===list.length-1;
  next.textContent=last?(i===c.lessons.length-1?'Finish lab':(isDone(c,i)?'Next phase':'Complete phase')):'Next';
  next.classList.toggle('is-complete',last);
}
function scrollToCard(n){
  const st=deckState;if(!st)return;const track=st.host.querySelector('.deck-track'),el=track.children[n];if(!el)return;
  track.scrollTo({left:el.offsetLeft-(track.clientWidth-el.clientWidth)/2,behavior:reduce()?'auto':'smooth'});
  setActive(n);
}
function gotoLesson(n,atEnd){
  const st=deckState;if(!st)return;const c=st.c,target=c.lessons[n];if(!target)return;
  S.step[k(c,n)]=atEnd?steps(c,target,n).length-1:0;save();
  app.querySelector(`.learning-layout [data-lesson="${n}"]`)?.click();
}
function complete(){
  const st=deckState;if(!st)return;const {c,i,l}=st;
  if(!isDone(c,i)){
    const r=record(),stored=r.answers?.[k(c,i)],picked=S.quiz[k(c,i)];
    if(l.check&&stored===undefined&&picked!==l.check.answer){
      const box=st.host.querySelector('[data-quiz-box]');
      if(box){box.classList.remove('nudge');void box.offsetWidth;box.classList.add('nudge');let msg=box.querySelector('.quiz-need');if(!msg){box.insertAdjacentHTML('beforeend','<p class="quiz-need" role="status">Answer the quick check to log this phase as verified.</p>')}}
      return;
    }
    if(l.check&&stored===undefined)app.querySelector(`.learning-layout [data-answer="${l.check.answer}"]`)?.click();
    let guard=60,box;
    while(guard--&&(box=app.querySelector('.learning-layout [data-check]:not(:checked)')))box.click();
    sessionStorage.setItem('pi-lab-just-done',String(i));
  }
  if(i<c.lessons.length-1){gotoLesson(i+1);window.scrollTo(0,0);return}
  finishLab(c);
}
function finishLab(c){
  const host=app.querySelector('.deck');if(!host)return;
  const r=record(),n=doneCount(c,r);
  host.dataset.sig='finished';
  host.innerHTML=`<div class="deck-top"><button class="deck-back" data-deck-labs>Labs</button><p class="deck-lab">${esc(c.title)}</p><span></span></div><div class="deck-phases" role="navigation" aria-label="Phases">${trace(c,c.lessons.length-1,r,reduce()?'':'is-drawing')}</div><section class="lab-done"><h1>${n===c.lessons.length?'Lab complete':'End of the lab'}</h1><p>${n} of ${c.lessons.length} phases verified.${n<c.lessons.length?' Tap any unlit pad above to finish the rest.':' Your build is logged on the Progress page.'}</p><div class="lab-done-actions"><button class="primary" data-view-go="progress">See my progress</button><button class="secondary" data-deck-labs>Pick another lab</button></div></section>`;
  deckState=null;window.scrollTo(0,0);
}

/* ---------- dashboard ---------- */
function enhanceDashboard(){
  const hero=app.querySelector('main .hero');if(!hero||hero.dataset.v30)return;
  hero.dataset.v30='1';
  const primary=hero.querySelector('[data-open]'),secondary=hero.querySelector('[data-view="labs"]');
  const c=course(primary?.dataset.open);if(!c)return;
  const r=record(),done=doneCount(c,r),started=done>0||Object.keys(S.step).some(x=>x.startsWith(c.id+':')&&S.step[x]>0);
  primary.textContent=started?'Continue lab':'Start lab';
  if(secondary)secondary.textContent='Browse labs';
  hero.className='hero resume';
  hero.innerHTML=`${cover(c)?`<div class="resume-media"><img src="${esc(cover(c))}" alt=""></div>`:''}<div class="resume-copy"><p class="resume-kicker">${started?'Pick up where you left off':'Start here'}</p><h1>${esc(c.title)}</h1><p class="resume-short">${esc(c.short||'')}</p>${miniTrace(c,r)}<p class="resume-meta">${done} of ${c.lessons.length} phases verified</p><div class="resume-actions"></div></div>`;
  const actions=hero.querySelector('.resume-actions');actions.append(primary);if(secondary)actions.append(secondary);
  // A horizontal rail of every lab, so the dashboard doubles as a launcher.
  const labs=D.courses.filter(x=>x.status==='ready'&&x.id!==c.id);
  hero.insertAdjacentHTML('afterend',`<section class="rail-group dash-rail"><div class="rail-head"><h2>All labs</h2><button class="rail-more" data-view-go="labs">See all ${labs.length+1}</button></div><div class="rail">${labs.map(x=>{const d=doneCount(x,r);return `<button class="rail-card" data-lab="${esc(x.id)}">${cover(x)?`<img src="${esc(cover(x))}" alt="" loading="lazy">`:'<span class="rail-noimg"></span>'}<b>${esc(x.title)}</b><small>${x.lessons.length} phases${d?` · ${d} verified`:''}</small>${miniTrace(x,r)}</button>`}).join('')}</div></section>`);
}

/* ---------- labs page ---------- */
function enhanceLabs(){
  const filter=app.querySelector('main .filter-row'),grid=filter&&app.querySelector('main .cards');
  if(!grid||grid.dataset.v30)return;
  grid.dataset.v30='1';grid.classList.add('cards-railed');
  const r=record(),groups=new Map();
  [...grid.querySelectorAll(':scope > .card')].forEach(el=>{
    const id=el.querySelector('[data-open]')?.dataset.open,c=course(id);if(!c)return;
    const btn=el.querySelector('[data-open]');if(btn)btn.textContent=doneCount(c,r)?'Resume lab':'Open lab';
    el.dataset.lab=id;
    if(!el.querySelector('img')&&cover(c))el.insertAdjacentHTML('afterbegin',`<img src="${esc(cover(c))}" alt="" loading="lazy">`);
    el.querySelector('img')?.setAttribute('loading','lazy');
    el.querySelector('.card-icon')?.remove();
    el.querySelector('.card-copy')?.insertAdjacentHTML('beforeend',miniTrace(c,r));
    if(!groups.has(c.level))groups.set(c.level,[]);groups.get(c.level).push(el);
  });
  grid.innerHTML='';
  groups.forEach((cards,level)=>{
    const g=document.createElement('section');g.className='rail-group';
    g.innerHTML=`<div class="rail-head"><h2>${esc(level)}</h2><span>${cards.length} lab${cards.length===1?'':'s'}</span></div><div class="rail"></div>`;
    g.querySelector('.rail').append(...cards);grid.append(g);
  });
}

/* ---------- events ---------- */
app.addEventListener('click',e=>{
  const t=e.target;
  if(t.closest('[data-deck-labs]')){go('labs');window.scrollTo(0,0);return}
  const vg=t.closest('[data-view-go]');if(vg){go(vg.dataset.viewGo);window.scrollTo(0,0);return}
  const rc=t.closest('[data-lab]');
  if(rc&&rc.classList.contains('rail-card')){openLab(rc.dataset.lab);return}
  if(rc&&rc.classList.contains('card')&&!t.closest('button,a,input,label')){rc.querySelector('[data-open]')?.click();return}
  const pad=t.closest('.deck [data-pad]');
  if(pad){const n=+pad.dataset.pad;if(deckState&&n!==deckState.i)gotoLesson(n);else if(!deckState){S.step[k(currentCourse(),n)]=0;save();app.querySelector(`.learning-layout [data-lesson="${n}"]`)?.click()}return}
  const st=deckState;if(!st||!t.closest('.deck'))return;
  if(t.closest('[data-deck-next]')){st.idx<st.list.length-1?scrollToCard(st.idx+1):complete();return}
  if(t.closest('[data-deck-prev]')){st.idx>0?scrollToCard(st.idx-1):st.i>0&&gotoLesson(st.i-1,true);return}
  const dot=t.closest('[data-dot]');if(dot){scrollToCard(+dot.dataset.dot);return}
  const gt=t.closest('[data-goto]');if(gt){scrollToCard(+gt.dataset.goto);return}
  const card=t.closest('.step-card');
  if(card&&!card.classList.contains('is-active')&&!t.closest('button,a,pre')){scrollToCard(+card.dataset.card);return}
  const ct=t.closest('[data-copy-text]');
  if(ct){navigator.clipboard?.writeText(ct.dataset.copyText).then(()=>{ct.textContent='Copied';ct.classList.add('ok');setTimeout(()=>{ct.textContent='Copy';ct.classList.remove('ok')},1400)});return}
  const cp=t.closest('[data-copy]');
  if(cp){const s=st.list[+cp.dataset.copy];navigator.clipboard?.writeText(s.command).then(()=>{cp.textContent='Copied';cp.classList.add('ok');setTimeout(()=>{cp.textContent='Copy';cp.classList.remove('ok')},1400)});return}
  const q=t.closest('[data-quiz]');
  if(q){S.quiz[k(st.c,st.i)]=+q.dataset.quiz;save();const box=st.host.querySelector('[data-quiz-box]');box.outerHTML=quizMarkup(st.c,st.l,st.i);return}
  if(t.closest('[data-sheet-open]')){st.host.querySelector('[data-sheet]')?.showModal();return}
  if(t.closest('[data-sheet-close]')){st.host.querySelector('[data-sheet]')?.close();return}
  if(t.closest('[data-print-lab]')){app.querySelector('[data-print]')?.click();return}
  const sheet=t.closest('[data-sheet]');if(sheet&&t===sheet)sheet.close(); // tap on backdrop
});
document.addEventListener('keydown',e=>{
  const st=deckState;if(!st||!document.contains(st.host)||e.target.closest?.('input,textarea,select,dialog'))return;
  if(e.key==='ArrowRight'){e.preventDefault();st.host.querySelector('[data-deck-next]').click()}
  if(e.key==='ArrowLeft'){e.preventDefault();st.host.querySelector('[data-deck-prev]').click()}
});

/* ---------- lifecycle ---------- */
let queued=false;
const run=()=>{queued=false;
  document.documentElement.classList.add('v30');
  if(deckState&&!document.contains(deckState.host))deckState=null;
  renderDeck();enhanceDashboard();enhanceLabs();
};
new MutationObserver(()=>{if(!queued){queued=true;requestAnimationFrame(run)}}).observe(app,{childList:true,subtree:true});
run();
})();

/* v31.5 steady frame: size the lab area to the space between the top bar and the Back/Next bar,
   and lock each finger drag to one direction so the card never wobbles diagonally. */
(()=>{
  const fit=()=>{
    const h=document.querySelector('header'),c=document.querySelector('.deck-controls');
    const r=document.documentElement.style;
    if(h)r.setProperty('--deck-top',Math.round(h.getBoundingClientRect().bottom)+'px');
    if(c)r.setProperty('--deck-bottom',Math.round(c.getBoundingClientRect().height)+'px');
  };
  new MutationObserver(()=>requestAnimationFrame(fit)).observe(document.body,{childList:true,subtree:true});
  addEventListener('resize',fit);addEventListener('orientationchange',()=>setTimeout(fit,250));
  let sx=0,sy=0,axis=null,track=null,card=null;
  document.addEventListener('touchstart',e=>{
    track=e.target.closest?.('.deck-track');if(!track)return;
    card=e.target.closest('.step-card');const t=e.touches[0];sx=t.clientX;sy=t.clientY;axis=null;
  },{passive:true});
  document.addEventListener('touchmove',e=>{
    if(!track||axis)return;const t=e.touches[0],dx=Math.abs(t.clientX-sx),dy=Math.abs(t.clientY-sy);
    if(dx<8&&dy<8)return;
    axis=dy>dx?'y':'x';
    if(axis==='y')track.classList.add('lock-x');else card?.classList.add('lock-y');
  },{passive:true});
  const end=()=>{track?.classList.remove('lock-x');card?.classList.remove('lock-y');track=card=axis=null};
  document.addEventListener('touchend',end,{passive:true});document.addEventListener('touchcancel',end,{passive:true});
  fit();
})();
