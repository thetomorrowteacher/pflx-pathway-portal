/* The Class Activity Guide as modules: one module for each project, and each guide checkpoint in only one module.
   course.part: alterego (1, 2), brandbuilder (3, 14), sparklab (4), workshop (5 to 8), feedforward (9 to 13). course.guide.own lists the ids.
   A few answers (client, problem, idea, last entry number) go from one module to the next through this browser. Students can also type them on the "Bring your work" page.
   boot.js loads this before engine.js when a course has flow:'guide'. engine.js calls PFLX_FLOW once, before the first page.
   Checkpoint ids, names, session counts and links: course.guide. They match Helm (helm/guide/data.json) and Google Classroom. Never renumber them.
   Students see PFLX letters. A letter is a two-week window and can hold more than one project: course.guide.letters, letter: guide ids. Change letters only there. p in cps is the project. */
window.PFLX_FLOW=function(E){
'use strict';
const {C,LIB,ALL,UNITS,LV,D,I,isS,isMe,cname,needs,who,kick,task,done,v,esc,plain,fill,ticks,mountTicks,fieldsPage,mountFields,nexBtn,zoomFig,bindZoom,bindHelm,finishLive}=E;
const PART=C.part,AE=PART==='alterego',BB=PART==='brandbuilder',G=C.guide,OWN=G.cps.filter(c=>G.own.includes(c.id)),LK=G.links,NUM=id=>id.slice(2),CP={},LT=id=>CP[id].l,REF=id=>`${LT(id)} · guide ${NUM(id)}`;let at=0;
G.cps.forEach(c=>{c.l=Object.keys(G.letters).find(l=>G.letters[l].includes(c.id));if(OWN.includes(c)){c.base=at;at+=c.s||0}CP[c.id]=c});
const LOGS=at;
if(!AE)Object.values(LV).forEach(x=>{const a=OWN[0].l,b=OWN[OWN.length-1].l;x.t='Checkpoint '+a+(a===b?'':' and '+b);x.sp=1});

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

/* ---------- a checkpoint that closed in Google Classroom is skipped, and is never reported as done ---------- */
const shut=id=>(D('closed')||[]).includes(id);
const cpOf=id=>({get cp(){return shut(id)?null:[id,REF(id)+': '+CP[id].n]}});
const shutBox=id=>`<details class="more"><summary>${I('lock')}Is this checkpoint closed?</summary><p>You can’t turn it in now. Skip it. Work on the one that is open.</p><p><button class="btn" data-shut>Skip guide ${NUM(id)}</button></p></details>`;
const shutNote=id=>`<div class="warn" style="max-width:none;margin:0 0 18px">${I('lock')}<div><b>You skipped guide ${NUM(id)}.</b><br>Your host will see this.<p style="margin:10px 0 0"><button class="btn" data-open>Open it again</button></p></div></div>`;
const bindShut=(el,id,pid)=>{const s=el.querySelector('[data-shut]'),o=el.querySelector('[data-open]');
 if(s)s.onclick=()=>{D('closed',(D('closed')||[]).concat(id));E.finish(pid)};
 if(o)o.onclick=()=>{D('closed',(D('closed')||[]).filter(x=>x!==id));delete E.S().done[pid];E.save();E.render()}};

/* ---------- Growth Log sessions ---------- */
const sess=(c,i)=>c.base+i;
const sessHtml=c=>{const n=c.s,first=[...Array(n).keys()].find(i=>!E.logOk(sess(c,i)));
 return [...Array(n).keys()].map(i=>{const k=sess(c,i),fin=E.logOk(k);return `<details class="more sess" data-s="${k}" ${i===first?'open':''}><summary><span data-sd>${I(fin?'circle-check':'sprout')}</span> Session ${i+1} of ${n}<span class="mut">30 minutes or more</span></summary>${E.logStart(k)}<p class="sb">${I('wrench')} Now build for 30 minutes or more.</p>${E.logEnd(k)}${E.helmBox(k)}</details>`}).join('')};
const sessMount=(el)=>el.querySelectorAll('[data-s]').forEach(d=>{const k=+d.dataset.s,f=()=>{if(E.logOk(k))d.querySelector('[data-sd]').innerHTML=I('circle-check')};E.mountLogStart(d,k,f);E.mountLogEnd(d,k,f);bindHelm(d)});
const sessOk=c=>[...Array(c.s).keys()].every(i=>E.logOk(sess(c,i)));

/* ---------- FeedForward: one tester for each test checkpoint ---------- */
const TESTER={CP9:['A friend or classmate','user'],CP10:['One more classmate','users'],CP11:['An adult','user-check'],CP12:['A pro: someone who does this job','briefcase']};
const tk=id=>['w','c','m','x'].map(x=>'ff'+NUM(id)+x);
const testCard=id=>{const k=tk(id);return `<div class="card" style="margin-bottom:16px"><b class="big">${I(TESTER[id][1])} Tester Card: ${TESTER[id][0]}</b><p style="margin:6px 0 0">Let them try it. Do not explain it. Then ask.</p>${fieldsPage('x',[{k:k[0],l:'What works?'},{k:k[1],l:'What is not clear?'},{k:k[2],l:'What is missing?'},{k:k[3],l:'So I will change…'}])}</div>`};

const turnIn=(id,what)=>soft('ti'+id,[`${what} Tap <b>Turn in</b> on Checkpoint ${NUM(id)} in Google Classroom.`]);
const buildPage=(id,h,lead)=>{const c=CP[id],pid='cp'+NUM(id);
 return Object.assign(Object.defineProperties({},Object.getOwnPropertyDescriptors(cpOf(id))),{id:pid,g:id,u:2,t:h,
 say:`Checkpoint ${LT(id)}. ${h}. ${lead} Build for ${c.s} session${c.s>1?'s':''}. Each session is thirty minutes or more. Fill in your Growth Log. Then turn it in.`});};
const addBuild=(id,h,lead)=>{const c=CP[id],T=TESTER[id],p=buildPage(id,h,lead),pid=p.id;
 p.html=()=>`${head(T?'users':'wrench',REF(id),h,lead)}${shut(id)?shutNote(id):`${task(`${T?'1 Tester Card, ':''}${c.s} session${c.s>1?'s':''} and turn in`,done(pid))}${T?testCard(id):''}<p style="margin:0 0 4px" class="chips">${nexBtn()}</p>${sessHtml(c)}${aiCard('protodev')}${T?aiCard('feedforward'):''}<div style="margin-top:18px">${turnIn(id,'Your Growth Log is attached.')}</div>${done(pid)?'':shutBox(id)}`}`;
 p.mount=el=>{bindShut(el,id,pid);if(shut(id))return;sessMount(el);mountSoft(el,'ti'+id);if(T)fieldsSoft(el,tk(id));
  watch(el,pid,()=>sessOk(c)&&ticked('ti'+id,1)&&(!T||tk(id).every(ok)))};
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
const stepPage=i=>({id:'st'+i,g:'CP5',u:2,on:'starter novice',get t(){return 'Nexus: '+plain(fill(step(i)[1]))},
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
const turnPage=(g,arr,label,txt)=>{const id='t'+NUM(g),p=tickPage(id,g,g==='CP2'?2:1,`Turn in your ${{CP1:'character',CP2:'brand',CP3:'client work'}[g]||'idea'}`,`Turn in guide ${NUM(g)}. `+arr.map(plain).join(' '),'send',REF(g),label?'Add your work to Canva. Then turn it in.':'Check your slides. Then turn them in.',arr,label?()=>copyBox(label):null,label?el=>bindCopy(el,txt):null);return Object.defineProperties(p,Object.getOwnPropertyDescriptors(cpOf(g)))};
const PH=[[1,'heart-handshake','Know and think'],[2,'wrench','Build and test'],[3,'gallery-horizontal-end','Show it']];
const phase=id=>({CP3:1,CP4:1,CP14:3})[id]||2;
const lets=n=>[...new Set(G.cps.filter(c=>phase(c.id)===n).map(c=>c.l))];
const projs=l=>[...new Set(G.cps.filter(c=>c.l===l).map(c=>c.p))];
const span=n=>{const a=lets(n);return a.length>2?a[0]+' to '+a[a.length-1]:a.join(' and ')};


/* ---------- answers that go from module to module ---------- */
const PK=()=>'pflx-guide-pack-'+(E.pid()||'solo'),KEEP=['client','ownname','need','why','line','chg'];
const pack=()=>{try{return JSON.parse(localStorage.getItem(PK()))||{}}catch(e){return {}}};
const entries=()=>(+D('lastno')||0)+(D('log')||[]).filter((_,i)=>E.logOk(i)).length;
const keepPack=()=>{if(E.review())return;const p=pack();let n=0;KEEP.forEach(k=>{const x=D(k);if(x&&x!==p[k]){p[k]=x;n=1}});const c=entries();if(c>(p.lastno||0)){p.lastno=c;n=1}if(n)try{localStorage.setItem(PK(),JSON.stringify(p))}catch(e){}};
const BRING={sparklab:['ownname','need','why'],workshop:['ownname','need','line'],feedforward:['ownname','need','line','lastno'],brandbuilder:['line','chg','lastno']};
const BL={ownname:['Who is your client?','Aisha Malik'],need:['What do they need?','a safe way home'],why:['Why?','the trains stopped'],line:['Your big idea in one sentence',C.eg],chg:['One thing you changed after a test','The buttons are bigger'],lastno:['Your last Growth Log entry number','12']};
const bring={id:'bring',g:'',t:'Bring your work',say:'Bring your work. Use your answers from the last project. Check them, or type them.',
 html(){const p=pack();(BRING[PART]||[]).forEach(k=>{if(D(k)===undefined){const x=k==='ownname'&&p.client&&p.client!=='own'?(p.client==='me'?'Me':(LIB.CL[p.client]||[''])[0]):p[k];if(x!==undefined&&x!=='')D(k,String(x))}});
  if(!BB&&!D('client'))D('client',p.client==='me'?'me':'own');
  return `${head('folder-open','From your last project','Bring your work','Use your own answers. Check them, or type them.')}${task(`Fill in all ${BRING[PART].length} boxes`,done('bring'))}${fieldsPage('bring',BRING[PART].map(k=>({k,l:BL[k][0],ph:BL[k][1]})))}`},
 mount(el){const ks=BRING[PART],n=el.querySelector('[data-f="lastno"]');if(n)n.inputMode='numeric';
  const chk=()=>{if(ks.every(k=>k==='lastno'?/^\d+$/.test((D(k)||'').trim()):ok(k)))finishLive('bring')};
  el.querySelectorAll('[data-f]').forEach(i=>i.oninput=()=>{D(i.dataset.f,i.value);if(i.dataset.f==='ownname')D('client',/^me$/i.test(i.value.trim())?'me':'own');chk()});chk()}};
const goals={id:'goals',u:0,t:'Your goals',say:'Your goals. Tap each card.',
 html(){const g=D('goals')||[];return `${head('target','Mission goals','What will you do?','Tap each card.')}${task('Open all 3 cards',done('goals'))}<div class="grid">${E.tapCard('a','book-open','Learn',C.learn,g.includes('a'))}${E.tapCard('b',C.ic,'Make',plain(C.make),g.includes('b'))}${E.tapCard('c','award','Share','Turn it in. A host checks it in PFLX.',g.includes('c'))}</div>`},
 mount(el){E.reveal('goals',['a','b','c'],el)}};
const MINE=AE?[]:[bring,...(BB?[]:[goals]),
{id:'cpmap',g:'',u:0,t:'Your checkpoints',say:'Your checkpoints. Each one has a letter. '+Object.keys(G.letters).map(l=>l+'. '+projs(l).join(' and ')+'.').join(' '),
 html(){const g=D('cpmap')||[];return `${head('map','Activity Guide','Your checkpoints','PFLX uses letters. The Activity Guide uses numbers.')}${task('Open all 3 cards',done('cpmap'))}
 <div class="grid">${PH.map(p=>E.tapCard('p'+p[0],p[1],p[2],`<ul class="cpl">${lets(p[0]).map(l=>{const a=G.cps.filter(c=>c.l===l).map(c=>NUM(c.id));return `<li><b>${l}</b> ${projs(l).join(', ')}<br><span class="mut">Guide ${a.length>1?a[0]+' to '+a[a.length-1]:a[0]}</span></li>`}).join('')}</ul>`,g.includes('p'+p[0]))).join('')}</div>`},
 mount(el){E.reveal('cpmap',['p1','p2','p3'],el)}},

tickPage('next3','',2,'Go do 3 projects','Now do three projects in Core Pathways. SparkLab. Developer’s Workshop. FeedForward. Then come back here for your exhibit.','map','Core Pathways','Find them on your map. Then come back here for your exhibit.',['<b>SparkLab:</b> I have 1 big idea.','<b>Developer’s Workshop:</b> I have a build.','<b>FeedForward:</b> 4 people tested it.']),
/* CP3 */
fieldPage('cprof','CP3',1,'Client Profile','Make your Client Profile. Talk to your client. Write what you learn.','user','Empathy',()=>isMe()?'Ask yourself. Write short answers.':`Talk to ${esc(cname())}. Write what you learn.`,
 ()=>[{k:'cp_prob',l:'What is the problem?',pick:isS()&&LIB.CL[D('client')]?[plain(LIB.CL[D('client')][3])]:null},{k:'cp_want',l:isMe()?'What do you want?':'What do they want?'},{k:'cp_stop',l:isMe()?'What stops you?':'What stops them?'}],
 ()=>`<div class="chips" style="margin-top:18px">${isMe()||D('client')==='own'?'':link(LK.briefing,'Client Briefing')}${link(LK.profile,'Client Profile slide')}</div>`),
turnPage('CP3',['Copy your Client Profile to your portfolio. It is slide 6.','Copy your Empathy Map to your portfolio. It is slide 7.','Tap <b>Turn in</b> on Checkpoint 3 in Google Classroom.'],'Copy my answers for Canva',()=>`CLIENT PROFILE\nClient: ${cname()}\nProblem: ${D('cp_prob')||''}\nWants: ${D('cp_want')||''}\nWhat stops them: ${D('cp_stop')||''}\n\nEMPATHY MAP\n${em()}\nProblem statement: ${problem()}`),

/* CP4 */
fieldPage('worst','CP4',1,'3 worst ideas','SparkLab, round one. Write three terrible ideas for the problem. Bad ideas help you find good ones.','zap','SparkLab · Round 1',()=>`Write 3 terrible ideas. Be silly. <br><span class="mut">${esc(problem())}</span>`,
 ()=>[0,1,2].map(i=>({k:'w'+i,l:'Worst idea '+(i+1),ph:['Make it louder','Hide the problem','Ask nobody'][i]})),()=>`<div class="chips" style="margin-top:18px">${link(LK.sparklab,'Open SparkLab')}${link(LK.form,'Ideation Form')}</div>`),
fieldPage('flip','CP4',1,'Flip them','SparkLab, round two. Turn each bad idea into a good one.','refresh-cw','SparkLab · Round 2','Turn each bad idea into a good one.',
 ()=>[0,1,2].map(i=>({k:'fl'+i,l:`<span class="mut">Bad:</span> ${v('w'+i)}`,ph:'The good idea is…'}))),
{id:'merge',g:'CP4',u:1,t:'Make 1 big idea',say:'Put your three ideas together. Make one big idea. Then make four pictures of it from different sides.',
 html(){return `${head('puzzle','Ideate','Make 1 big idea','Put your 3 good ideas together.')}${task('Write 1 sentence. Make 4 pictures.',done('merge'))}
 <ul>${[0,1,2].map(i=>`<li>${v('fl'+i)}</li>`).join('')}</ul>${fieldsPage('merge',[{k:'line',l:'My big idea in one sentence',ph:C.eg,rows:2}])}
 <p class="big" style="margin:20px 0 10px">4 pictures of your idea</p>${soft('mpic',['The whole idea','From the top','From the side','From the inside'])}
 <details class="more"><summary>${I('sparkles')}What to ask your AI tool</summary><ol class="ol"><li>“Combine my 3 ideas into one.” Add your Ideation Form.</li><li>“Make one picture of the whole idea.”</li><li>“Now show it from the top.” Then the side. Then the inside.</li><li>“Describe each picture in one short sentence.”</li></ol><p>You can also draw them in the Art studio of Nexus Studio.</p></details>`},
 mount(el){fieldsSoft(el,['line']);mountSoft(el,'mpic');watch(el,'merge',()=>(D('line')||'').trim().length>9&&ticked('mpic',4))}},
turnPage('CP4',['Put your idea and 4 pictures on your Project Development slide.','Take a picture of that slide and your Ideation Form.','Tap <b>Turn in</b> on Checkpoint 4 in Google Classroom.'],'Copy my ideas for Canva',()=>`MY BIG IDEA\n${D('line')||''}\n\nFROM THESE IDEAS\n${[0,1,2].map(i=>(i+1)+'. '+(D('fl'+i)||'')).join('\n')}`),

/* CP5 to CP13 */
{id:'studio',g:'CP5',u:2,t:'Pick your studio',say:'What will you build? Pick one studio in Nexus Studio.',
 html(){const s=D('studio');return `${head('box','Nexus Studio','What will you build?','Pick the studio for your first part. You can use more later.')}${task('Pick 1',done('studio'))}<div class="grid">${Object.keys(ST).map(k=>`<button class="tap ${s===k?'open':''}" data-st="${k}" aria-pressed="${s===k}"><span class="ic">${I(ST[k][1])}</span><span class="big">${ST[k][0]}</span><span>${ST[k][2]}</span></button>`).join('')}</div>`},
 mount(el){el.querySelectorAll('[data-st]').forEach(b=>b.onclick=()=>{if(D('studio')!==b.dataset.st){[0,1,2,3,4].forEach(i=>{delete E.S().done['st'+i];delete E.S().d['st'+i]});D('studio',b.dataset.st)}const y=scrollY;E.finish('studio');scrollTo(0,y)})}},
...[0,1,2,3,4].map(stepPage),
addBuild('CP5','Start building','Do the first step on your Build Map.'),
addBuild('CP6','Keep building','Do the next step on your Build Map.'),
addBuild('CP7','Build more','Make one part work well.'),
addBuild('CP8','Get ready to test','Finish 1 part that people can try.'),
{id:'ff',g:'CP9',u:2,t:'Start FeedForward',say:'Start your FeedForward helper. Get four files ready. Then plan your four testers.',
 html(){return `${head('message-circle','FeedForward','Start FeedForward','It helps you ask testers good questions.')}${task('Get 4 files. Start the chat.',done('ff'))}
 <p class="big" style="margin:0 0 10px">Your 4 files</p>${soft('ffiles',['Your Brand Board','Your Project Development slide','Your Build Map','A photo of your build now'])}
 <p class="big" style="margin:20px 0 10px">Start it</p>${soft('ffgo',['Get the FeedForward file. Put it in your AI chat.','Paste the start words. Answer its questions.'])}
 ${aiCard('feedforward')}${copyBox('Copy the start words')}
 <div class="card" style="margin-top:18px"><b class="big">Your 4 testers</b><p style="margin:6px 0 0">2 classmates, 1 adult, 1 pro. You do 1 tester in each checkpoint.</p></div>`},
 mount(el){mountSoft(el,'ffiles');mountSoft(el,'ffgo');bindCopy(el,()=>'You are now FeedForward. Read the attached file and follow it exactly for the rest of this chat. Start now.');watch(el,'ff',()=>ticked('ffiles',4)&&ticked('ffgo',2))}},
addBuild('CP9','Test 1: a classmate','Test it. Change it. Keep building.'),
addBuild('CP10','Test 2: one more classmate','Test it again. What is better now?'),
addBuild('CP11','Test 3: an adult','A new person sees new things.'),
addBuild('CP12','Test 4: a pro','Ask someone who does this job.'),
tickPage('checkin','CP13',2,'Check your portfolio','Check your portfolio. Can people find all nine things?','clipboard-check',REF('CP13'),'Can people find these 9 things?',['<b>My Alter Ego:</b> name and 1 trait','<b>My brand:</b> name and slogan','<b>My vision:</b> 1 sentence','<b>My client:</b> who, and what they need','<b>My project:</b> what it is, and how it helps','<b>My build:</b> what works now, with a photo','<b>My change:</b> 1 thing a tester helped me fix','<b>My portfolio:</b> no slide is missing','<b>Next:</b> my next step']),
addBuild('CP13','Last build test','Fix the last big thing. Is it ready to show?'),

/* CP14 */
fieldPage('vision','CP14',3,'Your vision','Say your vision in one sentence. We help who, to do what, so that what.','eye','Exhibition','One sentence for your brand.',
 ()=>[{k:'vi_who',l:'We help…',ph:'students'},{k:'vi_do',l:'to…',ph:'feel safe at school'},{k:'vi_why',l:'so that…',ph:'everyone can learn'}],()=>sentence('Your vision'),el=>live(el,vision)),
fieldPage('ccard','CP14',3,'Client Card','Make a Client Card. One need. One feeling. How your project helps.','heart-handshake','Exhibition',()=>`A small card about ${esc(who())}.`,
 ()=>[{k:'cc_need',l:'1 need'},{k:'cc_feel',l:'1 feeling'},{k:'cc_help',l:'How my project helps'}]),
tickPage('brandit','CP14',3,'Put your brand on it','Put your brand on your project. Logo, colors, font and slogan. Then make one thing that tells people about it.','palette','Exhibition','Use your Brand Board from The Alter Ego.',['My logo is on it.','It uses my colors.','It uses my font.','My slogan is on it.','I made 1 poster, sign, sticker or short video.'],()=>`<p style="margin:16px 0 0">${nexBtn()}</p>`),
{id:'explan',g:'CP14',u:3,t:'Exhibit Plan',say:'Plan your exhibit. Draw your space. Then answer four questions. Immersive, innovative, engaging and mindful.',
 html(){return `${head('gallery-horizontal-end','Exhibition','Exhibit Plan','Where will people see your project?')}${task('2 sketches and 5 boxes',done('explan'))}${soft('exsk',['Draw your space from the top.','Draw your space from the front.'])}
 ${fieldsPage('x',[{k:'ex_im',l:'Immersive <span class="mut">How will people feel they are inside it?</span>'},{k:'ex_in',l:'Innovative <span class="mut">What is new in it?</span>'},{k:'ex_en',l:'Engaging <span class="mut">What can people do?</span>'},{k:'ex_mi',l:'Mindful <span class="mut">How is it kind and fair?</span>'},{k:'ex_need',l:'I need… <span class="mut">Table, screen, print, power</span>'}])}`},
 mount(el){const k=['ex_im','ex_in','ex_en','ex_mi','ex_need'];mountSoft(el,'exsk');fieldsSoft(el,k);watch(el,'explan',()=>ticked('exsk',2)&&k.every(ok))}},
{id:'last',g:'CP14',u:3,t:'Keep building',say:'Keep building. Four more sessions. Fill in your Growth Log each time.',
 html(){return `${head('wrench',REF('CP14'),'Keep building','4 more sessions. Make it ready for your exhibit.')}${task('Finish 4 sessions',done('last'))}<p class="chips" style="margin:0 0 4px">${nexBtn()}</p>${sessHtml(CP.CP14)}`},
 mount(el){sessMount(el);watch(el,'last',()=>sessOk(CP.CP14))}},
tickPage('folio','CP14',3,'4 new slides','Add four new slides to your Canva portfolio.','presentation','Portfolio','Add these to your Canva portfolio.',['My vision','My Client Card','My Exhibit Plan','A photo of my build now'],()=>copyBox('Copy my answers for Canva'),el=>bindCopy(el,()=>`VISION\n${vision()}\n\nCLIENT CARD\n${cname()}\nNeed: ${D('cc_need')||''}\nFeeling: ${D('cc_feel')||''}\nHow I help: ${D('cc_help')||''}\n\nEXHIBIT PLAN\nImmersive: ${D('ex_im')||''}\nInnovative: ${D('ex_in')||''}\nEngaging: ${D('ex_en')||''}\nMindful: ${D('ex_mi')||''}\nI need: ${D('ex_need')||''}`)),
fieldPage('pitch','CP14',3,'Pitch Card','Make your Pitch Card. Key words only. Three minutes. Practice three times.','mic','Your pitch','Key words only. Practice 3 times. Stop at 3:00.',
 ()=>[{k:'p_hook',l:'Hook <span class="mut">0:00 to 0:20</span>'},{k:'p_me',l:'My brand <span class="mut">0:20 to 0:50</span>'},{k:'p_cl',l:(isMe()?'Why me':'My client')+' <span class="mut">0:50 to 1:20</span>'},{k:'p_sol',l:'My solution <span class="mut">1:20 to 2:20</span>'},{k:'p_ex',l:'My exhibit <span class="mut">2:20 to 2:50</span>'},{k:'p_next',l:'Next <span class="mut">2:50 to 3:00</span>'}])
];

/* ---------- The Alter Ego, guide 1 and 2: added to the Personal Branding module, steps 1 to 6 of the guide ---------- */
const step6=['<b>Name:</b> easy to say and spell','<b>Logo:</b> all 3 versions','<b>Slogan:</b> short and strong','<b>Vision:</b> 1 sentence','<b>Colors:</b> 3 to 5, with their codes','<b>Fonts:</b> 1 for titles, 1 for text'];
if(AE){const A1=[
 tickPage('port','CP1',1,'Open your portfolio','Open your Canva portfolio. Add your name. Name the file.','folder-open',REF('CP1'),'All your projects go in here.',['Open the portfolio template. Make your own copy.','Add your name to the first slide.','Name it: <b>[Your name] Digital Portfolio</b>.'],()=>`<div class="chips" style="margin-top:16px">${link(LK.portfolio,'Portfolio template')}</div>`),
 tickPage('trait','CP1',1,'Who is your character?','Do the Personality Trait Inventory. Then get a prompt for your character.','theater',REF('CP1'),'Your answers make your character.',['Do the Personality Trait Inventory in your portfolio.','Take a picture of it. Add it to Character Forge.','Ask: “Use the attachment to give me a Prompt for my Character.”','Copy the prompt into your portfolio.'],()=>aiCard('forge')),
 turnPage('CP1',['Check your Trait Inventory slide.','Check your Character Prompt slide.','Tap <b>Turn in</b> on Checkpoint 1 in Google Classroom.'])],
A2=[
 tickPage('cslide','CP2',2,'Character Profile','Make your Character Profile slide. Use the same Character Forge chat.','id-card',REF('CP2'),'Use the same Character Forge chat.',['Ask: “Create an image of my character.”','Ask for a background from its world. Make it your own idea, not a show you know.','Add the picture to your Character Profile slide.','Copy the details: name, powers, gear.','Make the name stand out. Make the words easy to read.'],()=>aiCard('forge')),
 tickPage('logo1','CP2',2,'Logo: 3 ideas','Draw three logo ideas on paper. One with your name. One symbol. One mascot. Then circle the best one.','pencil',REF('CP2'),'A logo is a small picture that means you. Draw on paper first.',['<b>Name:</b> draw your brand name, or its first letter.','<b>Symbol:</b> draw 1 thing from your character. A power, a mark or gear.','<b>Mascot:</b> draw your character’s face. Use only big shapes.','Circle the one that is easy to remember.'],()=>aiCard('forge','<p style="margin:0 0 12px">Stuck? Ask for ideas in the same chat. You draw the logo.</p>')+copyBox('Copy the logo question'),el=>bindCopy(el,()=>'Help me design my logo. Use my character. Give me 3 simple ideas: 1 with my name, 1 symbol, and 1 mascot.')),
 {id:'logo2',g:'CP2',u:2,t:'Logo: 3 versions',say:'Make your logo in Nexus Studio. Use simple shapes. Make one in color, one in white and one in black.',
  html(){return `${head('pen-tool',REF('CP2'),'Logo: 3 versions','Build your best idea in Nexus Studio.')}${task('Do all 5 steps',done('logo2'))}<div class="nxg"><div>${ticks('logo2',['Tap <b>Art</b>. Tap <b>New drawing</b>. Tap <b>Vector</b>.','Build it with 3 to 5 simple shapes. Do not copy a famous logo.','Make it very small. Can you still see what it is?','Make 3 versions: color, all black, and all white on a dark page.','Open <b>Send or save…</b> Tap <b>Save PNG</b> for each one.'])}<div class="chips" style="margin-top:16px">${nexBtn()}${link(LK.logovideo,'Watch: logos')}</div></div>${zoomFig('artv','Nexus Studio, Art, Vector')}<figcaption>Tap the picture to make it bigger.</figcaption></figure></div>`},
  mount(el){mountTicks(el,'logo2',5);bindZoom(el)}},
 tickPage('bboard','CP2',2,'Brand Board','Make your Brand Board slide. Use the brand you made in Nexus Studio.','palette',REF('CP2'),'Use the brand you made in Nexus Studio.',step6,()=>`<div class="chips" style="margin-top:16px">${link(LK.bbvideo,'Watch: how to make a Brand Board')}${link(LK.bbdone,'See a finished one')}</div>`),
 turnPage('CP2',['Check your Character Profile slide.','Check your Brand Board slide.','Tap <b>Turn in</b> on Checkpoint 2 in Google Classroom.'])];
 ALL.forEach(p=>{p.cp=null;p.g=''});
 const i=ALL.findIndex(p=>p.id==='spark');ALL.splice(i,0,...A1);ALL.splice(ALL.findIndex(p=>p.u===3),0,...A2);
 return {part:PART,cpName:g=>'<span class="lvn">Checkpoint </span>'+LT(g),ref:g=>g?REF(g):'',no:i=>i+1,report:()=>['Checkpoints done: '+((D('cps')||[]).map(REF).join(', ')||'none')]}}

/* ---------- the order of each module ---------- */
const ORDERS={sparklab:{0:['welcome','goals'],1:['bring','CP4','spark','worst','flip','sketch','merge','t4','','self','submit','finish']},
workshop:{0:['welcome','goals'],2:['bring','CP5','match','plan','studio','st0','st1','st2','st3','st4','cp5','dev','CP6','cp6','CP7','cp7','CP8','cp8','','self','submit','finish']},
feedforward:{0:['welcome','goals'],2:['bring','CP9','ff','cp9','CP10','cp10','CP11','cp11','CP12','cp12','revise','CP13','nxbrief','cp13','checkin','','self','submit','finish']}};
const ORDER=ORDERS[PART]||{0:['welcome','goals','cpmap'],
1:['CP3','client','cprof','emap','define','t3'],
2:['next3','bring','order','spot'],
3:['CP14','v1','vision','ccard','brandit','explan','last','folio','pitch','record','quiz','self','submit','finish']};
const pool={};ALL.concat(MINE).forEach(p=>pool[p.id]=p); /* ours replace the engine's pages with the same id */
if(BB)['cprof','emap'].forEach(k=>withAi(pool[k],'clientcall',()=>!isMe()));
if(PART==='sparklab')withAi(pool.flip,'thinktable');
if(PART==='workshop')withAi(pool.plan,'protodev');
const next=[];Object.keys(ORDER).forEach(u=>{let g='';ORDER[u].forEach(id=>{if(CP[id]||!id){g=id;return}const p=pool[id];if(!p)throw new Error('Guide module: no page '+id);p.u=+u;p.g=g;
 if(!MINE.includes(p))p.cp=null;next.push(p)})});
ALL.splice(0,ALL.length,...next);
if(BB)pool.submit.cp=cpOf('CP14').cp;
pool.plan.t='Your Build Map';pool.dev.t='Try a pro app';pool.spark.opt='starter';pool.spark.t='SparkLab: warm-up race';
const nm={brandbuilder:[['Empathy and Define','Know your client.'],['Prototype and Test','Three projects help you build and test.'],['Exhibition','Share it. Submit it.']],sparklab:[['Ideate','Turn bad ideas into one good idea.']],workshop:[0,['Prototype','Build it in Nexus Studio.']],feedforward:[0,['Test','Let people try it. Make it better.']]}[PART];
nm.forEach((x,i)=>{if(!x)return;UNITS[i+1].name=x[0];UNITS[i+1].blurb=(BB?[OWN[0].l,'',OWN[1].l][i]:OWN[0].l);UNITS[i+1].blurb+=(UNITS[i+1].blurb?'. ':'')+x[1]});
return {part:PART,logs:LOGS,keep:keepPack,cpName:g=>'<span class="lvn">Checkpoint </span>'+LT(g),ref:g=>g?REF(g):'',
 no:i=>{const l=D('log')||[];let n=1+(+D('lastno')||0);for(let k=0;k<i;k++)if(l[k]&&(l[k].now||'').trim())n++;return n},
 report:()=>{const d=D('cps')||[],x=D('closed')||[];return ['Checkpoints done: '+(d.map(REF).join(', ')||'none'),...(x.length?['Checkpoints skipped (closed): '+x.map(REF).join(', ')]:[]),...(BB?['Vision: '+vision()]:[])]}};
};
