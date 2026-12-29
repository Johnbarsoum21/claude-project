// Ready-made bright locations. Each function builds one set and returns its group (hidden until show()).
// Every set: open floor around x -4..4, z -2..6 for actors who face +z, camera at +z looking to -z.
import {T,S,mat,box,grp,cv,bld,tree,cloud,ground,C,Tr} from './engine.js';
const sets=[];const reg=g=>{g.visible=false;sets.push(g);return g};
export const show=(...on)=>sets.forEach(g=>g.visible=on.includes(g));
const clouds=(g,z=-60)=>[[-15,26,z,2],[13,30,z-8,2.3],[-2,37,z-20,2.6],[24,22,z+10,1.4]].forEach(a=>cloud(g,...a));
const cyl=(p,r1,r2,h,c,x,y,z,n=16)=>{const m=new T.Mesh(new T.CylinderGeometry(r1,r2,h,n),mat(c));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;p.add(m);return m};
const ball3=(p,r,c,x,y,z)=>{const m=new T.Mesh(new T.SphereGeometry(r,20,14),mat(c));m.position.set(x,y,z);m.castShadow=true;p.add(m);return m};
export function town(){
 const town=grp(S);ground(town,'#7be06a');{box(town,10,.1,200,'#9aa8c7',0,.02,-60,0);for(const e of[-1,1])box(town,4,.3,200,'#ffe9c7',e*7,.1,-60,0);for(let i=0;i<22;i++)box(town,.4,.05,2.4,'#ffffff',0,.09,24-i*6,0);
  let n=0;for(const e of[-1,1]){let z=8;for(let i=0;i<9;i++){const w=8+(i*3+e+1)%3,h=[10,13,9.5,12,14,10.5][(i*2+(e>0?1:0))%6];bld(town,e*(9.2+4),z-w/2,w,h,8,C[n%8],Tr[n%8],-e*Math.PI/2);n++;z-=w+.8}}
  for(let i=0;i<8;i++)for(const e of[-1,1])tree(town,e*6.6,-10-i*13,.55,i%2?'#ff9ccf':'#43d15f');
  bld(town,0,-88,26,17,8,'#ffd23f','#ff5a5a');box(town,5,6,5,'#ff5a5a',0,20,-88,.2);
  [[-16,27,-60,2],[14,31,-70,2.4],[-3,38,-90,3],[22,23,-40,1.3],[-24,20,-34,1.2]].forEach(a=>cloud(town,...a))}
 return reg(town)}
// props for the example story: broken shop window and football
export function brokenShop(town){
 const kiosk=grp(town,3.1,0,-3.4);box(kiosk,4.6,4.4,2.6,'#52d0ff',0,2.2,0,.12);box(kiosk,5.1,.5,3.2,'#ff5a7a',0,4.6,0,.12);box(kiosk,3.2,2.2,.12,'#ffffff',0,2.6,1.3,.04);
 {const p=new T.Mesh(new T.PlaneGeometry(2.8,1.8),new T.MeshBasicMaterial({map:cv(280,180,(x)=>{x.fillStyle='#aeeaff';x.fillRect(0,0,280,180);x.fillStyle='#2b6f96';x.beginPath();[[140,40],[165,62],[205,58],[180,90],[200,130],[155,115],[125,145],[112,105],[70,95],[108,75]].forEach((q,i)=>i?x.lineTo(...q):x.moveTo(...q));x.fill();x.strokeStyle='#fff';x.lineWidth=4;for(let i=0;i<9;i++){const a=i*.7;x.beginPath();x.moveTo(140+45*Math.cos(a),92+40*Math.sin(a));x.lineTo(140+150*Math.cos(a+.1),92+130*Math.sin(a+.1));x.stroke()}})}));p.position.set(0,2.6,1.38);kiosk.add(p)}
 const ball=grp(town,0,.55,0);{const m=new T.Mesh(new T.IcosahedronGeometry(.55,3),mat('#ffffff'));m.castShadow=true;ball.add(m);for(const v of[[0,0,1],[1,0,0],[0,1,0],[-1,0,0],[.6,.6,.6],[-.6,.6,.6],[.6,-.5,.6],[-.6,-.5,.6]]){const d=new T.Mesh(new T.CircleGeometry(.17,5),mat('#ff4d6d'));const u=new T.Vector3(...v).normalize();d.position.copy(u.clone().multiplyScalar(.555));d.lookAt(u.multiplyScalar(3));ball.add(d)}}
 return{kiosk,ball}}
