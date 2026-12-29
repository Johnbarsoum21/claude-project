import * as T from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {EffectComposer} from 'three/examples/jsm/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/examples/jsm/postprocessing/RenderPass.js';
import {UnrealBloomPass} from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import {OutputPass} from 'three/examples/jsm/postprocessing/OutputPass.js';
const W=+(new URLSearchParams(location.search).get('w')||1080),H=W*16/9;
const R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setSize(W,H,false);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;R.outputColorSpace=T.SRGBColorSpace;
R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1;
const composer=new EffectComposer(R);
const bloom=new UnrealBloomPass(new T.Vector2(W,H),.22,.35,.97);
const out=document.createElement('canvas');out.width=W;out.height=H;document.body.appendChild(out);const g=out.getContext('2d');
export const S=new T.Scene(),cam=new T.PerspectiveCamera(50,9/16,.1,400);
composer.addPass(new RenderPass(S,cam));composer.addPass(bloom);composer.addPass(new OutputPass());composer.setSize(W,H);
export function cv(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t}
export function sky(a='#2fa8ff',b='#8fd8ff',c='#e2f7ff',fog='#c4ecff'){const k=[a,b,c].join();sky.m??={};S.background=sky.m[k]??=cv(8,512,(x,w,h)=>{const q=x.createLinearGradient(0,0,0,h);q.addColorStop(0,a);q.addColorStop(.6,b);q.addColorStop(1,c);x.fillStyle=q;x.fillRect(0,0,w,h)});S.fog=new T.Fog(fog,60,190)}
sky();
S.add(new T.HemisphereLight('#ffffff','#ffe9c9',2.1));
const sun=new T.DirectionalLight('#fff3d6',2.3);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0006;sun.shadow.normalBias=.06;S.add(sun,sun.target);const rim=new T.DirectionalLight('#d8f0ff',1.5);rim.position.set(-6,7,-9);S.add(rim);
const M={};export const mat=c=>M[c]||(M[c]=new T.MeshPhongMaterial({color:c,specular:'#3a3a3a',shininess:28}));
export function box(p,w,h,d,c,x=0,y=0,z=0,r=.08){const m=new T.Mesh(r?new RoundedBoxGeometry(w,h,d,2,Math.min(r,w/2.01,h/2.01,d/2.01)):new T.BoxGeometry(w,h,d),c.isMaterial||Array.isArray(c)?c:mat(c));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;p.add(m);return m}
export const grp=(p,x=0,y=0,z=0)=>{const o=new T.Group();o.position.set(x,y,z);p.add(o);return o};
// ---------- characters
function face(ch,s){const k=JSON.stringify(s);if(k===ch.fk)return;ch.fk=k;const x=ch.fx,o=ch.o,K='#15121a';x.clearRect(0,0,512,512);x.lineCap='round';x.lineJoin='round';
 const lx=(s.look||[0,0])[0]*17,ly=(s.look||[0,0])[1]*13,lid=s.lid??1;
 for(const e of[-1,1]){const cx=256+e*92+lx,cy=246+ly;
  if(lid<.15){x.strokeStyle=K;x.lineWidth=13;x.beginPath();x.moveTo(cx-34,cy);x.quadraticCurveTo(cx,cy+20,cx+34,cy);x.stroke()}
  else{x.fillStyle=K;x.beginPath();x.ellipse(cx,cy,29,49*Math.min(1.1,lid),0,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.ellipse(cx+9,cy-22*lid,8,11,0,0,7);x.fill();
   if(o.lash){x.strokeStyle=K;x.lineWidth=9;for(const d of[0,1]){x.beginPath();x.moveTo(cx+e*24,cy-28+d*16);x.lineTo(cx+e*46,cy-44+d*20);x.stroke()}}}
  const by=166-(s.by||0)*17,bt=(s.bt||0)*24,bx=256+e*92;
  if(o.lash){x.strokeStyle=o.brow||K;x.lineWidth=10;x.beginPath();x.moveTo(bx-e*38,by-bt);x.quadraticCurveTo(bx,by-14,bx+e*40,by+bt);x.stroke()}
  else{x.fillStyle=o.brow||K;x.beginPath();x.moveTo(bx-e*50,by-bt-2);x.quadraticCurveTo(bx,by-24,bx+e*56,by+bt-6);x.quadraticCurveTo(bx+e*8,by+4,bx-e*48,by-bt+24);x.closePath();x.fill();x.strokeStyle=o.brow||K;x.lineWidth=6;x.stroke()}
  if(s.tear){x.fillStyle='#39b4ff';x.beginPath();x.moveTo(cx,300+s.tear*90-26);x.quadraticCurveTo(cx+26,300+s.tear*90+20,cx,300+s.tear*90+24);x.quadraticCurveTo(cx-26,300+s.tear*90+20,cx,300+s.tear*90-26);x.fill()}}
 const my=376,m=s.mouth||'smile';x.strokeStyle=K;x.lineWidth=11;
 const D=(w,h,teeth)=>{x.beginPath();x.moveTo(256-w,my-14);x.quadraticCurveTo(256,my+2,256+w,my-14);x.quadraticCurveTo(256+w*.8,my-14+h,256,my-14+h);x.quadraticCurveTo(256-w*.8,my-14+h,256-w,my-14);x.closePath();x.fillStyle=teeth?'#fff':'#2a0d14';x.fill();x.save();x.clip();if(teeth){x.strokeStyle='#c9ced8';x.lineWidth=5;x.beginPath();x.moveTo(150,my+h*.3);x.quadraticCurveTo(256,my+h*.3+14,362,my+h*.3);x.stroke()}else{x.fillStyle='#ff4a4a';x.beginPath();x.ellipse(256,my-10+h,w*.55,h*.42,0,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.moveTo(256-w,my-20);x.lineTo(256+w,my-20);x.lineTo(256+w*.9,my-4+h*.1);x.quadraticCurveTo(256,my+8+h*.1,256-w*.9,my-4+h*.1);x.fill()}x.restore();x.strokeStyle=K;x.lineWidth=10;x.stroke2?0:0;x.beginPath();x.moveTo(256-w,my-14);x.quadraticCurveTo(256,my+2,256+w,my-14);x.quadraticCurveTo(256+w*.8,my-14+h,256,my-14+h);x.quadraticCurveTo(256-w*.8,my-14+h,256-w,my-14);x.closePath();x.stroke()};
 const O=(w,h)=>{x.beginPath();x.ellipse(256,my+8,w,h,0,0,7);x.fillStyle='#2a0d14';x.fill();x.save();x.clip();x.fillStyle='#ff4a4a';x.beginPath();x.ellipse(256,my+10+h,w*.8,h*.7,0,0,7);x.fill();x.restore();x.lineWidth=10;x.beginPath();x.ellipse(256,my+8,w,h,0,0,7);x.stroke()};const F=(w,h)=>{x.save();x.translate(0,2*my);x.scale(1,-1);x.beginPath();const p=()=>{x.beginPath();x.moveTo(256-w,my-h*.4);x.quadraticCurveTo(256,my-h*.2,256+w,my-h*.4);x.quadraticCurveTo(256+w*.8,my+h*.6,256,my+h*.6);x.quadraticCurveTo(256-w*.8,my+h*.6,256-w,my-h*.4);x.closePath()};p();x.fillStyle='#2a0d14';x.fill();x.save();x.clip();x.fillStyle='#ff4a4a';x.beginPath();x.ellipse(256,my-h*.5,w*.6,h*.4,0,0,7);x.fill();x.restore();x.lineWidth=10;p();x.stroke();x.restore()};
 if(s.talk>.12&&(s.bt||0)>.5&&m!=='grin')F(44+8*s.talk,20+44*s.talk);
 else if(s.talk>.12)D(46+10*s.talk,22+52*s.talk);
 else if(m==='smile'){x.beginPath();x.moveTo(190,366);x.quadraticCurveTo(262,412,326,358);x.stroke()}
 else if(m==='grin')D(84,66,1);
 else if(m==='open')(s.by||0)>=1.2?O(34,42):D(56,86);
 else if(m==='wobble'){x.beginPath();x.moveTo(196,380);x.bezierCurveTo(220,356,240,404,262,380);x.bezierCurveTo(280,360,298,396,316,378);x.stroke()}
 else if(m==='sad'){x.beginPath();x.moveTo(204,398);x.quadraticCurveTo(256,352,308,398);x.stroke()}
 else{x.beginPath();x.moveTo(214,380);x.lineTo(298,376);x.stroke()}
 ch.ft.needsUpdate=true}
const HMC={};const HMof=o=>{const a=o.spike||['#2b2836','#1f1d28','#383447'];return HMC[a]??=a.map(c=>new T.MeshPhongMaterial({color:c,flatShading:true,specular:'#6d6a86',shininess:34}))};
function spike(HM,p,b,d,len,r,k,flat=.62){const m=new T.Mesh(new T.ConeGeometry(r,len,5,3),HM[k%3]);const a=m.geometry.attributes.position;
 for(let i=0;i<a.count;i++){const v=(a.getY(i)+len/2)/len;const w=v<.01?.62:v<.4?1.32:v<.7?1.35:1;a.setX(i,a.getX(i)*w+Math.sin(v*1.9)*len*.13);a.setZ(i,a.getZ(i)*w*flat)}
 const u=new T.Vector3(...d).normalize();m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),u);m.position.set(...b).addScaledVector(u,len*.42);m.castShadow=m.receiveShadow=true;p.add(m)}
