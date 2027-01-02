// Draws the course backgrounds (modules/core/assets/lk-*.jpg) in 3D. Needs three.module.js beside it and a page that loads it as looks-art.js?s=wood (reads ?s= from the page address).
import * as T from './three.module.js';
const W=1600,H=900,q=new URLSearchParams(location.search).get('s');
let sd=7;const R=(a=0,b=1)=>{sd=(sd*1664525+1013904223)>>>0;return a+(b-a)*(sd/4294967296)};const pick=a=>a[Math.floor(R(0,a.length))];
for(let i=0;i<9;i++)R();
const r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});r.setSize(W,H);document.body.append(r.domElement);
r.toneMapping=T.ACESFilmicToneMapping;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;
const NO=`
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<7;i++){s+=a*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.1;a*=.5;}return s;}
float stars(vec2 p,float g,float d){vec2 c=floor(p*g),f=fract(p*g);float k=h(c+7.3);if(k>d)return 0.;vec2 o=vec2(h(c+1.1),h(c+2.7))*.7+.15;float z=.03+.11*pow(h(c+5.5),5.);return smoothstep(z,0.,length(f-o))*(.4+.6*h(c+9.));}
`;
const quad=(body)=>new T.ShaderMaterial({depthWrite:false,depthTest:false,toneMapped:false,vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,1.,1.);}',fragmentShader:'varying vec2 u;'+NO+'void main(){vec2 p=vec2(u.x*1.7778,u.y);vec3 c=vec3(0.);'+body+'gl_FragColor=vec4(c,1.);}'});
const S=new T.Scene();const back=b=>{const m=new T.Mesh(new T.PlaneGeometry(2,2),quad(b));m.frustumCulled=false;m.renderOrder=-10;S.add(m)};
const cam=new T.PerspectiveCamera(40,W/H,.1,300);
const M=(c,ro=.6,me=0,o={})=>new T.MeshStandardMaterial({color:c,roughness:ro,metalness:me,...o});
const add=(g,m,x=0,y=0,z=0,o={})=>{const e=new T.Mesh(g,m);e.position.set(x,y,z);if(o.r)e.rotation.set(...o.r);if(o.s)e.scale.set(...o.s);e.castShadow=e.receiveShadow=!o.ns;(o.p||S).add(e);return e};
const box=(a,b,c)=>new T.BoxGeometry(a,b,c),cyl=(a,b,c,k=32)=>new T.CylinderGeometry(a,b,c,k),sph=(a,k=48)=>new T.SphereGeometry(a,k,k),tor=(a,b,c=64)=>new T.TorusGeometry(a,b,16,c);
const sun=(c,i,x,y,z,s=14)=>{const l=new T.DirectionalLight(c,i);l.position.set(x,y,z);l.castShadow=true;l.shadow.mapSize.set(2048,2048);Object.assign(l.shadow.camera,{left:-s,right:s,top:s,bottom:-s,far:90});l.shadow.bias=-.0006;l.shadow.normalBias=.03;S.add(l)};
const pt=(c,i,x,y,z,d=0)=>{const l=new T.PointLight(c,i,d,2);l.position.set(x,y,z);S.add(l)};
const amb=(a,b,i)=>S.add(new T.HemisphereLight(a,b,i));
// noise texture for worn surfaces
const tex=(f,w=512,h=512,rx=1,ry=1)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t};
const worn=(base,spots,k=900)=>tex((x,w,h)=>{x.fillStyle=base;x.fillRect(0,0,w,h);for(let i=0;i<k;i++){x.globalAlpha=R(.03,.3);x.fillStyle=pick(spots);const a=R(0,w),b=R(0,h),s=R(1,26);x.beginPath();x.ellipse(a,b,s*R(.3,1),s,R(0,3),0,7);x.fill()}});
const grain=(a,b,k=260)=>tex((x,w,h)=>{x.fillStyle=a;x.fillRect(0,0,w,h);for(let i=0;i<k;i++){x.globalAlpha=R(.04,.25);x.strokeStyle=b;x.lineWidth=R(.5,3);const y=R(0,h);x.beginPath();x.moveTo(0,y);x.bezierCurveTo(w*.3,y+R(-9,9),w*.6,y+R(-9,9),w,y);x.stroke()}});

