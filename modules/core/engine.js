/* Core Pathways module engine. One engine runs every module in modules/<slug>/.
   Content: ../<slug>/course.js (window.COURSE). Shared content: lib.js (window.PFLX_LIB). Page frame: boot.js.
   Runs inside a Core Pathways node (docs/CONNECTOR_CONTRACT.md) or on its own.
   Test links: ?tier=starter|novice|pro   ?review=1 opens every page. */
(function(){
'use strict';
const C=window.COURSE,LIB=window.PFLX_LIB,ICONS=window.PFLX_ICONS,A=window.PFLX_CORE+'assets/';
const {CL,EM,TECH,NEX,HELM,TUTS}=LIB,VIDS=C.vid?{v1:LIB.VIDS[C.vid]}:{};
const MOD=C.id,KEY='pflx-'+MOD+'-v1',VER='1.0.0';
const QP=new URLSearchParams(location.search);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const plain=s=>String(s).replace(/<[^>]+>/g,'').replace(/&amp;/g,'and').replace(/☰ /g,'');
const I=n=>{if(!ICONS[n])console.warn('missing icon',n);return `<svg class="lucide" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n]||''}</svg>`};
const fresh=()=>({mod:MOD,cur:0,pid:'welcome',done:{},d:{},tier:'',locked:false});
let S=fresh(),linked=false,review=QP.get('review')==='1';
const shell=window.parent!==window&&QP.get('shell')==='1'; /* running inside the sidebar, next to Nexus Studio */
const framed=window.parent!==window&&!(shell&&QP.get('solo')==='1');
let studio={open:false,wide:true};
const openStudio=()=>window.parent.postMessage({v:1,type:'studio_open'},location.origin);
const post=(type,payload)=>{if(framed||shell)try{window.parent.postMessage({v:1,type,payload},'*')}catch(e){}};
const D=(k,v)=>v===undefined?S.d[k]:(S.d[k]=v,save());
const task=(txt,ok)=>`<div class="task ${ok?'ok':''}" id="task" role="status">${I(ok?'circle-check':'target')}<span>${ok?'Done! Tap Next.':txt}</span></div>`;
const tapCard=(id,ic,front,back,open)=>`<button class="tap ${open?'open':''}" data-r="${id}" aria-expanded="${!!open}"><span class="ic">${I(ic)}</span><span class="big">${front}</span><span class="hint">Tap to open</span><span class="hid">${back}</span></button>`;
function reveal(pid,ids,el){el.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{b.classList.toggle('open');b.setAttribute('aria-expanded',b.classList.contains('open'));const g=D(pid)||[];if(!g.includes(b.dataset.r)){g.push(b.dataset.r);D(pid,g)}if(ids.every(i=>(D(pid)||[]).includes(i)))finishLive(pid)})}
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
/* same order every time for one module, so a page does not jump when it redraws */
const seeded=(a,k)=>{let h=2166136261;for(const c of MOD+k)h=Math.imul(h^c.charCodeAt(0),16777619)>>>0;a=a.slice();for(let i=a.length-1;i>0;i--){h=Math.imul(h^(h>>>13),1274126177)>>>0;const j=h%(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
/* ---------- levels ---------- */
const LV={
starter:{n:'Starter',ic:'sprout',d:'I am new to this.',t:'About 2 hours',sp:1,logs:2,tests:2,k:0},
novice:{n:'Novice',ic:'flame',d:'I know a little.',t:'About 2 hours',sp:2,logs:2,tests:2,k:1},
pro:{n:'Pro',ic:'crown',d:'I have made this before.',t:'About 90 minutes',sp:2,logs:1,tests:1,k:2}};
const L=()=>LV[S.tier]||LV.novice;
const isS=()=>S.tier==='starter';
const num=()=>C.n?C.n[L().k]:'';
const fill=t=>String(t).replace(/\{n\}/g,num());
const Cap=s=>s[0].toUpperCase()+s.slice(1);
const kick=(ic,t)=>`<div class="kick">${I(ic)}${t}</div>`;
const v=k=>esc(D(k)||'');
/* A course can name its own program (course.js: own). Then it teaches and finishes there, and Nexus Studio never shows. */
const OWN=C.own||null,TOOL=OWN?OWN.map(o=>o.n).join(' and '):'Nexus Studio';
const ownN=o=>o.n.replace(/^the /,'The '); /* “The Wood Shop” at the start of a line */
const ownBtn=o=>!o.url?'':`<a class="btn pri" href="${o.url}" target="_blank" rel="noopener" style="text-decoration:none">${I('external-link')}${o.btn}</a>`;
const nexBtn=()=>OWN?`<span class="chips">${OWN.map(ownBtn).join('')}</span>`:shell?`<span data-nxs>${nexIn()}</span>`:`<a class="btn pri" href="${NEX}" target="_blank" rel="noopener" style="text-decoration:none">${I('external-link')}Open Nexus Studio</a>`;
const nexIn=()=>studio.open&&studio.wide?`<span class="chip nxon">${I('circle-check')}Nexus Studio is open</span>`:`<button class="btn pri" data-nxo>${I('panel-left-open')}${studio.open?'Go to':'Open'} Nexus Studio</button>`;
/* a page of short writing boxes. Next opens when every box has a few words. */
function fieldsPage(id,defs){return defs.map(f=>`<label class="l" for="f_${f.k}">${f.l}</label>${f.rows?`<textarea id="f_${f.k}" data-f="${f.k}" rows="${f.rows}" maxlength="600" placeholder="${esc(f.ph||'')}">${v(f.k)}</textarea>`:`<input type="text" id="f_${f.k}" data-f="${f.k}" maxlength="160" autocomplete="off" placeholder="${esc(f.ph||'')}" value="${v(f.k)}">`}${f.pick?`<div class="picks">${f.pick.map(o=>`<button class="pick" data-fill="${f.k}">${esc(o)}</button>`).join('')}</div>`:''}`).join('')}
function mountFields(el,id,keys,after){const chk=()=>{after&&after();if(keys.every(k=>(D(k)||'').trim().length>2))finishLive(id)};
 el.querySelectorAll('[data-f]').forEach(i=>i.oninput=()=>{D(i.dataset.f,i.value);chk()});
 el.querySelectorAll('[data-fill]').forEach(b=>b.onclick=()=>{const i=el.querySelector('[data-f="'+b.dataset.fill+'"]');i.value=b.textContent;D(b.dataset.fill,i.value);chk()});chk()}
/* tap-to-tick list */
const ticks=(id,arr)=>{const g=D(id)||[];return arr.map((t,i)=>`<button class="check" data-k="${i}" aria-pressed="${g.includes(i)}" style="margin-bottom:10px"><span class="box">${g.includes(i)?I('check'):''}</span><span class="ct"><span class="stepn">${i+1}</span> ${t}</span></button>`).join('')};
function mountTicks(el,id,n){el.querySelectorAll('[data-k]').forEach(b=>{const i=+b.dataset.k;const draw=()=>{const on=(D(id)||[]).includes(i);b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);b.querySelector('.box').innerHTML=on?I('check'):''};draw();
 b.onclick=()=>{let g=D(id)||[];g=g.includes(i)?g.filter(x=>x!==i):g.concat(i);D(id,g);draw();if(g.length>=n)finishLive(id)}});if((D(id)||[]).length>=n)finishLive(id)}
/* right-answer games */
function mountAsk(el,id,n){el.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{if(b.dataset.o===b.dataset.a){const a=D(id)||{};a[b.dataset.q]=1;D(id,a);const y=scrollY;if(Object.keys(a).length>=n)finish(id);else render();scrollTo(0,y)}else{b.classList.remove('wrong');void b.offsetWidth;b.classList.add('wrong')}})}

const self=!!C.self;
const isMe=()=>self||D('client')==='me';
const cname=()=>{const c=D('client');return isMe()?(D('name')||'Me'):c==='own'?(D('ownname')||'My client'):c&&CL[c]?CL[c][0]:'My client'};
const who=()=>isMe()?'you':cname(),needs=()=>isMe()?'I need':cname()+' needs';
const allIdeas=()=>(D('sprints')||[]).flatMap(s=>s.i);
const best=()=>D('best')||D('line')||'My best idea';

/* ---------- Nexus Studio steps for this module: open, build, save ---------- */
const TAB={'3d':['world','3D &amp; Games'],design:['design','Design'],art:['art','Art'],sound:['sound','Sound'],video:['video','Video'],pre:['plan','Pre-Production'],post:['post','Post-Production']};
const NX=OWN?C.nx:[[TAB[C.tab][0],'Open Nexus Studio','Your studio for this module.',['Tap <b>Open Nexus Studio</b>.','Sign in with your brand name or email, and your PIN.',`Tap <b>${TAB[C.tab][1]}</b> at the top.`]]].concat(C.nx.map(x=>typeof x==='string'?LIB.R[x]:x),[LIB.SAVE[C.save]]);
const UP=(C.up||[]).map(x=>typeof x==='string'?LIB.R[x]:x); /* Level up lessons: newer tools. Novice does them. Starter and Pro may skip them. */
const SIG=C.sig||[]; /* Signature badges: [name, how to get it]. Nothing shows until a course has one. */
const sigBox=()=>SIG.length?`<div class="card" style="margin-top:16px"><b>${I('award')} Signature ${SIG.length>1?'badges':'badge'}</b>${SIG.map(b=>`<p style="margin:8px 0 0"><b>${b[0]}</b><br>${b[1]}</p>`).join('')}</div>`:'';
const zoomFig=(shot,al)=>`<figure class="shot"><button class="zoom" data-z="${shot}" aria-label="Make the picture bigger: ${esc(al)}"><img src="${A}n_${shot}.jpg" alt="Nexus Studio: ${esc(al)}" loading="lazy">${I('zoom-in')}</button>`;

/* own program: a small map of its window shows where to look. Code comes with a Copy button. */
const mapFig=x=>{const o=OWN[x[5]||0],on=[].concat(x[0]||[]);return `<figure class="shot">${on.length?`<div class="wmap" role="img" aria-label="${esc(ownN(o))}${o.place?'':' window'}. Look here: ${on.map(k=>o.map[2][k]).join(', ')}" style="grid-template-columns:${o.map[0]};grid-template-areas:${o.map[1].replace(/"/g,"'")}">${Object.keys(o.map[2]).map(k=>`<span class="${on.includes(k)?'on':''}" style="grid-area:${k}">${o.map[2][k]}</span>`).join('')}</div><figcaption>${o.place?`Go to the bright part of ${o.n}.`:`Look at the bright part of ${/^the /.test(o.n)?'':'the '}${o.n} window.`}</figcaption>`:`<div class="card wneed">${I(C.ic)}<b class="big">${ownN(o)}</b><p>${o.need}</p></div>`}${x[4]?`<div class="codeb"><div><b>${x[4][0]}</b><button class="btn" data-cp>${I('copy')}<span>Copy</span></button></div><pre tabindex="0">${esc(fill(x[4][1]))}</pre></div>`:''}`};
const bindCopy=el=>el.querySelectorAll('[data-cp]').forEach(b=>b.onclick=async()=>{const pre=b.closest('.codeb').querySelector('pre'),l=b.querySelector('span');try{await navigator.clipboard.writeText(pre.textContent);l.textContent='Copied!'}catch(e){const g=document.createRange();g.selectNodeContents(pre);const q=getSelection();q.removeAllRanges();q.addRange(g);l.textContent='Press Ctrl + C'}});
const ownHelp=x=>{const t=OWN[x[5]||0].tut||[];return t.length?`<p class="mut" style="margin:16px 0 6px">Stuck? Watch a video.</p><div class="chips">${t.map(k=>vbtn(k,0)).join('')}</div>`:''};

/* ---------- quiz: 4 from the module, up to 4 made from its key words, then shared ones ---------- */
const PT=C.parts.i,MT=PT.slice(0,C.match||PT.length);
const QZ0=(()=>{const q=C.quiz.map(x=>[x[0],x[1],0]);
 seeded(PT,'q').slice(0,4).forEach(p=>q.push([`Which word means: “${p[2]}”?`,[p[1]].concat(seeded(PT.filter(x=>x!==p),p[1]).slice(0,2).map(x=>x[1])),0]));
 seeded(LIB.QSHARED,'s').forEach(x=>{if(q.length<10)q.push([x[0],x[1],0])});return q.slice(0,10)})();
const CRIT=[['tc1',C.crit[0]],['tc2',C.crit[1]],['tc3',`In my video, I explain my work with my voice.`],['tc4','My work is clear and finished.']];

/* a course or series can have its own background and colors (course.look, from scripts/modules/looks.js) */
const LK=C.look;if(LK){document.body.classList.add('look');for(const k in LK.v)document.documentElement.style.setProperty('--'+k,LK.v[k])}

/* ---------- pages: on = levels that see it, opt = levels where it can be skipped ---------- */
const ALL=[
{id:'welcome',u:0,t:'Welcome',say:`Welcome, creator. This course is ${plain(C.t)}. ${plain(C.lead)} Write your name. Pick your level. Then tap Start.`,
 html(){const lock=S.locked;return `<div style="text-align:center;padding:10px 0 4px"><img src="${A}pflx-emblem.png" alt="Prototype FLX" style="width:clamp(84px,12vw,120px);height:auto;filter:drop-shadow(0 0 12px rgba(var(--fr),.5))">${LK?`<img class="logo2" src="${A}${LK.logo[0]}.webp" alt="${LK.logo[1]}">`:''}<div class="kick" style="justify-content:center;display:flex">${I(C.ic)}${C.pw}</div>
 <h1 class="wt">${C.t}</h1>
 <p class="lead" style="margin:18px auto 22px">${C.lead}</p>
 <div style="max-width:420px;margin:0 auto 20px;text-align:left"><label class="l" for="nm">Your name or brand name</label><input type="text" id="nm" maxlength="40" autocomplete="off"></div>
 <p class="big" style="margin:0 0 10px">${lock?'Your level':'Pick your level'}</p>
 <div class="grid lv">${Object.keys(LV).filter(k=>!lock||k===S.tier).map(k=>`<button class="tap lvb ${S.tier===k?'open':''}" data-lv="${k}" aria-pressed="${S.tier===k}" ${lock?'disabled':''}><span class="ic">${I(LV[k].ic)}</span><span class="big">${LV[k].n}</span><span>${LV[k].d}</span><span class="mut">${LV[k].t}</span></button>`).join('')}</div>
 <p style="margin-top:22px"><button class="btn pri" id="go" style="min-width:200px" ${S.tier?'':'disabled'}>${I('play')}Start</button></p></div>`},
 mount(el){const n=el.querySelector('#nm');n.value=D('name')||'';n.oninput=()=>D('name',n.value);
  el.querySelectorAll('[data-lv]').forEach(b=>b.onclick=()=>{setTier(b.dataset.lv);render()});
  el.querySelector('#go').onclick=()=>{finish('welcome',true);go(1)}}},

{id:'goals',u:0,t:'Your goals',say:'Your three goals. Tap each card. Heads up: there is a final quiz. Ten questions, thirty seconds each. You need seven right. If not, you do the lessons again. Your own work stays saved.',
 html(){const g=D('goals')||[];return `${kick('target','Mission goals')}<h2>What will you make?</h2><p class="lead">Tap each card.</p>${task('Open all 3 cards',done('goals'))}
 <div class="warn" style="max-width:none;margin:0 0 20px">${I('triangle-alert')}<div><b>Heads up! There is a final quiz.</b><br>10 questions · 30 seconds each · you need <b>7 / 10</b>.<br>Under 7? You do the lessons again. Your own work stays saved.</div></div>
 <div class="grid">${tapCard('a','book-open','Learn',`You learn the ${C.parts.n}.`,g.includes('a'))}${tapCard('b',C.ic,'Make',fill(C.make),g.includes('b'))}${tapCard('c','award','Share','Your work sample goes in your portfolio. A host checks it in PFLX.',g.includes('c'))}</div>${sigBox()}`},
 mount(el){reveal('goals',['a','b','c'],el)}},

/* PHASE 1 */
...(self?[]:[{id:'client',u:1,t:'Empathy: pick a client',get say(){return isS()?'Who will your work help? Pick one client from the Nexus Narratives.':'Who will your work help? Pick your own client, pick yourself, or pick a client from the Nexus Narratives.'},
 html(){const c=D('client');return `${kick('heart-handshake','Empathy')}<h2>Who is it for?</h2><p class="lead">${isS()?`Pick one client. Your ${C.noun} will help them.`:'Pick someone you know, yourself, or a client below.'}</p>${task('Pick 1 client',done('client'))}
 ${c==='own'?`<label class="l" for="own">Who is your client?</label><input type="text" id="own" maxlength="60" value="${v('ownname')}" placeholder="My little brother">`:''}
 <div class="cgrid" style="margin-top:16px">${isS()?'':`<button class="ccard own ${c==='own'?'on':''}" data-c="own" aria-pressed="${c==='own'}"><span class="cb">${I('user-plus')}<span class="big">My own client</span><span>A real person, group or business you want to help.</span></span></button>
 <button class="ccard own ${c==='me'?'on':''}" data-c="me" aria-pressed="${c==='me'}"><span class="cb">${I('user')}<span class="big">Me</span><span>Solve your own problem, or tell your own story.</span></span></button>`}${Object.keys(CL).map(k=>{const x=CL[k];return `<button class="ccard ${c===k?'on':''}" data-c="${k}" aria-pressed="${c===k}" style="--ci:url(${A}client-${x[2]}.jpg)"><span class="cb"><span class="big">${x[0]}</span><span class="mut">${x[1]}</span><span>${x[3]}</span></span></button>`}).join('')}</div>`},
 mount(el){el.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{if(D('client')!==b.dataset.c){D('client',b.dataset.c);D('emap',{});delete S.done.emap}const y=scrollY;
   if(b.dataset.c!=='own')finish('client');else{if(!(D('ownname')||'').trim())delete S.done.client;save();render()}scrollTo(0,y);const o=document.getElementById('own');o&&o.focus()});
  const o=el.querySelector('#own');if(o)o.oninput=()=>{D('ownname',o.value);if(o.value.trim().length>1)finishLive('client')}}}]),

{id:'emap',u:1,t:'Empathy Map',get say(){return 'Now make an Empathy Map. What '+(isMe()?'do you':'does your client')+' say, think, do and feel?'},
 html(){const x=CL[D('client')],m=D('emap')||{};
 if(isS()&&x&&!self){const ord=[2,0,3,1];return `${kick('heart','Empathy')}<h2>Read your client</h2><p class="lead">These are clues about ${x[0]}. What does each clue show?</p>${task('Match all 4 clues',done('emap'))}
  ${ord.map(i=>`<div class="q"><p>${x[4][i]}</p><div class="chips">${EM.map((e,j)=>`<button class="chip ${m['c'+i]&&j===i?'right':''}" data-q="c${i}" data-o="${j}" data-a="${i}">${I(e[1])} ${e[2]}</button>`).join('')}</div></div>`).join('')}`}
 return `${kick('heart','Empathy')}<h2>${isMe()?'Know yourself':'Read your client'}</h2><p class="lead">Write one note in each box about ${esc(who())}.</p>${task('Fill in all 4 boxes',done('emap'))}
  ${x?`<details class="more" style="margin:0 0 14px"><summary>${I('search')}Clues about ${x[0]}</summary><ul>${x[4].map(t=>`<li>${t}</li>`).join('')}</ul></details>`:''}
  <div class="grid g2">${EM.map((e,i)=>`<div class="card"><label class="l" style="margin-top:0" for="f_em_${e[0]}">${I(e[1])} ${e[2]}</label><textarea id="f_em_${e[0]}" data-f="em_${e[0]}" rows="2" maxlength="200" placeholder="${isMe()?['What do you say a lot?','What do you think about?','What do you do each day?','How do you feel about it?'][i]:''}">${v('em_'+e[0])}</textarea></div>`).join('')}</div>`},
 mount(el){if(el.querySelector('[data-f]'))mountFields(el,'emap',EM.map(e=>'em_'+e[0]));else mountAsk(el,'emap',4)}},

{id:'define',u:1,t:'Define the problem',get say(){return 'Define the problem. Finish the sentence. What '+(isMe()?'do you':'does your client')+' need, and why?'},
 html(){return `${kick('crosshair','Define')}<h2>${isMe()?'What do you need?':'What do they need?'}</h2><p class="lead">Finish the sentence about ${esc(who())}.</p>${task('Fill in all 3 boxes',done('define'))}
 ${fieldsPage('define',[{k:'need',l:esc(needs())+'…',ph:self?C.need[0]:'people to listen'},{k:'why',l:'because…',ph:self?C.need[1]:'nobody sees the problem yet'},{k:'feel',l:`My ${C.noun} will make people feel…`,ph:'hopeful',pick:isS()?['Hopeful','Brave','Curious','Proud']:null}])}
 <div class="card" style="margin-top:18px;border-color:var(--yel)"><span class="mut">Your problem sentence</span><p class="big" id="pvw" style="margin:4px 0 0"></p></div>`},
 mount(el){const w=()=>el.querySelector('#pvw').textContent=`${needs()} ${D('need')||'…'} because ${D('why')||'…'}`;mountFields(el,'define',['need','why','feel'],w)}},

...(VIDS.v1?[{id:'v1',u:1,opt:'pro',t:'Video: '+VIDS.v1.short,say:'Watch the video. It stops and asks you a question. Answer it to keep watching.',html(){return videoPage('v1',VIDS.v1,'Learn')},mount(el){mountVideoPage(el,'v1')}}]:[]),

{id:'match',u:1,t:'Game: match the words',say:'Memory game. Match each word with its meaning. '+PT.map(p=>p[1]+': '+plain(p[2])+'.').join(' '),
 html(){return `${kick('puzzle','Game')}<h2>${Cap(C.parts.n)}</h2><p class="lead">Turn over 2 cards. Match the word and its meaning.</p>${task(`Find all ${MT.length} pairs`,done('match'))}<div class="mem" id="mem"></div>
 <details class="more"><summary>${I('book-open')}Read the words first</summary><ul>${PT.map(p=>`<li><b>${p[1]}</b>: ${p[2]}</li>`).join('')}</ul></details>${C.credit?`<p class="mut" style="margin-top:14px">${C.credit}</p>`:''}`},
 mount(el){const got=new Set(D('match')||[]);const box=el.querySelector('#mem');let up=[];
  const cards=shuffle(MT.flatMap((e,i)=>[[i,e[1]],[i,e[2]]]));
  box.innerHTML=cards.map((c,i)=>`<button data-m="${i}" aria-label="Card ${i+1}">?</button>`).join('');const B=[...box.children];
  const show=(i,cl)=>{B[i].className=cl;B[i].textContent=cl?plain(cards[i][1]):'?';B[i].setAttribute('aria-label',cl?plain(cards[i][1]):'Card '+(i+1))};
  cards.forEach((c,i)=>got.has(c[0])&&show(i,'got'));
  B.forEach((b,i)=>b.onclick=()=>{if(up.length===2||up.includes(i)||got.has(cards[i][0]))return;show(i,'up');up.push(i);if(up.length<2)return;const[a,z]=up;
   if(cards[a][0]===cards[z][0]){got.add(cards[a][0]);D('match',[...got]);show(a,'got');show(z,'got');up=[];if(got.size===MT.length)finishLive('match')}
   else setTimeout(()=>{show(a,'');show(z,'');up=[]},1400)})}},

{id:'spark',u:1,t:'SparkLab: idea race',say:'Welcome to SparkLab, the ideation race. Spin the wheel to get a technique. Follow the steps. Write three ideas or more before time runs out. Use only your own brain. No A I here.',
 html(){const n=(D('sprints')||[]).length,need=L().sp;return `${kick('zap','SparkLab · Ideate')}<h2>The idea race</h2><p class="lead">Spin. Get a technique. Write 3 ideas in 3 minutes. Play alone, or in a team of up to 4.</p>${task(`Finish ${need} idea race${need>1?'s':''} (${Math.min(n,need)} of ${need} done)`,done('spark'))}
 <div id="sl"></div>
 <details class="more"><summary>${I('book-open')}See all 7 techniques</summary><div class="grid" style="padding:8px 0 14px">${TECH.map(t=>`<div class="card tq" style="--tc:${t[1]}"><b>${t[0]}</b><br>${t[2]}</div>`).join('')}</div></details>`},
 mount(el){mountSpark(el.querySelector('#sl'))}},

{id:'pick',u:1,t:'Pick your best idea',say:'Look at all your ideas. Pick the best one. Then write it in one sentence.',
 html(){const a=allIdeas(),b=D('best');return `${kick('star','Ideate')}<h2>Pick your best idea</h2><p class="lead">Which idea helps ${esc(who())} the most?</p>${task('Pick 1 idea. Then write 1 sentence.',done('pick'))}
 <div class="chips">${a.map((t,i)=>`<button class="chip ${b===t?'right':''}" data-i="${i}" aria-pressed="${b===t}">${I('star')} ${esc(t)}</button>`).join('')||'<p>No ideas yet. Go back to SparkLab.</p>'}</div>
 ${fieldsPage('pick',[{k:'line',l:`My ${C.noun} in one sentence`,ph:C.eg,rows:2}])}
 <details class="more"><summary>${I('sparkles')}Want more ideas? (optional)</summary><p>Ask your host first. Then talk to <a href="https://gemini.google.com/gem/008e61cf5816" target="_blank" rel="noopener">ThinkTable</a>. It asks you questions about your idea.</p></details>`},
 mount(el){const chk=()=>{if(D('best')&&(D('line')||'').trim().length>9)finishLive('pick')};
  el.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{D('best',allIdeas()[+b.dataset.i]);el.querySelectorAll('[data-i]').forEach(x=>{x.classList.toggle('right',x===b);x.setAttribute('aria-pressed',x===b)});chk()});
  const t=el.querySelector('[data-f]');t.oninput=()=>{D('line',t.value);chk()};chk()}},

