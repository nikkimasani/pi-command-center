/* Pi Lab v31 — accurate step diagrams, drawn from each step's own text.
   PI_STEP_VIZ(step) → HTML (or '' when no diagram would be accurate). */
(()=>{
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const fig=(kind,body,cap)=>`<figure class="deck-visual is-viz viz-${kind}">${body}<figcaption>${esc(cap)}</figcaption></figure>`;

/* ---------- Raspberry Pi 5 board, top view ---------- */
const PORTS={
 usbc:{x:52,y:300,w:44,h:30,label:'USB-C power',side:'b'},
 hdmi0:{x:118,y:304,w:34,h:24,label:'micro-HDMI 0',side:'b'},
 hdmi1:{x:166,y:304,w:34,h:24,label:'micro-HDMI 1',side:'b'},
 csi:{x:222,y:286,w:70,h:16,label:'CAM/DISP ribbon connectors',side:'b'},
 eth:{x:446,y:40,w:44,h:66,label:'Ethernet',side:'r'},
 usb3:{x:446,y:118,w:44,h:70,label:'USB 3 (blue)',side:'r'},
 usb2:{x:446,y:200,w:44,h:70,label:'USB 2 (black)',side:'r'},
 gpio:{x:70,y:22,w:300,h:30,label:'40-pin GPIO header',side:'t'},
 sd:{x:6,y:140,w:26,h:60,label:'microSD slot (underneath)',side:'l'},
 btn:{x:26,y:266,w:18,h:18,label:'Power button',side:'b'},
 fan:{x:340,y:66,w:60,h:34,label:'Fan connector',side:'t'}
};
function board(hi){const many=hi.length>3;
 const p=k=>{const o=PORTS[k],on=hi.includes(k);return `<rect x="${o.x}" y="${o.y}" width="${o.w}" height="${o.h}" rx="4" class="${on?'hot':'port'}"/>`};
 let pins='';for(let i=0;i<20;i++){pins+=`<circle cx="${80+i*14.6}" cy="30" r="3.2" class="pin"/><circle cx="${80+i*14.6}" cy="44" r="3.2" class="pin"/>`}
 const labels=many?hi.map((k,ix)=>{const o=PORTS[k];return `<circle cx="${o.x+o.w/2}" cy="${o.y+o.h/2}" r="11" class="num"/><text x="${o.x+o.w/2}" y="${o.y+o.h/2+4}" text-anchor="middle" class="numt">${ix+1}</text>`}).join(''):hi.map((k,ix)=>{const o=PORTS[k];const cx=o.x+o.w/2,cy=o.y+o.h/2;
   const tx=o.side==='r'?380:o.side==='l'?44:cx,ty=o.side==='b'?262-ix*26:o.side==='t'?90+ix*22:cy+ix*0;
   const anchor=o.side==='r'?'end':o.side==='l'?'start':'middle';
   return `<line x1="${cx}" y1="${cy}" x2="${tx}" y2="${ty}" class="lead"/><text x="${tx}" y="${o.side==='b'?ty-8:o.side==='t'?ty+14:ty+4}" text-anchor="${anchor}" class="lbl">${esc(o.label)}</text>`}).join('');
 return `<svg viewBox="0 0 500 340" role="img" aria-label="Raspberry Pi 5 with ${esc(hi.map(k=>PORTS[k].label).join(', '))} highlighted">
  <rect x="20" y="12" width="420" height="300" rx="18" class="pcb"/>
  <circle cx="44" cy="36" r="7" class="hole"/><circle cx="416" cy="36" r="7" class="hole"/><circle cx="44" cy="288" r="7" class="hole"/><circle cx="416" cy="288" r="7" class="hole"/>
  <rect x="190" y="120" width="86" height="86" rx="8" class="chip"/><text x="233" y="168" text-anchor="middle" class="chiplbl">BCM2712</text>
  <rect x="300" y="132" width="56" height="62" rx="6" class="chip2"/><text x="328" y="168" text-anchor="middle" class="chiplbl">RAM</text>
  ${Object.keys(PORTS).map(p).join('')}${pins}${labels}
 </svg>${many?`<ol class="bb-legend board-legend">${hi.map(k=>`<li>${esc(PORTS[k].label)}</li>`).join('')}</ol>`:''}`;
}

/* ---------- 40-pin GPIO header ---------- */
const PIN=['3V3','5V','GPIO2','5V','GPIO3','GND','GPIO4','GPIO14','GND','GPIO15','GPIO17','GPIO18','GPIO27','GND','GPIO22','GPIO23','3V3','GPIO24','GPIO10','GND','GPIO9','GPIO25','GPIO11','GPIO8','GND','GPIO7','GPIO0','GPIO1','GPIO5','GND','GPIO6','GPIO12','GPIO13','GND','GPIO19','GPIO16','GPIO26','GPIO20','GND','GPIO21'];
function header(sel){ // sel: {pinNumber: note}
 let s='';const W=34,top=40;
 for(let n=1;n<=40;n++){const col=(n-1)%2,row=Math.floor((n-1)/2);const x=col?262:218,y=top+row*W*0.62;const on=sel[n]!=null;
  const name=PIN[n-1],cls=on?'hot':/GND/.test(name)?'gnd':/V$/.test(name)?'pwr':'gp';
  s+=`<circle cx="${x}" cy="${y}" r="8" class="h-${cls}"/><text x="${x}" y="${y+3.5}" text-anchor="middle" class="pn">${n}</text>`;
  if(on){const left=!col;s+=`<text x="${left?196:284}" y="${y+4}" text-anchor="${left?'end':'start'}" class="pinlbl">${esc(name)}${sel[n]&&sel[n]!==name?' · '+esc(sel[n]):''}</text>`}
 }
 const h=top+20*W*0.62;
 return `<svg viewBox="0 0 480 ${h+10}" role="img" aria-label="GPIO pins ${esc(Object.keys(sel).join(', '))} highlighted">
  <rect x="200" y="22" width="80" height="${h-14}" rx="8" class="hdr"/><text x="240" y="16" text-anchor="middle" class="note">Pin 1: square pad, inner row, at the end farthest from the USB ports</text>${s}</svg>`;
}

/* ---------- Raspberry Pi Imager wizard ---------- */
const short=v=>{v=String(v).split(/[,;]/)[0].trim();return v.length>44?v.slice(0,42)+'…':v};
const STAGES=['Device','OS','Storage','Customisation','Writing'];
function imager(rows,active){
 const side=STAGES.map(st=>`<li class="${st===active?'on':rows[st]?'done':''}">${st}</li>`).join('');
 const main=active==='Writing'?`<div class="im-prog"><span>Writing…</span><i><b></b></i><span>Then: Verifying…</span></div><p class="im-warn">Don’t remove the card until it says finished.</p>`:active==='Customisation'
   ? ['Hostname','Localisation','User','Wi-Fi','Remote access'].map(k=>`<div class="im-row stack ${rows[k]?'sel':''}"><b>${k}</b><span>${esc(short(rows[k]||''))}</span></div>`).join('')
   : `<div class="im-row sel"><b>${esc(short(rows[active]||'Choose'))}</b><span>Selected</span></div><div class="im-row ghost"></div><div class="im-row ghost"></div>`;
 return `<div class="im-win" role="img" aria-label="Raspberry Pi Imager, ${esc(active)} screen"><div class="im-bar"><i></i><i></i><i></i><span>Raspberry Pi Imager</span></div><div class="im-body"><ul class="im-side">${side}</ul><div class="im-main"><p class="im-h">${esc(active)}</p>${main}${active==='Writing'?'':'<div class="im-next">Next</div>'}</div></div></div>`;
}
function parseImager(text){
 const rows={};let last=null;
 const grab=(re,key)=>{const m=text.match(re);if(m){rows[key]=m[1].replace(/\s*→.*$/,'').replace(/[.”"]+$/,'').trim();last=key}};
 grab(/Device:\s*([^.\n]+)/i,'Device');grab(/\bOS:\s*([^\n]+?)(?:→|\.|$)/i,'OS');grab(/Storage:\s*([^\n]+?)(?:→|$)/i,'Storage');
 grab(/Hostname:\s*([^.\n]+)/i,'Hostname');grab(/Localisation:\s*([^\n]+?)(?:\.|$)/i,'Localisation');grab(/User:\s*([^\n]+?)(?:\.|$)/i,'User');grab(/Wi-?Fi:\s*([^\n]+?)(?:\.|$)/i,'Wi-Fi');grab(/Remote access:\s*([^\n]+?)(?:Click|$)/i,'Remote access');
 let m;
 for(m of text.matchAll(/In (?:Imager’s |the )?(Device|OS|Storage) step,? click ([^.]+)/gi)){rows[m[1]]=m[2].trim();last=m[1]}
 for(m of text.matchAll(/In (Hostname|Localisation|User|Wi-?Fi|Remote access),? ([^.]+)/gi)){const k=/wi/i.test(m[1])?'Wi-Fi':m[1];rows[k]=m[2].trim();last=k}
 let active=null;
 if(/erase and write|Writing|Verifying|click Write/i.test(text))active='Writing';
 else if(rows.Hostname||rows.User||rows['Wi-Fi']||rows['Remote access']||rows.Localisation)active='Customisation';
 else if(last&&STAGES.includes(last))active=last;
 else if(/Device step|choose your device/i.test(text))active='Device';
 return active?{rows,active}:null;
}

/* ---------- Breadboard ---------- */
function breadboard(cols,title){
 const N=30,x0=34,dx=14.4,ks=Object.keys(cols).map(Number);
 let g='';for(let c=1;c<=N;c++){const x=x0+(c-1)*dx,on=cols[c]!=null;
  for(let r=0;r<5;r++){g+=`<rect x="${x-3}" y="${70+r*14-3}" width="6" height="6" rx="1.5" class="${on?'bb-hot':'bb-h'}"/>`;g+=`<rect x="${x-3}" y="${170+r*14-3}" width="6" height="6" rx="1.5" class="bb-h"/>`}
  if(c%5===0||on)g+=`<text x="${x}" y="58" text-anchor="middle" class="${on?'bb-n on':'bb-n'}">${c}</text>`;
  if(on)g+=`<rect x="${x-6}" y="62" width="12" height="70" rx="5" class="bb-col"/>`;}
 const lbl='';const h=246;
 return `<svg viewBox="0 0 480 ${h}" role="img" aria-label="Breadboard, columns ${ks.join(', ')} highlighted"><rect x="14" y="40" width="452" height="196" rx="10" class="bb"/><rect x="14" y="146" width="452" height="10" class="bb-gap"/>${g}<text x="22" y="74" class="bb-r">a</text><text x="22" y="130" class="bb-r">e</text></svg><ul class="bb-legend">${ks.sort((a,b)=>a-b).map(c=>`<li><b>Column ${c}</b>${esc(cols[c]||'')}</li>`).join('')}</ul>`;
}
/* ---------- App / web page mock ---------- */
function uimock(app,url,fields,buttons){
 const f=fields.map(x=>{const m=String(x).match(/^([^:]{2,40}):\s*(.+)$/);return m?`<label class="ui-f"><span>${esc(m[1])}</span><i class="v">${esc(m[2])}</i></label>`:`<label class="ui-f"><span>${esc(x)}</span><i></i></label>`}).join('');
 const b=buttons.map((x,i)=>`<span class="ui-b ${i===buttons.length-1?'hot':''}">${esc(x)}</span>`).join('');
 return `<div class="ui-win" role="img" aria-label="${esc(app)} screen, click ${esc(buttons[buttons.length-1]||'')}"><div class="ui-bar"><i></i><i></i><i></i>${url?`<span class="ui-url">${esc(url)}</span>`:`<span>${esc(app)}</span>`}</div><div class="ui-body"><p class="ui-app">${esc(app)}</p>${f}<div class="ui-btns">${b}</div></div></div>`;
}
/* ---------- Game controller ---------- */
function pad(hi,notes){
 const on=k=>hi.includes(k)?'hot':'pb';
 const lbl=Object.entries(notes||{}).map(([k,v],i)=>`<li><b>${esc(k)}</b>${esc(v)}</li>`).join('');
 return `<svg viewBox="0 0 480 250" role="img" aria-label="Game controller, highlighted: ${esc(hi.join(', '))}">
  <rect x="70" y="18" width="90" height="22" rx="10" class="${on('L')}"/><text x="115" y="34" text-anchor="middle" class="pt">L</text>
  <rect x="320" y="18" width="90" height="22" rx="10" class="${on('R')}"/><text x="365" y="34" text-anchor="middle" class="pt">R</text>
  <path d="M90 50 h300 a70 70 0 0 1 70 70 v20 a60 60 0 0 1 -105 40 l-25 -30 h-140 l-25 30 a60 60 0 0 1 -105 -40 v-20 a70 70 0 0 1 70 -70z" class="padbody"/>
  <g class="${on('D-pad')}"><rect x="100" y="98" width="26" height="74" rx="5"/><rect x="76" y="122" width="74" height="26" rx="5"/></g>
  <rect x="196" y="122" width="34" height="14" rx="7" class="${on('Select')}"/><text x="213" y="156" text-anchor="middle" class="pl">Select</text>
  <rect x="250" y="122" width="34" height="14" rx="7" class="${on('Start')}"/><text x="267" y="156" text-anchor="middle" class="pl">Start</text>
  <circle cx="370" cy="98" r="15" class="${on('X')}"/><text x="370" y="103" text-anchor="middle" class="pt">X</text>
  <circle cx="340" cy="128" r="15" class="${on('Y')}"/><text x="340" y="133" text-anchor="middle" class="pt">Y</text>
  <circle cx="400" cy="128" r="15" class="${on('A')}"/><text x="400" y="133" text-anchor="middle" class="pt">A</text>
  <circle cx="370" cy="158" r="15" class="${on('B')}"/><text x="370" y="163" text-anchor="middle" class="pt">B</text>
 </svg>${lbl?`<ul class="bb-legend">${lbl}</ul>`:''}`;
}
/* ---------- Flow, layers, keys ---------- */
const flow=items=>`<div class="fl" role="img" aria-label="${esc(items.join(' then '))}">${items.map((x,i)=>`<span class="fl-box ${i===items.length-1?'last':''}">${esc(x)}</span>`).join('<span class="fl-arrow" aria-hidden="true">→</span>')}</div>`;
const stack=(items,ends)=>`<div class="st" role="img" aria-label="Layers in order: ${esc(items.join(', '))}">${ends?`<p class="st-h">${esc(ends[0])}</p>`:''}${items.map((x,i)=>`<div class="st-l st-${i%5}"><b>${i+1}</b>${esc(x)}</div>`).join('')}${ends?`<p class="st-h">${esc(ends[1])}</p>`:''}</div>`;
const keys=items=>`<div class="ky" role="img" aria-label="Keys">${items.map(([k,d])=>`<div class="ky-r"><kbd>${esc(k)}</kbd><span>${esc(d)}</span></div>`).join('')}</div>`;
/* ---------- Terminal ---------- */
function terminal(cmds){
 const lines=cmds.slice(0,3).map(([label,cmd,exp])=>{
   const multi=/\n/.test(cmd);const shown=multi?cmd.split('\n').slice(0,4).join('\n')+(cmd.split('\n').length>4?'\n…':''):cmd;
   return multi?`<div class="t-file"><span>${esc(label)}</span><pre>${esc(shown)}</pre></div>`
     :`<div class="t-line"><span class="t-ps">${/>>>/.test(label)?'&gt;&gt;&gt;':'pi@raspberrypi:~ $'}</span> <span class="t-cmd">${esc(shown)}</span></div><div class="t-out">${esc(exp||'')}</div>`;
 }).join('');
 return `<div class="t-win" role="img" aria-label="What your terminal should show"><div class="t-bar"><i></i><i></i><i></i><span>Terminal</span></div><div class="t-body">${lines}<div class="t-line"><span class="t-ps">pi@raspberrypi:~ $</span> <span class="t-cur"></span></div></div></div>`;
}

/* ---------- Click path ---------- */
function clickpath(path){
 return `<div class="cp" role="img" aria-label="${esc(path.join(' then '))}">${path.map((p,i)=>`<span class="cp-chip ${i===path.length-1?'last':''}">${esc(p)}</span>`).join('<span class="cp-arrow" aria-hidden="true">›</span>')}</div>`;
}

/* ---------- choose the right diagram ---------- */
window.PI_STEP_VIZ=function(s,key){
 if(!s||s.type!=='action')return '';
 const sp=key&&(window.PI_STEP_VIZ_SPEC||{})[key];
 if(sp){const c=sp.cap||'';
  if(sp.none)return '';
  if(sp.board)return fig('board',board(sp.board),c||'Raspberry Pi 5');
  if(sp.imager)return fig('imager',imager(sp.imager.rows||{},sp.imager.active),c||`Raspberry Pi Imager — ${sp.imager.active} screen`);
  if(sp.pins)return fig('pins',header(sp.pins),c||'GPIO header — use the highlighted pins');
  if(sp.bb)return fig('bb',breadboard(sp.bb),c||'Breadboard');
  if(sp.ui)return fig('ui',uimock(sp.ui.app,sp.ui.url||'',sp.ui.fields||[],sp.ui.buttons||[]),c||'Simplified view — look for the highlighted part');
  if(sp.flow)return fig('flow',flow(sp.flow),c||'What happens, in order');
  if(sp.stack)return fig('stack',stack(sp.stack,sp.ends),c||'How the layers stack');
  if(sp.pad)return fig('pad',pad(sp.pad,sp.notes),c||'Controller');
  if(sp.keys)return fig('keys',keys(sp.keys),c||'Keys to remember');
  if(sp.term)return fig('term',terminal(sp.term),c||'What your terminal should show');
  if(sp.path)return fig('path',clickpath(sp.path),c||'Where to click');}
 const reviewed=!key||(window.PI_STEP_VIZ_REVIEWED||[]).includes(key.split(':')[0]);
 const subs=(s.steps||[]).join('\n'),head=`${s.title}\n${s.detail}`,all=`${head}\n${subs}`,cmds=s.cmds||[];
 // 1. Imager screens
 if(/Imager/i.test(all)||/\b(Device|Storage|Hostname|Remote access):/i.test(subs)){const im=parseImager(subs||all);if(im)return fig('imager',imager(im.rows,im.active),`Raspberry Pi Imager — ${im.active} screen`)}
 // 1b. Breadboard columns
 if(/breadboard|column\s*\d/i.test(all)&&!cmds.length){const cols={};const V=['long leg','short leg','resistor','button','jumper wire','wire','GND','ground','GPIO\\d+','LED'];
  for(const sent of all.split(/[.\n]/)){for(const clause0 of sent.split(/,|;|\band\b/)){let clause=clause0;for(const m of clause.replace(/columns?\s*(\d{1,2})\s*[–-]\s*(\d{1,2})/gi,(x,a,b)=>Array.from({length:+b-+a+1},(_,j)=>'column '+(+a+j)).join(' ')).matchAll(/column\s*(\d{1,2})/gi)){const n=+m[1];if(n<1||n>30)continue;
    const pick=c=>{const f=[];for(const v of V){const r=c.match(new RegExp('\\b('+v+')\\b','i'));if(r&&!f.some(x=>x.toLowerCase().includes(r[1].toLowerCase())))f.push(r[1])}return f};if(!pick(clause).length)clause=sent;const found=[];for(const v of V){const r=clause.match(new RegExp('\\b('+v+')\\b','i'));if(r&&!found.some(f=>f.toLowerCase().includes(r[1].toLowerCase())))found.push(r[1])}
    if(found.includes('long leg')||found.includes('short leg'))found.splice(found.indexOf('LED'),found.includes('LED')?1:0);
    const lab=found.map(f=>/leg/.test(f)?'LED '+f+(f==='long leg'?' (+)':' (−)'):f).join(' + ');
    cols[n]=cols[n]?(lab&&!cols[n].includes(lab)?cols[n]+' + '+lab:cols[n]):lab}}}
  if(Object.keys(cols).length){let extra='';const ps={};for(const m of all.matchAll(/pin\s*(\d{1,2})\s*\(([^)]+)\)/gi)){const n=+m[1];if(n>=1&&n<=40)ps[n]=m[2]}
   if(Object.keys(ps).length)extra=fig('pins',header(ps),'Pi GPIO header — the highlighted pins for this step');
   return fig('bb',breadboard(cols),'Breadboard — the highlighted columns for this step')+extra;}}
 // 2. GPIO pins
 const sel={};
 for(const m of all.matchAll(/(?:physical\s+)?pin\s*(\d{1,2})\b/gi)){const n=+m[1];if(n>=1&&n<=40)sel[n]=sel[n]||''}
 for(const m of all.matchAll(/GPIO\s?(\d{1,2})\s*\((?:physical\s+)?pin\s*(\d{1,2})\)/gi)){sel[+m[2]]=''}
 if(Object.keys(sel).length&&!cmds.length)return fig('pins',header(sel),'GPIO header — use the highlighted pins');
 // 3. Pi 5 ports (physical steps only)
 if(reviewed&&!cmds.length){const hi=[];const t=head+'\n'+(s.steps||[]).filter(x=>/plug|connect|insert|attach|remove|unplug|disconnect|push|slide|seat|mount/i.test(x)).join('\n');
  if(/micro-?HDMI|HDMI/i.test(t))hi.push('hdmi0');
  if(/USB-?C (power|cable|supply|port)|power supply|plug in power|power cable|27\s?W/i.test(t))hi.push('usbc');
  if(/microSD|SD card/i.test(head)&&!/computer|card reader|laptop/i.test(head))hi.push('sd');
  if(/Ethernet|network cable/i.test(t))hi.push('eth');
  if(/\b(keyboard|mouse|USB drive|USB stick|USB port|USB camera)\b|plug in the controller|connect the controller/i.test(t))hi.push('usb3');
  if(/ribbon|DSI|CSI|camera module|display connector/i.test(t))hi.push('csi');
  if(/\b(GPIO header|jumper wires?|header pins)\b/i.test(t)&&!Object.keys(sel).length)hi.push('gpio');
  if(/power button/i.test(t))hi.push('btn');
  if(/\b(fan|active cooler)\b/i.test(t))hi.push('fan');
  const u=[...new Set(hi)].slice(0,3);
  if(u.length)return fig('board',board(u),'Raspberry Pi 5 — highlighted: '+u.map(k=>PORTS[k].label).join(', '));
 }
 if(Object.keys(sel).length)return fig('pins',header(sel),'GPIO header — use the highlighted pins');
 // 4. Terminal
 if(cmds.length)return fig('term',terminal(cmds),'What your terminal should show');
 // 4b. App / web page with the exact button
 if(reviewed){const url=(all.match(/\b((?:[a-z0-9-]+\.)+(?:com|org|io|net|local)(?::\d+)?(?:\/[\w\/-]*)?)/i)||[])[1];
  const btns=[...subs.matchAll(/\b(?:[Cc]lick|[Tt]ap|[Pp]ress) (?:the )?(?:“([^”]+)”|"([^"]+)"|((?:\+ )?[A-Z][\w’']*(?: [A-Za-z][\w’']*){0,3}))/g)].map(m=>(m[1]||m[2]||m[3]).replace(/\s+(on|in|at|to|and|then|for|from)\b.*$/,'').trim()).filter(b=>!/^(Next|OK)$/.test(b)||true);
  const fm=subs.match(/Enter (?:your )?([^.]+)/i);const fields=fm?fm[1].split(/,\s*|\s+and\s+/).map(x=>x.replace(/^(and|or)\s+/i,'').replace(/^(a|an|the|your)\s+/i,'').replace(/\s+(you|that|which)\b.*$/,'').trim()).filter(Boolean).slice(0,4):[];
  const appM=all.match(/\b(Home Assistant|OpenAI|MagicMirror|Pi-hole|Raspberry Pi Connect|RetroPie|EmulationStation|Chromium|File Manager|Raspberry Pi Configuration)\b/);
  if(btns.length||(url&&fields.length)||(url&&/go to|open|browser/i.test(subs))){const LAB={'home-assistant':'Home Assistant','ai-terminal':'OpenAI platform',mirror:'Raspberry Pi desktop','photo-frame':'Raspberry Pi desktop','desk-info':'Raspberry Pi desktop',foundation:'Raspberry Pi desktop'};const app=appM?appM[1]:url?url.split('/')[0]:(LAB[(key||'').split(':')[0]]||'App');
   return fig('ui',uimock(app,url&&!/raspberrypi\.local|example/.test(url)?url:url||'',fields,[...new Set(btns)].slice(-3)),'Simplified view — look for the highlighted button');}}
 // 5. Click path ("Settings → Limits → …")
 const pm=subs.match(/([A-Z][^.\n→]{1,28}(?:\s*→\s*[^.\n→]{1,32}){1,4})/);
 if(pm&&reviewed){const path=pm[1].split('→').map(x=>x.trim().replace(/^(Open|Click|Go to|Choose|Select)\s+/i,'').split(/\s+(?:and|to|then)\s+/)[0].replace(/\s*\(.*$/,'')).filter(Boolean);if(path.length>=2)return fig('path',clickpath(path),'Where to click')}
 return '';
};
})();
