/* Pi Lab v31 — helper for the detailed lab rewrites.
 * PI_DETAIL(courseId, {materials, safety, lessons:[phase…]}) replaces each phase by index.
 * phase = {t:title, time, g:goal, a:[[title, summary, [sub-steps], [[label, command, expected]…]]…],
 *          s:success, q:[question, [correctOption, wrong, wrong], why], fix:[[problem, fix]…], links}
 * Commands live on the step that uses them; lesson.commands is rebuilt from them for print. */
(()=>{
const D=window.PI_LAB;if(!D)return;
window.PI_DETAIL=(id,spec)=>{
  const c=D.courses.find(x=>x.id===id);if(!c)return;
  if(spec.materials)c.materials=spec.materials;
  if(spec.safety)c.safety=spec.safety;
  (spec.lessons||[]).forEach((p,i)=>{
    const l=c.lessons[i];if(!p||!l)return;
    const actions=p.a.map(x=>[x[0],x[1],x[2]||[],x[3]||[]]);
    let check=l.check;
    if(p.q){const opts=p.q[1].slice(),shift=i%opts.length,rot=opts.slice(shift).concat(opts.slice(0,shift));check={q:p.q[0],options:rot,answer:rot.indexOf(opts[0]),why:p.q[2]}}
    Object.assign(l,{title:p.t||l.title,time:p.time||l.time,goal:p.g||l.goal,actions,
      commands:actions.flatMap(a=>a[3]),success:p.s||l.success,check,troubleshoot:p.fix||l.troubleshoot||[]});
    if(p.links)l.links=p.links;
  });
  if(spec.exact&&spec.lessons)c.lessons.length=Math.min(c.lessons.length,spec.lessons.length);
};
})();