{id:'sketch',u:1,t:'Sketch it',say:'Get paper and a pencil. '+(C.sk||[]).map(plain).join(' '),
 html(){return `${kick('pencil','Draft and sketch')}<h2>Sketch it first</h2><p class="lead">Use paper. Quick and messy is fine.</p>${task('Do all 3 steps',done('sketch'))}
 ${ticks('sketch',C.sk)}`},
 mount(el){mountTicks(el,'sketch',3)}},

{id:'plan',u:1,t:'Your plan',cp:['alpha','Alpha: plan ready'],say:'Your plan. Write a few words in each box. '+PT.map(p=>plain(p[3])).join(' '),
 html(){return `${kick('clipboard-list','Your plan')}<h2>Plan your ${C.noun}</h2><p class="lead">A few words each. ${isS()?'Stuck? Tap an idea.':''}</p>${task(`Fill in all ${PT.length} boxes`,done('plan'))}
 ${PT.map((e,i)=>`<div class="card el7">${I(e[0])}<div style="flex:1">${fieldsPage('plan',[{k:'e_'+i,l:`${e[1]} <span class="mut">${e[3]}</span>`,pick:isS()?e[4]:null}])}</div></div>`).join('')}`},
 mount(el){mountFields(el,'plan',PT.map((e,i)=>'e_'+i))}},