const scenes={
makers(){back(`
 float a=fbm(p*2.2+vec2(3.,1.)),b=fbm(p*3.1+a*1.6),d=fbm(p*1.4+9.);
 c=vec3(.012,.008,.045);c+=vec3(.05,.10,.75)*pow(smoothstep(.42,.85,b),1.3)*smoothstep(.35,.6,d)*1.5;
 c+=vec3(.62,.06,.72)*pow(smoothstep(.45,.85,a),1.4)*smoothstep(1.2,.2,length(p-vec2(1.5,.3)))*1.5;
 c+=vec3(.0,.55,.6)*pow(smoothstep(.45,.8,fbm(p*2.7+5.)),1.5)*smoothstep(.9,.1,length(p-vec2(.22,.72)))*1.5;
 c*=.6+.7*fbm(p*7.);c+=stars(p,34.,.3)+.7*stars(p+.37,70.,.3);`);
 cam.position.set(0,0,20);
 const t=worn('#6d5a94',['#8f7ac0','#4a3b70','#b49ad6','#3d2f60'],1500);
 add(sph(2.5,96),M('#fff',.9,0,{map:t}),8.1,2.6,0);
 // ring made of maker parts
 const g=new T.Group();g.position.set(8.1,2.6,0);g.rotation.set(1.25,.35,.2);S.add(g);
 for(let i=0;i<420;i++){const a=R(0,6.283),d=R(3.4,4.7),s=R(.03,.13);const m=M(pick(['#3ff0ff','#c9c4e6','#ff5fe0','#8a86b0']),.4,.5);const e=add(pick([box(s,s,s),cyl(s*.6,s*.6,s*.4,6),tor(s*.7,s*.2,12)]),m,Math.cos(a)*d,Math.sin(a)*d,R(-.07,.07),{p:g,r:[R(0,3),R(0,3),0]})}
 const gear=(x,y,z,k,c,rz)=>{const g=new T.Group();g.position.set(x,y,z);g.rotation.set(.5,.5,rz);S.add(g);const m=M(c,.35,.6);add(tor(k,k*.16),m,0,0,0,{p:g});for(let i=0;i<12;i++){const a=i*Math.PI/6;add(box(k*.3,k*.24,k*.28),m,Math.cos(a)*k*1.22,Math.sin(a)*k*1.22,0,{p:g,r:[0,0,a]})}for(let i=0;i<3;i++)add(box(k*2,k*.14,k*.14),m,0,0,0,{p:g,r:[0,0,i*Math.PI/3]});add(cyl(k*.28,k*.28,k*.3),m,0,0,0,{p:g,r:[1.57,0,0]})};
 gear(-10.3,-3.4,0,1.5,'#5a58a8',.1);gear(-8.1,-5.5,-1,.9,'#a13fa8',.2);gear(-10.6,4.6,-4,.9,'#2c8fa8',.3);
 sun('#ffd9fb',4,12,8,9);amb('#4050ff','#200030',.9);pt('#3ff0ff',60,-9,0,5)},

fashion(){back(`
 // colored cloth in soft folds, with stars like stitches
 vec2 o=p;float w=fbm(p*1.3)*1.4;p.y+=.16*sin(p.x*2.6+w*2.);p.x+=.1*sin(p.y*5.+w*3.);
 float f=p.y*3.2+p.x*1.5+w*1.5;float s=sin(f*3.),s2=sin(f*7.+w*3.);
 vec3 A=vec3(.02,.16,.42),B=vec3(.0,.52,.55),C=vec3(.78,.16,.50),D=vec3(1.,.42,.14);
 float k=clamp((o.x-.25*o.y)/1.7778+.25*(w-.7),0.,1.);
 c=mix(D,C,smoothstep(0.,.28,k));c=mix(c,A,smoothstep(.2,.55,k));c=mix(c,B,smoothstep(.55,.95,k));
 c*=.42+.5*(.5+.5*s)+.14*s2;c+=.16*pow(.5+.5*s,9.);
 c*=.95+.05*sin(gl_FragCoord.x*1.57)*sin(gl_FragCoord.y*1.57);
 c+=.8*stars(o,26.,.25)+.5*stars(o+.2,60.,.25);
 // running stitches that follow the folds
 float q=abs(fract(f*.9)-.5);float st=smoothstep(.016,.008,q)*step(.45,fract(o.x*34.-o.y*9.));c=mix(c,vec3(1.,.9,.78),st*.8);`);
 cam.position.set(0,0,20);amb('#fff','#803080',1.2);sun('#fff',3,6,9,12);
 const btn=(x,y,k,c)=>{const g=new T.Group();g.position.set(x,y,0);g.rotation.set(R(-.5,.1),R(-.4,.4),R(0,3));S.add(g);const m=M(c,.25);add(cyl(k,k*.94,k*.2,64),m,0,0,0,{p:g,r:[1.57,0,0]});add(tor(k*.9,k*.13),m,0,0,k*.08,{p:g});for(const a of[[1,1],[1,-1],[-1,1],[-1,-1]])add(cyl(k*.12,k*.12,k*.24),M('#1a0a2a'),a[0]*k*.26,a[1]*k*.26,0,{p:g,r:[1.57,0,0]})};
 btn(10.7,4.9,1.5,'#d85aa8');btn(11.6,-2.7,.8,'#37b39a');btn(-11.4,1.5,.65,'#8fd060');btn(-10.3,-4.9,1.1,'#ffb347');btn(-9.1,5.8,.6,'#55b8ff');btn(8.9,-5.6,.5,'#ff6a6a')},

robots(){back(`float a=fbm(p*2.4+2.),d=fbm(p*5.+a*2.);c=vec3(.01,.008,.014);float band=smoothstep(.55,.0,abs(p.y-.15-.35*p.x+.25*(a-.5)));c+=band*pow(d,2.2)*vec3(.95,.62,.62)*.8;c+=.9*stars(p,36.,.3)+.6*stars(p+.3,80.,.35);`);
 cam.position.set(0,0,20);const g=new T.Group();g.position.set(-7.2,.3,0);g.rotation.set(.35,.5,.25);S.add(g);const Rr=5.6;
 const dk=M('#3a3d44',.45,.75),md=M('#7d828c',.38,.8),lt=M('#c3c8d0',.3,.85),hot=new T.MeshBasicMaterial({color:'#ff6a4a'}),wh=new T.MeshBasicMaterial({color:'#ffe2cc'});
 add(sph(Rr,96),M('#24262c',.6,.6),0,0,0,{p:g});
 const up=new T.Vector3(0,1,0);const geos=[box(1,1,1),box(1,1,1),cyl(.5,.5,1,20),cyl(.35,.5,1,20)];
 for(const [gi,ge] of geos.entries())for(const m of [dk,md,lt]){const N=m===lt?170:620,im=new T.InstancedMesh(ge,m,N);const o=new T.Object3D();for(let i=0;i<N;i++){const z=R(-1,1),a=R(0,6.283),s=Math.sqrt(1-z*z);const v=new T.Vector3(s*Math.cos(a),z,s*Math.sin(a));const city=Math.sin(a*5)*Math.cos(z*9);const hh=(city>.35?R(.15,.75):R(.03,.2));o.position.copy(v).multiplyScalar(Rr+hh*.3);o.quaternion.setFromUnitVectors(up,v);o.rotateY(R(0,6));const w=R(.07,city>.35?.28:.7);o.scale.set(w,hh,gi>1?w:R(.07,.6));o.updateMatrix();im.setMatrixAt(i,o.matrix)}im.castShadow=im.receiveShadow=true;g.add(im)}
 const li=new T.InstancedMesh(sph(.022,6),hot,1500),lw=new T.InstancedMesh(sph(.018,6),wh,900);for(const im of[li,lw]){const o=new T.Object3D();for(let i=0;i<im.count;i++){const z=R(-1,1),a=R(0,6.283),s=Math.sqrt(1-z*z);o.position.set(s*Math.cos(a),z,s*Math.sin(a)).multiplyScalar(Rr+R(.05,.3));o.updateMatrix();im.setMatrixAt(i,o.matrix)}g.add(im)}
 for(const y of[-2.4,0,2.4]){const k=Math.sqrt(Rr*Rr-y*y)+.06;add(tor(k,.13,120),md,0,y,0,{p:g,r:[1.57,0,0]})}
 // cog ring
 const c=new T.Group();c.rotation.set(1.25,.25,0);c.position.copy(g.position);S.add(c);add(tor(7.3,.16,160),lt,0,0,0,{p:c});for(let i=0;i<60;i++){const a=i*Math.PI/30;add(box(.42,.3,.34),i%5?md:lt,Math.cos(a)*7.55,Math.sin(a)*7.55,0,{p:c,r:[0,0,a]})}
 // little work ships
 for(let i=0;i<34;i++){const s=R(.1,.42);const e=add(new T.DodecahedronGeometry(s,0),dk,R(1.5,13),R(-6,6),R(-5,1),{r:[R(0,3),R(0,3),0],s:[1,R(.5,1),R(.5,1.6)]})}
 const bot=(x,y,k,ro)=>{const b=new T.Group();b.position.set(x,y,2);b.rotation.set(.2,ro,.15);b.scale.setScalar(k);S.add(b);add(box(1.6,1,1),lt,0,0,0,{p:b});add(box(.9,.6,.7),md,0,.85,0,{p:b});add(sph(.13),hot,-.2,.9,.37,{p:b,ns:1});add(sph(.13),hot,.2,.9,.37,{p:b,ns:1});for(const s of[-1,1]){add(box(1.5,.08,.9),M('#8c2b28',.4,.5),s*1.75,.1,0,{p:b});add(cyl(.09,.09,1.1),md,s*.55,-.8,.2,{p:b,r:[.3,0,s*.3]})}add(cyl(.03,.03,.6),md,0,1.4,0,{p:b});add(sph(.08),hot,0,1.72,0,{p:b,ns:1})};
 bot(10.2,3.9,.95,-.5);bot(11,-3.9,.6,.5);
 sun('#ffe6dc',5.5,10,8,12);amb('#8890b0','#200808',.55);pt('#ff4a3a',160,-12,-7,7)},

steam(){S.background=new T.Color('#0c100c');cam.position.set(0,0,20);
 const wall=M('#fff',.95,0,{map:worn('#2e2c22',['#1a1812','#4a4530','#3a2a1a','#222b22'],1600)});wall.map.repeat.set(3,2);add(new T.PlaneGeometry(40,24),wall,0,0,-4);
 const pat=M('#fff',.55,.45,{map:worn('#56806a',['#7fa58c','#8a5a2c','#3c5c4a','#b0763a'],1500)}),cop=M('#b5713c',.35,.8),iron=M('#3a3f42',.5,.7),brass=M('#d9a441',.3,.85),yel=M('#c99a2a',.5,.3);
 const pipe=(pts,k,m)=>{const v=pts.map(p=>new T.Vector3(...p));const path=new T.CurvePath();for(let i=0;i<v.length-1;i++){const a=v[i].clone(),b=v[i+1].clone(),d=b.clone().sub(a).normalize(),cr=k*2.4;if(i>0)a.addScaledVector(d,cr);if(i<v.length-2)b.addScaledVector(d,-cr);path.add(new T.LineCurve3(a,b));if(i<v.length-2){const e=v[i+2].clone().sub(v[i+1]).normalize();path.add(new T.QuadraticBezierCurve3(b,v[i+1],v[i+1].clone().addScaledVector(e,cr)))}}add(new T.TubeGeometry(path,260,k,20),m);for(let i=0;i<v.length-1;i++){const d=v[i+1].clone().sub(v[i]),L=d.length(),n=Math.max(1,Math.floor(L/3.4));d.normalize();for(let j=1;j<=n;j++){const q=v[i].clone().addScaledVector(d,L*j/(n+1));const f=add(cyl(k*1.35,k*1.35,k*.5),m===cop?brass:iron,q.x,q.y,q.z);f.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d)}}};
 const tank=(x,y,k)=>{add(cyl(k,k,1.6,64),pat,x,y,-1.8,{r:[1.57,0,0]});add(tor(k,.17,80),iron,x,y,-1);add(tor(k*.45,.1),iron,x,y,-.95);for(let i=0;i<28;i++){const a=i*Math.PI/14;add(sph(.09,10),brass,x+Math.cos(a)*k*.86,y+Math.sin(a)*k*.86,-.97)}};
 tank(-8.6,1.6,3.1);tank(9.6,-1.3,2.5);
 const gauge=(x,y,k,a)=>{add(cyl(k,k,.3,48),brass,x,y,-.6,{r:[1.57,0,0]});add(cyl(k*.84,k*.84,.34,48),new T.MeshStandardMaterial({color:'#f3e7c4',emissive:'#ffc766',emissiveIntensity:.45}),x,y,-.58,{r:[1.57,0,0]});add(box(k*.07,k*.75,.04),M('#8c1f14'),x-Math.sin(a)*k*.3,y+Math.cos(a)*k*.3,-.38,{r:[0,0,a]});for(let i=0;i<9;i++){const b=i*Math.PI/6-.52;add(box(k*.16,k*.04,.03),iron,x+Math.cos(b)*k*.68,y+Math.sin(b)*k*.68,-.39,{r:[0,0,b]})}};
 gauge(-8.6,1.6,1,.6);gauge(9.6,-1.3,.85,-.7);gauge(6.1,4.2,.6,.3);gauge(-4.6,5,.5,-.4);
 const wheel=(x,y,k,c,z=.4)=>{const m=M(c,.4,.4);add(tor(k,k*.11),m,x,y,z);for(let i=0;i<3;i++)add(cyl(k*.07,k*.07,k*2),m,x,y,z,{r:[0,0,i*Math.PI/3]});add(cyl(k*.2,k*.2,.5),brass,x,y,z,{r:[1.57,0,0]})};
 pipe([[-16,6.1,-.6],[-3,6.1,-.6],[-3,-2.6,-.6],[-16,-2.6,-.6]],.34,cop);pipe([[-12.6,9,.2],[-12.6,-9,.2]],.5,pat);pipe([[16,5.3,-.8],[3.4,5.3,-.8],[3.4,-9,-.8]],.42,pat);pipe([[12.9,9,.3],[12.9,2.5,.3],[7,2.5,.3],[7,-9,.3]],.36,cop);pipe([[-16,-5.2,0],[16,-5.2,0]],.28,iron);pipe([[-2,9,-2],[-2,3,-2],[16,3,-2]],.2,cop);pipe([[-6,-9,-.2],[-6,-4,-.2],[1,-4,-.2],[1,9,-.2]],.24,iron);pipe([[14,-9,.4],[14,0,.4]],.3,cop);
 wheel(-12.6,-1.2,.85,'#a8321f',.95);wheel(7,-3.3,.7,'#a8321f',.9);wheel(12.9,5.2,.6,'#2c6f8c',.9);
 for(let y of[-6.2,-7.4])add(cyl(.09,.09,40),yel,0,y,2.2,{r:[0,0,1.57]});for(let x=-15;x<16;x+=3)add(cyl(.1,.1,3),yel,x,-7.2,2.2);
 const bulb=(x,y)=>{add(cyl(.03,.03,4),iron,x,y+2.3,1.6);add(new T.ConeGeometry(.55,.4,32,1,true),M('#3c5c4a',.5,.4,{side:2}),x,y+.3,1.6);add(sph(.2),new T.MeshBasicMaterial({color:'#ffe0a0'}),x,y,1.6,{ns:1});pt('#ffb04a',55,x,y-.2,2)};bulb(-10.4,5.4);bulb(10.8,5.9);bulb(0,5.6);
 sun('#ffe2b0',1.7,-6,9,12,20);amb('#a8d8b8','#402008',.55);pt('#5affc0',30,14,-6,5)},