// ceiling height is 11.6; g.tiles are loose ceiling tiles (userData = home position)
export function classroom(){
 const room=grp(S),CE=11.6;box(room,20,.4,24,'#ffc987',0,-.2,2,0);for(let i=0;i<9;i++)box(room,.06,.02,24,'#f2ad62',-9+i*2.2,.01,2,0);box(room,20,CE,.4,'#fff0b8',0,CE/2,-9,0);
 for(const e of[-1,1]){box(room,.4,CE,24,'#9fe8ff',e*10,CE/2,2,0);for(let i=0;i<2;i++){box(room,.2,4.6,4.4,'#ffffff',e*9.8,6,-4+i*7,.05);box(room,.24,4,3.8,new T.MeshBasicMaterial({color:'#d8f6ff'}),e*9.76,6,-4+i*7,0)}}
 box(room,20,1.4,.1,'#ff9d5c',0,.7,-8.75,0);
 box(room,12.4,5,.2,'#ff9d2e',0,5.4,-8.72,.08);{const p=new T.Mesh(new T.PlaneGeometry(11.7,4.4),new T.MeshLambertMaterial({map:cv(1170,440,(x)=>{x.fillStyle='#2fae7c';x.fillRect(0,0,1170,440);x.fillStyle='#fff';x.font='700 104px Fredoka';x.textAlign='center';x.fillText('HOMEWORK',585,165);x.fillStyle='#ffe45c';x.font='600 78px Fredoka';x.fillText('due TODAY!',585,285);x.strokeStyle='#ff9ecb';x.lineWidth=8;x.beginPath();x.arc(150,330,50,0,7);x.stroke();x.beginPath();x.moveTo(980,380);x.lineTo(1030,290);x.lineTo(1080,380);x.closePath();x.stroke()})}));p.position.set(0,5.4,-8.6);room.add(p)}
 ['#ff6b6b','#ffd23f','#52d0ff','#6fe08a','#b594ff','#ff9de0'].forEach((c,i)=>box(room,1.5,1.2,.1,c,-7+i*2.8,9.3,-8.72,.04));
 const tiles=[];for(let i=0;i<5;i++)for(let j=0;j<6;j++){const t=box(room,3.96,.3,3.96,new T.MeshLambertMaterial({color:'#ffffff',emissive:(i+j)%2?'#dff3ff':'#fff4d8',emissiveIntensity:.55}),-8+i*4,CE+.15,-7+j*4,.04);t.castShadow=false;t.userData=t.position.clone();tiles.push(t)}
 const desk=(x,z,c)=>{const o=grp(room,x,0,z);box(o,2.8,.25,1.6,c,0,2.3,0,.08);for(const a of[-1.2,1.2])box(o,.2,2.2,.2,'#ffffff',a,1.1,0,.04);box(o,.9,.12,.7,'#ff6b6b',-.5,2.48,0,.03);return o};
 desk(-5.2,1,'#ffb84d');desk(5.2,1,'#ffb84d');desk(5.2,5.4,'#7fe0a0');
 room.tiles=tiles;room.ceiling=CE;return reg(room)}