/* PHASE 2 */
{id:'order',u:2,on:'starter novice',t:'Game: put it in order',say:C.order[0]+'. Tap the steps in the right order.',
 html(){const p=D('order')||[],O=C.order[1];return `${kick('list-ordered','Warm-up')}<h2>${C.order[0]}</h2><p class="lead">What is the right order?</p>${task('Tap the steps in order',done('order'))}
 <div class="lane">${O.map((_,i)=>i<p.length?`<div class="slot fill"><span>${I(O[i][0])}<br>${O[i][1]}</span></div>`:`<div class="slot">Step ${i+1}</div>`).join('')}</div>
 <div class="chips">${seeded(O.map((_,i)=>i),'o').map(k=>`<button class="chip ${p.includes(k)?'right':''}" data-w="${k}" ${p.includes(k)?'disabled':''}>${I(O[k][0])} ${O[k][1]}</button>`).join('')}</div>`},
 mount(el){el.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{const p=D('order')||[];if(+b.dataset.w===p.length){p.push(p.length);D('order',p);p.length===C.order[1].length?finish('order'):render()}else{b.classList.remove('wrong');void b.offsetWidth;b.classList.add('wrong')}})}},

{id:'spot',u:2,on:'starter novice',t:'Game: you decide',say:'You decide. Read each one. Tap the best answer. '+C.spot.map(s=>plain(s[0])).join(' '),
 html(){const a=D('spot')||{};return `${kick('swords','Game')}<h2>You decide</h2><p class="lead">What would a pro do?</p>${task(`Answer all ${C.spot.length}`,done('spot'))}
 ${C.spot.map((s,i)=>`<div class="q"><p>${s[0]}</p><div class="chips">${seeded(s[1],'s'+i).map(o=>`<button class="chip ${a['s'+i]&&o===s[1][0]?'right':''}" data-q="s${i}" data-o="${esc(o)}" data-a="${esc(s[1][0])}">${o}</button>`).join('')}</div></div>`).join('')}`},
 mount(el){mountAsk(el,'spot',C.spot.length)}},

{id:'log1',u:2,t:'Growth Log: start',say:'Start your Helm Daily Growth Log. Write what you have now, and your goal for today. Then you build.',
 html(){return `${kick('sprout','Helm · Daily Growth Log')}<h2>Before you build</h2><p class="lead">Growth Log, entry 1. Where are you now?</p>${task('Fill in both boxes',done('log1'))}${logStart(0)}`},
 mount(el){mountLogStart(el,0,()=>finishLive('log1'))}},

...(()=>{const pg=(x,id,k,o)=>({...o,id,u:2,t:(OWN&&k==='Nexus'?'Build':k)+': '+plain(x[1]),
 get say(){return plain(fill(x[1]))+'. '+plain(fill(x[2]))+' '+x[3].map((s,j)=>'Step '+(j+1)+'. '+plain(fill(s))).join(' ')},
 html(){return `${kick(k==='Nexus'?'box':'trending-up',(OWN?ownN(OWN[x[5]||0]):'Nexus Studio')+(k==='Nexus'?'':' · Level up'))}<h2>${fill(x[1])}</h2><p class="lead">${fill(x[2])}</p>${task('Do each step. Then tick it.',done(id))}
 <div class="nxg"><div>${ticks(id,x[3].map(fill))}<p style="margin:16px 0 0">${OWN?ownBtn(OWN[x[5]||0]):nexBtn()}</p>${OWN?ownHelp(x):''}</div>
 ${OWN?mapFig(x)+'</figure>':zoomFig(x[0],plain(x[1]))+'<figcaption>Tap the picture to make it bigger.</figcaption></figure>'}</div>`},
 mount(el){mountTicks(el,id,x[3].length);OWN?(bindCopy(el),bindVbtn(el)):bindZoom(el)}});
 const nx=NX.map((x,i)=>pg(x,(OWN?'ow':'nx')+i,'Nexus',{on:i?'starter novice':'starter novice pro',cp:i===NX.length-1?['beta','Beta: first build done']:null}));
 const at=C.nx[C.nx.length-1]==='arcade'?-2:-1; /* the Arcade and the save come after the new lessons */
 return [...nx.slice(0,at),...UP.map((x,i)=>pg(x,(OWN?'ou':'up')+i,'Level up',{on:'starter novice pro',opt:'starter pro'})),...nx.slice(at)]})(),

{id:'nxbrief',u:2,on:'pro',t:'Pro brief',cp:['beta','Beta: first build done'],say:'Your pro brief. Build it your way in '+TOOL+'. Tick each part when it is done.',
 html(){return `${kick('crown','Pro brief')}<h2>Build it your way</h2><p class="lead">No steps this time. Just the target.</p>${task(`Tick all ${C.pro.length} parts`,done('nxbrief'))}
 ${ticks('nxbrief',C.pro.map(fill))}<p style="margin:16px 0 0">${nexBtn()}</p>
 <details class="more"><summary>${I('image')}Need a reminder? See the steps</summary><div class="${OWN?'':'grid'}" style="padding:8px 0 14px">${OWN?NX.slice(1,-1).concat(UP,NX.slice(-1)).map(x=>`<div style="margin-bottom:22px"><b class="big">${fill(x[1])}</b><ol>${x[3].map(t=>`<li>${fill(t)}</li>`).join('')}</ol>${mapFig(x)}</figure></div>`).join(''):NX.slice(1,-1).concat(UP,NX.slice(-1)).map(x=>`${zoomFig(x[0],plain(x[1]))}<figcaption><b>${fill(x[1])}</b><br>${x[3].map(fill).join(' ')}</figcaption></figure>`).join('')}</div></details>`},
 mount(el){mountTicks(el,'nxbrief',C.pro.length);bindZoom(el);bindCopy(el)}},

