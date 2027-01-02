/* The host guide for every module. It reads window.COURSE, so it always matches what students see. */
(function(){
'use strict';
var C=window.COURSE,A=window.PFLX_CORE+'assets/',L=window.PFLX_LIB;
var tool=C.own?C.own.map(function(o){return o.n}).join(' and '):'Nexus Studio';
var MU=C.must||{},NEEDS=L.needsOf(C);
var fill=function(t,i){return t.replace(/\{n\}/g,C.n[i])};
var own=C.self?'Themselves':null;
var st=document.createElement('style');
st.textContent=':root{color-scheme:dark}*{box-sizing:border-box}body{margin:0;background:#07122a;color:#eef6ff;font:17px/1.55 "Exo 2",system-ui,sans-serif}main{max-width:940px;margin:0 auto;padding:36px 18px 70px}h1{font:italic 900 clamp(32px,6vw,50px)/1.1 Sansita,sans-serif;color:#3ff0ff;margin:0 0 10px}h2{font:400 18px Audiowide,sans-serif;color:#ff45ee;margin:36px 0 10px}p{max-width:68ch}.t{overflow-x:auto;border:1.5px solid rgba(63,240,255,.38);border-radius:8px}table{border-collapse:collapse;width:100%;min-width:560px}th,td{text-align:left;padding:10px 14px;border-bottom:1px solid rgba(63,240,255,.2);vertical-align:top}tr:last-child td{border:0}th{color:#3ff0ff}a{color:#23e5ff}.b{display:inline-flex;align-items:center;min-height:48px;padding:0 20px;margin:0 8px 8px 0;border-radius:14px;background:#23e5ff;color:#04121f;font-weight:700;text-decoration:none}a:focus-visible{outline:3px solid #ffe14d;outline-offset:2px}li{margin:6px 0}';
if(C.look){var v=C.look.v;st.textContent+='body{background:linear-gradient(rgba('+v.nv+',.84),rgba('+v.nv+',.92)),url('+A+C.look.bg+'.jpg) center/cover fixed '+v.bg+'}.b{background:'+v.rec+'!important;color:'+v.recInk+'!important;border-color:'+v.rec+'!important}h1{color:'+v.frame+'}h2{color:'+v.mag+'}.t{border-color:'+v.line+'}'}
document.head.appendChild(st);
var l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Audiowide&family=Exo+2:wght@400;600;700&family=Sansita:ital,wght@1,900&display=swap';document.head.appendChild(l);
var pro=C.apps.map(function(k){return L.APPS[k]}).filter(Boolean);
document.body.innerHTML='<main><h1>'+C.t+'</h1><p>Host guide · '+C.pw+'. '+C.lead+' Students plan it, build it in '+tool+', test it, and submit it for your approval.</p>'+
'<p>'+[['starter','Starter'],['novice','Novice'],['pro','Pro']].map(function(x){return '<a class="b" href="viewer.html?review=1&amp;tier='+x[0]+'">See '+x[1]+'</a>'}).join('')+'</p><p>These links open every page. Nothing you do there is sent to PFLX.</p>'+
(C.own?'<h2>Before class</h2><ul>'+(C.setup||[]).map(function(t){return '<li>'+t+'</li>'}).join('')+'</ul>':'')+
'<h2>Levels</h2><div class="t"><table><tr><th></th><th>Starter</th><th>Novice</th><th>Pro</th></tr>'+
'<tr><td>What they make</td>'+[0,1,2].map(function(i){return '<td>'+fill(C.make,i).replace(/^You (\w+) (.)/,function(m,v,c){return v[0].toUpperCase()+v.slice(1)+' '+c})+'</td>'}).join('')+'</tr>'+
'<tr><td>Help</td><td>Idea buttons, step by step</td><td>Step by step</td><td>A short brief with targets</td></tr>'+
'<tr><td>Client</td>'+(own?'<td colspan="3">'+own+'</td>':'<td>One of 8 Nexus Narratives clients</td><td colspan="2">Their own client, themselves, or a Nexus Narratives client</td>')+'</tr>'+
'<tr><td>SparkLab idea races</td><td>1</td><td>2</td><td>2</td></tr></table></div>'+
'<h2>What students need</h2><ul>'+NEEDS.map(function(x){return '<li><b>'+x[1]+'</b>'+(x[4]?' (nice to have)':x[5]?' ('+x[5]+')':'')+': '+x[2]+' <i>Without it:</i> '+x[3]+'</li>'}).join('')+'</ul><p>Students see this list on the first two pages and say what they have. Your report shows what was missing.</p>'+
'<h2>What they must build</h2><p>'+fill(MU.build||C.make,1)+'</p><p><b>They hand in:</b></p><ul>'+(MU.files||[[0,'Their finished '+C.noun]]).map(function(f){return '<li>'+fill(f[1],1)+'</li>'}).join('')+'<li>A video where they show and explain their work</li></ul>'+
'<p><b>Say yes only when you can see all of these.</b> Each student writes where to look.</p><ul>'+(MU.pass||C.pro).map(function(t,i){return '<li>'+fill(t,1)+(MU.pass?'':i>3?' (Pro)':i>2?' (Novice and Pro)':'')+'</li>'}).join('')+'</ul><p><b>Send it back if:</b> '+(MU.not||'there is no finished '+C.noun+' to open, or a check is missing.')+'</p>'+
'<p>Students can’t send the course until every link, check, video question, Growth Log, tester card and the quiz is done. It never says “Course complete” before you say yes.</p>'+
'<h2>Help for every student</h2><p>The <b>Help</b> button changes the language (Korean, Japanese, Chinese, Thai, Swahili), text size, spacing, calm view, reading speed and quiz time (30, 45 or 60 seconds). Translations are made by AI and need a check by a fluent reader. The required work stays the same. Your report shows which language and quiz time a student used. They may answer in their own language.</p>'+
'<h2>Checkpoints</h2><ul><li><b>Alpha:</b> the plan is ready.</li><li><b>Beta:</b> you can open their first build.</li><li><b>Gamma:</b> it is tested and improved.</li><li><b>Delta:</b> the work is submitted.</li></ul>'+
'<h2>What to look for</h2><p>Give 1 to 5 for each. Students rate themselves on the same four points before they submit.</p><ol>'+C.crit.concat(['In my video, I explain my work with my voice.','My work is clear and finished.']).map(function(t){return '<li>'+t+'</li>'}).join('')+'</ol>'+
'<h2>What you receive</h2><p>A link to the finished work and to the video, where to see each check, their first build, their reflection, their self-check, their best quiz score, their Growth Log minutes, and what they changed after testing. Rewards wait until you approve. If you send it back, your note shows on the student’s submit page.</p>'+
(pro.length?'<h2>Pro apps they can try</h2><p>'+pro.map(function(a){return a.n||a.name||a[0]}).filter(function(n){return n!=='Sound help'}).join(', ')+'</p>':'')+(C.credit?'<p>'+C.credit+'</p>':'')+'</main>';
})();