export const all=[];
export function mk(o){const c={o};c.root=grp(S);c.body=grp(c.root,0,2,0);const sk=new T.MeshPhongMaterial({color:o.skin,emissive:o.skin,emissiveIntensity:.2,specular:'#2a2a2a',shininess:20});
 c.legs=[-1,1].map(e=>{const h=grp(c.body,e*.5,0,0);box(h,.94,1.1,.96,o.pants,0,-.5,0,.1);const k=grp(h,0,-1,0);box(k,.92,.85,.94,o.pants,0,-.35,0,.1);box(k,.97,.36,1.3,o.shoes,0,-.72,.14,.14);box(k,1,.14,1.36,'#ffffff',0,-.93,.14,.06);return{h,k}});
 c.tor=grp(c.body);box(c.tor,2,2.05,1.02,o.shirt,0,1,0,.14);
 if(o.skirt)box(c.body,2.25,1.7,1.25,o.shirt,0,-.45,0,.2);
 c.arms=[-1,1].map(e=>{const a=grp(c.tor,e*1.48,1.75,0);box(a,.92,1.5,.96,o.shirt,0,-.5,0,.14);box(a,.96,.2,1,o.cuff||o.shirt,0,-1.2,0,.08);box(a,.84,.6,.88,sk,0,-1.52,0,.18);return a});
 if(o.hood){const hc=o.cuff||o.shirt;box(c.tor,1.36,.66,.12,hc,0,.42,.52,.06);box(c.tor,.34,.36,.1,sk,0,1.92,.5,.05);
  for(const e of[-1,1]){const q=box(c.tor,.36,1.05,.5,hc,e*.5,1.98,.5,.12);q.rotation.z=-e*.85;box(c.tor,.42,.5,1.3,hc,e*.92,2.12,-.05,.14);box(c.tor,.1,.72,.09,'#ffffff',e*.3,1.36,.57,.03);box(c.tor,.19,.22,.16,'#ffffff',e*.3,.95,.58,.03)}
  box(c.tor,1.9,.62,.5,hc,0,2.14,-.68,.18);box(c.tor,1.5,.9,.34,hc,0,1.75,-.72,.16)}
 if(o.scarf){box(c.tor,.5,2.9,.12,o.scarf,-.62,.55,.55,.05);box(c.tor,2.05,.4,1.15,o.scarf,0,1.95,0,.15);box(c.tor,.5,2.4,.12,o.scarf,.62,.75,-.56,.05)}
 if(o.stripe)box(c.tor,2.03,.36,1.05,o.stripe,0,1.1,0,.1);
 box(c.tor,.8,.3,.7,sk,0,2.08,0,.05);c.head=grp(c.tor,0,2.08,0);box(c.head,1.66,1.44,1.44,sk,0,.76,0,.2);
 
 const fc=document.createElement('canvas');fc.width=fc.height=512;c.fx=fc.getContext('2d');c.ft=new T.CanvasTexture(fc);c.ft.colorSpace=T.SRGBColorSpace;
 const fp=new T.Mesh(new T.PlaneGeometry(1.42,1.42),new T.MeshLambertMaterial({map:c.ft,transparent:true,polygonOffset:true,polygonOffsetFactor:-2}));fp.position.set(0,.74,.732);c.head.add(fp);
 const h=o.hair||'#241f2b',h2=o.hair2||'#3a3346';const hb=(w,hh,d,x,y,z,rz=0,rx=0,cc=h)=>{const m=box(c.head,w,hh,d,cc,x,y,z,.12);m.rotation.set(rx,0,rz)};
 if(o.style==='messy'){const HM=HMof(o),q=(...a)=>spike(HM,c.head,...a);const bm=(...a)=>{const m=box(c.head,...a);m.material=HM[1]};bm(1.74,.5,1.5,h,0,1.46,-.03,.2);bm(1.76,1.1,.5,h,0,1.02,-.56,.16);for(const e of[-1,1])bm(.2,.62,.8,h,e*.84,1.2,-.22,.08);
  [[-.72,1.58,.62,-.25,-1,.22,.72,.3],[-.4,1.62,.7,-.42,-1,.2,.74,.33],[-.05,1.62,.72,-.5,-1,.2,.82,.34],[.3,1.62,.72,-.34,-1,.2,.68,.33],[.62,1.6,.66,.12,-1,.2,.78,.31],[.8,1.56,.45,.3,-1,.1,.85,.28]].forEach(([x,y,z,a,b,d,l,r],i)=>q([x,y,z],[a,b,d],l,r,i));
  [[-.82,1.5,.25,-.55,-1,.05],[-.84,1.5,-.1,-.7,-.8,0],[-.84,1.45,-.45,-.6,-.9,-.3],[.84,1.5,.1,.6,-.9,0],[.84,1.5,-.25,.75,-.7,-.1],[.8,1.45,-.55,.6,-.9,-.35]].forEach(([x,y,z,a,b,d],i)=>q([x,y,z],[a,b,d],.72,.27,i+1));
  [[-.55,1.62,.5,-1,.55,.35,.85],[-.15,1.68,.5,-.75,.9,.5,.85],[.3,1.68,.5,-.35,1,.6,.8],[.62,1.62,.4,.6,.8,.45,.75],[-.6,1.62,.05,-1,.6,0,.9],[-.2,1.7,.05,-.6,1,.1,1],[.25,1.7,.05,-.1,1,.1,.95],[.65,1.62,0,.9,.7,0,.8],[-.5,1.6,-.4,-.9,.7,-.4,.85],[0,1.66,-.4,-.3,1,-.4,.95],[.5,1.6,-.4,.6,.8,-.4,.85],[-.4,1.4,-.75,-.5,.3,-1,.7],[.4,1.4,-.75,.5,.3,-1,.7],[0,1.2,-.78,0,-.3,-1,.7],[-.5,1,-.75,-.4,-.9,-.6,.7],[.5,1,-.75,.4,-.9,-.6,.7]].forEach(([x,y,z,a,b,d,l],i)=>q([x,y-.1,z],[a,b,d],l,.36,i,.8))}
 else if(o.style==='bun'){hb(1.78,.5,1.6,0,1.45,-.05);hb(1.76,1.3,.5,0,.85,-.6);for(const e of[-1,1])hb(.2,.95,1,e*.87,1,-.1);hb(.85,.8,.7,0,1.5,-1);hb(.9,.3,.2,-.42,1.4,.7,.3);hb(.9,.3,.2,.42,1.4,.7,-.3)}
 else if(o.style==='pony'){hb(1.78,.5,1.6,0,1.48,-.05);hb(1.7,.9,.4,0,1,-.62);for(const e of[-1,1]){hb(.5,1.3,.5,e*1.12,.72,-.3,e*.2);box(c.head,.3,.24,.3,'#ff5fa8',e*.98,1.36,-.3)}hb(1.6,.3,.2,0,1.36,.7)}
 else if(o.style==='cap'){hb(1.72,.8,.5,0,.95,-.58);box(c.head,1.8,.55,1.62,o.cap,0,1.5,-.02,.2);box(c.head,1.4,.14,.8,o.cap,0,1.3,1,.06)}
 else{hb(1.76,.5,1.58,0,1.5,-.04);hb(1.7,.95,.4,0,1,-.62);hb(1.3,.26,.2,-.1,1.38,.72,.08);for(const e of[-1,1])hb(.18,.6,.9,e*.86,1.15,-.2)}
 if(o.glass)for(const e of[-1,1]){const r=new T.Mesh(new T.TorusGeometry(.23,.035,8,24),mat('#ff4d6d'));r.position.set(e*.27,.8,.78);c.head.add(r)}
 if(o.phones){for(const e of[-1,1])box(c.head,.3,.75,.75,o.phones,e*.98,.75,-.05,.14);box(c.head,2.1,.18,.4,o.phones,0,1.95,-.05,.08);for(const e of[-1,1])box(c.head,.18,1,.36,o.phones,e*1.02,1.45,-.05,.08)}
 if(o.crown){box(c.head,1.5,.34,1.3,'#ffd021',0,2.02,0,.06);for(const[x,z]of[[-.6,.52],[0,.52],[.6,.52],[-.6,-.52],[.6,-.52]])box(c.head,.24,.4,.24,'#ffd021',x,2.32,z,.05);box(c.head,.22,.22,.1,'#ff3b6b',0,2.02,.66,.04)}
 if(o.cape){const m=box(c.tor,2.1,3,.14,o.cape,0,.55,-.72,.06);m.rotation.x=.12}
 if(o.pack){box(c.tor,1.5,1.7,.7,o.pack,0,1.05,-.85,.18);for(const e of[-1,1])box(c.tor,.24,1.5,.12,o.pack,e*.62,1.25,.52,.05)}
 if(o.badge)box(c.tor,.7,.7,.1,o.badge,0,1.2,.52,.2);
 c.opts=o;all.push(c);return c}