{id:'log2',u:2,t:'Growth Log: end',say:'Finish your Growth Log. Write what you have now, your minutes, and your next goal.',
 html(){return `${kick('sprout','Helm · Daily Growth Log')}<h2>After you build</h2><p class="lead">Growth Log, entry 1. What changed?</p>${task('Fill in the boxes. Build for 30 minutes or more.',done('log2'))}${logEnd(0)}${helmBox(0)}`},
 mount(el){mountLogEnd(el,0,()=>finishLive('log2'));bindHelm(el)}},

{id:'logmore',u:2,on:'starter novice',t:'Growth Log: build again',say:'Build again on another day, or after a break. Add a second Growth Log entry: start, build, end.',
 html(){return `${kick('sprout','Helm · Daily Growth Log')}<h2>Build one more time</h2><p class="lead">Start. Build for 30 minutes. End.</p>${task('Finish entry 2',done('logmore'))}
 <div class="card">${logStart(1)}</div><p style="margin:16px 0">${nexBtn()}</p><div class="card">${logEnd(1)}</div>${helmBox(1)}`},
 mount(el){const f=()=>{if(logOk(1))finishLive('logmore')};mountLogStart(el,1,f);mountLogEnd(el,1,f);bindHelm(el)}},

...(C.bridge?[{id:'bridge',u:2,opt:'starter',t:'Same idea in '+C.bridge[0],say:`You know these ideas in Nexus Studio. See their names in ${C.bridge[0]}. Tap each card.`,
 html(){const g=D('bridge')||[];return `${kick('git-branch','Developer’s Workshop')}<h2>Same idea in ${C.bridge[0]}</h2><p class="lead">You know it in Nexus Studio. What is its name in ${C.bridge[0]}?</p>${task(`Open all ${C.bridge[1].length} cards`,done('bridge'))}
 <div class="grid">${C.bridge[1].map((x,i)=>tapCard(String(i),x[0],x[1],`In ${C.bridge[0]}: <b>${x[2]}</b><br>${x[3]}`,g.includes(String(i)))).join('')}</div>`},
 mount(el){reveal('bridge',C.bridge[1].map((_,i)=>String(i)),el)}}]:[]),

{id:'dev',u:2,opt:'starter novice pro',t:'Developer’s Workshop',say:'The Developer’s Workshop. This page is optional. Try a pro app. Watch only the part you need.',
 html(){return `${kick('wrench','Developer’s Workshop · optional')}<h2>Try a pro app</h2><p class="lead">${OWN?'Go further. Watch more, or try another app.':'You know Nexus Studio. Now see what the pros use.'}</p>${task('',true)}
 <div class="grid">
 <div class="card"><b class="big">ProtoDev</b><p>Your build guide. It asks questions. Then it makes a Build Map for you.</p><a class="btn" href="https://gemini.google.com/gem/13hACoHOicvsImpHROFAjDKWCJTNYTqs-" target="_blank" rel="noopener" style="text-decoration:none">${I('external-link')}Open ProtoDev</a></div>
 ${C.apps.map(k=>{const x=LIB.APPS[k];return `<div class="card"><b class="big">${x[0]}</b><p>${x[1]}</p><div class="chips">${x[2].map(t=>TUTS[t].ch.map((c,i)=>vbtn(t,i)).join('')).join('')}${x[3]?`<a class="btn" href="${x[3]}" target="_blank" rel="noopener" style="text-decoration:none">${I('external-link')}Open ${x[0]}</a>`:''}</div></div>`}).join('')}</div>`},
 mount(el){bindVbtn(el)}},

{id:'test',u:2,t:'Test it',say:'Test your work. Show it to a tester. Do not explain it. Then write what works and what is not clear.',
 html(){const n=L().tests;return `${kick('users','FeedForward · Test')}<h2>Show it to ${n===1?'a tester':n+' testers'}</h2><p class="lead">${C.test||`Let them try your ${C.noun}. Do not explain it. Then ask.`}</p>${task(n===1?'Fill in 1 Tester Card':`Fill in ${n} Tester Cards`,done('test'))}
 ${Array.from({length:n},(_,i)=>`<div class="card" style="margin-bottom:14px"><b class="big">Tester ${i+1}</b>${fieldsPage('test',[{k:'t'+i+'w',l:'What works?'},{k:'t'+i+'c',l:'What is not clear?'},{k:'t'+i+'m',l:'What is missing?'}])}</div>`).join('')}`},
 mount(el){mountFields(el,'test',[...el.querySelectorAll('[data-f]')].map(i=>i.dataset.f))}},

{id:'revise',u:2,t:'Make it better',cp:['gamma','Gamma: tested and improved'],say:'Pick one thing to change. Change it in '+TOOL+'. Then tell us why it is better.',
 html(){return `${kick('refresh-cw','Revision plan')}<h2>Make it better</h2><p class="lead">Change one thing or more in ${TOOL}.</p>${task('Fill in both boxes',done('revise'))}
 ${fieldsPage('revise',[{k:'chg',l:'I changed…',rows:2},{k:'chgw',l:'It is better because…',rows:2}])}<p style="margin:16px 0 0">${nexBtn()}</p>`},
 mount(el){mountFields(el,'revise',['chg','chgw'])}},

/* PHASE 3 */
{id:'exhibit',u:3,t:'Exhibit check',say:'Get ready to share. Check your work with four words. Immersive, innovative, engaging and mindful.',
 html(){const g=D('exhibit')||[];return `${kick('gallery-horizontal-end','Exhibition')}<h2>Is it ready to share?</h2><p class="lead">Tap each word. Ask yourself the question.</p>${task('Open all 4 cards',done('exhibit'))}
 <div class="grid">${[['a','sparkles','Immersive','Do people feel they are inside it?'],['b','lightbulb','Innovative','Is there something new in it?'],['c','heart','Engaging','Do people want to see more?'],['d','globe','Mindful','Is it kind and fair to people?']].map(x=>tapCard(x[0],x[1],x[2],x[3],g.includes(x[0]))).join('')}</div>`},
 mount(el){reveal('exhibit',['a','b','c','d'],el)}},

{id:'pitch',u:3,opt:'pro',t:'Pitch Card',say:'Make your Pitch Card. Write one line for each part. You will read it in your video.',
 html(){return `${kick('mic','Pitch Card')}<h2>What will you say?</h2><p class="lead">One line for each part. 3 minutes or less.</p>${task('Fill in all 5 lines',done('pitch'))}
 ${fieldsPage('pitch',[{k:'p_hook',l:'Hook <span class="mut">Get attention · 20 seconds</span>'},{k:'p_me',l:'My brand <span class="mut">Who are you? · 30 seconds</span>'},{k:'p_cl',l:isMe()?'Why me <span class="mut">Why does this matter to you? · 30 seconds</span>':'My client <span class="mut">Who did you help? · 30 seconds</span>'},{k:'p_sol',l:`My ${C.noun} <span class="mut">Show how you made it · 1 minute</span>`},{k:'p_next',l:'Next <span class="mut">What will you make next? · 10 seconds</span>'}])}`},
 mount(el){mountFields(el,'pitch',['p_hook','p_me','p_cl','p_sol','p_next'])}},

{id:'record',u:3,t:'Record your video',say:C.film?'Film your work. Show it and explain it with your voice. Three minutes or less.':'Record your screen. Show your work and explain it with your voice. Three minutes or less.',
 html(){return `${kick('video','Your work sample')}<h2>Record and explain</h2><p class="lead">Show your ${C.noun}. Tell us how you made it. 3 minutes or less.</p>${task('Do all 4 steps',done('record'))}
 ${ticks('record',[C.film?`Put your ${C.noun} on a clean table with good light.`:`Open your ${C.noun}. Turn on your microphone.`,C.film?'Film it with a phone or tablet while you talk. Show it work. Show your hands, not faces.':'Record your screen while you talk.','Watch it. Can you hear your voice?','Put it in Google Drive or on YouTube (unlisted).'])}
 <details class="more" ${C.film?'':'open'}><summary>${I('monitor')}How to record your screen</summary><ul><li><b>Chromebook:</b> Ctrl + Shift + Show windows</li><li><b>Mac:</b> Shift + Command + 5</li><li><b>Windows 11:</b> open Snipping Tool, tap Record</li><li><b>iPad:</b> Control Center, hold Record, turn on the microphone</li></ul></details>`},
 mount(el){mountTicks(el,'record',4)}},
{id:'quiz',u:3,t:'Final quiz',say:'Final quiz. Ten questions. Thirty seconds for each one. You need seven right to pass.',
 html(){const log=D('quizLog')||[],best=log.length?Math.max(...log.map(x=>x.s)):null,ok=done('quiz');
 return `${kick('timer','Final quiz')}<h2>Show what you know</h2>${task('Score 7 or more out of 10',ok)}
 <div id="qz"><div class="card" style="text-align:center;padding:28px"><div class="rules"><span><b>10</b><br>questions</span><span><b>30s</b><br>each</span><span><b>7/10</b><br>to pass</span></div>
 <p style="margin:16px 0">Under 7? You do the lessons again.</p>${log.length?`<p class="mut" style="margin:0 0 14px">Tries: ${log.length} · Best: ${best}/10</p>`:''}
 <button class="btn pri" id="qgo" style="min-width:200px">${I('play')}${ok?'Try again (optional)':'Start quiz'}</button></div></div>`},
 mount(el){el.querySelector('#qgo').onclick=()=>runQuiz(el.querySelector('#qz'))}},

{id:'self',u:3,t:'Check your own work',say:'Check your own work. Your host uses the same four points. Give yourself one to five.',
 html(){const r=D('self')||{};return `${kick('clipboard-check','Self-check')}<h2>How did you do?</h2><p class="lead">Your host looks for the same 4 things. 5 is the best.</p>${task('Rate all 4',done('self'))}
 ${CRIT.map(c=>`<div class="q"><p>${c[1]}</p><div class="chips">${[1,2,3,4,5].map(n=>`<button class="chip num ${r[c[0]]===n?'right':''}" data-c="${c[0]}" data-n="${n}" aria-pressed="${r[c[0]]===n}" aria-label="${n} out of 5">${n}</button>`).join('')}</div></div>`).join('')}`},
 mount(el){el.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{const r=D('self')||{};r[b.dataset.c]=+b.dataset.n;D('self',r);el.querySelectorAll('[data-c="'+b.dataset.c+'"]').forEach(x=>{x.classList.toggle('right',x===b);x.setAttribute('aria-pressed',x===b)});if(CRIT.every(c=>r[c[0]]))finishLive('self')})}},

