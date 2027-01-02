// Builds every Core Pathways module folder from scripts/modules/courses/*.js
//   node scripts/modules/build.mjs            uses the icons already in modules/core/icons.js
//   node scripts/modules/build.mjs <icons>    also rebuilds icons.js from a Lucide "icons" folder (0.469.0)
import fs from 'node:fs';import path from 'node:path';import {createRequire} from 'node:module';import {fileURLToPath} from 'node:url';
const here=path.dirname(fileURLToPath(import.meta.url)),M=path.join(here,'../../modules'),req=createRequire(import.meta.url);
/* the shared lists, read the same way the browser does */
globalThis.window=globalThis;req('../../modules/core/lib.js');const LIBX=globalThis.PFLX_LIB;
const all=[];for(const f of fs.readdirSync(path.join(here,'courses')).sort()){const s=req('./courses/'+f);for(const c of s.m)all.push({pw:s.pw,...c})}
/* look:'wood' in a course becomes the background and colors from looks.js */
const LOOKS=req('./looks.js');for(const c of all)if(c.look){if(!LOOKS[c.look])throw Error(c.id+': no look named '+c.look);c.look=LOOKS[c.look]}
const esc=t=>t.replace(/&(?!amp;)/g,'&amp;').replace(/"/g,'&quot;');
const page=(c,host)=>`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(c.t)}${host?': host guide':''}</title>
</head>
<body><script src="course.js"></script><script src="../core/boot.js"${host?' data-mode="host"':''}></script></body>
</html>
`;
/* translations: i18n/src/_*.txt is for every module, i18n/src/<course id>.txt for one course. One row: English|Korean|Japanese|Chinese (Simplified)|Thai|Swahili. {n} stands for any words or number; button names stay English in <b>. */
const LANGS=['ko','ja','zh','th','sw'],SRC=path.join(here,'i18n/src'),WORDS={};
for(const f of fs.existsSync(SRC)?fs.readdirSync(SRC).filter(f=>f.endsWith('.txt')).sort():[]){const id=f[0]==='_'?'_shared':f.slice(0,-4),T=WORDS[id]=WORDS[id]||{};
 fs.readFileSync(path.join(SRC,f),'utf8').split('\n').forEach((l,n)=>{if(!l.trim()||l[0]==='#')return;const c=l.split('|').map(x=>x.trim()),bad=m=>{throw new Error(f+' line '+(n+1)+': '+m)},marks=x=>(x.match(/\{\w+\}|<\/?b>/g)||[]).sort().join();
  if(c.length!==6||c.some(x=>!x))bad('needs 6 parts');c.slice(1).forEach((x,k)=>{if(marks(x)!==marks(c[0]))bad(LANGS[k]+' has other buttons or blanks than the English');(T[LANGS[k]]=T[LANGS[k]]||{})[c[0]]=x})})}
const langsOf=id=>WORDS[id]?LANGS:[];
for(const c of all){const d=path.join(M,c.id);fs.mkdirSync(d,{recursive:true});const {xc,node,was,...course}=c;
 fs.writeFileSync(path.join(d,'course.js'),'/* Made by scripts/modules/build.mjs. Edit scripts/modules/courses instead. */\nwindow.COURSE='+JSON.stringify({...course,t:esc(c.t),...(langsOf(c.id).length?{i18n:langsOf(c.id)}:{})},null,1)+';\n');
 fs.writeFileSync(path.join(d,'viewer.html'),page(c));fs.writeFileSync(path.join(d,'host.html'),page(c,1));
 const r={xc,badgeIds:[c.badge,...(c.sig||[]).map(b=>b[0])]};
 fs.writeFileSync(path.join(d,'manifest.json'),JSON.stringify({schemaVersion:3,moduleId:c.id,moduleType:'course',name:c.t,subtitle:c.lead,version:'1.0.0',protocolVersion:1,saveVersion:1,framework:'FLX',description:c.make.replace('{n}',c.n.join('/')),needs:LIBX.needsOf(c).map(x=>({name:x[1],must:!x[4],main:![LIBX.NEED.drive,LIBX.NEED.record,LIBX.NEED.people].includes(x),...(x[5]?{levels:x[5].split(' ')}:{})})),estimatedMinutes:c.mins||180,capabilities:{progress:true,stats:true,checkpoints:true,coop:false,submission:true,hostDashboard:true},mcLink:null,...(c.guide?{templateProject:c.guide.project}:{}),suggestedReward:r,
  taskCriteria:[...c.crit,...(c.crit.length<4?[`In my video, I explain my work with my voice.`,'My work is clear and finished.']:[])].map((label,i)=>({id:'tc'+(i+1),label,scale:'1-5',required:true})),
  structure:{tiers:{starter:{name:'Starter',estimatedMinutes:c.mins||180,suggestedReward:r},novice:{name:'Novice',estimatedMinutes:c.mins||180,suggestedReward:r},pro:{name:'Pro',estimatedMinutes:c.mins||120,suggestedReward:r}},phases:c.guide?c.guide.cps.filter(g=>c.guide.own.includes(g.id)).map(g=>({id:g.t,title:g.n,checkpoint:g.t,project:g.p,growthLogSessions:g.s||0})):[{id:'phase-1',title:'Empathy, Define, Ideate',checkpoint:'alpha'},{id:'phase-2',title:'Prototype and Test',checkpoints:['beta','gamma']},{id:'phase-3',title:'Exhibition',checkpoint:'delta'}]}},null,2)+'\n')}
for(const id of Object.keys(WORDS)){const c=all.find(c=>c.id===id);if(id!=='_shared'&&!c)throw new Error('i18n: no course '+id);const d=path.join(M,c?id:'core','i18n');fs.mkdirSync(d,{recursive:true});
 for(const l of LANGS)fs.writeFileSync(path.join(d,l+'.js'),'/* Made by scripts/modules/build.mjs. */\nPFLX_I18N('+JSON.stringify(l)+','+JSON.stringify(WORDS[id][l])+');\n')}
/* a course that got a new name: the old address opens the new one, until the map points at it */
for(const c of all.filter(c=>c.was)){const d=path.join(M,c.was);fs.mkdirSync(d,{recursive:true});fs.rmSync(path.join(d,'course.js'),{force:true});
 for(const f of ['viewer.html','host.html'])fs.writeFileSync(path.join(d,f),`<!DOCTYPE html>\n<html lang="en"><head><meta charset="utf-8"><title>${esc(c.t)}</title></head><body><script>location.replace('../${c.id}/${f}'+location.search+location.hash)</script></body></html>\n`);
 fs.copyFileSync(path.join(M,c.id,'manifest.json'),path.join(d,'manifest.json'))}
if(process.argv[2]){const dir=process.argv[2],names=new Set(fs.readdirSync(dir).filter(f=>f.endsWith('.svg')).map(f=>f.slice(0,-4)));
 const text=['engine.js','boot.js','lib.js','help.js'].map(f=>fs.readFileSync(path.join(M,'core',f),'utf8')).join('\n')+JSON.stringify(all);
 const used=[...new Set([...text.matchAll(/['"]([a-z0-9]+(?:-[a-z0-9]+)*)['"]/g)].map(m=>m[1]))].filter(n=>names.has(n)).sort();
 const miss=new Set();for(const c of all)for(const n of [c.ic,...c.parts.i.map(p=>p[0]),...c.order[1].map(o=>o[0]),...(c.bridge?c.bridge[1].map(b=>b[0]):[])])if(!names.has(n))miss.add(c.id+':'+n);
 if(miss.size)console.log('NO SUCH ICON',[...miss]);
 const o={};for(const n of used)o[n]=fs.readFileSync(path.join(dir,n+'.svg'),'utf8').replace(/^[\s\S]*?<svg[^>]*>/,'').replace(/<\/svg>\s*$/,'').replace(/\s*\n\s*/g,'').trim();
 fs.writeFileSync(path.join(M,'core/icons.js'),'/* Icons from Lucide 0.469.0, ISC License, https://lucide.dev/license. Made by scripts/modules/build.mjs. */\nwindow.PFLX_ICONS='+JSON.stringify(o)+';\n');console.log(used.length,'icons')}
console.log(all.length,'modules');