earth(){back(`c=mix(vec3(.10,.07,.06),vec3(.02,.04,.10),smoothstep(.3,.9,u.y));c+=vec3(.55,.22,.06)*smoothstep(.55,.25,u.y)*.55;c+=vec3(.12,.12,.16)*pow(fbm(p*vec2(1.5,4.)+2.),2.)*smoothstep(.4,.8,u.y);c+=stars(p,40.,.25)*smoothstep(.5,.75,u.y);float r=.36+.07*fbm(vec2(p.x*2.5,1.))+.02*fbm(vec2(p.x*14.,4.));c=mix(c,vec3(.035,.035,.03),smoothstep(r+.003,r-.003,u.y));`);
 cam.position.set(0,1.6,19);cam.lookAt(0,1.9,0);
 const cob=M('#fff',.95,0,{map:worn('#b98548',['#8f6230','#d6a765','#6f4a24','#c99757'],1600)}),grass=M('#fff',1,0,{map:worn('#33401c',['#4c5d26','#232c12','#5f6a2c','#2c2414'],1800)});grass.map.repeat.set(10,10);
 add(new T.PlaneGeometry(90,60),grass,0,-2.2,0,{r:[-1.57,0,0]});
 const glow=new T.MeshBasicMaterial({color:'#ffd27a'}),wood=M('#6b3f1c',.8);
 const dome=(x,z,k,sy)=>{add(new T.SphereGeometry(k,64,32,0,6.3,0,1.58),cob,x,-2.2,z,{s:[1,sy,1]});add(new T.SphereGeometry(k*1.03,64,32,0,6.3,0,.62),grass,x,-2.2+k*sy*.0,z,{s:[1,sy*1.02,1]})};
 dome(-9.2,-1,5,1.12);dome(-3,-5,3.6,.95);dome(10.4,-2,5.4,.98);dome(4.6,-7,3.6,1);
 const on=(x0,z0,k,sy,az,el,f)=>{const g=new T.Group();const v=new T.Vector3(Math.sin(az)*Math.cos(el),Math.sin(el),Math.cos(az)*Math.cos(el));g.position.set(x0+v.x*k,-2.2+v.y*k*sy,z0+v.z*k);g.rotation.set(-el*.8,az,0,'YXZ');S.add(g);f(g)};
 const win=k=>g=>{add(cyl(k,k,.16,48),glow,0,0,.03,{p:g,r:[1.57,0,0],ns:1});add(tor(k,.13),wood,0,0,.1,{p:g});add(box(k*2,.07,.07),wood,0,0,.13,{p:g});add(box(.07,k*2,.07),wood,0,0,.13,{p:g})};
 const door=g=>{add(box(1.5,2.2,.2),wood,0,0,.05,{p:g});add(cyl(.75,.75,.2,40),wood,0,1.1,.05,{p:g,r:[1.57,0,0]});add(cyl(.42,.42,.24,40),glow,0,1,.08,{p:g,r:[1.57,0,0],ns:1});add(sph(.07),M('#d9a441',.3,.8),.5,0,.2,{p:g})};
 on(-9.2,-1,5,1.12,.35,.25,door);on(-9.2,-1,5,1.12,-.42,.36,win(.72));on(-9.2,-1,5,1.12,1.02,.36,win(.62));on(-9.2,-1,5,1.12,.1,.82,win(.42));on(10.4,-2,5.4,.98,-.35,.34,win(.95));on(10.4,-2,5.4,.98,.3,.25,door);on(10.4,-2,5.4,.98,-.95,.36,win(.6));on(-3,-5,3.6,.95,.1,.4,win(.6));on(4.6,-7,3.6,1,0,.4,win(.6));
 // bottle bricks
 const cols=['#5ad08a','#4fb8d8','#ffb84a','#b6e05a','#e87a4a'];for(const[x,z,k,sy,a0,a1]of[[-9.2,-1,5,1.12,-1.1,1.4],[10.4,-2,5.4,.98,-1.4,1]])for(let i=0;i<46;i++)on(x,z,k,sy,a0+(a1-a0)*i/45,.62+.05*Math.sin(i*.9),g=>add(cyl(.11,.11,.14,20),new T.MeshStandardMaterial({color:cols[i%5],emissive:cols[i%5],emissiveIntensity:.75}),0,0,.03,{p:g,r:[1.57,0,0],ns:1}));
 for(let i=0;i<70;i++){const z=R(1,13);add(cyl(1,1.05,.12,7),M(pick(['#8f7a5c','#a58c68','#6f5d45']),.95),-7.4+(z-3)*.75+R(-1,1),-2.16,z,{s:[R(.25,.55),1,R(.2,.4)],r:[0,R(0,3),0]})}
 const leaf=M('#5d8f34',.8,0,{side:2});for(let i=0;i<46;i++){const s=i%2?1:-1;const x=s*R(5,14),z=R(3,9);for(let j=0;j<9;j++){const a=R(0,6.28);add(new T.ConeGeometry(.09,R(.6,1.5),5),leaf,x+Math.cos(a)*.2,-1.8,z+Math.sin(a)*.2,{r:[Math.sin(a)*.6,0,-Math.cos(a)*.6]})}}
 sun('#ffb070',1.5,-12,7,13,22);amb('#6a7cb0','#3a2410',1);pt('#ffb04a',60,-6.5,0,6.5);pt('#ffb04a',60,8.5,0,6.5);pt('#ff9a3a',30,0,0,1)},