{id:'submit',u:3,t:'Submit for approval',cp:['delta','Delta: work submitted'],say:'Submit your work. Paste the link to your video. Turn on sharing. Then write your reflection. A host will check it.',
 html(){const s=D('submitted'),ap=D('approval');return `${kick('send','Final submission')}<h2>Submit for approval</h2>${task('Send your link and reflection',done('submit'))}
 ${ap&&!ap.approved?`<div class="warn" style="max-width:none;margin:0 0 18px">${I('message-circle')}<div><b>Your host sent it back.</b><br>${esc(ap.note||'Fix it and send it again.')}</div></div>`:''}
 ${s?`<div class="card" style="border-color:var(--good);margin-bottom:16px"><b style="color:var(--good)">${s.live?'Sent for approval':'Saved on this device'} · ${esc(new Date(s.at).toLocaleString())}</b><br>${esc(s.link)}<br><span class="mut">You can send it again.</span></div>`:''}
 <label class="l" for="snm">Your name or brand name</label><input type="text" id="snm" maxlength="60" autocomplete="off">
 <label class="l" for="slink">1. Link to your video <span class="mut">Google Drive, Canva or YouTube</span></label><input type="text" id="slink" placeholder="https://" inputmode="url" autocomplete="off">
 <button class="check" id="sshare" style="margin-top:8px"><span class="box"></span><span class="ct">Sharing is on: “Anyone with the link can view”</span></button>
 <label class="l" for="sref">2. What did you make? What will you do better next time?</label><textarea id="sref" rows="4" maxlength="1500"></textarea>
 <p style="margin:18px 0 0"><button class="btn pri" id="ssend">${I('send')}Submit</button> <span id="smsg" role="status" style="font-weight:600"></span></p>`},
 mount(el){mountSubmit(el)}},

{id:'finish',u:3,t:'Finish',say:'You did it. Now a host checks your work.',
 html(){const n=(D('name')||'').trim(),s=D('submitted'),ap=D('approval');const st=ap?(ap.approved?['circle-check','Approved!',`${ap.xcAwarded?ap.xcAwarded+' XC. ':''}Great work.`,'var(--good)']:['rotate-ccw','Try again',esc(ap.note||'Your host left a note.'),'var(--yel)']):s&&s.live?['hourglass','Waiting for your host','You get your XC and badge after a host says yes.','var(--yel)']:['info','Not sent to PFLX','Open this course inside Core Pathways to send your work.','var(--yel)'];
 return `<div class="hero pop"><div>${kick('award',done('submit')?'Course complete':'Finish')}<h1>${n?esc(n)+', you':'You'} did it!</h1>
 <div class="card" style="margin:20px 0 16px;border-color:${st[3]}"><b class="big" style="color:${st[3]}">${I(st[0])} ${st[1]}</b><br>${st[2]}${ap&&!ap.approved?'<p style="margin:12px 0 0"><button class="btn pri" id="fix">Fix and send again</button></p>':''}</div>
 <div class="card" style="margin-bottom:16px"><b>For your portfolio</b><p style="margin:6px 0 0">Save your video, your file and this sentence:<br><i>${v('line')||'My work in one sentence'}</i></p></div>
 <details class="more"><summary>${I('copy')}Completion code for Google Classroom</summary><pre id="sum" style="white-space:pre-wrap;font:15px/1.5 ui-monospace,monospace"></pre><p><button class="btn" id="cp">${I('copy')}Copy</button> <span id="cpok" style="color:var(--good);font-weight:700"></span></p></details></div>
 <div style="text-align:center"><img src="${A}pflx-emblem.png" alt="PFLX badge" style="width:min(260px,70%);height:auto;filter:drop-shadow(0 0 18px rgba(var(--fr),.6))"><p class="kick" style="display:block;margin-top:10px">${C.badge} · ${L().n}</p>${sigBox()}</div></div>`},
 mount(el){finish('finish',true);el.querySelector('#sum').textContent=summary();const f=el.querySelector('#fix');f&&(f.onclick=()=>go(P.findIndex(p=>p.id==='submit')));
  el.querySelector('#cp').onclick=async()=>{try{await navigator.clipboard.writeText(summary());el.querySelector('#cpok').textContent='Copied!'}catch(e){const r=document.createRange();r.selectNodeContents(el.querySelector('#sum'));const q=getSelection();q.removeAllRanges();q.addRange(r);el.querySelector('#cpok').textContent='Selected. Press Ctrl + C'}}}}
];
/* mix the video answers, so the right one is not always first */
Object.values(VIDS).forEach(V=>V.segs.forEach(g=>g.qs.forEach(q=>{const r=q.o[q.a];q.o=shuffle(q.o);q.a=q.o.indexOf(r)})));

/* ---------- phases ---------- */
const UNITS=[{name:'Start'},{name:'Empathy, Define, Ideate',ic:'lightbulb',blurb:(self?'Know yourself':'Know your client')+'. Find your idea.'},{name:'Prototype and Test',ic:'pen-tool',blurb:'Build it in '+TOOL+'. Then test it.'},{name:'Exhibition',ic:'gallery-horizontal-end',blurb:'Share it. Submit it.'}];
const BG=LK?Array(4).fill(LK.bg):['studio-greenscreen','studio-greenscreen',OWN?'studio-room':'bg-'+C.tab,'studio-room'];
const phasePage=n=>({id:'u'+n,u:n,auto:1,t:'Phase '+n,say:'Phase '+n+'. '+UNITS[n].name+'. '+UNITS[n].blurb,
 html(){const U=UNITS[n],pg=P.filter(p=>p.u===n&&p.id!=='u'+n);return `<div style="text-align:center;padding:16px 0"><div class="kick" style="justify-content:center;display:flex;font-size:18px">PHASE ${n} OF 3</div>
 <div style="width:84px;height:84px;margin:6px auto 12px;border-radius:18px;display:grid;place-items:center;border:2px solid var(--frame);box-shadow:0 0 18px rgba(var(--fr),.45);color:var(--frame)">${I(U.ic)}</div>
 <h1 style="font-size:clamp(34px,6vw,60px)">${U.name}</h1><p class="lead" style="margin:14px auto 22px">${U.blurb}</p>
 <p class="mut" style="margin:0 0 20px">${pg.length} pages</p>${task('',true)}</div>`}});
let P=[];
function buildPages(){const t=S.tier||'novice';if(t==='starter'&&!self&&['own','me'].includes(S.d.client)){delete S.d.client;delete S.done.client;delete S.done.emap;S.d.emap={}}
 P=[];[0,1,2,3].forEach(u=>{if(u)P.push(phasePage(u));ALL.filter(p=>p.u===u&&(!p.on||p.on.includes(t))).forEach(p=>{const q=Object.create(p);q.opt=!!(p.opt&&p.opt.includes(t));P.push(q)})});
 const i=P.findIndex(p=>p.id===S.pid);S.cur=i<0?0:i}
function setTier(t){if(!LV[t])return;S.tier=t;buildPages();save()}

