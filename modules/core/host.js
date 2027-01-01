/* The host guide for every module. It reads window.COURSE, so it always matches what students see. */
(function(){
'use strict';
var C=window.COURSE,A=window.PFLX_CORE+'assets/',L=window.PFLX_LIB;
var fill=function(t,i){return t.replace(/\{n\}/g,C.n[i])};
var own=C.self?'Themselves':null;
var st=document.createElement('style');
st.textContent=':root{color-scheme:dark}*{box-sizing:border-box}body{margin:0;background:#07122a;color:#eef6ff;font:17px/1.55 "Exo 2",system-ui,sans-serif}main{max-width:940px;margin:0 auto;padding:36px 18px 70px}h1{font:italic 900 clamp(32px,6vw,50px)/1.1 Sansita,sans-serif;color:#3ff0ff;margin:0 0 10px}h2{font:400 18px Audiowide,sans-serif;color:#ff45ee;margin:36px 0 10px}p{max-width:68ch}.t{overflow-x:auto;border:1.5px solid rgba(63,240,255,.38);border-radius:8px}table{border-collapse:collapse;width:100%;min-width:560px}th,td{text-align:left;padding:10px 14px;border-bottom:1px solid rgba(63,240,255,.2);vertical-align:top}tr:last-child td{border:0}th{color:#3ff0ff}a{color:#23e5ff}.b{display:inline-flex;align-items:center;min-height:48px;padding:0 20px;margin:0 8px 8px 0;border-radius:14px;background:#23e5ff;color:#04121f;font-weight:700;text-decoration:none}a:focus-visible{outline:3px solid #ffe14d;outline-offset:2px}li{margin:6px 0}';
document.head.appendChild(st);
var l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Audiowide&family=Exo+2:wght@400;600;700&family=Sansita:ital,wght@1,900&display=swap';document.head.appendChild(l);
var pro=C.apps.map(function(k){return L.APPS[k]}).filter(Boolean);
document.body.innerHTML='<main><h1>'+C.t+'</h1><p>Host guide · '+C.pw+'. '+C.lead+' Students plan it, build it in Nexus Studio, test it, and submit it for your approval.</p>'+
'<p>'+[['starter','Starter'],['novice','Novice'],['pro','Pro']].map(function(x){return '<a class="b" href="viewer.html?review=1&amp;tier='+x[0]+'">See '+x[1]+'</a>'}).join('')+'</p><p>These links open every page. Nothing you do there is sent to PFLX.</p>'+
'<h2>Levels</h2><div class="t"><table><tr><th></th><th>Starter</th><th>Novice</th><th>Pro</th></tr>'+
'<tr><td>What they make</td>'+[0,1,2].map(function(i){return '<td>'+fill(C.make,i).replace(/^You (make|build|write|draw|design|record) (.)/,function(m,v,c){return v[0].toUpperCase()+v.slice(1)+' '+c})+'</td>'}).join('')+'</tr>'+
'<tr><td>Help</td><td>Idea buttons, step by step</td><td>Step by step</td><td>A short brief with targets</td></tr>'+
'<tr><td>Client</td>'+(own?'<td colspan="3">'+own+'</td>':'<td>One of 8 Nexus Narratives clients</td><td colspan="2">Their own client, themselves, or a Nexus Narratives client</td>')+'</tr>'+
'<tr><td>SparkLab idea races</td>'+(C.guide?'<td>Optional</td><td>1</td><td>1</td>':'<td>1</td><td>2</td><td>2</td>')+'</tr></table></div>'+
'<h2>Pro targets</h2><ul>'+C.pro.map(function(t){return '<li>'+fill(t,2)+'</li>'}).join('')+'</ul>'+
(C.guide?'<h2>Checkpoints</h2><p>Students see the PFLX letter. The guide number matches the Class Activity Guide and Google Classroom.</p><div class="t"><table><tr><th>Letter</th><th>Guide number</th><th>What</th><th>Growth Log sessions</th></tr>'+C.guide.cps.map(function(c){return '<tr><td>'+Object.keys(C.guide.letters).find(function(l){return C.guide.letters[l].indexOf(c.id)>-1})+', '+c.p+'</td><td>'+c.id.slice(2)+'</td><td>'+c.n+'</td><td>'+(c.s||'')+'</td></tr>'}).join('')+'</table></div><p>A student can skip a build checkpoint that has closed. Their report lists it as skipped, never as done.</p>':'<h2>Checkpoints</h2><ul><li><b>Alpha:</b> the plan is ready.</li><li><b>Beta:</b> it is built in Nexus Studio.</li><li><b>Gamma:</b> it is tested and improved.</li><li><b>Delta:</b> the work is submitted.</li></ul>')+
'<h2>What to look for</h2><p>Give 1 to 5 for each. Students rate themselves on the same four points before they submit.</p><ol>'+C.crit.concat(['In my video, I explain my work with my voice.','My work is clear and finished.']).map(function(t){return '<li>'+t+'</li>'}).join('')+'</ol>'+
'<h2>What you receive</h2><p>A link to the student’s video, their reflection, their self-check, their best quiz score, their Growth Log minutes, and what they changed after testing. Rewards wait until you approve. If you send it back, your note shows on the student’s submit page.</p>'+
(pro.length?'<h2>Pro apps they can try</h2><p>'+pro.map(function(a){return a.n||a.name||a[0]}).filter(function(n){return n!=='Sound help'}).join(', ')+'</p>':'')+(C.credit?'<p>'+C.credit+'</p>':'')+'</main>';
})();
