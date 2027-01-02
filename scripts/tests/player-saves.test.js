// Each player's saves, progress and submissions (v1.332), against a pretend cloud. Run: node scripts/tests/player-saves.test.js (needs Playwright)
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path'),R=path.join(__dirname,'../..'),PORT=8421;
const T={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.png':'image/png','.jpg':'image/jpeg'};
const srv=http.createServer((q,r)=>{const f=path.join(R,decodeURIComponent(q.url.split('?')[0]));if(!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.statusCode=404;return r.end()}r.setHeader('content-type',T[path.extname(f)]||'');r.end(fs.readFileSync(f))}).listen(PORT);
const SB=`window.supabase={createClient(){const ch={on(){return ch},subscribe(){return ch},track(){return Promise.resolve()},send(){},presenceState(){return {}},unsubscribe(){}};
return {channel:()=>ch,removeChannel(){},from(t){const q={t,f:{},one:0};const o={select(){q.op=q.op||'select';return o},eq(k,v){q.f[k]=v;return o},or(v){q.or=v;return o},upsert(d){q.op='upsert';q.d=d;return o},insert(){q.op='x';return o},update(){q.op='x';return o},order(){return o},limit(){return o},in(){return o},like(){return o},neq(){return o},single(){q.one=1;return o},maybeSingle(){q.one=1;return o},then(a,b){return window.__db(JSON.stringify(q)).then(x=>JSON.parse(x)).then(a,b)}};return o}}}}`;
let bad=0;const ok=(n,c,x)=>{console.log(c?'ok ':'BAD',n,c?'':JSON.stringify(x));if(!c)bad++};
(async()=>{const b=await chromium.launch();const db={app:{pflx_cloud_saves_global:{enabled:true},submissions:[],users:[]},saves:{}};let slow=0,down=false;
const fn=async j=>{const q=JSON.parse(j),J=(data,error=null)=>JSON.stringify({data,error});
 if(q.t==='module_saves'){if(down)return J(null,{message:'down'});if(q.op==='upsert'){db.saves[[q.d.player_id,q.d.node_id,q.d.tier]]=JSON.parse(JSON.stringify(q.d));return J(null)}
  if(q.or)return J(Object.values(db.saves).filter(x=>x.player_id===q.f.player_id).map(x=>({node_id:x.node_id,project:x.save_state.project||null,piece:x.save_state.piece||null})).filter(x=>x.project||x.piece));
  if(!q.one)return J(Object.values(db.saves).filter(x=>x.player_id===q.f.player_id).map(x=>({node_id:x.node_id,tier:x.tier,pct:x.save_state.progressPct})));
  if(slow)await new Promise(r=>setTimeout(r,slow));const r=db.saves[[q.f.player_id,q.f.node_id,q.f.tier]];return J(r?{...r,project:r.save_state.project||null}:null)}
 if(q.t==='app_data'){if(q.op==='upsert'){db.app[q.d.key]=q.d.data;return J(null)}const v=db.app[q.f.key];return J(v===undefined?null:{data:v})}return J(null)};
const computer=async()=>{const c=await b.newContext({viewport:{width:1200,height:760},reducedMotion:'reduce'});await c.exposeFunction('__db',fn);
 await c.addInitScript(()=>addEventListener('message',e=>{if(e.data&&e.data.type==='pflx_mod_init')(window.__init=window.__init||[]).push(e.data.payload);if(e.data&&e.data.type==='pflx_mod_project')window.__proj=e.data.payload}));
 await c.route(u=>!/localhost/.test(u.host),r=>/supabase-js/.test(r.request().url())?r.fulfill({contentType:'text/javascript',body:SB}):r.abort());return c};
const signIn=(who)=>{localStorage.removeItem('pflx_pathway_user');localStorage.removeItem('pflx_user');if(who)for(const k of ['pflx_pathway_user','pflx_user'])localStorage.setItem(k,JSON.stringify({id:who[0],brandName:who[1],brand:who[1],role:'player',claimed:true}))};
const map=async(c,who)=>{const p=await c.newPage();p.errs=[];p.on('pageerror',e=>p.errs.push(e.message));await p.goto(`http://localhost:${PORT}/none`);await p.evaluate(signIn,who);await p.goto(`http://localhost:${PORT}/pathway.html?p=3d-modeler`);await p.waitForTimeout(1200);return p};
const launch=async p=>{await p.evaluate(()=>{const n=pathway.nodes.find(x=>x.id==='3d-intro');n.coursePackage='modules/3d-intro';if(n.status==='locked')n.status='unlocked';n.comingSoon=false;showLaunchOverlay(n)});await p.waitForTimeout(3300)};
const inner=p=>p.frames().filter(f=>/modules/.test(f.url())).pop();
const say=(p,type,payload,ms=500)=>inner(p).evaluate(([t,x])=>window.parent.postMessage({v:1,type:t,payload:x},'*'),[type,payload]).then(()=>p.waitForTimeout(ms));
const st=p=>inner(p).evaluate(()=>{const i=window.__init||[{}],l=i[i.length-1];return {player:i[0].player,secret:(l.save&&l.save.d&&l.save.d.secret)||'',n:i.length}});
// Put work into the open module itself, then let it save
const give=async(p,state)=>{await p.evaluate(st=>{const w=document.getElementById('courseContentFrame').contentWindow;w.postMessage({v:1,type:'pflx_mod_init',payload:{save:st,context:{tier:'novice'}}},'*');setTimeout(()=>w.postMessage({v:1,type:'pflx_mod_teardown'},'*'),200)},state);await p.waitForTimeout(900)};
const work=(who,pages,pct)=>({mod:'3d-intro',tier:'novice',pid:'welcome',done:Object.fromEntries(pages.map(x=>[x,true])),d:{secret:who},progressPct:pct});
const close=async p=>{await p.evaluate(()=>document.getElementById('courseContentClose').click());await p.waitForTimeout(700)};
const look=p=>p.evaluate(()=>{const e=document.querySelector('[data-id="3d-intro"]');return {status:e&&e.dataset.status,badge:e&&e.querySelector('.node-badge').textContent,bar:e&&e.querySelector('.node-progress')?e.querySelector('.node-progress i').style.width:'',path:document.getElementById('progressFill').style.width,text:document.getElementById('progressText').textContent}});
const A=['p-a','Alpha'],B=['p-b','Beta'];
const one=await computer(),two=await computer();
// The real module, on a computer that has never been used
let p=await map(one,A);db.app['pathway_3d-modeler']=await p.evaluate(()=>pathway.nodes.map(n=>({id:n.id,title:n.title,emoji:n.emoji,x:n.x,y:n.y,status:n.id==='3d-intro'?'unlocked':'locked',requires:n.requires,coursePackage:'modules/'+n.id,desc:'',comingSoon:false})));await p.close();p=await map(one,A);ok('map starts clean',(await look(p)).status==='unlocked',await look(p));await launch(p);let s=await st(p);
ok('module knows the player',s.player.id==='p-a'&&s.player.brand==='Alpha',s);
const bar=()=>p.evaluate(()=>parseInt(document.getElementById('courseProgressFill').style.width));const b0=await bar();
const f=inner(p);for(let i=0;i<4;i++){await f.evaluate(()=>{const n=document.getElementById('name')||document.querySelector('#stage input[type=text]');if(n&&!n.value){n.value='Alpha';n.dispatchEvent(new Event('input',{bubbles:true}))}[...document.querySelectorAll('#stage .card,#stage [data-k],#stage button')].forEach(x=>{try{x.click()}catch(e){}})});await p.waitForTimeout(250);await f.evaluate(()=>{const n=document.getElementById('next');if(n&&!n.disabled)n.click()});await p.waitForTimeout(250)}
await p.waitForTimeout(900);const b1=await bar();ok('progress bar moves while working',b1>b0,[b0,b1]);
let row=db.saves[['p-a','3d-intro','novice']];ok('first visit on a new computer saves online',!!row&&row.save_state.progressPct===b1,[row&&row.save_state.progressPct,b1]);
await close(p);let m=await look(p);ok('node on the map shows it',m.status==='in_progress'&&m.badge.includes(b1+'%')&&m.bar===b1+'%'&&parseFloat(m.path)>0&&/^0 /.test(m.text),m);
if(process.env.SHOT)await p.screenshot({path:process.env.SHOT+'-map.png'});
await p.evaluate(()=>showDetail(pathway.nodes.find(n=>n.id==='3d-intro')));await p.waitForTimeout(700);let d=await p.evaluate(()=>[document.getElementById('detailModuleProgress').style.display,document.getElementById('detailModuleProgressPct').textContent,document.getElementById('detailModuleProgressSource').textContent,document.getElementById('detailSubmission').style.display,launchBtn.textContent]);
ok('node panel shows it',d[0]==='block'&&d[1]===b1+'%'&&/Novice/.test(d[2])&&d[3]==='none'&&/CONTINUE/.test(d[4]),d);if(process.env.SHOT)await p.screenshot({path:process.env.SHOT+'-panel.png'});
await p.evaluate(()=>document.querySelector('.detail-tier-btn[data-tier=starter]').click());d=await p.evaluate(()=>document.getElementById('detailModuleProgress').style.display);ok('another level starts at zero',d==='none',d);await p.evaluate(()=>localStorage.setItem('pflx_player_tier','novice'));await p.close();
p=await map(one,A);m=await look(p);ok('still there after coming back',m.bar===b1+'%',m);await launch(p);ok('bar is right again when reopened',await bar()===b1,[await bar(),b1]);
const ids=await inner(p).evaluate(()=>0).then(()=>['welcome','goals','client','x1','x2','x3','x4','x5','x6','x7','x8','x9']);await give(p,work('ALPHA WORK',ids));const b2=await bar();await close(p);await p.close();
// Same computer, next student
p=await map(one,B);m=await look(p);ok('next student sees a clean map',m.status==='unlocked'&&!m.bar,m);await launch(p);s=await st(p);ok('next student sees a clean module',s.player.id==='p-b'&&!s.secret,s);
await give(p,work('BETA WORK',['welcome']));ok('both rows are kept',db.saves[['p-a','3d-intro','novice']].save_state.d.secret==='ALPHA WORK'&&db.saves[['p-b','3d-intro','novice']].save_state.d.secret==='BETA WORK');await close(p);await p.close();
// First student, new computer, slow cloud
slow=4200;p=await map(two,A);m=await look(p);ok('map on a new computer shows the progress',m.bar===b2+'%'&&b2>0,m);await launch(p);s=await st(p);await p.evaluate(()=>document.getElementById('courseContentFrame').contentWindow.postMessage({v:1,type:'pflx_mod_teardown'},'*'));await p.waitForTimeout(400);
ok('a blank start does not replace online work',db.saves[['p-a','3d-intro','novice']].save_state.d.secret==='ALPHA WORK',db.saves[['p-a','3d-intro','novice']].save_state.d);await p.waitForTimeout(4500);s=await st(p);ok('work arrives on the new computer',s.secret==='ALPHA WORK',s);slow=0;
// Cloud down, then back
down=true;await say(p,'pflx_mod_save',{state:work('ALPHA MORE',ids.concat('x10'),50)});down=false;await say(p,'pflx_mod_save',{state:work('ALPHA MORE',ids.concat('x10'),50)});ok('saves again when the cloud is back',db.saves[['p-a','3d-intro','novice']].save_state.d.secret==='ALPHA MORE');
// Send, approve
await say(p,'pflx_mod_complete',{score:90,finalState:work('ALPHA DONE',ids.concat('x10','x11'),100),submission:{link:'https://x',description:'d'}},5500);
let q=db.app.submissions;ok('finished work carries the player',q.length===1&&q[0].playerId==='p-a'&&q[0].brand==='Alpha'&&q[0].nodeId==='3d-intro',q);
ok('finished state is saved online',db.saves[['p-a','3d-intro','novice']].save_state.d.secret==='ALPHA DONE');await close(p);ok('no page errors',!p.errs.length,p.errs);
q[0].status='approved';await p.evaluate(()=>pflxMyPath.refresh());await p.waitForTimeout(400);ok('approval completes the node',(await look(p)).status==='completed',await look(p));
const opened=await p.evaluate(()=>pathway.nodes.filter(n=>(n.requires||[]).length===1&&n.requires[0]==='3d-intro'&&!n.comingSoon).map(n=>n.status));ok('and opens the next',opened.length>0&&opened.every(x=>x==='unlocked'),opened);await p.close();
p=await map(one,B);ok('only for that player',(await look(p)).status==='in_progress',await look(p));await p.close();
// Nobody signed in
const before=JSON.stringify(Object.keys(db.saves));p=await map(await computer(),null);await launch(p);await say(p,'pflx_mod_save',{state:work('GUEST',['welcome'],5)});await say(p,'pflx_mod_complete',{score:1,finalState:work('GUEST',['welcome'],5),submission:{link:'x'}},3000);
ok('a visitor writes nothing online',JSON.stringify(Object.keys(db.saves))===before&&db.app.submissions.length===1,Object.keys(db.saves));await p.close();
// A linked BrandBuilder project: read from this player's own saves only
const C=['p-c','Gamma'],bbrow=(who,node,st)=>{db.saves[[who,node,'novice']]={player_id:who,node_id:node,module_id:node,tier:'novice',save_state:st,updated_at:new Date().toISOString()}};
bbrow('p-c','bb1',{project:{id:'bb',client:'own',ownname:'My aunt',need:'light',at:5}});bbrow('p-c','bb2',{project:{id:'bb',client:'own',ownname:'My aunt',line:'A light map',at:9}});
bbrow('p-c','cc-x',{piece:{project:'bb',t:'My film',link:'javascript:alert(1)',at:3}});bbrow('p-a','bb1',{project:{id:'bb',client:'me',need:'SECRET',at:99}});
p=await map(await computer(),C);await launch(p);let pj=await inner(p).evaluate(()=>window.__proj||null);
ok('own project arrives, filled from both modules',pj&&pj.projects.length===1&&pj.projects[0].need==='light'&&pj.projects[0].line==='A light map',pj);
ok('no one else’s project',!/SECRET/.test(JSON.stringify(pj)),pj);ok('unsafe piece link is dropped',pj&&pj.pieces.length===1&&pj.pieces[0].link==='',pj&&pj.pieces);
// An older tab saves an older project: the newer one stays
bbrow('p-c','3d-intro',{project:{id:'bb',client:'own',ownname:'NEW',at:50}});await p.close();p=await map(await computer(),C);await launch(p);
await say(p,'pflx_mod_save',{state:Object.assign(work('x',['welcome']),{project:{id:'bb',client:'own',ownname:'OLD',at:20}})},900);
ok('older tab cannot wipe a newer project',db.saves[['p-c','3d-intro','novice']].save_state.project.ownname==='NEW'&&db.saves[['p-c','3d-intro','novice']].save_state.d.secret==='x',db.saves[['p-c','3d-intro','novice']].save_state.project);
// A brand name with no account id never writes online
await p.close();p=await map(await computer(),['','NoId']);await launch(p);await say(p,'pflx_mod_save',{state:work('y',['welcome'])},900);ok('no account id: nothing saved online',!Object.values(db.saves).some(x=>!x.player_id||x.player_id==='NoId'));
await p.close();
console.log('bad',bad);await b.close();srv.close();process.exitCode=bad?1:0})().catch(e=>{console.log('FAIL',e.stack.slice(0,900));process.exit(1)});