export function pose(c,p){c.root.visible=true;const s=p.s||1;c.root.position.set(p.x||0,p.y||0,p.z||0);c.root.rotation.set(0,p.ry||0,0);const q=p.sq||0;c.root.scale.set(s*(1-q*.5),s*(1+q),s*(1-q*.5));
 c.body.position.y=2-(p.drop||0);c.body.rotation.set(p.lean||0,0,p.sway||0);
 const l=p.legs||[0,0],k=p.knees||[0,0];c.legs.forEach((g,i)=>{g.h.rotation.x=l[i];g.k.rotation.x=k[i]});
 const a=p.arms||[[0,0],[0,0]];c.arms.forEach((g,i)=>g.rotation.set(a[i][0],0,(i?1:-1)*(a[i][1]||.04)));
 const h=p.head||[0,0,0];c.head.rotation.set(h[0],h[1],h[2]||0);face(c,p.f||{})}
// ---------- set-building helpers
function facade(c,fl,cols){return cv(256,256*fl/cols*1.2|0,(x,w,h)=>{x.fillStyle=c;x.fillRect(0,0,w,h);const a=w/cols,b=h/fl;for(let i=0;i<cols;i++)for(let j=0;j<fl;j++){x.fillStyle='#fff';x.fillRect(i*a+a*.18,j*b+b*.2,a*.64,b*.6);x.fillStyle='#7fdcff';x.fillRect(i*a+a*.25,j*b+b*.27,a*.5,b*.46);x.fillStyle='#d5f6ff';x.beginPath();x.moveTo(i*a+a*.25,j*b+b*.6);x.lineTo(i*a+a*.55,j*b+b*.27);x.lineTo(i*a+a*.68,j*b+b*.27);x.lineTo(i*a+a*.25,j*b+b*.72);x.fill()}})}
export function bld(p,x,z,w,h,d,c,trim,ry=0){const o=grp(p,x,0,z);o.rotation.y=ry;const m=new T.MeshLambertMaterial({map:facade(c,Math.max(2,Math.round((h-3.6)/2.6)),3)});box(o,w,h-3.6,d,[m,m,mat(c),mat(c),m,m],0,3.6+(h-3.6)/2,0,0);box(o,w,3.6,d,'#fff6e6',0,1.8,0,0);
 box(o,w+.5,.6,d+.5,trim,0,h+.1,0,.1);box(o,w+.2,.35,d+.2,trim,0,3.7,0,.05);
 for(let i=0;i<6;i++){const a=box(o,w/6,.16,1.8,i%2?'#ffffff':trim,-w/2+w/12+i*w/6,3.15,d/2+.75,.03);a.rotation.x=.38}
 box(o,w*.42,2,.1,'#8fe3ff',-w*.22,1.6,d/2+.03,0);box(o,1.5,2.7,.12,trim,w*.25,1.35,d/2+.03,.04);return o}