/* ---------- save: the node keeps it when linked, this browser keeps it when not ---------- */
let saveT=null;
const pct=()=>{const r=P.filter(p=>!p.opt);return Math.round(r.filter(p=>S.done[p.id]).length/r.length*100)};
function snapshot(){const p=P[S.cur]||{};return Object.assign({},S,{progressPct:pct(),percent:pct(),currentSlide:S.cur+1,checkpoint:S.d.lastCp||'',lastStep:p.t||'',moduleVersion:VER})}
function flush(){clearTimeout(saveT);if(linked)post('pflx_mod_save',{state:snapshot()});else try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
function save(){clearTimeout(saveT);if(linked)saveT=setTimeout(flush,700);else flush()}
function load(o){S=fresh();if(o&&o.done){if(o.mod&&o.mod!==MOD)return;['pid','tier'].forEach(k=>{if(typeof o[k]==='string')S[k]=o[k]});S.done=Object.assign({},o.done);S.d=Object.assign({},o.d)}}

/* ---------- SparkLab wheel ---------- */
let slT=null;
function mountSpark(el){const need=L().sp,draw=()=>{clearInterval(slT);const sp=D('sprints')||[],used=sp.map(s=>s.t);
  el.innerHTML=`<div class="wheelbox"><div class="wheelw"><svg viewBox="-104 -104 208 208" class="wheel" id="wh" aria-hidden="true">${TECH.map((t,i)=>{const a=(i*360/7-90)*Math.PI/180,b=((i+1)*360/7-90)*Math.PI/180,m=(i+.5)*360/7;return `<path d="M0 0L${100*Math.cos(a)} ${100*Math.sin(a)}A100 100 0 0 1 ${100*Math.cos(b)} ${100*Math.sin(b)}Z" fill="${t[1]}" stroke="#07122a" stroke-width="2"/><text transform="rotate(${m}) translate(0 -68)" text-anchor="middle" font-size="${t[0].length>14?7.5:9.5}" font-weight="700" fill="#07122a">${t[0].split(' ').map((w,j)=>`<tspan x="0" dy="${j?9:0}">${w}</tspan>`).join('')}</text>`}).join('')}<circle r="20" fill="#07122a" stroke="#3ff0ff" stroke-width="3"/></svg><span class="ptr" aria-hidden="true"></span></div>
  <div><button class="btn pri" id="spin" style="min-width:180px">${I('rotate-cw')}Spin</button>${sp.length?`<p class="mut">Races done: ${sp.length}. Ideas so far: ${allIdeas().length}.</p>`:'<p class="mut">The wheel picks your technique.</p>'}</div></div>`;
  el.querySelector('#spin').onclick=e=>{e.currentTarget.disabled=true;const left=TECH.map((_,i)=>i).filter(i=>!used.includes(TECH[i][0]));const pool=left.length?left:TECH.map((_,i)=>i),k=pool[Math.floor(Math.random()*pool.length)];
   const still=matchMedia('(prefers-reduced-motion:reduce)').matches;el.querySelector('#wh').style.transform=`rotate(${1440-(k+.5)*360/7}deg)`;setTimeout(()=>race(k),still?50:2600)}};
 const race=k=>{const t=TECH[k];let left=180;if(!el.isConnected)return;
  el.innerHTML=`<div class="card pop tq" style="--tc:${t[1]}"><div class="qtop"><span class="big">${t[0]}</span><span class="qsec" id="slc">3:00</span></div><p style="margin:4px 0 10px">${t[2]}</p><ol class="ol">${t[3].map(s=>`<li>${s}</li>`).join('')}</ol>
  <p class="mut" style="margin:0 0 8px">Your problem: ${esc(needs())} ${v('need')||'…'}</p><p style="margin:0"><button class="btn pri" id="slg">${I('play')}Start 3 minutes</button></p>
  <label class="l" for="sli">My ideas. One idea on each line.</label><textarea id="sli" rows="5" maxlength="1200"></textarea>
  <p style="margin:12px 0 0"><button class="btn pri" id="sls" disabled>${I('check')}Save my ideas</button> <span class="mut" id="sln">0 of 3 ideas</span></p></div>`;
  const ta=el.querySelector('#sli'),lines=()=>ta.value.split('\n').map(x=>x.trim()).filter(x=>x.length>2),c=el.querySelector('#slc');
  ta.oninput=()=>{const n=lines().length;el.querySelector('#sln').textContent=n<3?`${n} of 3 ideas`:`${n} ideas. Keep going!`;el.querySelector('#sls').disabled=n<3};
  el.querySelector('#slg').onclick=e=>{e.currentTarget.disabled=true;ta.focus();const end=Date.now()+left*1000;slT=setInterval(()=>{if(!c.isConnected)return clearInterval(slT);const r=Math.max(0,Math.ceil((end-Date.now())/1000));c.textContent=Math.floor(r/60)+':'+String(r%60).padStart(2,'0');c.classList.toggle('low',r<=20);if(!r){clearInterval(slT);c.textContent='Time!'}},250)};
  el.querySelector('#sls').onclick=()=>{const sp=D('sprints')||[];sp.push({t:t[0],i:lines()});D('sprints',sp);clearInterval(slT);if(sp.length>=need)finish('spark');else render()}};
 draw()}

/* ---------- Helm Daily Growth Log ---------- */
const ent=i=>(D('log')||[])[i]||{};
const setEnt=(i,k,val)=>{const l=D('log')||[];l[i]=Object.assign({at:new Date().toISOString()},l[i]);l[i][k]=val;D('log',l)};
const lf=(i,k,l,ph,rows)=>`<label class="l" for="lg${i}${k}">${l}</label>${rows?`<textarea id="lg${i}${k}" data-l="${k}" rows="${rows}" maxlength="500" placeholder="${ph}">${esc(ent(i)[k]||'')}</textarea>`:`<input type="text" id="lg${i}${k}" data-l="${k}" maxlength="300" placeholder="${ph}" value="${esc(ent(i)[k]||'')}" autocomplete="off">`}`;
const logStart=i=>`<div data-ls><b class="big">Start of entry ${i+1}</b>${lf(i,'now','What do you have now?','A sketch on paper',2)}${lf(i,'goal','My goal for today','Build the first part')}${lf(i,'pic','Link to a photo <span class="mut">optional</span>','https://')}</div>`;
const logEnd=i=>`<div data-le><b class="big">End of entry ${i+1}</b>${lf(i,'end','What do you have now?','The first part is built',2)}<label class="l" for="lg${i}m">How many minutes did you build?</label><input type="number" id="lg${i}m" data-l="mins" min="1" max="300" inputmode="numeric" value="${esc(ent(i).mins||'')}" placeholder="30">${lf(i,'next','My next goal','Add color')}${lf(i,'pic2','Link to a photo <span class="mut">optional</span>','https://')}</div>`;
const okS=i=>['now','goal'].every(k=>(ent(i)[k]||'').trim().length>2),okE=i=>['end','next'].every(k=>(ent(i)[k]||'').trim().length>2)&&+ent(i).mins>=30,logOk=i=>okS(i)&&okE(i);
const mountL=(el,sel,i,ok,cb)=>{const f=()=>{if(ok(i))cb()};el.querySelectorAll(sel+' [data-l]').forEach(x=>x.oninput=()=>{setEnt(i,x.dataset.l,x.value);f()});f()};
const mountLogStart=(el,i,cb)=>mountL(el,'[data-ls]',i,okS,cb),mountLogEnd=(el,i,cb)=>mountL(el,'[data-le]',i,okE,cb);


/* the student can paste the same entry into Helm */
const logText=i=>{const e=ent(i);return `${plain(C.t)}: Growth Log ${i+1}\nStart: ${e.now||''}\nGoal: ${e.goal||''}\nEnd: ${e.end||''}\nMinutes: ${e.mins||''}\nNext goal: ${e.next||''}`+(e.pic?`\nPhoto: ${e.pic}`:'')+(e.pic2?`\nPhoto: ${e.pic2}`:'')};
const helmBox=i=>`<div class="card" style="margin-top:16px"><b class="big">Do you use Helm?</b><p style="margin:4px 0 12px">Copy this entry. Paste it into your Helm Growth Log.</p><div class="chips"><button class="btn" data-hc="${i}">${I('copy')}Copy my entry</button><a class="btn" href="${HELM}" target="_blank" rel="noopener" style="text-decoration:none">${I('external-link')}Open Helm</a></div><span data-hok role="status" style="color:var(--good);font-weight:700"></span></div>`;
function bindHelm(el){el.querySelectorAll('[data-hc]').forEach(b=>b.onclick=async()=>{const ok=el.querySelector('[data-hok]');try{await navigator.clipboard.writeText(logText(+b.dataset.hc));ok.textContent='Copied!'}catch(e){ok.textContent='Copy did not work here. Type it into Helm.'}})}

/* ---------- help videos and picture zoom ---------- */
const vbtn=(k,i)=>{const s=(D('seen')||[]).includes(k+i);return `<button class="chip ${s?'right':''}" data-vb="${k}" data-vi="${i}">${I(s?'circle-check':'play')} ${TUTS[k].ch[i][0]}</button>`};
function bindVbtn(el){el.querySelectorAll('[data-vb]').forEach(b=>b.onclick=()=>openTut(b.dataset.vb,+b.dataset.vi,(k,c)=>{const s=D('seen')||[];if(!s.includes(k+c)){s.push(k+c);D('seen',s)}}))}
let zBack=null;
function bindZoom(el){el.querySelectorAll('[data-z]').forEach(b=>b.onclick=()=>{zBack=b;const z=document.getElementById('zm');z.querySelector('img').src=A+'n_'+b.dataset.z+'.jpg';z.querySelector('img').alt=b.querySelector('img').alt;z.classList.add('on');document.getElementById('zx').focus()})}
const closeZ=()=>{document.getElementById('zm').classList.remove('on');zBack&&zBack.focus()};
document.getElementById('zx').onclick=closeZ;document.getElementById('zm').onclick=e=>{if(e.target.id==='zm')closeZ()};

/* ---------- video page + popup player ---------- */
const passed=k=>D('vp_'+k)||[];
function videoPage(k,V,tag){const p=passed(k),n=V.segs.length,all=p.length>=n;
 return `<div class="kick">${I('circle-play')}${tag}</div><h2>${V.head||V.title}</h2><p class="lead">The video stops ${n} times to ask you a question.</p>${task(optNow(k)?'Optional. Watch it, or tap Next.':'Watch and answer every stop',done(k)&&!optNow(k))}
 <div class="vcard" style="--thumb:url(https://i.ytimg.com/vi/${V.id}/hqdefault.jpg)"><div><h3>${all?'All stops done!':p.length?'Keep going: stop '+(p.length+1)+' of '+n:'Ready?'}</h3><span class="m">${V.by} · ${V.mins} · captions on</span>
 <div class="dots">${V.segs.map((s,i)=>`<span class="dot ${p.includes(i)?'ok':i===p.length?'now':''}" title="${esc(s.l)}">${p.includes(i)?'✓':i+1}</span>`).join('')}</div></div>
 <button class="btn pri" id="openV">${I(all?'rotate-ccw':'play')}${all?'Watch again':p.length?'Continue':'Start video'}</button></div>
 <div class="steps"><div class="step"><span class="n">1</span><span><b>Before</b><br>Headphones on.</span></div><div class="step"><span class="n">2</span><span><b>While</b><br>Watch one part. Answer.</span></div><div class="step"><span class="n">3</span><span><b>Stuck?</b><br>Tap <i>Rewatch</i> or slow it down.</span></div></div>`}
const optNow=k=>{const p=P[S.cur];return p&&p.id===k&&p.opt};
function mountVideoPage(el,k){el.querySelector('#openV').onclick=()=>openQuiz(k)}

/* a video that cannot play here (blocked, removed, no internet) never stops the student */
const clock=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
const outside=(id,s,t)=>`<div class="qp pop"><p class="qq">The video can’t play here.</p><p>${t}</p><a class="btn" href="https://www.youtube.com/watch?v=${id}&t=${Math.floor(s)}s" target="_blank" rel="noopener" style="text-decoration:none">${I('external-link')}Watch on YouTube</a>`;
const dropPlayer=()=>{try{YP&&YP.destroy()}catch(e){}YP=null;const b=document.getElementById('ytbox');if(b)b.outerHTML='<div id="ytbox"></div>'};
let YP=null,PV=null,tick=null,rate=1;
const pv=document.getElementById('pv'),pvp=document.getElementById('pvp'),rail=document.getElementById('rail');
function ytAPI(){if(window.YT&&window.YT.Player)return Promise.resolve();return new Promise(res=>{const prev=window.onYouTubeIframeAPIReady;window.onYouTubeIframeAPIReady=()=>{prev&&prev();res()};if(!document.getElementById('ytapi')){const s=document.createElement('script');s.id='ytapi';s.src='https://www.youtube.com/iframe_api';s.onerror=()=>{s.remove();PV&&PV.fail&&PV.fail()};document.head.appendChild(s)}})}
async function openPlayer(cfg){PV=cfg;pv.classList.add('on');document.body.style.overflow='hidden';document.getElementById('pvt').textContent=cfg.title;
 pvp.innerHTML='<p class="now-l">Loading video…</p>';rail.innerHTML='';
 const slow=setTimeout(()=>{if(PV===cfg&&!cfg.ok)cfg.fail()},15000);
 await ytAPI();if(PV!==cfg||cfg.broken)return;
 document.getElementById('ytbox').outerHTML='<div id="ytbox"></div>';
 YP=new window.YT.Player('ytbox',{host:'https://www.youtube-nocookie.com',videoId:cfg.vid,playerVars:{rel:0,modestbranding:1,playsinline:1,cc_load_policy:1,cc_lang_pref:'en',hl:'en',disablekb:1,iv_load_policy:3},
  events:{onReady:()=>{if(PV!==cfg||cfg.broken)return;cfg.ok=1;clearTimeout(slow);cfg.ready()},onError:()=>{if(PV===cfg)cfg.fail()},onStateChange:e=>{if(e.data===0&&PV&&PV.ended&&PV.armed){clearInterval(tick);PV.ended()}}}});
}
function closePlayer(){clearInterval(tick);try{YP&&YP.destroy()}catch(e){}YP=null;const c=PV;PV=null;pv.classList.remove('on');document.body.style.overflow='';render();c&&c.btn&&setTimeout(()=>{const b=document.getElementById('openV');b&&b.focus()},50)}
document.getElementById('pvx').onclick=closePlayer;
function playRange(s,e){if(!YP||!PV||PV.broken)return;PV.segEnd=e;PV.armed=false;
 try{YP.seekTo(s,true);YP.playVideo();YP.setPlaybackRate(rate)}catch(err){}
 clearInterval(tick);tick=setInterval(()=>{if(!YP||!YP.getCurrentTime||!PV)return;const t=YP.getCurrentTime();
  if(t>=s-1&&t<e)PV.armed=true;
  if(PV.armed&&t>=e){YP.pauseVideo();clearInterval(tick);PV.ended&&PV.ended()}else if(t<s-1.5||(!PV.armed&&t>e+3)){YP.seekTo(s,true)}},250)}
const ctlBar=(extra)=>`<div class="ctl">${extra||''}<button class="btn" id="spd">${I('gauge')}Speed: ${rate===1?'normal':'slow'}</button></div>`;
function bindSpd(){const b=document.getElementById('spd');b&&(b.onclick=()=>{rate=rate===1?.75:1;try{YP.setPlaybackRate(rate)}catch(e){}b.innerHTML=I('gauge')+'Speed: '+(rate===1?'normal':'slow')})}

function openQuiz(k){const V=VIDS[k];let seg=Math.min(passed(k).length,V.segs.length-1),qi=0,picked=new Set();
 const drawRail=()=>{const p=passed(k);rail.innerHTML=V.segs.map((s,i)=>{const ok=p.includes(i),open=ok||i===p.length;return `<button data-sg="${i}" class="${i===seg?'now':ok?'ok':''}" ${open?'':'disabled'}>${ok?'✓':open?'▶':'🔒'} ${esc(s.l)}</button>`}).join('');
  rail.querySelectorAll('[data-sg]').forEach(b=>b.onclick=()=>{seg=+b.dataset.sg;watch()})};
 const watch=()=>{qi=0;PV.ended=ask;drawRail();const S=V.segs[seg];
  if(PV.broken){pvp.innerHTML=outside(V.id,S.s,`Part ${seg+1} of ${V.segs.length}: ${esc(S.l)}. Watch to ${clock(S.e)}.`)+`<p style="margin:12px 0 0"><button class="btn pri" id="oq">Go to question ${I('chevron-right')}</button></p></div>`;document.getElementById('oq').onclick=ask;return}
  pvp.innerHTML=`<p class="now-l">Part ${seg+1} of ${V.segs.length}: <b>${esc(S.l)}</b></p>${ctlBar(`<button class="btn" id="rw">${I('rotate-ccw')}Rewatch part</button><button class="btn" id="sk">${I('circle-help')}Go to question</button>`)}`;
  playRange(S.s,S.e);document.getElementById('rw').onclick=()=>playRange(S.s,S.e);
  const sk=document.getElementById('sk');passed(k).includes(seg)?sk.onclick=ask:sk.remove();bindSpd()};
 const ask=()=>{try{YP.pauseVideo()}catch(e){}clearInterval(tick);PV.ended=null;const S=V.segs[seg],Q=S.qs[qi],multi=Array.isArray(Q.a);picked=new Set();
  pvp.innerHTML=`<div class="qp pop"><div class="lab">Stop ${seg+1} · Question ${qi+1} of ${S.qs.length}</div><p class="qq">${Q.q}</p>
  <div class="opts">${Q.o.map((o,i)=>`<button class="chip" data-a="${i}">${o}</button>`).join('')}</div>
  ${multi?'<p style="margin:12px 0 0"><button class="btn pri" id="chk">Check</button></p>':''}<div id="fb"></div></div>`;
  const fb=pvp.querySelector('#fb');
  const right=()=>{pvp.querySelectorAll('[data-a]').forEach(b=>{b.disabled=true;if(multi?Q.a.includes(+b.dataset.a):+b.dataset.a===Q.a)b.classList.add('right')});
   const lastQ=qi===S.qs.length-1,lastS=seg===V.segs.length-1;
   if(lastQ){const p=passed(k);if(!p.includes(seg)){p.push(seg);D('vp_'+k,p)}if(passed(k).length>=V.segs.length)S.done=1}
   fb.innerHTML=`<div class="fb g">Yes! ${Q.x?esc(Q.x):''}</div><p style="margin:12px 0 0"><button class="btn pri" id="go2">${!lastQ?'Next question':lastS?'Finish video':'Keep watching'} ${I('chevron-right')}</button></p>`;
   drawRail();
   document.getElementById('go2').onclick=()=>{if(!lastQ){qi++;ask();return}
    const all=passed(k).length>=V.segs.length;
    if(all&&lastS){finish(k,true);pvp.innerHTML=`<div class="qp pop"><p class="qq">Video complete!</p><p>You answered every stop. Close the video and tap Next.</p><button class="btn pri" id="cl">Close video</button></div>`;document.getElementById('cl').onclick=closePlayer;drawRail();return}
    seg=all?seg+1:passed(k).length;watch()}};
  const wrong=b=>{const ms=D('miss_'+k)||[],key=seg+'-'+qi;if(!ms.includes(key)){ms.push(key);D('miss_'+k,ms)}if(b){b.classList.remove('wrong');void b.offsetWidth;b.classList.add('wrong')}
   fb.innerHTML=`<div class="fb b">Not yet. Hint: ${esc(Q.h)}</div><p style="margin:12px 0 0"><button class="btn" id="rw2">${I('rotate-ccw')}Rewatch this part</button></p>`;
   document.getElementById('rw2').onclick=()=>watch()};
  pvp.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{const i=+b.dataset.a;
   if(multi){picked.has(i)?picked.delete(i):picked.add(i);b.classList.toggle('sel')}else{i===Q.a?right():wrong(b)}});
  if(multi)document.getElementById('chk').onclick=()=>{const ok=picked.size===Q.a.length&&Q.a.every(x=>picked.has(x));ok?right():wrong()};
  pvp.querySelector('.qp').scrollIntoView({block:'nearest',behavior:'smooth'})};
 openPlayer({vid:V.id,title:V.title,btn:1,ready:()=>{if(passed(k).length>=V.segs.length)seg=0;watch()},fail(){if(this.broken)return;this.broken=1;clearInterval(tick);dropPlayer();watch()}})}

