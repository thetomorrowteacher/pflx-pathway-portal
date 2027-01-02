/* Help me learn: language, English beside it, text size, easy reading, calm view, reading speed, quiz time, sentence starters.
   One file for every module. The choices belong to the player, so they follow the student from course to course.
   Translations: core/i18n/<lang>.js (shared pages) and <course>/i18n/<lang>.js, both made by scripts/modules/build.mjs.
   A key is the exact English text. {0}, {1}, {n} stand for a part that changes. Text with no translation stays in English. */
(function(){
'use strict';
var LANGS={en:['English','en-US'],ko:['한국어','ko-KR'],ja:['日本語','ja-JP'],zh:['简体中文','zh-CN'],'zh-Hant':['繁體中文','zh-TW'],th:['ภาษาไทย','th-TH'],sw:['Kiswahili','sw-KE']};
var FONT={ko:'Noto+Sans+KR',ja:'Noto+Sans+JP',zh:'Noto+Sans+SC','zh-Hant':'Noto+Sans+TC',th:'Noto+Sans+Thai'};
var HAVE=window.PFLX_LANGS||['ko','ja','zh','th','sw'];
var core=window.PFLX_CORE,DEF={lang:'en',both:false,size:0,easy:false,calm:false,slow:false,time:30},S=Object.assign({},DEF),who='',cb=function(){};
var key=function(){return 'pflx-help'+(who?':'+who:'')};
var exact={},pats=[],safe={},raw={};
var norm=function(s){return s.replace(/\s+/g,' ').replace(/&(?!amp;|lt;|gt;|quot;|#)/g,'&amp;').replace(/&nbsp;/g,' ').trim()};
window.PFLX_I18N=function(lang,o){(raw[lang]=raw[lang]||[]).push(o)};
function build(){exact={};pats=[];(raw[S.lang]||[]).forEach(function(o){for(var k in o){if(!o[k])continue;var n=norm(k);
  if(/\{\w+\}/.test(n)){var names=[];var re=n.replace(/[.*+?^$()|[\]\\]/g,'\\$&').replace(/\{(\w+)\}/g,function(_,x){names.push(x);return '(.+?)'});pats.push([new RegExp('^'+re+'$'),names,o[k],n.replace(/\{\w+\}/g,'').length])}
  else exact[n]=o[k]}});pats.sort(function(a,b){return b[3]-a[3]})}
function tr(html,deep){var n=norm(html);if(!/[A-Za-z]{2}/.test(n))return null;if(exact[n]!==undefined)return exact[n];
 for(var i=0;i<pats.length;i++){var m=pats[i][0].exec(n);if(m){var names=pats[i][1];return pats[i][2].replace(/\{(\w+)\}/g,function(_,x){var v=m[names.indexOf(x)+1];if(v===undefined)return '';return (deep>2?null:tr(v,(deep||0)+1))||v})}}
 return null}
/* words with a number or a mark in front, and several known lines joined in one paragraph */
function find(html){var n=norm(html),t=tr(n);if(t!==null)return t;var m=/^(\d+\. |[▶🔒✓] |· )(.+)$/u.exec(n);if(m&&(t=tr(m[2]))!==null)return m[1]+t;
 var a=n.split(/(?<=[.?!…]) (?=[A-Z<0-9])/);if(a.length<2)return null;var out=[];for(var i=0;i<a.length;){var hit=0;for(var j=a.length;j>i;j--){t=tr(a.slice(i,j).join(' '));if(t!==null){out.push(t);i=j;hit=1;break}}if(!hit)return null}return out.join(' ')}
var miss=window.PFLX_MISS=new Set();
/* ---------- translate what is on the page ---------- */
var INL={B:1,I:1,EM:1,CODE:1,STRONG:1},SKIP='script,style,textarea,svg,pre,.tr,[data-no-tr]',busy=false;
function runs(el){if(el.nodeType!==1||el.matches(SKIP))return;
 ['placeholder','aria-label','alt','title'].forEach(function(a){var v=el.getAttribute(a);if(v&&!el['en_'+a]){var t=tr(esc(v));if(t){el['en_'+a]=v;el.setAttribute(a,strip(t))}}});
 var run=[],kids=[].slice.call(el.childNodes);
 var flush=function(){if(!run.length)return;var r=run;run=[];var html=r.map(function(n){return n.nodeType===3?esc(n.nodeValue):n.outerHTML}).join('');if(!/[A-Za-z]{2}/.test(strip(html)))return;
  var t=find(html);if(t!==null)return put(r,html,t);
  if(r.length===1&&r[0].nodeType===3){miss.add(norm(html));return}
  r.forEach(function(n){if(n.nodeType===3){var h=esc(n.nodeValue);if(!/[A-Za-z]{2}/.test(h))return;var q=find(h);q!==null?put([n],h,q):miss.add(norm(html))}else if(!n.attributes.length)runs(n)})};
 kids.forEach(function(n){if(n.nodeType===3||(n.nodeType===1&&INL[n.tagName]&&!n.className&&!n.children.length))run.push(n);else{flush();if(n.nodeType===1)runs(n)}});flush()}
var esc=function(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')},strip=function(s){var d=document.createElement('textarea');d.innerHTML=s.replace(/<[^>]+>/g,'');return d.value};
function put(nodes,html,t){var s=document.createElement('span');s.className='tr';s.enHTML=html;s.innerHTML=t;s.lang=LANGS[S.lang][1];
 var sf=safe[norm(html)];if(sf||(S.both&&strip(t)!==strip(html))){var e=document.createElement('span');e.className='enb';e.lang='en';e.innerHTML=html;s.appendChild(e);
  if(sf){var c=document.createElement('span');c.className='chk';c.textContent=(exact['Not yet checked by a fluent reader.']||'')+' Not yet checked by a fluent reader.';s.appendChild(c)}}
 var p=nodes[0].parentNode;p.insertBefore(s,nodes[0]);nodes.forEach(function(n){p.removeChild(n)})}
function back(root){root.querySelectorAll('.tr').forEach(function(s){if(s.enHTML===undefined)return;var d=document.createElement('template');d.innerHTML=s.enHTML;s.replaceWith(d.content)});
 root.querySelectorAll('*').forEach(function(el){['placeholder','aria-label','alt','title'].forEach(function(a){if(el['en_'+a]){el.setAttribute(a,el['en_'+a]);el['en_'+a]=0}})})}
var mo=new MutationObserver(function(ms){if(busy||S.lang==='en')return;busy=true;var set=new Set();ms.forEach(function(m){var t=m.type==='characterData'?m.target.parentNode:m.target;if(t&&t.isConnected&&t.nodeType===1&&!t.closest(SKIP))set.add(t)});
 set.forEach(function(t){for(var p=t.parentNode;p;p=p.parentNode)if(set.has(p))return;runs(t)});mo.takeRecords();busy=false});
function paint(){busy=true;back(document.body);build();if(S.lang!=='en')runs(document.body);mo.takeRecords();busy=false}
/* ---------- settings ---------- */
var loaded={};
function need(lang,then){if(lang==='en'||loaded[lang])return then();loaded[lang]=1;var list=[core+'i18n/'+lang+'.js'];if(((window.COURSE||{}).i18n||[]).indexOf(lang)>-1)list.push('i18n/'+lang+'.js');var left=list.length,ok=function(){if(!--left)then()};
 list.forEach(function(u){var s=document.createElement('script');s.src=u;s.onload=s.onerror=ok;document.head.appendChild(s)});
 if(FONT[lang]){var l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family='+FONT[lang]+':wght@400;700&display=swap';document.head.appendChild(l)}}
function apply(then){var d=document.documentElement,b=document.body;d.lang=LANGS[S.lang][1];b.classList.toggle('foreign',S.lang!=='en');b.classList.toggle('easy',!!S.easy);b.classList.toggle('calm',!!S.calm);b.dataset.size=S.size;need(S.lang,function(){paint();then&&then()})}
function keep(){try{localStorage.setItem(key(),JSON.stringify(S))}catch(e){}cb(S)}
function set(k,v){S[k]=v;keep();apply(draw)}
function read(){var o=null;try{o=JSON.parse(localStorage.getItem(key()))}catch(e){}return o}
function use(o){if(!o)return;for(var k in DEF)if(typeof o[k]===typeof DEF[k])S[k]=o[k];if(!LANGS[S.lang])S.lang='en'}
/* ---------- panel ---------- */
var I=function(n){return '<svg class="lucide" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(window.PFLX_ICONS[n]||'')+'</svg>'};
var names=function(){return ['en'].concat(HAVE)};
var opts=function(k,a){return '<div class="chips">'+a.map(function(o){var on=S[k]===o[0];return '<button class="chip '+(on?'right':'')+'" data-hk="'+k+'" data-hv="'+esc(JSON.stringify(o[0])).replace(/"/g,'&quot;')+'" aria-pressed="'+on+'"'+(o[2]?' data-no-tr lang="'+o[2]+'"':'')+'>'+o[1]+'</button>'}).join('')+'</div>'};
function langs(){return opts('lang',names().map(function(l){return [l,LANGS[l][0],LANGS[l][1]]}))}
var box=null,words=[];
function draw(){document.querySelectorAll('[data-langs]').forEach(function(x){x.innerHTML=langs()});bind(document);if(!box)return;
 box.querySelector('#hpb').innerHTML='<h3>'+I('languages')+'<span data-no-tr>Language · 언어 · 言語 · 语言 · ภาษา · Lugha</span></h3>'+langs()+
 (S.lang!=='en'?'<p>Show the English too?</p>'+opts('both',[[true,'Yes'],[false,'No']])+'<p class="mut">This translation was made by AI. A fluent reader has not checked it yet. Button names stay in English, so you can find them.</p>':'')+
 '<p class="mut">You can write your answers in your own language.</p>'+
 '<h3>'+I('type')+'<span>Reading</span></h3><p>Text size</p>'+opts('size',[[0,'Normal'],[1,'Big'],[2,'Very big']])+'<p>More space between letters and lines</p>'+opts('easy',[[true,'Yes'],[false,'No']])+
 '<p>Listen button speed</p>'+opts('slow',[[false,'Normal'],[true,'Slow']])+
 '<h3>'+I('eye')+'<span>Calm view</span></h3><p>No moving parts and a plain background</p>'+opts('calm',[[true,'Yes'],[false,'No']])+
 '<h3>'+I('timer')+'<span>Quiz time</span></h3><p>Seconds for each question. Your host can see this.</p>'+opts('time',[[30,'30'],[45,'45'],[60,'60']])+
 (words.length?'<h3>'+I('book-open')+'<span>Words in this course</span></h3><dl>'+words.map(function(w){return '<dt>'+w[0]+'</dt><dd>'+w[1]+'</dd>'}).join('')+'</dl>':'');bind(box)}
function bind(r){r.querySelectorAll('[data-hk]').forEach(function(b){b.onclick=function(){var k=b.dataset.hk,v=b.dataset.hv,inBox=box&&box.contains(b);set(k,JSON.parse(v));setTimeout(function(){var n=[].find.call((inBox?box:document).querySelectorAll('[data-hk="'+k+'"]'),function(x){return x.dataset.hv===v});n&&n.focus()},0)}})}
window.PFLX_HELP={get:function(){return S},langs:langs,bind:function(r){bind(r)},draw:draw,
 init:function(o){cb=o.save||cb;words=o.words||[];(o.safe||[]).forEach(function(x){safe[norm(x)]=1});box=document.getElementById('help');use(read());mo.observe(document.body,{childList:true,characterData:true,subtree:true});apply(draw)},
 player:function(id,saved){who=String(id||'');var own=read();Object.assign(S,DEF);use(own||saved);apply(draw)},
 name:function(){return LANGS[S.lang][0]},speech:function(){return LANGS[S.lang][1]},
 used:function(){var a=[];if(S.lang!=='en')a.push({ko:'Korean',ja:'Japanese',zh:'Chinese','zh-Hant':'Chinese (Traditional)',th:'Thai',sw:'Swahili'}[S.lang]);if(S.time!==30)a.push(S.time+' seconds for each quiz question');return a.join(', ')}};
})();