// house front at z -5, door centre x 5, door 3.6 wide and 6 tall
export function home(){
 const home=grp(S);ground(home,'#7be06a');{box(home,4,.1,30,'#ffe2b0',5,.02,9,0);const o=grp(home,5,0,-5);const w='#ffe27a';
  box(o,4,9,8,w,-4,4.5,-4,0);box(o,4,9,8,w,4,4.5,-4,0);box(o,4.1,3.2,8,w,0,7.4,-4,0);box(o,4,6,.3,'#ffb072',0,3,-5,0);box(o,4,.1,5,'#ffcf9a',0,.05,-2.5,0);
  for(const e of[-1,1])box(o,.35,6,.5,'#ffffff',e*1.95,3,.1,.05);box(o,4.25,.4,.5,'#ffffff',0,6,.1,.05);
  for(const e of[-1,1]){box(o,2.4,2.6,.2,'#ffffff',e*4.1,4.4,.05,.05);box(o,2,2.2,.24,'#7fdcff',e*4.1,4.4,.08,0);box(o,2.6,.6,.7,'#ff7a3d',e*4.1,2.85,.3,.08);for(let i=0;i<4;i++)box(o,.45,.45,.45,i%2?'#ff5fa8':'#ffee58',e*4.1-.9+i*.6,3.3,.35,.12)}
  const sh=new T.Shape();sh.moveTo(-7,0);sh.lineTo(7,0);sh.lineTo(0,5.6);const r=new T.Mesh(new T.ExtrudeGeometry(sh,{depth:9.4,bevelEnabled:false}),mat('#ff5a5a'));r.position.set(0,9,-8.7);r.castShadow=true;o.add(r);box(o,1.6,1.6,.2,'#ffffff',0,11.2,.75,.3);box(o,1.2,1.2,.24,'#7fdcff',0,11.2,.78,.2);
  for(let i=0;i<9;i++){box(home,.7,2,.25,'#ffffff',12+i*1.1,1,1,.1);box(home,.7,2,.25,'#ffffff',-20+i*1.1,1,-9,.1)}
  tree(home,15,-4,1.2);tree(home,-14,-16,1.4,'#ff9ccf');tree(home,18,-14,1.6);
  [[-26,-34,10,12],[-13,-38,10,15],[1,-40,11,12],[14,-37,10,14],[27,-34,10,11]].forEach(([x,z,ww,h],i)=>bld(home,x,z,ww,h,8,C[i+1],Tr[i+1]));
  [[-14,27,-50,2],[10,31,-55,2.2],[24,22,-45,1.4],[-3,21,-60,1.5]].forEach(a=>cloud(home,...a))}
 return reg(home)}
export function beach(){const g=grp(S);ground(g,'#ffe3a0');box(g,400,.12,140,'#2fd0f0',0,.05,-90,0);box(g,400,.14,3,'#ffffff',0,.06,-20,0);
 for(const[x,z,s]of[[-9,-6,1],[10,-9,1.2],[-15,-14,1.1]]){const o=grp(g,x,0,z);o.scale.setScalar(s);for(let i=0;i<6;i++)box(o,.8,1.5,.8,i%2?'#d79a55':'#c98544',i*i*.06,.7+i*1.35,0,.12);for(let i=0;i<7;i++){const l=box(o,4.2,.22,1.1,i%2?'#43d15f':'#2fbf55',1.6,8.7,0,.1);const a=i*.9;l.position.set(1.5+Math.cos(a)*1.9,8.6,Math.sin(a)*1.9);l.rotation.set(0,-a,-.35)}ball3(o,.4,'#a5663a',1.8,8,.5)}
 {const o=grp(g,6.5,0,-3.5);cyl(o,.12,.12,5,'#ffffff',0,2.5,0);const m=new T.Mesh(new T.ConeGeometry(3,1.4,10),new T.MeshPhongMaterial({color:'#ff5a7a',flatShading:true}));m.position.y=5.2;m.castShadow=true;o.add(m);box(o,1.8,.2,4,'#38c6ff',2.6,.2,.5,.08)}
 for(const e of[-1,1])box(g,.5,2.4,.5,'#c98249',-3+e*1.4,1.2,-26,.1);box(g,7,.4,40,'#e0a565',-3,2.3,-45,.05);
 {const o=grp(g,-6,0,-2.5);box(o,2.6,1.4,2.2,'#ffd27a',0,.7,0,.1);for(const x of[-1,1])cyl(o,.5,.6,1.2,'#ffc65c',x,1.9,0);box(o,.05,1,.05,'#fff',0,2,0,0);box(o,.7,.4,.05,'#ff4d6d',.35,2.4,0,0)}
 clouds(g);return reg(g)}