function openTut(t,ci,onEnd){const T=TUTS[t];let c=ci;
 const go=()=>{const C=T.ch[c];rail.innerHTML=T.ch.map((x,i)=>`<button data-c2="${i}" class="${i===c?'now':''}">${esc(x[0])}</button>`).join('');
  rail.querySelectorAll('[data-c2]').forEach(b=>b.onclick=()=>{c=+b.dataset.c2;go()});
  PV.ended=()=>{onEnd&&onEnd(t,c);pvp.innerHTML=`<p class="now-l">Done: <b>${esc(C[0])}</b>. Now pause and try it yourself!</p>${ctlBar(`<button class="btn" id="rw">${I('rotate-ccw')}Watch again</button>${c<T.ch.length-1?'<button class="btn pri" id="nx">Next step '+I('chevron-right')+'</button>':''}`)}`;
   document.getElementById('rw').onclick=go;const nx=document.getElementById('nx');nx&&(nx.onclick=()=>{c++;go()});bindSpd()};
  pvp.innerHTML=`<p class="now-l">Step: <b>${esc(C[0])}</b></p>${ctlBar(`<button class="btn" id="rw">${I('rotate-ccw')}Restart step</button>`)}`;
  document.getElementById('rw').onclick=go;bindSpd();playRange(C[1],C[2])};
 openPlayer({vid:T.id,title:T.title,ready:go,fail(){if(this.broken)return;this.broken=1;clearInterval(tick);dropPlayer();rail.innerHTML='';pvp.innerHTML=outside(T.id,T.ch[c][1],esc(T.ch[c][0]))+'</div>'}})}


const QSEC=30,PASS=7;let qTimer=null;
function runQuiz(box){const QZ=S.tier==='novice'&&C.upq?C.upq.map(x=>[x[0],x[1],0]).concat(QZ0).slice(0,10):QZ0;let qi=0,score=0;const order=shuffle(QZ.map((_,i)=>i));
 const next=()=>{clearInterval(qTimer);if(qi>=QZ.length)return end();const Q=QZ[order[qi]],opts=shuffle(Q[1].map((t,i)=>({t,ok:i===Q[2]})));let left=QSEC,locked=false;
  box.innerHTML=`<div class="card pop"><div class="qtop"><span>Question ${qi+1} of ${QZ.length}</span><span class="qsec" id="qs">${QSEC}</span></div><div class="tbar" id="tb"><i style="width:100%"></i></div>
  <p class="big" style="margin:4px 0 16px">${Q[0]}</p><div class="qopts">${opts.map((o,i)=>`<button class="chip" data-q="${i}">${o.t}</button>`).join('')}</div><div id="qf" style="margin-top:12px;font-weight:700;min-height:26px"></div></div>`;
  const done_=(pick)=>{if(locked)return;locked=true;clearInterval(qTimer);const bs=box.querySelectorAll('[data-q]');
   bs.forEach((b,i)=>{b.disabled=true;if(opts[i].ok)b.classList.add('right');else if(i===pick)b.classList.add('bad')});
   const ok=pick!=null&&opts[pick].ok;if(ok)score++;
   box.querySelector('#qf').innerHTML=pick==null?'<span style="color:#ff9a9a">Time’s up!</span>':ok?'<span style="color:var(--good)">Correct!</span>':'<span style="color:#ff9a9a">Not quite.</span>';
   qi++;setTimeout(next,1400)};
  box.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>done_(+b.dataset.q));
  const t0=Date.now();qTimer=setInterval(()=>{left=Math.max(0,QSEC-(Date.now()-t0)/1000);const s=box.querySelector('#qs'),tb=box.querySelector('#tb');if(!s){clearInterval(qTimer);return}
   s.textContent=Math.ceil(left);tb.firstChild.style.width=(left/QSEC*100)+'%';const low=left<=10;s.classList.toggle('low',low);tb.classList.toggle('low',low);if(left<=0)done_(null)},100);
  box.scrollIntoView({block:'nearest'})};
 const end=()=>{const log=D('quizLog')||[];log.push({s:score,at:Date.now()});D('quizLog',log);const ok=score>=PASS,pct=score*10;
  box.innerHTML=`<div class="card pop" style="text-align:center;padding:28px;border-color:${ok?'var(--good)':'#ff6b6b'}"><p class="qsec" style="font-size:44px;margin:0;color:${ok?'var(--good)':'#ff7a7a'}">${score}/10</p><p class="big" style="margin:6px 0">${pct}% · ${ok?'You passed!':'Not yet. You need 7'}</p>
  <p style="margin:0 0 18px">${ok?'Great work. Tap Next.':'Do the lessons again. Then take the quiz again.'}</p>
  ${ok?'':'<button class="btn pri" id="rev">'+I('rotate-ccw')+'Do the lessons again</button>'}</div>`;
  if(ok)finish('quiz',true);else box.querySelector('#rev').onclick=reviewModule};
 next()}


/* under 7: the lessons lock again. The student's own work stays. */
function reviewModule(){const less=P.filter(p=>['v1','match','order','spot'].includes(p.id));less.forEach(p=>{delete S.done[p.id];delete S.d[p.id];delete S.d['vp_'+p.id];delete S.d['miss_'+p.id]});S.cur=P.findIndex(p=>less.includes(p));save();render();window.scrollTo(0,0)}