toys(){S.background=new T.Color('#140b22');cam.position.set(0,.4,20);
 const w1=M('#fff',.7,0,{map:grain('#c08a4e','#7a4c22')}),w2=M('#fff',.9,0,{map:grain('#3a2352','#1f1230')});w2.map.repeat.set(3,2);add(new T.PlaneGeometry(40,24),w2,0,0,-3);
 const P=['#ff5a6e','#ffd24a','#4fd6c0','#5a9dff','#b778ff','#ff9a3c','#7ed957'],m=c=>M(c,.35);const ys=[-5.6,-.9,3.8];for(const y of ys)add(box(34,.35,4),w1,0,y,-1);for(const x of[-14,-4.9,4.9,14])add(box(.35,18,4),w1,x,0,-1.1);
 const at=(x,y,f,ry=0,k=1)=>{const g=new T.Group();g.position.set(x,y+.175,-.2);g.rotation.y=ry;g.scale.setScalar(k);S.add(g);f(g)};
 const rings=g=>{add(cyl(1.1,1.1,.2),w1,0,.1,0,{p:g});P.slice(0,5).forEach((c,i)=>add(tor(.82-i*.13,.24),m(c),0,.42+i*.44,0,{p:g,r:[1.57,0,0]}));add(sph(.3),m('#ff5a6e'),0,2.75,0,{p:g})};
 const blocks=n=>g=>{let y=0;for(let r=n;r>0;r--){for(let i=0;i<r;i++)add(box(.95,.95,.95),m(P[(i*3+r*2)%7]),(i-(r-1)/2)*1.06,y+.48,0,{p:g,r:[0,R(-.2,.2),0]});y+=.96}};
 const rocket=g=>{add(cyl(.55,.7,2,40),m('#f4ecff'),0,1.5,0,{p:g});add(new T.ConeGeometry(.55,1,40),m('#ff5a6e'),0,3,0,{p:g});add(cyl(.28,.28,.2,32),m('#5a9dff'),0,1.9,.52,{p:g,r:[1.57,0,0]});add(tor(.28,.07),m('#ffd24a'),0,1.9,.62,{p:g});for(let i=0;i<4;i++){const a=i*1.571+.78;add(box(.14,1,.75),m('#ffd24a'),Math.cos(a)*.8,.65,Math.sin(a)*.8,{p:g,r:[0,-a+1.57,0]})}};
 const train=g=>{const car=(x,c,f)=>{add(box(1.7,.35,1),w1,x,.55,0,{p:g});for(const a of[-.5,.5])for(const z of[-.5,.5])add(cyl(.33,.33,.16,32),m('#ff5a6e'),x+a,.35,z,{p:g,r:[1.57,0,0]});f(x,c)};car(-1.9,'',(x)=>{add(cyl(.42,.42,1.1,32),m('#4fd6c0'),x-.25,1.15,0,{p:g,r:[0,0,1.57]});add(box(.6,1.2,.9),m('#5a9dff'),x+.5,1.3,0,{p:g});add(box(.8,.14,1.1),m('#ffd24a'),x+.5,1.95,0,{p:g});add(cyl(.2,.13,.6,24),m('#ffd24a'),x-.5,1.75,0,{p:g})});car(.15,'',x=>{add(box(1.4,.6,.8),m('#ffd24a'),x,1,0,{p:g});add(sph(.35),m('#b778ff'),x-.3,1.5,0,{p:g});add(sph(.35),m('#7ed957'),x+.35,1.5,0,{p:g})});car(2.2,'',x=>{add(box(.7,.7,.7),m('#ff9a3c'),x-.3,1.1,0,{p:g});add(box(.6,.6,.6),m('#5a9dff'),x+.4,1.05,0,{p:g})})};
 const bot=g=>{add(box(1.5,1.3,1),m('#4fd6c0'),0,1.4,0,{p:g});add(box(1.15,.85,.85),m('#ffd24a'),0,2.55,0,{p:g});for(const s of[-1,1]){add(sph(.15),m('#140b22'),s*.27,2.6,.42,{p:g});add(cyl(.16,.16,1.2),m('#b778ff'),s*.95,1.4,0,{p:g,r:[0,0,s*.35]});add(box(.45,.75,.6),m('#ff5a6e'),s*.4,.38,.05,{p:g})}add(cyl(.04,.04,.5),w1,0,3.2,0,{p:g});add(sph(.14),m('#ff5a6e'),0,3.5,0,{p:g});add(cyl(.3,.3,.1,32),m('#ff9a3c'),0,1.45,.52,{p:g,r:[1.57,0,0]})};
 const house=g=>{add(box(2.6,2,1.4),w1,0,1,0,{p:g});add(cyl(.01,1.95,1.3,4),m('#7ed957'),0,2.65,0,{p:g,r:[0,.785,0],s:[1,1,.75]});add(box(.6,1.05,.1),m('#5a9dff'),0,.53,.72,{p:g});for(const s of[-1,1])add(box(.5,.5,.1),new T.MeshStandardMaterial({color:'#ffe9a0',emissive:'#ffc24a',emissiveIntensity:.8}),s*.85,1.3,.72,{p:g})};
 const ball=c=>g=>{add(sph(.9),m(c),0,.9,0,{p:g});add(tor(.91,.07),m('#fff4e0'),0,.9,0,{p:g,r:[0,.5,.4]})};
 const top=g=>{add(new T.ConeGeometry(1,1.1,48),m('#b778ff'),0,.6,0,{p:g,r:[3.14,0,0]});add(cyl(1,1,.3,48),m('#ffd24a'),0,1.3,0,{p:g});add(cyl(.6,1,.3,48),m('#ff5a6e'),0,1.6,0,{p:g});add(cyl(.08,.08,.8),w1,0,2,0,{p:g})};
 at(-11.5,ys[1],rocket,0,1.05);at(-8.6,ys[1],rings,0,1);at(-6.2,ys[1],ball('#5a9dff'),.3,.8);at(-9.4,ys[0],train,.25,1.25);at(-12.2,ys[2],blocks(2),.1,.95);at(-9,ys[2],bot,.2,.75);at(-6.4,ys[2],top,0,.9);
 at(11.5,ys[1],bot,-.3,1.05);at(8.4,ys[1],house,-.2,1.05);at(5.9,ys[1],top,.2,.75);at(11,ys[0],blocks(3),-.15,1.1);at(7.1,ys[0],ball('#ff9a3c'),.4,1.2);at(11.8,ys[2],rings,0,.85);at(8.6,ys[2],ball('#ff5a6e'),.4,.9);at(6.4,ys[2],rocket,0,.75);
 at(-2.6,ys[1],house,.1,.95);at(1.5,ys[1],blocks(3),.1,.95);at(-2,ys[0],bot,.1,1);at(2,ys[0],rocket,0,1);at(-2,ys[2],ball('#7ed957'),.2,.9);at(2,ys[2],train,-.1,.7);
 sun('#ffe6c8',3.2,-7,9,14,20);amb('#b0a0ff','#401830',1.1);pt('#ff7ac0',80,12,2,7);pt('#ffc24a',60,-12,4,6)},