export function market(){const g=grp(S);ground(g,'#f3d9a4');box(g,11,.1,200,'#e8b98a',0,.03,-60,0);let n=0;
 for(const e of[-1,1])for(let i=0;i<7;i++){const z=4-i*9.4;bld(g,e*13.4,z-4,8.6,[9,12,10,13][(i+(e>0?2:0))%4],8,C[(n+2)%8],Tr[(n+4)%8],-e*Math.PI/2);
  const o=grp(g,e*7,0,z-3.5);box(o,2.6,1.3,5,['#ff8a3d','#7a63ff','#20c2a8'][n%3],0,.65,0,.08);for(let k=0;k<8;k++)ball3(o,.34,['#ff9d1e','#ff4d4d','#7bd64a','#ffd21f'][(k+n)%4],-.6+(k%2)*1.1,1.5,-1.8+(k>>1)*1.2);for(const b of[-2.3,2.3])cyl(o,.08,.08,4.6,'#ffffff',-e*1.1,2.3,b);for(let k=0;k<5;k++)box(o,3.6,.14,1.04,k%2?'#ffffff':Tr[(n+1)%8],-e*.1,4.6,-2.1+k*1.04,.03);n++}
 for(let r=0;r<6;r++)for(let i=0;i<17;i++){const x=-8+i,f=box(g,.6,.7,.05,C[(i+r)%8],x,10.5-1.6*(1-(x/8)**2),-3-r*9,0);f.rotation.z=Math.PI/4}
 {const o=grp(g,-4.4,0,-10);box(o,2.4,1.5,3.2,'#2fbf55',0,1.2,0,.25);box(o,2.3,1.4,2.3,'#ffd21f',0,2.6,-.3,.25);for(const[x,z]of[[-1,-1],[1,-1],[0,1.4]])cyl(o,.45,.45,.3,'#444a66',x,.45,z).rotation.z=Math.PI/2}
 clouds(g);return reg(g)}
export function candyPark(){const g=grp(S);ground(g,'#ffc6e6');box(g,8,.1,160,'#fff2b8',0,.03,-50,0);
 for(let i=0;i<8;i++)for(const e of[-1,1]){const x=e*(6.5+(i%3)*2),z=2-i*8;if(i%2){cyl(g,.18,.18,5,'#ffffff',x,2.5,z);const m=new T.Mesh(new T.TorusGeometry(1.1,.55,10,24),mat(C[i%8]));m.position.set(x,6,z);m.castShadow=true;g.add(m);cyl(g,.9,.9,.6,'#ffffff',x,6,z).rotation.x=Math.PI/2}else{for(let k=0;k<6;k++)box(g,.8,.7,.8,k%2?'#ffffff':'#ff4d6d',x,.35+k*.7,z,.1);box(g,2.2,.8,.8,'#ff4d6d',x+.7,4.4,z,.15)}}
 {const o=grp(g,8,10,-42);const m=new T.Mesh(new T.TorusGeometry(9,.35,8,40),mat('#7a63ff'));m.castShadow=true;o.add(m);for(let i=0;i<10;i++){const a=i*Math.PI/5;box(o,2.2,1.9,2,C[i%8],Math.cos(a)*9,Math.sin(a)*9,0,.3);if(i<5){const b=box(o,18,.2,.2,'#ffffff',0,0,0,0);b.rotation.z=a}}for(const e of[-1,1]){const l=box(o,.6,12,.6,'#ff9de0',e*3,-5,0,.1);l.rotation.z=e*.45}}
 {const o=grp(g,-10,0,-36);cyl(o,7,7,1,'#ff9de0',0,.5,0,24);cyl(o,.7,.7,7,'#ffffff',0,4,0);const m=new T.Mesh(new T.ConeGeometry(7.6,3.6,12),new T.MeshPhongMaterial({color:'#ffd21f',flatShading:true}));m.position.y=9.2;o.add(m);for(let i=0;i<8;i++){const a=i*Math.PI/4;cyl(o,.1,.1,6.5,'#fff',Math.cos(a)*5.4,4,Math.sin(a)*5.4);box(o,1.1,1.2,2,C[i],Math.cos(a)*5.4,3,Math.sin(a)*5.4,.25)}}
 clouds(g);return reg(g)}
