/* The PFLX season template as modules: one module for each project, and each turn-in in only one module.
   course.part: alterego, brandbuilder (Phase 1), sparklab, workshop, feedforward, exhibit. course.guide.own lists the turn-ins.
   The student's project (client, problem, idea, last entry number) is saved with each module, in `project`. Core Pathways sends it to the next module and to every course (pflx_mod_project). This browser keeps a copy. Students can also type the answers on the "Bring your work" page.
   boot.js loads this before engine.js when a course has flow:'guide'. engine.js calls PFLX_FLOW once, before the first page.
   Letters, template ids, session counts and links: course.guide. They follow pflx-platform public/activity-guide/map.json, not the ASBGV class guide.
   T1, T2... are short names used only in this file. Core Pathways gets the template id, such as sparklab.t1. */
window.PFLX_FLOW=function(E){
'use strict';
const {C,LIB,ALL,UNITS,LV,D,I,isS,isMe,cname,needs,who,kick,task,done,v,esc,plain,fill,ticks,mountTicks,fieldsPage,mountFields,nexBtn,zoomFig,bindZoom,bindHelm,finishLive}=E;
const PART=C.part,AE=PART==='alterego',BB=PART==='brandbuilder',EX=PART==='exhibit',G=C.guide,OWN=G.cps.filter(c=>G.own.includes(c.id)),LK=G.links,NUM=id=>id.slice(1),CP={},LT=id=>CP[id].l,REF=id=>{const c=CP[id],a=G.cps.filter(x=>x.l===c.l);return a.length>1?`${c.l} · part ${a.indexOf(c)+1}`:c.l};let at=0;
G.cps.forEach(c=>{if(OWN.includes(c)){c.base=at;at+=c.s||0}CP[c.id]=CP[c.t]=c});
const LOGS=at;
if(!AE)Object.values(LV).forEach(x=>{const a=OWN[0].l,b=OWN[OWN.length-1].l;x.t='Checkpoint '+a+(a===b?'':(OWN.length>2?' to ':' and ')+b);x.sp=1});

const ok=k=>(D(k)||'').trim().length>2;
const link=(u,t)=>`<a class="btn" href="${u}" target="_blank" rel="noopener" style="text-decoration:none">${I('external-link')}${t}</a>`;
const head=(ic,t,h,lead)=>`${kick(ic,t)}<h2>${h}</h2><p class="lead">${lead}</p>`;
const copyBox=(label)=>`<p style="margin:16px 0 0"><button class="btn" data-cb>${I('copy')}${label}</button> <span data-cbo role="status" style="color:var(--good);font-weight:700"></span></p>`;
const bindCopy=(el,txt)=>{const b=el.querySelector('[data-cb]');if(b)b.onclick=async()=>{const o=el.querySelector('[data-cbo]');try{await navigator.clipboard.writeText(txt());o.textContent='Copied!'}catch(e){o.textContent='Copy did not work here. Type it in Canva.'}}};
/* a page is done when every test passes; it is checked again after each change */
const watch=(el,id,all)=>{const f=()=>{if(all())finishLive(id)};el.addEventListener('input',f);el.addEventListener('click',()=>setTimeout(f,0));f()};
const ticked=(k,n)=>(D(k)||[]).length>=n;
/* the Activity Guide's AI helpers (course.guide.ai). gem: the same helper is also an X-Gem inside X-Bot */
const aiCard=(k,more)=>{const a=G.ai[k];return `<div class="card" style="margin-top:18px"><b class="big">${I(a.ic)} ${a.n}</b><p style="margin:6px 0 12px">${a.d}</p>${more||''}<div class="chips">${link(LK[a.u],a.b||'Open '+a.n)}</div>${a.gem?`<p class="mut" style="margin:10px 0 0">You can also open X-Bot in PFLX. Tap X-Gems.</p>`:''}</div>`};
const withAi=(p,k,when)=>{const h=p.html;p.html=function(){return h.call(this)+(when&&!when()?'':aiCard(k))};return p};
/* ticks that save, but do not finish the page on their own */
const mountSoft=(el,k)=>{const b=el.querySelector('[data-t="'+k+'"]');mountTicks(b,k,1e9)};
const soft=(k,a)=>`<div data-t="${k}">${ticks(k,a)}</div>`;
const fieldsSoft=(el,keys)=>keys.forEach(k=>{const i=el.querySelector('[data-f="'+k+'"]');i.oninput=()=>D(k,i.value)});

/* ---------- a checkpoint that has closed is skipped, and is never reported as done ---------- */
const shut=id=>(D('closed')||[]).includes(id);
const cpOf=id=>({get cp(){return shut(id)?null:[CP[id].t,REF(id)+': '+CP[id].n]}});
const shutBox=id=>`<details class="more"><summary>${I('lock')}Is this checkpoint closed?</summary><p>You can’t turn it in now. Skip it. Work on the one that is open.</p><p><button class="btn" data-shut>Skip ${REF(id)}</button></p></details>`;
const shutNote=id=>`<div class="warn" style="max-width:none;margin:0 0 18px">${I('lock')}<div><b>You skipped ${REF(id)}.</b><br>Your host will see this.<p style="margin:10px 0 0"><button class="btn" data-open>Open it again</button></p></div></div>`;
const bindShut=(el,id,pid)=>{const s=el.querySelector('[data-shut]'),o=el.querySelector('[data-open]');
 if(s)s.onclick=()=>{D('closed',(D('closed')||[]).concat(id));E.finish(pid)};
 if(o)o.onclick=()=>{D('closed',(D('closed')||[]).filter(x=>x!==id));delete E.S().done[pid];E.save();E.render()}};

/* ---------- Growth Log sessions ---------- */
const sess=(c,i)=>c.base+i;
const sessHtml=c=>{const n=c.s,first=[...Array(n).keys()].find(i=>!E.logOk(sess(c,i)));
 return [...Array(n).keys()].map(i=>{const k=sess(c,i),fin=E.logOk(k);return `<details class="more sess" data-s="${k}" ${i===first?'open':''}><summary><span data-sd>${I(fin?'circle-check':'sprout')}</span> Session ${i+1} of ${n}<span class="mut">30 minutes or more</span></summary>${E.logStart(k)}<p class="sb">${I('wrench')} Now build for 30 minutes or more.</p>${E.logEnd(k)}${E.helmBox(k)}</details>`}).join('')};
const sessMount=(el)=>el.querySelectorAll('[data-s]').forEach(d=>{const k=+d.dataset.s,f=()=>{if(E.logOk(k))d.querySelector('[data-sd]').innerHTML=I('circle-check')};E.mountLogStart(d,k,f);E.mountLogEnd(d,k,f);bindHelm(d)});
const sessOk=c=>[...Array(c.s).keys()].every(i=>E.logOk(sess(c,i)));

/* ---------- Tester Cards: four in Rho, then a short retest in each Exhibit checkpoint ---------- */
const RETEST={T10:['Someone who tested before','user-check'],T11:['One new person','user'],T12:['2 people','users']};
const tk=k=>['w','c','m','x'].map(x=>'ff'+k+x);
const testCard=(n,t,ic)=>{const k=tk(n);return `<div class="card" style="margin-bottom:16px"><b class="big">${I(ic)} Tester Card: ${t}</b><p style="margin:6px 0 0">Let them try it. Do not explain it. Then ask.</p>${fieldsPage('x',[{k:k[0],l:'What works?'},{k:k[1],l:'What is not clear?'},{k:k[2],l:'What is missing?'},{k:k[3],l:'So I will change…'}])}</div>`};

const toMC=id=>`Open Mission Control. Turn it in on the <b>${LT(id)}</b> task.`;
const turnIn=(id,what)=>soft('ti'+id,[`Get these ready: ${what}.`,toMC(id)]);
const buildPage=(id,h,lead)=>{const c=CP[id],pid='cp'+NUM(id);
 return Object.assign(Object.defineProperties({},Object.getOwnPropertyDescriptors(cpOf(id))),{id:pid,g:id,u:2,t:h,
 say:`Checkpoint ${LT(id)}. ${h}. ${lead} Build for ${c.s} session${c.s>1?'s':''}. Each session is thirty minutes or more. Fill in your Growth Log. Then turn it in.`});};
/* this course runs across two seasons (course.guide.pause): say so at the break. Saved work is kept by level. */
const pauseNote=()=>`<div class="warn" style="max-width:none;margin:18px 0 0">${I('calendar-check')}<div><b>Season 3 ends after this checkpoint.</b><br>Your work is saved. Come back in Season 4 for ${LT('T11')}.<br>Pick the same level: <b>${E.level()}</b>.</div></div>`;
const addBuild=(id,h,lead,what,lines)=>{const c=CP[id],T=RETEST[id],p=buildPage(id,h,lead),pid=p.id,K='R'+NUM(id);
 p.html=()=>`${head('wrench',REF(id),h,lead)}${shut(id)?shutNote(id):`${task(`${c.s} session${c.s>1?'s':''}${T?', 1 Tester Card':''} and turn in`,done(pid))}${lines?`<ul>${lines.map(x=>`<li>${x}</li>`).join('')}</ul>`:''}<p style="margin:0 0 4px" class="chips">${nexBtn()}</p>${sessHtml(c)}<div style="margin-top:18px"></div>${T?testCard(K,T[0],T[1]):''}${aiCard('protodev')}<div style="margin-top:18px">${turnIn(id,what)}</div>${G.pause===id?pauseNote():''}${done(pid)?'':shutBox(id)}`}`;
 p.mount=el=>{bindShut(el,id,pid);if(shut(id))return;sessMount(el);mountSoft(el,'ti'+id);if(T)fieldsSoft(el,tk(K));
  watch(el,pid,()=>sessOk(c)&&ticked('ti'+id,2)&&(!T||tk(K).every(ok)))};
 return p};

/* ---------- pick a studio, then see its first steps ---------- */
const ST={d3:['3D or a place','box','A room, an object, a city',['new3d','shapes','mat'],'world','3D &amp; Games'],
g2:['A 2D game','gamepad-2','A game people play',['g2new','g2ground','g2goal'],'world','3D &amp; Games'],
design:['Design','layout-grid','A poster, a brand, an app screen',['dsize','dwords','dcolor'],'design','Design'],
art:['Art','paintbrush','A drawing or an animation',['anew','asketch','alayer'],'art','Art'],
sound:['Sound','music','A song, a show, game sounds',['beat','melody','mix'],'sound','Sound'],
video:['Video','video','A film, an ad, a lesson',['vimp','vcut','vtext'],'video','Video'],
pre:['Story','book-open','A script, a comic plan, a show',['mood','script','shots'],'script','Pre-Production']};
const stu=()=>ST[D('studio')]||ST.design;
const step=i=>{const s=stu();return i===0?[LIB.R[s[3][0]][0],'Open Nexus Studio','Your studio is '+s[5]+'.',['Tap <b>Open Nexus Studio</b>.','Sign in with your brand name or email, and your PIN.',`Tap <b>${s[5]}</b> at the top.`]]:i===4?LIB.SAVE[s[4]]:LIB.R[s[3][i-1]]};
const stepPage=i=>({id:'st'+i,g:'T6',u:2,on:'starter novice',get t(){return 'Nexus: '+plain(fill(step(i)[1]))},
 get say(){const x=step(i);return plain(fill(x[1]))+'. '+plain(fill(x[2]))+' '+x[3].map((s,j)=>'Step '+(j+1)+'. '+plain(fill(s))).join(' ')},
 html(){const x=step(i);return `${head('box','Nexus Studio',fill(x[1]),fill(x[2]))}${task('Do each step. Then tick it.',done('st'+i))}
 <div class="nxg"><div>${ticks('st'+i,x[3].map(fill))}<p style="margin:16px 0 0">${nexBtn()}</p></div>${zoomFig(x[0],plain(fill(x[1])))}<figcaption>Tap the picture to make it bigger.</figcaption></figure></div>`},
 mount(el){mountTicks(el,'st'+i,3);bindZoom(el)}});

const em=()=>LIB.EM.map((e,i)=>e[2]+': '+(D('em_'+e[0])||(LIB.CL[D('client')]?plain(LIB.CL[D('client')][4][i]):''))).join('\n');
const problem=()=>`${needs()} ${D('need')||'…'} because ${D('why')||'…'}`;
const vision=()=>`We help ${D('vi_who')||'…'} to ${D('vi_do')||'…'} so that ${D('vi_why')||'…'}.`;
const live=(el,fn)=>{const o=el.querySelector('#pvw'),w=()=>o.textContent=fn();el.addEventListener('input',w);w()};
const sentence=l=>`<div class="card" style="margin-top:18px;border-color:var(--yel)"><span class="mut">${l}</span><p class="big" id="pvw" style="margin:4px 0 0"></p></div>`;
const fieldPage=(id,g,u,t,say,ic,tag,lead,defs,extra,after)=>({id,g,u,t,say,html(){return `${head(ic,tag,t,typeof lead==='function'?lead():lead)}${task(`Fill in all ${defs().length} boxes`,done(id))}${fieldsPage(id,defs())}${extra?extra():''}`},mount(el){mountFields(el,id,defs().map(d=>d.k));after&&after(el)}});
const tickPage=(id,g,u,t,say,ic,tag,lead,arr,extra,after,more)=>Object.assign({id,g,u,t,say,html(){return `${head(ic,tag,t,lead)}${task(`Do all ${arr.length} steps`,done(id))}${ticks(id,arr)}${extra?extra():''}`},mount(el){mountTicks(el,id,arr.length);after&&after(el)}},more||{});
const turnPage=(g,arr,label,txt)=>{const id='t'+NUM(g),p=tickPage(id,g,g==='T2'?2:1,`Turn in your ${{T1:'character',T2:'brand',T3:'client work'}[g]||'idea'}`,`Checkpoint ${LT(g)}. Turn in your work. `+arr.map(plain).join(' '),'send',REF(g),label?'Add your work to Canva. Then turn it in.':'Check your slides. Then turn them in.',arr,label?()=>copyBox(label):null,label?el=>bindCopy(el,txt):null);return Object.defineProperties(p,Object.getOwnPropertyDescriptors(cpOf(g)))};
const span=x=>x[1]?(['Alpha','Theta','Kappa','Tau'].includes(x[0])?x[0]+' and '+x[1]:x[0]+' to '+x[1]):x[0];

/* ---------- answers that go from module to module ---------- */
const PK=()=>'pflx-guide-pack-'+(E.pid()||'solo'),KEEP=['client','ownname','need','why','line','chg'];
const pack=()=>{try{return JSON.parse(localStorage.getItem(PK()))||{}}catch(e){return {}}};
const entries=()=>(+D('lastno')||0)+(D('log')||[]).filter((_,i)=>E.logOk(i)).length;
const keepPack=()=>{if(E.review())return;const p=pack();let n=0;KEEP.forEach(k=>{const x=D(k);if(x&&x!==p[k]){p[k]=x;n=1}});const c=entries();if(c>(p.lastno||0)){p.lastno=c;n=1}if(n)try{localStorage.setItem(PK(),JSON.stringify(p))}catch(e){}};
/* ---------- the student's project: saved with every module of the four seasons, under one id ---------- */
const PROJID='bb',EMK=LIB.EM.map(e=>'em_'+e[0]),PKEY=['ownname','need','why'].concat(EMK,['line','chg','lastno']);
const base=()=>D('bb')||{};
const project=()=>{if(AE)return null;const b=base(),d=E.S().d,o={id:PROJID,title:'My BrandBuilder project',camp:BB?D('camp')===1:!!b.camp};
 PKEY.forEach(k=>{const x=k==='lastno'?String(Math.max(+b.lastno||0,entries())||''):typeof d[k]==='string'?d[k].trim():b[k];if(x)o[k]=x});
 /* later modules ask only for a name. Keep the season client when the name is the same. */
 o.client=!BB&&LIB.CL[b.client]&&(!d.ownname||d.ownname.trim()===LIB.CL[b.client][0])?b.client:d.client||b.client;if(!o.client)return null;
 if(BB&&!E.S().done.client)return null;
 if(o.client!=='own')delete o.ownname;else if(!o.ownname)return b.client?b:null; /* nothing to share yet */
 const ks=['client','camp'].concat(PKEY);o.at=b.at&&ks.every(k=>(o[k]||'')===(b[k]||''))?b.at:!b.at&&packed(d)?1:Date.now(); /* 1: only this browser's copy, so a saved project wins */
 if(o.at!==b.at)E.S().d.bb=o;return o};
const packed=d=>{const g=d.packed;return !!g&&PKEY.every(k=>k==='lastno'||!d[k]||d[k]===g[k])};
let PIECES=[];
const nameOf=x=>x.client==='me'?'Me':x.client==='own'?x.ownname||'':(LIB.CL[x.client]||[''])[0];
/* true: the page on the screen shows something new */
const projects=(list,pieces)=>{const at=E.at();
 PIECES=(Array.isArray(pieces)?pieces:[]).filter(x=>x&&x.project===PROJID&&typeof x.title==='string').slice(0,40).map(x=>({title:x.title.slice(0,120),status:String(x.status||'').slice(0,60),link:/^https:\/\//.test(x.link||'')?String(x.link).slice(0,600):''}));
 const x=(Array.isArray(list)?list:[]).find(x=>x&&x.id===PROJID),b=base();let ch=0;
 if(x&&!AE&&!BB&&(+x.at||0)>(b.at||0)&&(['own','me'].includes(x.client)||LIB.CL[x.client])){const o={id:PROJID,client:x.client,camp:!!x.camp,at:+x.at};PKEY.forEach(k=>{if(typeof x[k]==='string')o[k]=x[k].trim().slice(0,600)});o.ownname=nameOf(o);
  /* fill what is empty, or what the student did not change here */
  (BRING[PART]||[]).forEach(k=>{const now=D(k);if(o[k]&&(!now||now===(k==='ownname'?nameOf(b):b[k])||now===(D('packed')||{})[k])){D(k,o[k]);ch=1}});if(ch)D('client',o.client==='me'?'me':'own');
  if(o.client!=='own')delete o.ownname;E.S().d.bb=o;E.save()}
 return ch&&at==='bring'||at==='folio'&&PIECES.length>0};
const piecesBox=()=>PIECES.length?`<div class="card" style="margin-top:18px"><b class="big">${I('folder-open')} Course work for this project</b><p style="margin:6px 0 0">Add these to your portfolio too.</p><ul>${PIECES.map(x=>`<li><b data-no-tr>${esc(x.title)}</b> <span class="mut">${esc(x.status)}</span>${x.link?`<br><a href="${esc(x.link)}" target="_blank" rel="noopener">Open this work</a>`:''}</li>`).join('')}</ul></div>`:'';
const story={id:'path',u:1,g:'T3',t:'Pick your story',say:'Pick your story. Season story: your client comes from the Nexus Narratives. My own project: you pick your own client or subject.',
 html(){const c=D('camp');return `${head('map','Your project','Pick your story','Who is your project for?')}${task('Pick 1',done('path'))}<div class="grid">${[[1,'book-open','Season story','Play the PFLX season. Your client comes from the Nexus Narratives.'],[0,'user-plus','My own project','Pick your own client or subject. It can be you.']].map(x=>`<button class="tap ${c===x[0]?'open':''}" data-camp="${x[0]}" aria-pressed="${c===x[0]}"><span class="ic">${I(x[1])}</span><span class="big">${x[2]}</span><span>${x[3]}</span></button>`).join('')}</div>
 <p class="mut" style="margin:18px 0 0">You can use this project in your other courses. Your answers go with you.</p>`},
 mount(el){el.querySelectorAll('[data-camp]').forEach(b=>b.onclick=()=>{const n=+b.dataset.camp,s=E.S(),y=scrollY;if(D('camp')!==n){D('camp',n);const c=s.d.client;if(c&&(n===1)!==!!LIB.CL[c]){delete s.d.client;s.d.emap={};EMK.forEach(k=>delete s.d[k]);['client','emap','define'].forEach(k=>delete s.done[k])}}E.finish('path');scrollTo(0,y)})}};
const BRING={sparklab:['ownname','need','why'],workshop:['ownname','need','line'],feedforward:['ownname','need','line','lastno'],exhibit:['ownname','need','line','chg','lastno']};
const BL={ownname:['Who is your client?','Aisha Malik'],need:['What do they need?','a safe way home'],why:['Why?','the trains stopped'],line:['Your big idea in one sentence',C.eg],chg:['One thing you changed after a test','The buttons are bigger'],lastno:['Your last Growth Log entry number','12']};
const bring={id:'bring',g:'',t:'Bring your work',say:'Bring your work. Use your answers from the last project. Check them, or type them.',
 html(){const p=pack();(BRING[PART]||[]).forEach(k=>{if(D(k)===undefined){const x=k==='ownname'&&p.client&&p.client!=='own'?(p.client==='me'?'Me':(LIB.CL[p.client]||[''])[0]):p[k];if(x!==undefined&&x!==''){D(k,String(x));const g=D('packed')||{};g[k]=String(x);D('packed',g)}}});
  if(!D('client'))D('client',p.client==='me'?'me':'own');
  return `${head('folder-open','From your last project','Bring your work','Use your own answers. Check them, or type them.')}${task(`Fill in all ${BRING[PART].length} boxes`,done('bring'))}${fieldsPage('bring',BRING[PART].map(k=>({k,l:BL[k][0],ph:BL[k][1]})))}<p class="mut" style="margin:12px 0 0">Do not write a full name, an email or a phone number.</p>`},
 mount(el){const ks=BRING[PART],n=el.querySelector('[data-f="lastno"]');if(n)n.inputMode='numeric';
  const chk=()=>{if(ks.every(k=>k==='lastno'?/^\d+$/.test((D(k)||'').trim()):ok(k)))finishLive('bring')};
  el.querySelectorAll('[data-f]').forEach(i=>i.oninput=()=>{D(i.dataset.f,i.value);if(i.dataset.f==='ownname')D('client',/^me$/i.test(i.value.trim())?'me':'own');chk()});chk()}};
const goals={id:'goals',u:0,t:'Your goals',say:'Your goals. Tap each card.',
 html(){const g=D('goals')||[];return `${head('target','Mission goals','What will you do?','Tap each card.')}${task('Open all 3 cards',done('goals'))}<div class="grid">${E.tapCard('a','book-open','Learn',C.learn,g.includes('a'))}${E.tapCard('b',C.ic,'Make',plain(C.make),g.includes('b'))}${E.tapCard('c','award','Share','Turn it in. A host checks it in PFLX.',g.includes('c'))}</div>`},
 mount(el){E.reveal('goals',['a','b','c'],el)}};
const MINE=AE?[]:[bring,story,goals,
{id:'cpmap',g:'',u:0,t:'Your 4 seasons',say:'Your four seasons. One letter is one checkpoint. It lasts two weeks. '+G.seasons.map(x=>x[0]+'. '+x[1].map(r=>span(r)+', '+r[2]+'.').join(' ')).join(' '),
 html(){const g=D('cpmap')||[];return `${head('map','Your map','Your 4 seasons','One letter is 1 checkpoint. It lasts 2 weeks.')}${task('Open all 4 cards',done('cpmap'))}
 <div class="grid">${G.seasons.map((x,i)=>E.tapCard('p'+i,['flag','rocket','hammer','trophy'][i],x[0],`<ul class="cpl">${x[1].map(r=>`<li><b>${span(r)}</b><br>${r[2]}</li>`).join('')}</ul>`,g.includes('p'+i))).join('')}</div>`},
 mount(el){E.reveal('cpmap',G.seasons.map((x,i)=>'p'+i),el)}},
/* T3 */
fieldPage('cprof','T3',1,'Client Profile','Make your Client Profile. Talk to your client. Write what you learn.','user','Empathy',()=>isMe()?'Ask yourself. Write short answers.':`Talk to ${esc(cname())}. Write what you learn.`,
 ()=>[{k:'cp_prob',l:'What is the problem?',pick:isS()&&LIB.CL[D('client')]?[plain(LIB.CL[D('client')][3])]:null},{k:'cp_want',l:isMe()?'What do you want?':'What do they want?'},{k:'cp_stop',l:isMe()?'What stops you?':'What stops them?'}],
 ()=>`<div class="chips" style="margin-top:18px">${isMe()||D('client')==='own'?'':link(LK.briefing,'Client Briefing')}${link(LK.profile,'Client Profile slide')}</div>`),
turnPage('T3',['Copy your Client Profile to your portfolio. It is slide 6.','Copy your Empathy Map to your portfolio. It is slide 7.',toMC('T3')],'Copy my answers for Canva',()=>`CLIENT PROFILE\nClient: ${cname()}\nProblem: ${D('cp_prob')||''}\nWants: ${D('cp_want')||''}\nWhat stops them: ${D('cp_stop')||''}\n\nEMPATHY MAP\n${em()}\nProblem statement: ${problem()}`),

/* T4 */
fieldPage('worst','T4',1,'3 worst ideas','SparkLab, round one. Write three terrible ideas for the problem. Bad ideas help you find good ones.','zap','SparkLab · Round 1',()=>`Write 3 terrible ideas. Be silly. <br><span class="mut">${esc(problem())}</span>`,
 ()=>[0,1,2].map(i=>({k:'w'+i,l:'Worst idea '+(i+1),ph:['Make it louder','Hide the problem','Ask nobody'][i]})),()=>`<div class="chips" style="margin-top:18px">${link(LK.sparklab,'Open SparkLab')}${link(LK.form,'Ideation Form')}</div>`),
fieldPage('flip','T4',1,'Flip them','SparkLab, round two. Turn each bad idea into a good one.','refresh-cw','SparkLab · Round 2','Turn each bad idea into a good one.',
 ()=>[0,1,2].map(i=>({k:'fl'+i,l:`<span class="mut">Bad:</span> ${v('w'+i)}`,ph:'The good idea is…'}))),
{id:'merge',g:'T5',u:1,t:'Make 1 big idea',say:'Put your three ideas together. Make one big idea. Then make four pictures of it from different sides.',
 html(){return `${head('puzzle','Ideate','Make 1 big idea','Put your 3 good ideas together.')}${task('Write 1 sentence. Make 4 pictures.',done('merge'))}
 <ul>${[0,1,2].map(i=>`<li>${v('fl'+i)}</li>`).join('')}</ul>${fieldsPage('merge',[{k:'line',l:'My big idea in one sentence',ph:C.eg,rows:2}])}
 <p class="big" style="margin:20px 0 10px">4 pictures of your idea</p>${soft('mpic',['The whole idea','From the top','From the side','From the inside'])}
 <details class="more"><summary>${I('sparkles')}What to ask your AI tool</summary><ol class="ol"><li>“Combine my 3 ideas into one.” Add your Ideation Form.</li><li>“Make one picture of the whole idea.”</li><li>“Now show it from the top.” Then the side. Then the inside.</li><li>“Describe each picture in one short sentence.”</li></ol><p>You can also draw them in the Art studio of Nexus Studio.</p></details>`},
 mount(el){fieldsSoft(el,['line']);mountSoft(el,'mpic');watch(el,'merge',()=>(D('line')||'').trim().length>9&&ticked('mpic',4))}},
turnPage('T4',['Write your 3 bad ideas and 3 good ideas on your Ideation Form.','Add your 3 drawings to the form.',toMC('T4')],'Copy my ideas for Canva',()=>[0,1,2].map(i=>`BAD IDEA ${i+1}: ${D('w'+i)||''}\nGOOD IDEA ${i+1}: ${D('fl'+i)||''}`).join('\n\n')),
turnPage('T5',['Put your idea and 4 pictures on your Project Development Infographic slide.','Show it to someone new. Do they understand it?',toMC('T5')],'Copy my ideas for Canva',()=>`MY BIG IDEA\n${D('line')||''}\n\nFROM THESE IDEAS\n${[0,1,2].map(i=>(i+1)+'. '+(D('fl'+i)||'')).join('\n')}`),

/* T6 to T9 */
{id:'studio',g:'T6',u:2,t:'Pick your studio',say:'What will you build? Pick one studio in Nexus Studio.',
 html(){const s=D('studio');return `${head('box','Nexus Studio','What will you build?','Pick the studio for your first part. You can use more later.')}${task('Pick 1',done('studio'))}<div class="grid">${Object.keys(ST).map(k=>`<button class="tap ${s===k?'open':''}" data-st="${k}" aria-pressed="${s===k}"><span class="ic">${I(ST[k][1])}</span><span class="big">${ST[k][0]}</span><span>${ST[k][2]}</span></button>`).join('')}</div>`},
 mount(el){el.querySelectorAll('[data-st]').forEach(b=>b.onclick=()=>{if(D('studio')!==b.dataset.st){[0,1,2,3,4].forEach(i=>{delete E.S().done['st'+i];delete E.S().d['st'+i]});D('studio',b.dataset.st)}const y=scrollY;E.finish('studio');scrollTo(0,y)})}},
...[0,1,2,3,4].map(stepPage),
tickPage('story','T6',2,'Tell the story first','Tell the story of your project first. Your client is the hero.','book-open','Storybuilding','Your client is the hero.',['Open <b>Storybuilding &amp; Storyboarding</b> on your Core Pathways map.','Write: who are they? What stops them? How does your idea help?','Draw a storyboard with 6 or more boxes. Show someone using your idea.']),
addBuild('T6','Start building','Do the first steps on your Build Map.','your storyboard, Build Map and Growth Log'),
addBuild('T7','Keep building','Do the next steps on your Build Map.','your Growth Log',['Finish 1 part before you start the next part.','Use 1 new skill from Core Pathways.']),
addBuild('T8','Your first version','Get it ready for people to try.','a photo or video of your first version, and your Growth Log',['Does it help with your client’s problem?','Can someone use it without your help?','What is 1 thing you want testers to tell you?']),
{id:'ff',g:'T9',u:2,t:'Start FeedForward',say:'Start your FeedForward helper. Get four files ready. Then plan your four testers.',
 html(){return `${head('message-circle','FeedForward','Start FeedForward','It helps you ask testers good questions.')}${task('Get 4 files. Start the chat.',done('ff'))}
 <p class="big" style="margin:0 0 10px">Your 4 files</p>${soft('ffiles',['Your Brand Board','Your Project Development slide','Your Build Map','A photo of your build now'])}
 <p class="big" style="margin:20px 0 10px">Start it</p>${soft('ffgo',['Get the FeedForward file. Put it in your AI chat.','Paste the start words. Answer its questions.'])}
 ${aiCard('feedforward')}${copyBox('Copy the start words')}
 <div class="card" style="margin-top:18px"><b class="big">Your 4 testers</b><p style="margin:6px 0 0">2 classmates, 1 adult, 1 pro. Ask your host to help you find a pro. Never contact a stranger on your own.</p></div>`},
 mount(el){mountSoft(el,'ffiles');mountSoft(el,'ffgo');bindCopy(el,()=>'You are now FeedForward. Read the attached file and follow it exactly for the rest of this chat. Start now.');watch(el,'ff',()=>ticked('ffiles',4)&&ticked('ffgo',2))}},
...[['A friend or classmate','user','Test 1: a classmate','Let them use your build. Watch.'],['One more classmate','users','Test 2: one more classmate','What is the same? What is new?'],['An adult','user-check','Test 3: an adult','A new person sees new things.'],['A pro: someone who does this job','briefcase','Test 4: a pro','Your host can help you find one. Never contact a stranger on your own.']].map((t,i)=>({id:'tp'+(i+1),g:'T9',u:2,t:t[2],say:t[2]+'. '+t[3]+' Then ask four questions.',
 html(){return `${head(t[1],REF('T9'),t[2],t[3])}${task('Fill in 1 Tester Card',done('tp'+(i+1)))}${testCard(i+1,t[0],t[1])}`},
 mount(el){fieldsSoft(el,tk(i+1));watch(el,'tp'+(i+1),()=>tk(i+1).every(ok))}})),
tickPage('selfev','T9',2,'Look at your own work','Do the Self-Evaluation in FeedForward. Be honest.','eye',REF('T9'),'Be honest. This is for you.',['Do the Self-Evaluation in your FeedForward chat.','Find 1 thing your testers and you agree on.','Find 1 thing you do not agree on.'],()=>aiCard('feedforward')),
fieldPage('revplan','T9',2,'Revision Plan','Make your Revision Plan. Pick three changes. Put the most important one first.','list-ordered',REF('T9'),'Pick 3 changes. The most important one is first.',
 ()=>[{k:'chg',l:'Change 1'},{k:'rv2',l:'Change 2'},{k:'rv3',l:'Change 3'},{k:'rvw',l:'Who gave you each idea?'}],()=>copyBox('Copy my plan for Canva'),el=>bindCopy(el,()=>`REVISION PLAN\n1. ${D('chg')||''}\n2. ${D('rv2')||''}\n3. ${D('rv3')||''}\nFrom: ${D('rvw')||''}`)),
addBuild('T9','Keep building','Start your most important change.','4 Tester Cards, Self-Evaluation, Revision Plan and Growth Log'),

/* T10 to T12 */
addBuild('T10','Make change 1','Use your Revision Plan.','your Exhibit Plan and Growth Log',['Make change 1 from your Revision Plan.','Update your Build Map in ProtoDev.']),
addBuild('T11','Make changes 2 and 3','Use your Revision Plan.','your 3 posters and Growth Log'),
addBuild('T12','Last Build Test','Fix anything that stops people.','photos of your exhibit, your talk notes and Growth Log'),
fieldPage('vision','T10',2,'Your vision','Say your vision in one sentence. We help who, to do what, so that what.','eye','Exhibition','One sentence for your brand.',
 ()=>[{k:'vi_who',l:'We help…',ph:'students'},{k:'vi_do',l:'to…',ph:'feel safe at school'},{k:'vi_why',l:'so that…',ph:'everyone can learn'}],()=>sentence('Your vision'),el=>live(el,vision)),
fieldPage('ccard','T10',2,'Client Card','Make a Client Card. One need. One feeling. How your project helps.','heart-handshake','Exhibition',()=>`A small card about ${esc(who())}.`,
 ()=>[{k:'cc_need',l:'1 need'},{k:'cc_feel',l:'1 feeling'},{k:'cc_help',l:'How my project helps'}]),
tickPage('posters','T11',2,'Make 3 posters','Make three posters in Nexus Studio. A character poster, an empathy poster and a brand poster.','palette',REF('T11'),'Use your colors, fonts and logo. 20 words or fewer on each.',['<b>Character poster:</b> who is this story about?','<b>Empathy poster:</b> what do they say, think, do and feel?','<b>Brand poster:</b> your logo, slogan and a QR code.','Scan the code. Does it open for people who are not signed in?','Check that it shows nothing private.'],()=>`<p style="margin:16px 0 0">${nexBtn()}</p>`),
{id:'explan',g:'T10',u:2,t:'Exhibit Plan',say:'Plan your exhibit. Draw your space. Then answer four questions. Immersive, innovative, engaging and mindful.',
 html(){return `${head('gallery-horizontal-end','Exhibition','Exhibit Plan','Where will people see your project?')}${task('2 sketches and 5 boxes',done('explan'))}${soft('exsk',['Draw your space from above.','Use arrows. Show how people walk. Mark the first thing they see.'])}
 ${fieldsPage('x',[{k:'ex_im',l:'Immersive <span class="mut">How will people feel they are inside it?</span>'},{k:'ex_in',l:'Innovative <span class="mut">What is new in it?</span>'},{k:'ex_en',l:'Engaging <span class="mut">What can people do?</span>'},{k:'ex_mi',l:'Mindful <span class="mut">How is it kind and fair?</span>'},{k:'ex_need',l:'I need… <span class="mut">Table, screen, print, power</span>'}])}<p class="mut" style="margin:16px 0 0">Want to build your space in 3D? Open Exhibit Design on your Core Pathways map.</p>`},
 mount(el){const k=['ex_im','ex_in','ex_en','ex_mi','ex_need'];mountSoft(el,'exsk');fieldsSoft(el,k);watch(el,'explan',()=>ticked('exsk',2)&&k.every(ok))}},
tickPage('stand','T12',3,'Build your exhibit','Build your exhibit. Make a model in 3D, or build it for real.','box',REF('T12'),'Make it in 3D, or build it for real.',['Build your space. Use your Exhibit Plan.','Put up your 3 posters.','Add 1 thing people can touch or try.','Let 1 person walk through it. Say nothing. Where do they stop?'],()=>`<p style="margin:16px 0 0">${nexBtn()}</p>`),
tickPage('folio','T12',3,'Update your portfolio','Update your Canva portfolio.','presentation','Portfolio','Add these to your Canva portfolio.',['My latest build','My 3 posters','A photo of my exhibit','My vision and my Client Card'],()=>piecesBox()+copyBox('Copy my answers for Canva'),el=>bindCopy(el,()=>`VISION\n${vision()}\n\nCLIENT CARD\n${cname()}\nNeed: ${D('cc_need')||''}\nFeeling: ${D('cc_feel')||''}\nHow I help: ${D('cc_help')||''}\n\nEXHIBIT PLAN\nImmersive: ${D('ex_im')||''}\nInnovative: ${D('ex_in')||''}\nEngaging: ${D('ex_en')||''}\nMindful: ${D('ex_mi')||''}\nI need: ${D('ex_need')||''}`+(PIECES.length?'\n\nCOURSE WORK\n'+PIECES.map(x=>x.title+(x.link?': '+x.link:'')).join('\n'):''))),
fieldPage('pitch','T12',3,'Your 3-minute talk','Plan your three minute talk. Start with your pitch from Season 2. Key words only. Practice it out loud two times.','mic','Your pitch','Start with your 1-minute pitch. Key words only. Practice it out loud 2 times.',
 ()=>[{k:'p_hook',l:'Hook <span class="mut">0:00 to 0:20</span>'},{k:'p_me',l:'My brand <span class="mut">0:20 to 0:50</span>'},{k:'p_cl',l:(isMe()?'Why me':'My client')+' <span class="mut">0:50 to 1:20</span>'},{k:'p_sol',l:'My solution <span class="mut">1:20 to 2:20</span>'},{k:'p_ex',l:'My exhibit <span class="mut">2:20 to 2:50</span>'},{k:'p_next',l:'Next <span class="mut">2:50 to 3:00</span>'}])
];

/* ---------- The Alter Ego, Alpha and Beta: added to the Personal Branding module ---------- */
const step6=['<b>Name:</b> easy to say and spell','<b>Logo:</b> all 3 versions','<b>Slogan:</b> short and strong','<b>Vision:</b> 1 sentence','<b>Colors:</b> 3 to 5, with their codes','<b>Fonts:</b> 1 for titles, 1 for text'];
if(AE){const A1=[
 tickPage('port','T1',1,'Open your portfolio','Open your Canva portfolio. Add your name. Name the file.','folder-open',REF('T1'),'All your projects go in here.',['Open the portfolio template. Make your own copy.','Add your name to the first slide.','Name it: <b>[Your name] Digital Portfolio</b>.'],()=>`<div class="chips" style="margin-top:16px">${link(LK.portfolio,'Portfolio template')}</div>`),
 tickPage('trait','T1',1,'Who is your character?','Do the Personality Trait Inventory. Then get a prompt for your character.','theater',REF('T1'),'Your answers make your character.',['Do the Personality Trait Inventory in your portfolio.','Take a picture of it. Add it to Character Forge.','Ask: “Use the attachment to give me a Prompt for my Character.”','Copy the prompt into your portfolio.'],()=>aiCard('forge')),
 turnPage('T1',['Check your Trait Inventory slide.','Check your Character Prompt slide.',toMC('T1')])],
A2=[
 tickPage('cslide','T2',2,'Character Profile','Make your Character Profile slide. Use the same Character Forge chat.','id-card',REF('T2'),'Use the same Character Forge chat.',['Ask: “Create an image of my character.”','Ask for a background from its world. Make it your own idea, not a show you know.','Add the picture to your Character Profile slide.','Copy the details: name, powers, gear.','Make the name stand out. Make the words easy to read.'],()=>aiCard('forge')),
 tickPage('logo1','T2',2,'Logo: 3 ideas','Draw three logo ideas on paper. One with your name. One symbol. One mascot. Show two people. Then circle the best one.','pencil',REF('T2'),'A logo is a small picture that means you. Draw on paper first.',['<b>Name:</b> draw your brand name, or its first letter.','<b>Symbol:</b> draw 1 thing from your character. A power, a mark or gear.','<b>Mascot:</b> draw your character’s face. Use only big shapes.','Show 2 people. Circle the one they remember.'],()=>aiCard('forge','<p style="margin:0 0 12px">Stuck? Ask for ideas in the same chat. You draw the logo.</p>')+copyBox('Copy the logo question'),el=>bindCopy(el,()=>'Help me design my logo. Use my character. Give me 3 simple ideas: 1 with my name, 1 symbol, and 1 mascot.')),
 {id:'logo2',g:'T2',u:2,t:'Logo: 3 versions',say:'Make your logo in Nexus Studio. Use simple shapes. Make one in color, one in white and one in black.',
  html(){return `${head('pen-tool',REF('T2'),'Logo: 3 versions','Build your best idea in Nexus Studio.')}${task('Do all 5 steps',done('logo2'))}<div class="nxg"><div>${ticks('logo2',['Tap <b>Art</b>. Tap <b>New drawing</b>. Tap <b>Vector</b>.','Use 3 to 5 simple shapes and 1 to 3 colors. Do not copy a famous logo.','Make it very small. Can you still see what it is?','Make 3 versions: color, all black, and all white on a dark page.','Open <b>Send or save…</b> Tap <b>Save PNG</b> for each one.'])}<div class="chips" style="margin-top:16px">${nexBtn()}${link(LK.logovideo,'Watch: logos')}</div></div>${zoomFig('artv','Nexus Studio, Art, Vector')}<figcaption>Tap the picture to make it bigger.</figcaption></figure></div>`},
  mount(el){mountTicks(el,'logo2',5);bindZoom(el)}},
 tickPage('bboard','T2',2,'Brand Board','Make your Brand Board slide. Use the brand you made in Nexus Studio.','palette',REF('T2'),'Use the brand you made in Nexus Studio.',step6,()=>`<div class="chips" style="margin-top:16px">${link(LK.bbvideo,'Watch: how to make a Brand Board')}${link(LK.bbdone,'See a finished one')}</div>`),
 turnPage('T2',['Check your Character Profile slide.','Check your Brand Board slide.',toMC('T2')])];
 ALL.forEach(p=>{p.cp=null;p.g=''});
 const i=ALL.findIndex(p=>p.id==='spark');ALL.splice(i,0,...A1);ALL.splice(ALL.findIndex(p=>p.u===3),0,...A2);
 return {part:PART,cpName:g=>'<span class="lvn">Checkpoint </span>'+LT(g),ref:g=>g?REF(g):'',no:i=>i+1,report:()=>['Checkpoints done: '+((D('cps')||[]).map(REF).join(', ')||'none')]}}

/* ---------- the order of each module ---------- */
const ORDERS={brandbuilder:{0:['welcome','need','goals','brief','cpmap'],1:['T3','path','client','cprof','emap','define','t3','','order','self','submit','finish']},
sparklab:{0:['welcome','need','goals','brief'],1:['bring','T4','spark','worst','flip','sketch','t4','T5','merge','t5','','self','submit','finish']},
workshop:{0:['welcome','need','goals','brief'],2:['bring','T6','story','match','plan','studio','st0','st1','st2','st3','st4','cp6','T7','cp7','dev','T8','cp8','','self','submit','finish']},
feedforward:{0:['welcome','need','goals','brief'],2:['bring','T9','ff','tp1','tp2','tp3','tp4','selfev','revplan','cp9','','self','submit','finish']},
exhibit:{0:['welcome','need','goals','brief'],2:['bring','spot','T10','v1','vision','ccard','explan','cp10','T11','posters','cp11'],3:['T12','stand','folio','files','pitch','record','quiz','cp12','','self','submit','finish']}};
const ORDER=ORDERS[PART];
const pool={};ALL.concat(MINE).forEach(p=>pool[p.id]=p); /* ours replace the engine's pages with the same id */
if(BB)['cprof','emap'].forEach(k=>withAi(pool[k],'clientcall',()=>!isMe()));
if(PART==='sparklab')withAi(pool.flip,'thinktable');
if(PART==='workshop')withAi(pool.plan,'protodev');
const next=[];Object.keys(ORDER).forEach(u=>{let g='';ORDER[u].forEach(id=>{if(CP[id]||!id){g=id;return}const p=pool[id];if(!p)throw new Error('Guide module: no page '+id);p.u=+u;p.g=g;
 if(!MINE.includes(p))p.cp=null;next.push(p)})});
ALL.splice(0,ALL.length,...next);
pool.plan.t='Your Build Map';pool.dev.t='Try a pro app';pool.spark.opt='starter';pool.spark.t='SparkLab: warm-up race';
const nm={brandbuilder:[['Empathy and Define','Know your client.']],sparklab:[['Ideate','Turn bad ideas into one good idea.']],workshop:[0,['Prototype','Build it in Nexus Studio.']],feedforward:[0,['Test','Let people try it. Make it better.']],exhibit:[0,['Improve and plan','Make it better. Plan your exhibit.'],['Exhibition','Share it. Submit it.']]}[PART];
nm.forEach((x,i)=>{if(x){UNITS[i+1].name=x[0];UNITS[i+1].blurb=x[1]}});
return {part:PART,logs:LOGS,keep:keepPack,project,projects,...(BB?{camp:()=>{const c=D('camp');return c===undefined?null:c}}:{}),cpName:g=>'<span class="lvn">Checkpoint </span>'+LT(g),ref:g=>g?REF(g):'',
 no:i=>{const l=D('log')||[];let n=1+(+D('lastno')||0);for(let k=0;k<i;k++)if(l[k]&&(l[k].now||'').trim())n++;return n},
 report:()=>{const d=D('cps')||[],x=D('closed')||[];return ['Checkpoints done: '+(d.map(REF).join(', ')||'none'),...(x.length?['Checkpoints skipped (closed): '+x.map(REF).join(', ')]:[]),...(EX?['Vision: '+vision()]:[])]}};
};