wood(){back(`float N=13.;float x=p.x/1.7778*N;float w=.16*sin(floor(x)*3.7);float id=floor(x+w*0.);float f=fract(x);
 vec2 q=vec2(f*.9+id*7.3,p.y*1.0+id*3.1);
 float kn=0.;vec2 kq=q;for(int i=0;i<3;i++){vec2 k=vec2(id*7.3+.18+.55*h(vec2(id,float(i))),id*3.1+h(vec2(id+3.,float(i)*2.3)));vec2 d=(q-k)*vec2(1.,7.);float l=length(d);float e=exp(-l*l*9.);kq.x+=e*.26*sign(d.x+.001)*.6;kn+=smoothstep(.2,.05,l)*step(.35,h(vec2(id+9.,float(i))));}
 float warp=fbm(vec2(q.x*2.,q.y*1.6))*.9;float g=fbm(vec2(kq.x*26.+warp*7.,q.y*1.5));float ring=.5+.5*sin((kq.x*13.+warp*9.)*3.);float fine=fbm(vec2(q.x*130.,q.y*5.));
 c=mix(vec3(.25,.105,.035),vec3(.64,.32,.11),g*.75+.25*ring);c*=.72+.5*fine;c*=.78+.4*h(vec2(id,4.));
 c=mix(c,vec3(.10,.035,.012),clamp(kn,0.,1.)*.6);
 float e=min(f,1.-f);c*=smoothstep(.0,.022,e)*.9+.1;c+=.05*smoothstep(.05,.02,abs(e-.03));
 c*=1.15-.55*pow(length(u-.5)*1.25,2.);`)},
