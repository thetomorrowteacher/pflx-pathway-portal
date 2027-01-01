// Builds every Core Pathways module folder from scripts/modules/courses/*.js
//   node scripts/modules/build.mjs            uses the icons already in modules/core/icons.js
//   node scripts/modules/build.mjs <icons>    also rebuilds icons.js from a Lucide "icons" folder (0.469.0)
import fs from 'node:fs';import path from 'node:path';import {createRequire} from 'node:module';import {fileURLToPath} from 'node:url';
const here=path.dirname(fileURLToPath(import.meta.url)),M=path.join(here,'../../modules'),req=createRequire(import.meta.url);
const all=[];for(const f of fs.readdirSync(path.join(here,'courses')).sort()){const s=req('./courses/'+f);for(const c of s.m)all.push({pw:s.pw,...c})}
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
for(const c of all){const d=path.join(M,c.id);fs.mkdirSync(d,{recursive:true});const {xc,node,...course}=c;
 fs.writeFileSync(path.join(d,'course.js'),'/* Made by scripts/modules/build.mjs. Edit scripts/modules/courses instead. */\nwindow.COURSE='+JSON.stringify({...course,t:esc(c.t)},null,1)+';\n');
 fs.writeFileSync(path.join(d,'viewer.html'),page(c));fs.writeFileSync(path.join(d,'host.html'),page(c,1));
 const r={xc,badgeIds:[c.badge]};
 fs.writeFileSync(path.join(d,'manifest.json'),JSON.stringify({schemaVersion:3,moduleId:c.id,moduleType:'course',name:c.t,subtitle:c.lead,version:'1.0.0',protocolVersion:1,saveVersion:1,framework:'FLX',description:c.make.replace('{n}',c.n.join('/')),estimatedMinutes:c.mins||90,capabilities:{progress:true,stats:true,checkpoints:true,coop:false,submission:true,hostDashboard:true},mcLink:c.guide?{type:'project',id:c.guide.project}:null,suggestedReward:r,
  taskCriteria:[...c.crit,...(c.crit.length<4?[`In my video, I explain my work with my voice.`,'My work is clear and finished.']:[])].map((label,i)=>({id:'tc'+(i+1),label,scale:'1-5',required:true})),
  structure:{tiers:{starter:{name:'Starter',estimatedMinutes:c.mins||120,suggestedReward:r},novice:{name:'Novice',estimatedMinutes:c.mins||90,suggestedReward:r},pro:{name:'Pro',estimatedMinutes:c.mins||60,suggestedReward:r}},phases:c.guide?c.guide.cps.filter(g=>c.guide.own.includes(g.id)).map(g=>({id:g.id,title:g.n,checkpoint:g.id,letter:Object.keys(c.guide.letters).find(l=>c.guide.letters[l].includes(g.id)),project:g.p,seasonCheckpointId:g.season,turnInTaskId:g.task,growthLogSessions:g.s||0})):[{id:'phase-1',title:'Empathy, Define, Ideate',checkpoint:'alpha'},{id:'phase-2',title:'Prototype and Test',checkpoints:['beta','gamma']},{id:'phase-3',title:'Exhibition',checkpoint:'delta'}]}},null,2)+'\n')}
if(process.argv[2]){const dir=process.argv[2],names=new Set(fs.readdirSync(dir).filter(f=>f.endsWith('.svg')).map(f=>f.slice(0,-4)));
 const text=['engine.js','boot.js','lib.js'].map(f=>fs.readFileSync(path.join(M,'core',f),'utf8')).join('\n')+JSON.stringify(all);
 const used=[...new Set([...text.matchAll(/['"]([a-z0-9]+(?:-[a-z0-9]+)*)['"]/g)].map(m=>m[1]))].filter(n=>names.has(n)).sort();
 const miss=new Set();for(const c of all)for(const n of [c.ic,...c.parts.i.map(p=>p[0]),...c.order[1].map(o=>o[0])])if(!names.has(n))miss.add(c.id+':'+n);
 if(miss.size)console.log('NO SUCH ICON',[...miss]);
 const o={};for(const n of used)o[n]=fs.readFileSync(path.join(dir,n+'.svg'),'utf8').replace(/^[\s\S]*?<svg[^>]*>/,'').replace(/<\/svg>\s*$/,'').replace(/\s*\n\s*/g,'').trim();
 fs.writeFileSync(path.join(M,'core/icons.js'),'/* Icons from Lucide 0.469.0, ISC License, https://lucide.dev/license. Made by scripts/modules/build.mjs. */\nwindow.PFLX_ICONS='+JSON.stringify(o)+';\n');console.log(used.length,'icons')}
console.log(all.length,'modules');
