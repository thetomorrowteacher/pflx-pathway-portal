/* Every module page loads this one file.
   viewer.html          the sidebar frame: the module beside an embedded Nexus Studio
   viewer.html?shell=1  the module itself (this is what the frame loads)
   host.html            the host guide (data-mode="host")
   data-inner           a module with its own page (Storybuilding) names it here
   Core Pathways talks to the frame exactly as it talks to a module: every pflx_mod_* message is handed on unchanged.
   Module to frame: {v:1,type:'studio_open'}. Frame to module: {v:1,type:'studio_state',payload:{open,wide}}.
   Neither frame is ever reloaded or moved, so no writing or drawing is lost when the view changes. */
(function(){
'use strict';
var me=document.currentScript,core=me.src.replace(/boot\.js.*$/,''),A=core+'assets/',mode=me.getAttribute('data-mode')||'viewer',inner=me.getAttribute('data-inner')||location.pathname.split('/').pop()||'viewer.html';
var C=window.COURSE||{};
window.PFLX_CORE=core;
function css(t){var s=document.createElement('style');s.textContent=t;document.head.appendChild(s)}
function link(rel,href){var l=document.createElement('link');l.rel=rel;l.href=href;document.head.appendChild(l);return l}
function load(list,then){if(!list.length)return then&&then();var s=document.createElement('script');s.src=core+list[0];s.onload=function(){load(list.slice(1),then)};
 s.onerror=function(){document.body.innerHTML='<p style="font:18px system-ui;color:#fff;background:#07122a;padding:40px;margin:0">This module could not load. Check your internet. Then refresh.</p>'};document.head.appendChild(s)}
link('icon',A+'favicon.png');
if(mode==='host')return load(['lib.js','host.js']);
if(new URLSearchParams(location.search).get('shell')==='1')return moduleView();
frameView();

/* ---------- the module ---------- */
function moduleView(){
 link('stylesheet','https://fonts.googleapis.com/css2?family=Audiowide&family=Exo+2:wght@400;500;600;700&family=Sansita:ital,wght@1,800;1,900&display=swap');
 document.documentElement.style.background='#07122a';
 load(['icons.js','lib.js','help.js'],function(){
  var l=link('stylesheet',core+'course.css');l.onload=l.onerror=function(){page();load((C.flow?[C.flow+'.js']:[]).concat('engine.js'))}})}
function I(n){return '<svg class="lucide" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+window.PFLX_ICONS[n]+'</svg>'}
function page(){document.body.innerHTML='<div class="rv" id="rv" hidden>Review mode: every page is open. Nothing is sent to PFLX.</div>\n<header>\n  <div class="hrow">\n    <button class="menu" id="menuBtn" aria-label="Open contents">'+I('list')+'<span>Contents</span></button>\n    <div class="brand"><img class="pflxw" src="'+A+'pflx-wordmark.png" alt="Prototype FLX"><span class="bdiv"></span><span id="uname"></span></div>\n    <button class="menu" id="buildBtn" data-side="build">'+I('hammer')+'<span>My build</span><b id="bcount">0/2</b></button>\n    <button class="menu" id="helpBtn" data-side="help" aria-label="Language and help">'+I('languages')+'<span>Help</span></button>\n    <div class="pct" id="pct">0%</div>\n  </div>\n  <div class="track" id="track" aria-hidden="true"></div>\n</header>\n<main id="stage" tabindex="-1"></main>\n<footer class="tt-production" aria-hidden="true"><img src="'+A+'ttt-logo-white.png" alt=""><span>PRODUCTION</span></footer>\n<div class="bar"><div class="in">\n  <button class="btn" id="back">'+I('chevron-left')+'Back</button>\n  <div class="sp"><button class="btn" id="say" aria-label="Read this page out loud">'+I('volume-2')+'Listen</button></div>\n  <button class="btn pri" id="next">Next'+I('chevron-right')+'</button>\n</div></div>\n<div class="dim" id="dim"></div>\n<nav class="drawer" id="drawer" aria-label="Contents"><h2>Contents</h2><div id="tocList"></div>\n  <button class="btn" id="resetBtn" style="margin-top:18px;width:100%">'+I('rotate-ccw')+'Start over</button></nav>\n<aside class="drawer rt" id="build" aria-label="My build"><div class="dh"><h2>My build</h2><button class="x" aria-label="Close">'+I('x')+'</button></div><div id="bdb"></div></aside>\n<aside class="drawer rt" id="help" aria-label="Language and help"><div class="dh"><h2>Help me learn</h2><button class="x" aria-label="Close">'+I('x')+'</button></div><div id="hpb"></div></aside>\n<div class="toast" id="toast" role="status"></div>\n<div class="zm" id="zm" role="dialog" aria-modal="true" aria-label="Picture"><button class="x" id="zx" aria-label="Close picture">'+I('x')+'</button><img alt=""></div>\n<div class="modal" id="modal"><div class="card"><p class="big" style="margin-top:0">Start over?</p><p>This clears your progress and your writing.</p>\n  <div class="chips"><button class="btn pri" id="yesReset">Yes, start over</button><button class="btn" id="noReset">Keep going</button></div></div></div>\n\n<div class="pop-v" id="pv" role="dialog" aria-modal="true" aria-labelledby="pvt"><div class="pv">\n  <div class="pvh"><b id="pvt">Video</b><button class="x" id="pvx" aria-label="Close video">'+I('x')+'</button></div>\n  <div class="scr"><div id="ytbox"></div></div>\n  <div class="rail" id="rail"></div>\n  <div id="pvp"></div>\n</div></div>'}

/* ---------- the frame ---------- */
function frameView(){
css(`:root{--bg:#050b19;--frame:#3ff0ff;--ink:#eaf6ff;--soft:#17305c;--line:#2b4a7d;--yel:#ffe14d;--side:380px}
*{box-sizing:border-box}html,body{height:100%;margin:0}
body{background:var(--bg);color:var(--ink);font:600 15px/1.3 "Exo 2",system-ui,sans-serif;overflow:hidden}
iframe{border:0;display:block;width:100%;height:100%;background:var(--bg)}
button,a.b{font:inherit;color:inherit;min-height:44px;padding:0 12px;border:1.5px solid var(--line);border-radius:10px;background:var(--soft);cursor:pointer;display:inline-flex;align-items:center;justify-content:center;text-decoration:none;white-space:nowrap}
button:focus-visible,a:focus-visible{outline:3px solid var(--yel);outline-offset:2px}
[hidden]{display:none!important}
#side,#studio{position:absolute;top:0;bottom:0}
#side{left:0;right:0}#studio{left:var(--side);right:0;visibility:hidden}
#ctl{display:none;gap:8px;height:60px;align-items:center;padding:0 10px;border-bottom:2px solid var(--frame);background:var(--bg)}
#modw{position:absolute;inset:0}
.open #ctl{display:flex}.open #modw{top:60px}
.open #studio{visibility:visible}
#show{display:none;position:absolute;left:0;top:0;bottom:0;width:48px;min-height:0;padding:0;border:0;border-right:2px solid var(--frame);border-radius:0;background:var(--bg)}
#show span{writing-mode:vertical-rl;letter-spacing:.04em}
#wait{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;text-align:center;padding:20px;pointer-events:none}
#nxw{position:absolute;inset:0;overflow:hidden}#nxw iframe{transform-origin:0 0;background:transparent}
.tab{display:none;flex:1}.tab[aria-pressed=true]{background:var(--frame);color:#03202a;border-color:var(--frame)}
/* wide: the module is the sidebar */
@media(min-width:900px){
 .open #side{right:auto;width:var(--side);border-right:2px solid var(--frame)}
 .open.hid #side{visibility:hidden}.open.hid #show{display:flex}.open.hid #studio{left:48px}
 #ctl .grow{flex:1}
}
@media(min-width:900px) and (max-width:1199px){:root{--side:340px}}
/* narrow: one at a time, with two tabs */
@media(max-width:899px){
 .open #ctl{position:absolute;top:0;left:0;right:0;z-index:2}.open .tab{display:inline-flex}#hide{display:none}
 .open #studio{left:0;top:60px}
 .open.st #modw{visibility:hidden}.open:not(.st) #studio{visibility:hidden}
 .open.st #side{pointer-events:none}.open.st #ctl{pointer-events:auto}#side{z-index:1}
}`);
document.body.innerHTML=`<div id="studio" aria-label="Nexus Studio">
  <div id="wait" role="status">Opening Nexus Studio…</div>
  <div id="nxw"></div>
</div>
<div id="side">
  <div id="ctl">
    <button class="tab" id="tSteps">Steps</button>
    <button class="tab" id="tStudio">Nexus Studio</button>
    <button class="grow" id="hide">Hide steps</button>
    <a class="b" id="own" target="_blank" rel="noopener" aria-label="Open Nexus Studio in a new tab">New tab</a>
    <button id="close" aria-label="Close Nexus Studio">Close</button>
  </div>
  <div id="modw"></div>
</div>
<button id="show" aria-label="Show steps"><span>Show steps</span></button>`;
var NEXUS='https://nexusstudio.thetomorrowteacher.org/',MIN=1100; /* Nexus Studio is laid out for 1100px and up */
var q=new URLSearchParams(location.search),framed=window.parent!==window;
var $=function(i){return document.getElementById(i)},B=document.body,wide=matchMedia('(min-width:900px)');
q.set('shell','1');if(!framed)q.set('solo','1');
var mod=document.createElement('iframe');mod.title='Module steps';mod.allow='autoplay; fullscreen; clipboard-write';mod.src=inner+'?'+q;
var nx=null,ready=false,queue=[];
function frame(){return mod.contentWindow}
function tell(){if(ready)frame().postMessage({v:1,type:'studio_state',payload:{open:B.classList.contains('open'),wide:wide.matches}},location.origin)}
function fit(){if(!nx)return;var w=$('nxw').clientWidth,h=$('nxw').clientHeight,k=wide.matches&&w?Math.max(.75,Math.min(1,w/MIN)):1; /* never under 75%, so words stay readable */
 nx.style.width=w/k+'px';nx.style.height=h/k+'px';nx.style.transform=k<1?'scale('+k+')':'none'}
function tabs(){var s=B.classList.contains('st');$('tSteps').setAttribute('aria-pressed',!s);$('tStudio').setAttribute('aria-pressed',s)}
function studio(on){B.classList.toggle('st',on);tabs()}
function open(){
 if(!nx){nx=document.createElement('iframe');nx.title='Nexus Studio';nx.allow='autoplay; fullscreen; clipboard-write; microphone; camera; gamepad';
  nx.onload=function(){$('wait').hidden=true};nx.src=NEXUS;$('nxw').appendChild(nx)}
 B.classList.add('open');B.classList.remove('hid');studio(true);fit();tell()}
function close(){B.classList.remove('open','hid','st');tell()}
$('own').href=NEXUS;$('close').onclick=close;
$('hide').onclick=function(){B.classList.add('hid');fit();$('show').focus()};
$('show').onclick=function(){B.classList.remove('hid');fit();$('hide').focus()};
$('tSteps').onclick=function(){studio(false)};$('tStudio').onclick=function(){studio(true);fit()};
addEventListener('resize',fit);wide.addEventListener('change',function(){B.classList.remove('hid');fit();tell()});
addEventListener('message',function(e){var m=e.data;if(!m||m.v!==1||typeof m.type!=='string')return;
 if(e.source===frame()&&e.origin===location.origin){
  if(m.type==='pflx_mod_ready'&&!ready){ready=true;tell();queue.splice(0).forEach(function(x){frame().postMessage(x,location.origin)})}
  if(m.type==='studio_open')open();
  else if(framed&&m.type.indexOf('pflx_mod_')===0)parent.postMessage(m,'*')
 }else if(framed&&e.source===parent&&m.type.indexOf('pflx_mod_')===0){if(ready)frame().postMessage(m,location.origin);else queue.push(m)}
});
$('modw').appendChild(mod);tabs();
}
})();