metal(){back(`float a=n(vec2(p.x*3.,p.y*420.)),b=n(vec2(p.x*9.+40.,p.y*700.)),d=n(vec2(p.x*1.1+9.,p.y*190.));float l=a*.5+b*.3+d*.35;
 float s=.20+.42*exp(-pow((u.x-.10)*6.,2.))+.46*exp(-pow((u.x-.93)*6.5,2.))+.13*exp(-pow((u.x-.5)*4.,2.));c=vec3(s)*(.55+.75*l);c*=vec3(.93,.98,1.06);c*=.72+.35*u.y;
 // plates with seams and bolts
 vec2 g=vec2(p.x-.8889,p.y-.5);float sx=abs(abs(g.x)-.62),sy=abs(abs(g.y)-.36);float se=min(sx,sy);c*=smoothstep(0.,.0035,se)*.75+.25;c+=.10*smoothstep(.004,.0,abs(se-.006));
 vec2 bo=vec2(abs(abs(g.x)-.62),mod(g.y+.06,.12)-.06);bo.x=abs(bo.x-.028);float r=length(bo);c=mix(c,vec3(.55,.6,.66)*(.6+.5*(bo.y/.012)),smoothstep(.0125,.0105,r));c*=1.-.55*smoothstep(.019,.0125,r)*step(.0125,r);`)}
};
scenes[q]();r.render(S,cam);document.title='done';