export function snow(){const g=grp(S);ground(g,'#f4fbff');box(g,7,.1,160,'#d9efff',0,.03,-50,0);
 for(const[x,z,c,r]of[[-11,-8,'#ff7a6b',.25],[11,-12,'#52d0ff',-.25],[-13,-26,'#ffd23f',.2],[13,-30,'#ff9de0',-.2],[0,-52,'#6fe08a',0]]){const o=grp(g,x,0,z);o.rotation.y=r;box(o,9,6,7,c,0,3,0,.1);const q=new T.Shape();q.moveTo(-5.4,0);q.lineTo(5.4,0);q.lineTo(0,4.4);const m=new T.Mesh(new T.ExtrudeGeometry(q,{depth:8,bevelEnabled:false}),mat('#ffffff'));m.position.set(0,6,-4);m.castShadow=true;o.add(m);box(o,1.9,3.4,.2,'#ffffff',0,1.7,3.55,.05);box(o,1.5,3,.24,'#c9784a',0,1.6,3.57,.05);for(const e of[-1,1])box(o,1.7,1.7,.2,'#ffe98a',e*2.8,3.2,3.55,.08)}
 for(const[x,z,s]of[[-7,0,1],[7.5,-3,1.1],[-6.5,-17,1.2],[7,-21,1.3],[-20,-14,1.8],[20,-20,1.8]]){const o=grp(g,x,0,z);o.scale.setScalar(s);cyl(o,.4,.4,1.4,'#b9733d',0,.7,0);for(let i=0;i<3;i++){box(o,3-i*.8,1.2,3-i*.8,'#3fc98a',0,1.7+i*1.2,0,.2);box(o,2.7-i*.8,.3,2.7-i*.8,'#ffffff',0,2.35+i*1.2,0,.1)}}
 {const o=grp(g,5.6,0,.5);ball3(o,1.1,'#ffffff',0,.95,0);ball3(o,.8,'#ffffff',0,2.4,0);ball3(o,.58,'#ffffff',0,3.45,0);box(o,.12,.12,.6,'#ff8a1f',0,3.45,.7,.04);for(const e of[-1,1])box(o,.12,.12,.1,'#222736',e*.2,3.65,.52,.03);box(o,1.3,.25,1.3,'#ff4d6d',0,2.95,0,.1)}
 clouds(g);return reg(g)}
