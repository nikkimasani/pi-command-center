(()=>{
  'use strict';
  const app=document.querySelector('#app');
  if(!app||!window.PI_LAB)return;
  const D=window.PI_LAB;
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const stateKey='pi-lab-wizard-v25';
  let W={units:{},quiz:{}};
  try{W={...W,...JSON.parse(localStorage.getItem(stateKey)||'{}')}}catch{}
  const save=()=>localStorage.setItem(stateKey,JSON.stringify(W));

  const currentCourse=()=>{
    const title=app.querySelector('.course-banner .eyebrow')?.textContent?.trim();
    return D.courses.find(c=>c.title===title);
  };
  const currentLessonIndex=()=>{
    const text=app.querySelector('.lesson-meta span')?.textContent||'';
    const match=text.match(/LESSON\s+(\d+)/i);
    return match?Math.max(0,Number(match[1])-1):0;
  };
  const lessonKey=(c,i)=>`${c.id}:${i}`;
  const buildUnits=l=>[
    ...(l.actions||[]).map((a,i)=>({type:'action',index:i,title:a[0],detail:a[1]})),
    ...(l.commands||[]).map((x,i)=>({type:'command',index:i,title:x[0],command:x[1],expected:x[2]})),
    {type:'verify',title:'Check the result',detail:l.success||'Confirm the expected result before continuing.'}
  ];
  const totalSteps=c=>c.lessons.reduce((sum,l)=>sum+buildUnits(l).length,0);
  const stepsBefore=(c,i)=>c.lessons.slice(0,i).reduce((sum,l)=>sum+buildUnits(l).length,0);
  const getUnitIndex=(c,i,l)=>{
    const k=lessonKey(c,i),max=buildUnits(l).length-1;
    const value=Math.max(0,Math.min(Number(W.units[k]||0),max));
    W.units[k]=value;
    return value;
  };

  const photoMarkup=l=>{
    if(l.kind!=='photo'||!l.image)return '';
    return `<figure class="lab-wizard-photo"><img src="${esc(l.image)}" alt="${esc(l.alt||'Step reference photo')}"><figcaption>${esc(l.caption||'Use this image with the instruction below.')}</figcaption></figure>`;
  };

  const helpMarkup=(l,c)=>{
    const safety=c.safety||[];
    const trouble=l.troubleshoot||[];
    if(!safety.length&&!trouble.length)return '';
    let inside='';
    if(safety.length){
      inside+='<p class="lab-wizard-help-title">Safety reminders</p><ul>';
      inside+=safety.map(x=>`<li>${esc(x)}</li>`).join('');
      inside+='</ul>';
    }
    if(trouble.length){
      inside+='<p class="lab-wizard-help-title">Try this</p>';
      inside+=trouble.map(x=>`<details class="lab-wizard-problem"><summary>${esc(x[0])}</summary><p>${esc(x[1])}</p></details>`).join('');
    }
    return `<details class="lab-wizard-help"><summary>Something not working?</summary><div>${inside}</div></details>`;
  };

  const quickCheckMarkup=(l,c,i)=>{
    if(!l.check)return '';
    const k=lessonKey(c,i);
    const picked=W.quiz[k];
    const answered=Number.isInteger(picked);
    const correct=picked===l.check.answer;
    const answers=l.check.options.map((option,n)=>{
      let cls='';
      if(answered){
        if(n===l.check.answer)cls='is-right';
        else if(n===picked)cls='is-wrong';
      }
      return `<button data-wizard-quiz="${n}" class="${cls}" ${answered?'disabled':''}>${esc(option)}</button>`;
    }).join('');
    const footer=answered
      ? `<p class="lab-wizard-quiz-feedback">${correct?'Nice! ':''}${esc(l.check.why)}</p>`
      : '<p class="lab-wizard-quiz-note">Just for fun. Skip it anytime. It never blocks the build.</p>';
    return `<details class="lab-wizard-quiz"><summary>✨ Quick check <span>optional</span></summary><div><p>${esc(l.check.q)}</p>${answers}${footer}</div></details>`;
  };

  const unitMarkup=u=>{
    if(u.type==='action'){
      return `<div class="lab-wizard-now"><span>DO THIS NOW</span><h2>${esc(u.title)}</h2><p>${esc(u.detail)}</p></div>`;
    }
    if(u.type==='command'){
      return `<div class="lab-wizard-now"><span>IN TERMINAL</span><h2>${esc(u.title)}</h2></div><div class="lab-wizard-command"><pre>${esc(u.command)}</pre><button data-wizard-copy>Copy command</button></div><div class="lab-wizard-expected"><b>Then look for:</b><p>${esc(u.expected)}</p></div>`;
    }
    return `<div class="lab-wizard-now lab-wizard-verify"><span>CHECK BEFORE CONTINUING</span><h2>${esc(u.detail)}</h2><p>If you see this result, tap <b>Next step</b>. If not, open “Something not working?” below.</p></div>`;
  };

  const renderWizard=()=>{
    const c=currentCourse();
    const layout=app.querySelector('.learning-layout');
    if(!c||!layout)return;
    const lessonIndex=currentLessonIndex();
    const l=c.lessons?.[lessonIndex];
    if(!l)return;

    const k=lessonKey(c,lessonIndex);
    const list=buildUnits(l);
    const idx=getUnitIndex(c,lessonIndex,l);
    const u=list[idx];
    let host=app.querySelector('.lab-wizard');
    if(!host){
      host=document.createElement('section');
      host.className='lab-wizard';
      layout.insertAdjacentElement('beforebegin',host);
    }
    layout.classList.add('lab-wizard-old');

    const overall=stepsBefore(c,lessonIndex)+idx+1;
    const total=totalSteps(c);
    const pct=Math.round((overall/total)*100);
    const startNote=c.id==='mirror'&&overall===1
      ? '<div class="lab-wizard-start"><b>This is where you start.</b> Keep the Raspberry Pi unplugged. Do not put anything in the frame yet.</div>'
      : '';

    host.innerHTML=`
      <div class="lab-wizard-top"><button data-wizard-labs>← All Labs</button><span>${esc(c.title)}</span></div>
      <header class="lab-wizard-head">
        <p class="lab-wizard-kicker">BUILD STEP ${overall} OF ${total}</p>
        <h1>${esc(l.title)}</h1>
        <p class="lab-wizard-stage">Stage ${lessonIndex+1} of ${c.lessons.length} · ${esc(l.time||'')}</p>
        ${startNote}
      </header>
      <div class="lab-wizard-progress">
        <div class="lab-wizard-progress-row"><span>${pct}% through the build</span><span>Step ${overall}/${total}</span></div>
        <div class="lab-wizard-track"><span style="width:${pct}%"></span></div>
      </div>
      <article class="lab-wizard-card">
        ${photoMarkup(l)}
        <div class="lab-wizard-body">
          ${unitMarkup(u)}
          ${u.type==='verify'?quickCheckMarkup(l,c,lessonIndex):''}
          ${helpMarkup(l,c)}
          <div class="lab-wizard-actions">
            <button class="lab-wizard-prev" data-wizard-prev ${overall===1?'disabled':''}>← Back</button>
            <button class="lab-wizard-next" data-wizard-next>${overall===total?'Finish build ✓':'Next step →'}</button>
          </div>
          <p class="lab-wizard-next-hint">No quiz required. Tap Next step when you are ready.</p>
        </div>
      </article>`;

    host.querySelector('[data-wizard-labs]')?.addEventListener('click',()=>app.querySelector('[data-view="labs"]')?.click());
    host.querySelector('[data-wizard-copy]')?.addEventListener('click',async e=>{
      await navigator.clipboard.writeText(u.command);
      e.currentTarget.textContent='Copied ✓';
    });
    host.querySelectorAll('[data-wizard-quiz]').forEach(button=>button.addEventListener('click',()=>{
      W.quiz[k]=Number(button.dataset.wizardQuiz);
      save();
      renderWizard();
    }));
    host.querySelector('[data-wizard-prev]')?.addEventListener('click',()=>{
      if(idx>0){
        W.units[k]=idx-1;save();renderWizard();window.scrollTo(0,0);return;
      }
      if(lessonIndex>0){
        const prev=c.lessons[lessonIndex-1];
        W.units[lessonKey(c,lessonIndex-1)]=buildUnits(prev).length-1;
        save();
        layout.querySelector(`[data-lesson="${lessonIndex-1}"]`)?.click();
      }
    });
    host.querySelector('[data-wizard-next]')?.addEventListener('click',()=>{
      if(idx<list.length-1){
        W.units[k]=idx+1;save();renderWizard();window.scrollTo(0,0);return;
      }
      if(lessonIndex<c.lessons.length-1){
        W.units[k]=idx;save();
        layout.querySelector(`[data-lesson="${lessonIndex+1}"]`)?.click();
        return;
      }
      host.innerHTML=`<section class="lab-wizard-finished"><p>✓ BUILD COMPLETE</p><h1>${esc(c.title)}</h1><p>You reached the end of the guided build. Quick checks were optional and did not control progress.</p><button data-wizard-labs>Back to Labs</button></section>`;
      host.querySelector('[data-wizard-labs]')?.addEventListener('click',()=>app.querySelector('[data-view="labs"]')?.click());
      window.scrollTo(0,0);
    });
  };

  let queued=false;
  const schedule=()=>{
    if(queued)return;
    queued=true;
    requestAnimationFrame(()=>{queued=false;renderWizard()});
  };
  new MutationObserver(schedule).observe(app,{childList:true,subtree:true});
  schedule();
})();
