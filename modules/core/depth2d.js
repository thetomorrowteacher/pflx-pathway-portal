// "One flat scene, 6 tricks": a small 2D game and the same scene from the side. Students change a trick and see both.
// Everything is painted here in code. No pictures, characters or code from anywhere else.
(()=>{
const W=960,H=360,cv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const wrap=(g,f)=>{for(const d of [-W,0,W]){g.save();g.translate(d,0);f();g.restore()}},disc=(g,x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
const NAMES=['Night sky','Far hills','Glass houses','Garden path','Front leaves'],SPEED=[0,.2,.5,1,1.5];
function art(smooth){
 const L=NAMES.map(()=>cv(W,H)),[sky,hill,house,path,leaf]=L.map(c=>c.getContext('2d'));
 const gr=sky.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#101b45');gr.addColorStop(.6,'#3c4f8f');gr.addColorStop(1,'#d79a9a');sky.fillStyle=gr;sky.fillRect(0,0,W,H);
 for(let i=0;i<70;i++){sky.globalAlpha=.3+(i%4)*.2;disc(sky,(i*167)%W,(i*71)%190,1+i%2,'#fff')}sky.globalAlpha=1;
 disc(sky,690,86,62,'rgba(255,240,205,.16)');disc(sky,690,86,38,'#fff0cd');disc(sky,678,78,7,'#ecd9ae');disc(sky,702,98,5,'#ecd9ae');
 // the picture's two ends meet only when smooth is on
 hill.fillStyle='#54609c';hill.beginPath();hill.moveTo(0,H);for(let x=0;x<=W;x+=6){const a=x/W*Math.PI*2;hill.lineTo(x,180+34*Math.sin(a*2)+20*Math.sin(a*3+1)+8*Math.sin(a*7)-(smooth?0:(x/W-.5)*90))}hill.lineTo(W,H);hill.fill();
 wrap(house,()=>{house.fillStyle='#2b6f78';house.fillRect(-2,268,W+4,92);for(const [x,r] of [[130,74],[390,54],[610,86],[850,60]]){house.fillStyle='#8fe0d2';house.globalAlpha=.85;house.beginPath();house.arc(x,270,r,Math.PI,0);house.fill();house.globalAlpha=1;house.strokeStyle='#1e525c';house.lineWidth=4;for(const k of [1,.5,0]){house.beginPath();house.ellipse(x,270,Math.max(.1,r*k),r,0,Math.PI,0);house.stroke()}disc(house,x-r*.3,252,7,'#ffd36b');disc(house,x+r*.35,256,9,'#ff9f6b');house.fillStyle='#1e525c';house.fillRect(x-r-6,266,r*2+12,9)}});
 wrap(path,()=>{path.fillStyle='#6b4a3a';path.fillRect(-2,304,W+4,56);path.fillStyle='#8fcf6a';path.fillRect(-2,298,W+4,11);for(let i=0;i<24;i++){path.fillStyle='#835d49';path.fillRect(i*40+(i*13)%18,320+(i*17)%28,15,5)}for(const [x,c] of [[70,'#ff8fb0'],[300,'#ffd36b'],[540,'#b99cff'],[780,'#ff8f6b']]){path.fillStyle='#3a2a4d';path.fillRect(x-34,276,68,23);for(const d of [-20,0,20]){path.strokeStyle='#5fa850';path.lineWidth=4;path.beginPath();path.moveTo(x+d,278);path.lineTo(x+d,252-Math.abs(d)*-.3);path.stroke();disc(path,x+d,250+Math.abs(d)*.3,9,c);disc(path,x+d,250+Math.abs(d)*.3,3,'#fff6dd')}}});
 wrap(leaf,()=>{for(const [x,k] of [[60,1],[420,.8],[700,1.1]])for(const a of [-.75,-.35,.05,.45,.85]){leaf.save();leaf.translate(x,H+12);leaf.rotate(a);leaf.fillStyle=a>0?'#123a33':'#0d2c2b';leaf.beginPath();leaf.moveTo(0,0);leaf.quadraticCurveTo(38*k,-95*k,0,-178*k);leaf.quadraticCurveTo(-38*k,-95*k,0,0);leaf.fill();leaf.strokeStyle='#2c6a58';leaf.lineWidth=3;leaf.beginPath();leaf.moveTo(0,-8);leaf.lineTo(0,-150*k);leaf.stroke();leaf.restore()}});
 return L}
function bot(g,x,y,t){const b=Math.sin(t*9)*2.5;g.save();g.translate(x,y);g.strokeStyle='#33406e';g.lineWidth=7;g.lineCap='round';for(const s of [-1,1]){g.beginPath();g.moveTo(s*8,-16);g.lineTo(s*8+Math.sin(t*9+(s>0?3:0))*9,-3);g.stroke()}
 g.translate(0,b);disc(g,0,-38,25,'#f4f1ff');g.fillStyle='#22305e';g.beginPath();g.roundRect(-10,-50,32,20,9);g.fill();disc(g,2,-40,3.6,'#7df3e2');disc(g,14,-40,3.6,'#7df3e2');g.strokeStyle='#5fa850';g.lineWidth=4;g.beginPath();g.moveTo(-2,-62);g.lineTo(-2,-76);g.stroke();g.fillStyle='#8fcf6a';g.beginPath();g.ellipse(-11,-79,10,5,.5,0,7);g.ellipse(8,-80,10,5,-.5,0,7);g.fill();g.restore()}
const CH=12,LEVEL=CH*320;
window.PFLX_DEPTH={NAMES,SPEED,mount(top,side,o){
 const st={f:[...SPEED],zoom:1,fade:false,chunks:false,haze:0,smooth:true,walk:!o.still,x:o.still?700:0,...o.start};let L=[],key='',last=0,t=0,hid=false;
 const bake=()=>{const k=[st.smooth,st.haze,st.f].join();if(k===key)return;key=k;L=art(st.smooth).map((c,i)=>{const a=st.f[i]>=1||!i?0:st.haze*(1-st.f[i]);if(a){const g=c.getContext('2d');g.globalCompositeOperation='source-atop';g.globalAlpha=a;g.fillStyle='#c9b3cf';g.fillRect(0,0,W,H)}return c})};
 const fit=c=>{const r=Math.min(devicePixelRatio||1,1.5),w=Math.round(c.clientWidth*r),h=Math.round(c.clientHeight*r);if(c.width!==w||c.height!==h){c.width=w;c.height=h}return r};
 const layer=(g,i,vw,z)=>{const s=1+(z-1)*Math.min(st.f[i],2),off=((st.x*st.f[i])%W+W)%W;g.save();g.translate(vw/2,300);g.scale(s,s);g.translate(-vw/2,-300);for(let x=-off-W;x<vw+W;x+=W)g.drawImage(L[i],Math.round(x),0);g.restore()};
 const order=()=>[0,1,2,3,4].sort((a,b)=>st.f[a]-st.f[b]);
 function game(){fit(top);const g=top.getContext('2d'),k=top.height/H,vw=top.width/k;g.setTransform(k,0,0,k,0,0);const or=order(),bx=vw*.42;
  // is the robot behind a leaf?
  const off=(((st.x*st.f[4]+bx)%W)+W)%W;hid=st.f[4]>1&&[60,420,700,60+W,700-W].some(x=>Math.abs(off-x)<80);let drew=false;const robot=()=>{g.save();g.translate(vw/2,300);g.scale(st.zoom,st.zoom);g.translate(-vw/2,-300);bot(g,bx,300,t);g.restore();drew=true};
  for(const i of or){if(i===4&&!drew&&st.f[4]>=1)robot();g.globalAlpha=i===4&&st.fade&&hid?.3:1;layer(g,i,vw,st.zoom);g.globalAlpha=1;if(i===3&&st.f[4]<1)0}if(!drew)robot()}
 function view(){const r=fit(side),g=side.getContext('2d'),w=side.width/r,h=side.height/r;g.setTransform(r,0,0,r,0,0);g.fillStyle='#0b1330';g.fillRect(0,0,w,h);const foot=46,ch=Math.min(h-foot-62,w*.3),cw=Math.min(w*.17,120),base=h-foot-14,x0=w*.15,span=w*.8-cw;
  const at=f=>x0+span*(1-Math.sqrt(Math.min(f,2)/2)),sh=.36,or=order(),vw=W*.75;
  g.strokeStyle='rgba(125,243,226,.35)';g.lineWidth=1;g.beginPath();g.moveTo(x0*.6,base);g.lineTo(w-8,base);g.stroke();
  for(const i of or){const X=at(st.f[i]),sk=cw*sh,off=((st.x*st.f[i])%W+W)%W;g.save();g.transform(cw/vw,-sk/vw,0,ch/H,X,base-ch+0);g.beginPath();g.rect(0,0,vw,H);g.fillStyle='rgba(255,255,255,.05)';g.fill();g.clip();g.globalAlpha=i===4&&st.fade&&hid?.3:1;for(let x=-off;x<vw;x+=W)g.drawImage(L[i],x,0);if(i===3)bot(g,vw*.42,300,t);g.restore();g.globalAlpha=1;
   g.strokeStyle=i===3?'#ffd36b':'rgba(125,243,226,.8)';g.lineWidth=i===3?2.5:1.5;g.beginPath();g.moveTo(X,base);g.lineTo(X+cw,base-sk);g.lineTo(X+cw,base-sk-ch);g.lineTo(X,base-ch);g.closePath();g.stroke()}
  for(const i of or){const X=at(st.f[i]);disc(g,X+2,base-ch-2,11,i===3?'#ffd36b':'#7df3e2');g.fillStyle='#0b1330';g.font='700 14px system-ui,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(i+1,X+2,base-ch-1)}
  // camera: zooming in makes its view narrower
  const cy=base-ch*.5,cx=x0*.42;g.fillStyle='rgba(255,211,107,.10)';g.beginPath();g.moveTo(cx+10,cy);const e=w-10,a=ch*.62/st.zoom;g.lineTo(e,cy-a);g.lineTo(e,cy+a*.75);g.fill();g.fillStyle='#ffd36b';g.beginPath();g.roundRect(cx-14,cy-9,20,18,4);g.fill();g.beginPath();g.moveTo(cx+5,cy);g.lineTo(cx+15,cy-8);g.lineTo(cx+15,cy+8);g.fill();
  // the level from left to right, in 12 pieces
  const here=Math.floor((((st.x%LEVEL)+LEVEL)%LEVEL)/320),bw=(w-24)/CH;let n=0;for(let c=0;c<CH;c++){const d=Math.min(Math.abs(c-here),CH-Math.abs(c-here)),on=!st.chunks||d<2;n+=on;g.fillStyle=on?'rgba(63,240,255,.5)':'transparent';g.strokeStyle=on?'#3ff0ff':'#8b93b5';g.lineWidth=1.5;g.setLineDash(on?[]:[4,3]);g.beginPath();g.rect(12+c*bw+2,h-30,bw-4,18);g.fill();g.stroke()}g.setLineDash([]);disc(g,12+bw*((((st.x%LEVEL)+LEVEL)%LEVEL)/320),h-21,6,'#ffd36b');o.count&&o.count(n,CH-n)}
 const draw=()=>{bake();game();view()};
 const loop=now=>{if(!top.isConnected)return;const d=Math.min(.05,(now-last)/1000||0);last=now;if(st.walk){t+=d;st.x+=d*130;}if(st.walk||st.dirty||top.clientWidth!==st.w){st.dirty=false;st.w=top.clientWidth;draw()}requestAnimationFrame(loop)};
 requestAnimationFrame(loop);
 return {st,set(p){Object.assign(st,p);st.dirty=true}}}};
})();