// use with sky('#5a4bff','#a06bff','#ffb0ea','#c79bff')
export function space(){const g=grp(S);ground(g,'#c9b6ff');for(let i=0;i<14;i++){const x=((i*37)%50)-25,z=-6-((i*23)%46);if(Math.abs(x)<5)continue;cyl(g,1.2+i%3*.6,1.8+i%3*.6,.5,'#a892f2',x,.2,z,14);cyl(g,.9+i%3*.6,.9+i%3*.6,.1,'#8f78e0',x,.47,z,14)}
 for(const[x,y,z,r,c,ring]of[[-13,24,-60,6,'#ff8fc7',1],[15,30,-75,4.5,'#52e0d0',0],[4,38,-90,3,'#ffd23f',0]]){ball3(g,r,c,x,y,z).castShadow=false;if(ring){const m=new T.Mesh(new T.TorusGeometry(r*1.6,.5,6,40),mat('#ffe9a8'));m.position.set(x,y,z);m.rotation.set(1.2,.3,0);g.add(m)}}
 {const o=grp(g,8.5,0,-9);cyl(o,1.7,1.9,7,'#ffffff',0,5,0,18);const m=new T.Mesh(new T.ConeGeometry(1.75,3,18),mat('#ff4d6d'));m.position.y=10;m.castShadow=true;o.add(m);cyl(o,.8,.8,.3,'#38c6ff',0,6.4,1.65).rotation.x=Math.PI/2;for(let i=0;i<3;i++){const f=box(o,.4,3,2,'#ff4d6d',0,2,0,.1);const a=i*2.09;f.position.set(Math.sin(a)*2,2,Math.cos(a)*2);f.rotation.y=a}}
 {const o=grp(g,-8.5,0,-8);const m=new T.Mesh(new T.SphereGeometry(4,20,10,0,7,0,1.57),mat('#7fe6ff'));m.castShadow=true;o.add(m);box(o,2.4,3,2,'#ffffff',0,1.5,3.4,.2);box(o,1.6,2.3,.2,'#ffb300',0,1.2,4.42,.08)}
 const st=new T.MeshBasicMaterial({color:'#ffffff',fog:false});for(let i=0;i<60;i++){const m=new T.Mesh(new T.OctahedronGeometry(.18+i%3*.1),st);m.position.set(((i*53)%110)-55,14+((i*29)%48),-100);g.add(m)}return reg(g)}
export function jungle(){const g=grp(S);ground(g,'#7edb5f');box(g,7,.1,160,'#e9c98a',0,.03,-50,0);
 for(let i=0;i<22;i++){const e=i%2?1:-1,x=e*(7+(i*7)%13),z=2-(i*5)%60;tree(g,x,z,1.1+(i%4)*.25,['#35c45c','#5fd84a','#2fb98a'][i%3])}
 for(let i=0;i<16;i++){const e=i%2?1:-1;for(let k=0;k<4;k++){const l=box(g,.5,1.8,.15,'#2fbf55',e*(4.8+(i%3)*.5)+(k-1.5)*.35,.8,3-i*3,.06);l.rotation.z=(k-1.5)*-.4}ball3(g,.3,C[i%8],e*(4.8+(i%3)*.5),1.8,3-i*3)}
 {const o=grp(g,0,0,-48);for(let i=0;i<6;i++)box(o,22-i*3.4,2.6,16-i*2.4,i%2?'#ffe0a0':'#ffd07a',0,1.3+i*2.6,0,.1);box(o,3,3.4,3,'#ff7a3d',0,17,0,.2);box(o,4,14,1,'#fff0c8',0,7,8.4,.1).rotation.x=-.5}
 clouds(g);return reg(g)}
export function castle(){const g=grp(S);ground(g,'#8ce674');box(g,7,.1,60,'#ffe9c7',0,.03,-8,0);const w='#fff0f6',o=grp(g,0,0,-34);
 box(o,26,11,8,w,0,5.5,0,.1);for(let i=0;i<9;i++)box(o,1.8,1.4,8.2,'#ffc4e2',-12+i*3,11.6,0,.1);box(o,5,7,.4,'#b9733d',0,3.5,4.1,.2);
 for(const[x,h,c]of[[-13,17,'#7a63ff'],[13,17,'#7a63ff'],[-5,22,'#ff5fa8'],[5,22,'#ff5fa8']]){cyl(o,2.6,2.6,h,w,x,h/2,x%2?1:-1,14);const m=new T.Mesh(new T.ConeGeometry(3.4,6,14),mat(c));m.position.set(x,h+3,x%2?1:-1);m.castShadow=true;o.add(m);box(o,1.2,1.8,.3,'#7fdcff',x,h*.72,x%2?3.6:1.6,.1);box(o,1.6,.8,.08,'#ffd021',x+.8,h+6.6,x%2?1:-1,0)}
 for(let i=0;i<6;i++)for(const e of[-1,1]){tree(g,e*(7+i%2*3),-2-i*4.4,.8,i%2?'#ff9ccf':'#43d15f');}
 for(const e of[-1,1]){cyl(g,.12,.12,6,'#ffffff',e*4.6,3,-3);box(g,1.6,2.4,.1,e<0?'#ff4d6d':'#38c6ff',e*4.6+.85,4.7,-3,.03)}clouds(g);return reg(g)}