export function tree(p,x,z,s=1,c='#43d15f'){const o=grp(p,x,0,z);o.scale.setScalar(s);box(o,.7,2.6,.7,'#c98249',0,1.3,0,.1);box(o,3,2.2,3,c,0,3.4,0,.35);box(o,2.1,1.6,2.1,'#6be36f',.1,5,0,.35)}
export function cloud(p,x,y,z,s=1){const o=grp(p,x,y,z);o.scale.setScalar(s);const m=new T.MeshBasicMaterial({color:'#ffffff',fog:false});for(const[a,b,w,h]of[[0,0,6,1.8],[-1.2,1.1,2.6,1.6],[1.3,.9,2.4,1.3]]){const q=box(o,w,h,2.4,m,a,b,0,.5);q.castShadow=false}return o}
export function ground(p,c){const m=box(p,400,1,400,c,0,-.5,0,0);m.castShadow=false}
export const C=['#ff7a6b','#ffd23f','#52d0ff','#ff9de0','#6fe08a','#b594ff','#ffab4a','#4fe0cf'],Tr=['#ffffff','#ff5a7a','#ff9d2e','#7a5cff','#ff6b4a','#ffcf1f','#23b8ff','#ff5fa8'];
// ---------- particles
const PN=70,parts=Array.from({length:PN},()=>{const m=box(S,.3,.3,.3,'#ffffff',0,0,0,0);m.material=new T.MeshBasicMaterial({fog:false});m.castShadow=false;m.receiveShadow=false;return m});
const hs=new T.Shape();hs.moveTo(0,-.5);hs.bezierCurveTo(-.9,.1,-.5,.75,0,.3);hs.bezierCurveTo(.5,.75,.9,.1,0,-.5);const hearts=Array.from({length:9},(_,i)=>{const m=new T.Mesh(new T.ExtrudeGeometry(hs,{depth:.15,bevelEnabled:false}),new T.MeshBasicMaterial({color:['#ff4d6d','#ff8fc7','#ffcf1f'][i%3]}));S.add(m);return m});
export const rnd=i=>{const s=Math.sin(i*127.1+11.7)*43758.5453;return s-Math.floor(s)};
export function burst(t,t0,x,y,z,o){const a=t-t0;if(a<0||a>o.life)return;parts.forEach((m,i)=>{if(i>=(o.n||PN))return;m.visible=true;const an=rnd(i)*6.28,v=o.v*(.4+rnd(i+99));m.position.set(x+Math.cos(an)*v*a+(o.w||0)*(rnd(i+7)-.5),y+(o.up||0)*(.3+rnd(i+33))*a-(o.g||9)*a*a/2,z+Math.sin(an)*v*a*(o.fz??1));m.rotation.set(a*5*rnd(i),a*6*rnd(i+4),0);m.scale.setScalar((o.sz||1)*(.5+rnd(i+55))*Math.min(1,(o.life-a)*3));m.material.color.set(o.c[i%o.c.length])})}
export function showHearts(t,t0,x,y,z){hearts.forEach((m,i)=>{const a=t-t0-i*.16;if(a<0)return;m.visible=true;m.position.set(x+(rnd(i)-.5)*4.6+.2*Math.sin(a*4+i),y+a*1.9,z);m.scale.setScalar(Math.min(1,a*5)*(.6+.5*rnd(i+3)));m.rotation.y=.3*Math.sin(a*3+i)})}
// ---------- narration clock: every time below is in real seconds of the finished video
let TM={duration:30,lines:[]},RT=0;
const WL=()=>TM.lines.flatMap(l=>l.words.map(w=>[...w,l.mouth]));
export const on=(id,word=0)=>{const l=TM.lines.find(l=>l.id===id);if(!l)throw Error('no script line '+id);return l.words[Math.min(word,l.words.length-1)][1]};
export const off=id=>TM.lines.find(l=>l.id===id).words.at(-1)[2];
export const total=()=>TM.duration;
export const now=()=>RT;
// mouth opening 0..1 for the character whose key is `who` (the "mouth" field of a script line)
export const talk=who=>{const w=WL().findLast(w=>RT>=w[1]);if(!w||w[3]!==who)return 0;const a=(RT-w[1])/Math.max(.16,w[2]-w[1]+.05);return a>=1?0:Math.sin(Math.PI*a)*.9};
export const remap=(beats,t)=>{const i=beats.findIndex(k=>k[0]>t);if(i<0)return beats.at(-1)[1];if(!i)return beats[0][1];const a=beats[i-1],b=beats[i];return a[1]+(b[1]-a[1])*(t-a[0])/(b[0]-a[0])};
export const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lp=(a,b,k)=>a+(b-a)*k,sm=x=>{x=cl(x);return x*x*(3-2*x)},P=(t,a,b)=>sm((t-a)/(b-a));
export const el=x=>{x=cl(x);return x===0||x===1?x:Math.pow(2,-9*x)*Math.sin((x*9-.75)*2.0944)+1};
export const grow=(t,t0,d,a,b)=>lp(a,b,el((t-t0)/d));
export const sqz=(t,t0)=>{const a=t-t0;return a<-.22||a>.5?0:a<0?-.16*Math.sin((a+.22)/.22*Math.PI):.14*Math.sin(a/.5*Math.PI)};
export const blink=(o=0)=>((RT+o)%2.7)<.12?0:1;
export const view=(p,q,f=50)=>{cam.fov=f;cam.position.set(...p);cam.lookAt(...q);cam.updateProjectionMatrix()};
export const L3=(a,b,k)=>a.map((v,i)=>lp(v,b[i],k));
export const shake=(t,t0,a)=>{const d=t-t0;if(d<0||d>.5)return;const k=a*(1-d*2);cam.position.x+=k*Math.sin(d*70);cam.position.y+=k*Math.cos(d*83)};
export const cheer=(t,i)=>{const j=Math.abs(Math.sin(t*7+i*1.3));return{y:j*.9,arms:[[-2.9+.25*Math.sin(t*14+i),.25],[-2.9-.25*Math.sin(t*14+i),.25]],f:{mouth:'open',by:1,look:[0,-.8]},head:[-.5,0,0]}};
export const idle=(t,o=0)=>.03*Math.sin(t*3+o);
let bubble=null;
export const say=(text,x,y,z,k=1)=>{bubble=[text,[x,y,z],k]};
export function light(x,y,z,r,from){sun.target.position.set(x,y,z);from?sun.position.set(...from):sun.position.set(x+r*.9,y+r*1.7,z+r*1.2);const c=sun.shadow.camera;c.left=c.bottom=-r;c.right=c.top=r;c.near=.1;c.far=r*5;c.updateProjectionMatrix();sun.shadow.needsUpdate=true}
let CAP=[];
function captions(){CAP=[];const all=[];TM.lines.forEach(l=>{let cur=[];l.words.forEach((w,i)=>{cur.push(w);if(cur.length>=6&&l.words.length-i>2||(/[,]$/.test(w[0])&&cur.length>=3)||i===l.words.length-1){all.push(cur);cur=[]}})});
 all.forEach((c,i)=>{const next=all[i+1]?.[0][1]??TM.duration;CAP.push([c[0][1]-.04,Math.min(c.at(-1)[2]+(all[i+1]?.35:2),next-.05),'N',c.map(w=>w[0]).join(' '),c.map(w=>w[1]),c.at(-1)[2]])})}