/* ---------- submission ---------- */
function report(){const s=D('self')||{},lg=D('log')||[],q=D('quizLog')||[];return [`Level: ${L().n}`,`Client: ${isMe()?'Myself':cname()+(D('client')==='own'?' (own client)':'')}`,`Work: ${D('line')||''}`,`Reflection: ${D('refl')||''}`,`Self-check (1-5): ${CRIT.map(c=>s[c[0]]||'-').join(' / ')}`,`Quiz: ${q.length?Math.max(...q.map(x=>x.s)):0}/10`,`Growth Log: ${lg.length} entries, ${lg.reduce((a,e)=>a+(+(e&&e.mins)||0),0)} minutes`,`Changed after testing: ${D('chg')||''}`].join('\n')}
function mountSubmit(el){const g=i=>el.querySelector(i),nm=g('#snm'),lk=g('#slink'),sh=g('#sshare'),rf=g('#sref'),msg=g('#smsg');
 nm.value=D('name')||'';nm.oninput=()=>D('name',nm.value);rf.value=D('refl')||'';rf.oninput=()=>D('refl',rf.value);lk.value=D('slink')||'';lk.oninput=()=>D('slink',lk.value);
 const drawSh=()=>{const on=!!D('sshare');sh.classList.toggle('on',on);sh.setAttribute('aria-pressed',on);sh.querySelector('.box').innerHTML=on?I('check'):''};drawSh();sh.onclick=()=>{D('sshare',!D('sshare'));drawSh()};
 g('#ssend').onclick=()=>{const link=lk.value.trim(),bad=(t,i)=>{msg.innerHTML=`<span style="color:#ff9a9a">${t}</span>`;i&&i.focus()};
  if(!nm.value.trim())return bad('Add your name.',nm);if(!/^https?:\/\/\S+\.\S+/.test(link))return bad('Paste your link. It starts with https://',lk);
  if(!D('sshare'))return bad('Turn on sharing. Then tick the box.',sh);if(rf.value.trim().length<15)return bad('Write a little more.',rf);
  const live=linked&&!review;D('submitted',{at:Date.now(),link,live});delete S.d.approval;finish('submit',true);
  if(live)sendComplete();flush();render(true);window.scrollTo(0,0)}}
function sendComplete(){const q=D('quizLog')||[],s=D('submitted')||{};post('pflx_mod_complete',{score:q.length?Math.max(...q.map(x=>x.s))*10:0,finalState:snapshot(),submission:{link:s.link||'',screenshot:'',description:report()}})}
function summary(){const n=(D('name')||'').trim()||'(no name)',raw=n.toLowerCase()+'|'+S.tier+'|'+pct()+'|'+MOD;let h=5381;for(const c of raw)h=((h<<5)+h+c.charCodeAt(0))>>>0;
 return `${plain(C.t)}\nName: ${n}\nDone: ${pct()}%\n${report()}\nLink: ${(D('submitted')||{}).link||'not submitted'}\nCode: CP-${h.toString(36).toUpperCase().slice(0,6)}`}

/* ---------- core ---------- */
const done=id=>!!S.done[id];
const firstOpen=()=>{const i=P.findIndex(p=>!S.done[p.id]&&!p.opt);return i<0?P.length-1:i};
const reach=i=>review||i<=Math.max(firstOpen(),S.cur);
function mark(id){if(S.done[id])return;S.done[id]=true;const p=P.find(x=>x.id===id);if(p&&p.cp&&!(D('cps')||[]).includes(p.cp[0])){D('cps',(D('cps')||[]).concat(p.cp[0]));D('lastCp',p.cp[1]);post('pflx_mod_checkpoint',{checkpointId:p.cp[0],label:p.cp[1]})}
 const q=D('quizLog')||[];post('pflx_mod_progress',{percent:pct()});post('pflx_mod_stat',{stats:[{key:'quiz',label:'Quiz',value:q.length?Math.max(...q.map(x=>x.s)):0,max:10},{key:'growthLog',label:'Growth Log',value:(D('log')||[]).filter((_,i)=>logOk(i)).length,max:L().logs}]});save()}
function finish(id,quiet){mark(id);if(!quiet)render(true);else bar()}
/* done without redrawing the page, so typing is never interrupted */
function finishLive(id){if(S.done[id])return;mark(id);const t=document.getElementById('task');if(t){t.outerHTML=task('',true);document.getElementById('task').classList.add('pop')}bar()}
function go(i){if(i<0||i>=P.length||!reach(i))return;clearInterval(qTimer);clearInterval(slT);S.cur=i;save();stopSay();render();window.scrollTo(0,0);document.getElementById('stage').focus({preventScroll:true})}
function bar(){const cp=P[S.cur];S.pid=cp.id;if((cp.opt||cp.auto)&&!S.done[cp.id])mark(cp.id);
 document.getElementById('uname').innerHTML=cp.u?'Phase '+cp.u+'<span class="lvn"> · '+L().n+'</span>':plain(C.t);
 const pc=pct();document.getElementById('pct').textContent=pc+'%';
 document.getElementById('track').innerHTML=P.map((p,i)=>`<div class="seg ${S.done[p.id]?'done':''} ${i===S.cur?'cur':''} ${i&&p.u!==P[i-1].u?'ustart':''}"></div>`).join('')+`<div class="head" style="left:calc(${(S.cur+.5)/P.length*100}% - 1.5px)"></div>`;
 const nx=document.getElementById('next'),last=S.cur===P.length-1,ok=S.done[cp.id]||review;nx.disabled=!ok||last;nx.innerHTML=ok?'Next'+I('chevron-right'):I('lock')+'Next';nx.style.visibility=last?'hidden':'visible';
 document.getElementById('back').style.visibility=S.cur?'visible':'hidden';
 document.getElementById('tocList').innerHTML=P.map((p,i)=>`${!i||p.u!==P[i-1].u?`<p class="toch">${p.u?'Phase '+p.u+' · ':''}${UNITS[p.u].name}</p>`:''}<button class="toc ${i===S.cur?'cur':''} ${S.done[p.id]?'d':''}" data-g="${i}" ${reach(i)?'':'disabled'}><span class="st">${I(S.done[p.id]?'circle-check':reach(i)?'circle':'lock')}</span><span>${i+1}. ${p.t}${p.opt?' <span class="mut">optional</span>':''}</span></button>`).join('');
 document.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{closeD();go(+b.dataset.g)})}
function render(pulse){const p=P[S.cur],el=document.getElementById('stage');document.body.style.setProperty('--pagebg','url('+A+BG[p.u]+'.jpg)');document.getElementById('rv').hidden=!review;el.innerHTML=p.html();p.mount&&p.mount(el);bar();if(pulse){const t=document.getElementById('task');t&&t.classList.add('pop')}}
function stopSay(){try{speechSynthesis.cancel()}catch(e){}}
document.getElementById('say').onclick=()=>{try{stopSay();const u=new SpeechSynthesisUtterance(P[S.cur].say);u.lang='en-US';u.rate=.9;speechSynthesis.speak(u)}catch(e){}};
document.getElementById('next').onclick=()=>go(S.cur+1);document.getElementById('back').onclick=()=>go(S.cur-1);
const dr=document.getElementById('drawer'),dim=document.getElementById('dim'),mb=document.getElementById('menuBtn');
const closeD=()=>{dr.classList.remove('on');dim.classList.remove('on');dr.inert=true};dr.inert=true;
mb.onclick=()=>{dr.inert=false;dr.classList.add('on');dim.classList.add('on');const c=dr.querySelector('.toc.cur');c&&c.focus()};dim.onclick=closeD;
const md=document.getElementById('modal');
document.getElementById('resetBtn').onclick=()=>{closeD();md.classList.add('on');document.getElementById('noReset').focus()};document.getElementById('noReset').onclick=()=>md.classList.remove('on');
function reset(){const t=S.locked?S.tier:'',k=S.locked;S=fresh();S.tier=t;S.locked=k;buildPages();save();md.classList.remove('on');render()}
document.getElementById('yesReset').onclick=reset;
document.addEventListener('keydown',e=>{if(/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;if(document.getElementById('zm').classList.contains('on')){if(e.key==='Escape')closeZ();return}
 if(pv.classList.contains('on')){if(e.key==='Escape')closePlayer();return}if(e.key==='Escape'){closeD();md.classList.remove('on')}
 if(md.classList.contains('on')||dr.classList.contains('on'))return;if(e.key==='ArrowRight'&&(S.done[P[S.cur].id]||review))go(S.cur+1);if(e.key==='ArrowLeft')go(S.cur-1)});

/* ---------- Nexus Studio beside the module ---------- */
if(shell){document.addEventListener('click',e=>{if(e.target.closest('[data-nxo]'))openStudio()});
 window.addEventListener('message',e=>{if(e.source!==window.parent||e.origin!==location.origin)return;const m=e.data;if(m&&m.v===1&&m.type==='studio_state'){studio=m.payload;document.querySelectorAll('[data-nxs]').forEach(x=>x.innerHTML=nexIn())}})}

/* ---------- Core Pathways connection ---------- */
function start(){buildPages();if(!reach(S.cur))S.cur=firstOpen();render()}
if(framed)window.addEventListener('message',e=>{if(e.source!==window.parent)return;const m=e.data;if(!m||m.v!==1||typeof m.type!=='string')return;const p=m.payload||{};
 if(m.type==='pflx_mod_init'){const o=p.save&&(p.save.state||p.save);
  /* a second init can bring a newer cloud save; take it only when it is further along */
  if(linked&&!(o&&o.done&&Object.keys(o.done).length>Object.keys(S.done).length))return;
  load(o);linked=true;const c=p.context||{};if(LV[c.tier]){S.tier=c.tier;S.locked=true}
  if(p.player){if(p.player.isHost)review=true;if(!S.d.name&&p.player.brand)S.d.name=p.player.brand}
  start();post('pflx_mod_progress',{percent:pct()})}
 else if(m.type==='pflx_mod_approval_result'){D('approval',{approved:!!p.approved,xcAwarded:+p.xcAwarded||0,note:String(p.note||''),at:Date.now()});if(['submit','finish'].includes(P[S.cur].id))render()}
 else if(m.type==='pflx_mod_command'){if(p.command==='reset'||p.action==='reset')reset();else if((p.command||p.action)==='force_complete')sendComplete()}
 else if(m.type==='pflx_mod_teardown')flush()});
addEventListener('pagehide',flush);
if(!framed||!linked){try{if(!framed)load(JSON.parse(localStorage.getItem(KEY)))}catch(e){}if(LV[QP.get('tier')])S.tier=QP.get('tier')}
start();
post('pflx_mod_ready',{moduleId:MOD,name:plain(C.t),version:VER,protocolVersion:1,capabilities:{progress:true,stats:true,checkpoints:true,coop:false,submission:true,hostDashboard:true}});
})();