export function stadium(){const g=grp(S);ground(g,'#5fd468');for(let i=0;i<10;i++)box(g,60,.04,6,i%2?'#6ee077':'#58cc62',0,.03,10-i*6,0);box(g,.35,.06,60,'#ffffff',-9,.07,-16,0);box(g,.35,.06,60,'#ffffff',9,.07,-16,0);box(g,18,.06,.35,'#ffffff',0,.07,-6,0);
 {const o=grp(g,0,0,-20);for(const e of[-1,1])box(o,.35,6,.35,'#ffffff',e*6,3,0,.05);box(o,12.3,.35,.35,'#ffffff',0,6,0,.05);for(let i=0;i<13;i++)box(o,.06,6,.06,'#e8f4ff',-6+i,3,-2,0);for(let i=0;i<6;i++)box(o,12,.06,.06,'#e8f4ff',0,1+i,-2,0)}
 for(let r=0;r<7;r++){box(g,70,1.6,2.6,r%2?'#38a6ff':'#5bb8ff',0,.8+r*1.6,-30-r*2.6,0);for(let i=0;i<34;i++)box(g,1.1,1.5,.8,C[(i*3+r*5)%8],-33+i*2+(r%2),2.3+r*1.6,-29.6-r*2.6,.2)}
 for(const e of[-1,1]){box(g,.8,24,.8,'#ffffff',e*17,12,-26,.1);box(g,6,3,.8,'#fff6c8',e*17,24,-26,.2)}clouds(g,-80);return reg(g)}
export function bedroom(){const g=grp(S);box(g,20,.4,22,'#ffcf98',0,-.2,2,0);box(g,20,13,.4,'#8fdcff',0,6.5,-7,0);for(const e of[-1,1])box(g,.4,13,22,'#b4e9ff',e*10,6.5,2,0);box(g,20,.8,.2,'#ffffff',0,.4,-6.7,0);
 box(g,9,.1,6,'#ff9de0',0,.06,1.5,.05);{const o=grp(g,-5.4,0,-3);box(o,5.4,1.2,7,'#ffffff',0,.9,0,.15);box(o,5.2,.9,6.6,'#ffd23f',0,1.8,.2,.25);box(o,3.6,.7,1.5,'#ffffff',0,2.5,-2.4,.3);box(o,5.6,4,.5,'#ff8a3d',0,2.4,-3.5,.2)}
 {const o=grp(g,5.6,0,-5.2);box(o,5,.4,2.4,'#ff8a3d',0,3,0,.08);for(const e of[-1,1])box(o,.4,3,2,'#ffffff',e*2.1,1.5,0,.05);box(o,2.8,1.9,.25,'#3b4bff',0,4.6,-.4,.1);box(o,2.4,1.5,.27,'#7ff0ff',0,4.6,-.39,.05)}
 box(g,5.4,4.6,.2,'#ffffff',0,8.4,-6.75,.05);box(g,4.8,4,.24,new T.MeshBasicMaterial({color:'#d8f6ff'}),0,8.4,-6.74,0);box(g,.2,4,.3,'#ffffff',0,8.4,-6.7,0);
 for(let i=0;i<5;i++)box(g,.5+i%2*.2,1.6,.9,C[i],6+i*.75,8.6,-6.3,.05);box(g,4.6,.25,1.2,'#ff8a3d',7.4,7.7,-6.3,.05);box(g,2.4,3,.1,'#ff6b8a',-6.8,8.6,-6.75,.05);ball3(g,.9,'#ff5a5a',3.8,.9,.4);return reg(g)}
export const LOCATIONS={town,classroom,home,beach,market,candyPark,snow,space,jungle,castle,stadium,bedroom};