function overlay(t){const u=W/1080;g.save();g.scale(u,u);g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';
 if(bubble){const v=new T.Vector3(...bubble[1]).project(cam),x=(v.x+1)*540,y=(1-v.y)*960-20,k=el(bubble[2]);g.save();g.translate(x,y);g.scale(k,k);g.beginPath();g.moveTo(-135,-150);g.arcTo(190,-150,190,-20,55);g.arcTo(190,-20,40,-20,55);g.lineTo(40,-20);g.lineTo(5,28);g.lineTo(-25,-20);g.arcTo(-190,-20,-190,-150,55);g.arcTo(-190,-150,-135,-150,55);g.closePath();g.strokeStyle='#17224d';g.lineWidth=18;g.stroke();g.fillStyle='#fff';g.fill();g.fillStyle='#ff3b5c';g.font='700 76px Fredoka';g.fillText(bubble[0],0,-82);g.restore()}
 const c=CAP.find(c=>t>=c[0]&&t<c[1]);if(c){g.font='700 86px Fredoka';const ws=c[3].split(' '),lines=[[]];let w=0;ws.forEach((q,i)=>{const m=g.measureText(q+' ').width;if(w+m>880){lines.push([]);w=0}lines[lines.length-1].push([q,i,m]);w+=m});
  lines.forEach((l,j)=>{let x=540-l.reduce((a,b)=>a+b[2],0)/2+11;const y=1430+(j-(lines.length-1)/2)*106;l.forEach(([q,i,m])=>{const a=t-c[4][i];if(a>=0){const k=.6+.4*el(a/.35);const on=t<(c[4][i+1]??c[5]);g.save();g.translate(x+(m-22)/2,y);g.scale(k,k);g.strokeStyle='#17224d';g.lineWidth=24;g.strokeText(q,0,5);g.fillStyle=on?'#ffe03a':'#ffffff';g.fillText(q,0,0);g.restore()}x+=m})})}
 g.restore()}
export async function run({setup,scene,sound}){TM=await (await fetch('timing.json')).json();captions();setup?.();
 window.info=()=>({duration:TM.duration,lines:TM.lines,...(sound?.()||{})});
 window.frame=(t,q=.92)=>{RT=t;all.forEach(c=>c.root.visible=false);parts.forEach(m=>m.visible=false);hearts.forEach(m=>m.visible=false);bubble=null;scene(t);composer.render();g.drawImage(R.domElement,0,0);overlay(t);return out.toDataURL('image/jpeg',q)};
 window.kitReady=true}
export {T};
