// EXAMPLE EPISODE: "Every Lie Makes You Taller". Copy this file and rewrite it for a new story.
// scene(t) draws one moment and must depend only on t. Times come from the narration: on('id',word) and off('id').
import {T,S,cam,mk,pose,run,on,off,total,talk,remap,say,blink,burst,showHearts,cl,lp,sm,P,el,grow,sqz,view,L3,shake,cheer,idle,light} from './engine.js';
import * as sets from './sets.js';import {show} from './sets.js';
import {HEROES,MOM,TEACHER,FRIENDS} from './cast.js';
const boy=mk(HEROES.yellowHoodie),mom=mk(MOM),tea=mk(TEACHER),K=FRIENDS.map(mk);
const town=sets.town(),room=sets.classroom(),home=sets.home(),{kiosk,ball}=sets.brokenShop(town);
// [real second, story second]: the acting below was drawn on a fixed clock, and this ties it to the spoken words
const B=()=>B.c??=[[0,0],[on('rule',8)-.16,.95],[on('school')-.04,3],[on('dog')-.07,5.4],[on('ceiling')-.03,7.45],[on('ceiling',3)+.01,7.68],[on('brag')-.09,10],[on('street',2),12.75],[off('street')-.01,15.4],[on('turn',1)+.02,16.05],[on('door')-.03,18],[on('mom')-.05,20.5],[on('fine')-.06,22.1],[on('again',2)-.05,23.6],[on('truth')-.1,25],[on('end')-.01,27.1],[on('end')+.54,27.55],[on('end')+.64,27.6],[on('end',3)+.68,28.2],[on('end',7)-.03,28.4],[total(),29.9]];
function scene(rt){const t=remap(B(),rt);
 show(t<3||(t>=10&&t<18)?town:t<10?room:home);kiosk.visible=ball.visible=t<3;
 const bt=talk('hero');
 if(t<3){const s=grow(t,.95,1.1,1,1.5);const lie=t<.95;
  pose(boy,{x:-1.2,z:0,s,sq:sqz(t,.95),arms:lie?[[-.5,.7+.1*Math.sin(t*20)],[-.5,.7+.1*Math.sin(t*20)]]:[[-.2,1.1*P(t,.95,1.2)-.7*P(t,1.8,2.4)],[-.2,1.1*P(t,.95,1.2)-.7*P(t,1.8,2.4)]],head:lie?[0,.35*Math.sin(t*15),0]:[.35*P(t,1.7,2.1),0,0],f:lie?{look:[.9,0],mouth:'grin',by:.6,bt:.6}:{look:[0,t>1.7?.9:0],mouth:t<2.2?'open':'wobble',by:1.3,lid:t<2.2?1.12:blink()}});
  pose(K[0],{x:-4.4,z:-2.5,ry:.7,...(lie?{f:{look:[.7,0],mouth:'flat'}}:{f:{mouth:'open',by:1.2,look:[.6,-.7]},head:[-.3,0,0],arms:[[-2.6,.2],[-2.6,.2]]})});
  ball.position.set(1.7,.55,2.2);ball.rotation.set(.3,.3,t*.5);
  const k=P(t,.8,2);view(L3([.2,3.1,11.5],[.2,3.2,15],k),L3([0,3.4,0],[0,4.7,0],k));shake(t,.95,.16);light(0,3,0,16);burst(t,.95,-1.2,.3,.5,{life:.8,v:6,up:4,n:30,c:['#ffffff','#ffe9c7']});
  if(t>.12&&t<1.05)say('Not me!',-1.2,6.55,0,(rt-.3)/.4)}
 else if(t<10){const s=grow(t,7.5,1,1.5,2.12),hit=t>7.68;
  pose(boy,{x:.0,z:1.5,s,sq:sqz(t,7.5)*.6,arms:t<5.4?[[0,.08],[0,.08]]:t<7.5?[[-.15,.1],[-2.5+.1*Math.sin(t*9),-.25]]:[[-2.6*P(t,7.7,8),.45],[-2.6*P(t,7.7,8),.45]],head:t<7.5?[.12,t<5.4?-.2:.1*Math.sin(t*5),0]:[.45*P(t,7.65,7.85),0,.12*Math.sin(t*9)*(1-P(t,8,9.3))],f:t<5.4?{look:[-.5,.6],mouth:'wobble',by:1,lid:blink()}:t<7.5?{look:[Math.sin(t*4.2)>0?.95:-.95,0],talk:bt,mouth:'grin',by:.7,bt:.5}:{mouth:t<8.7?'open':'grin',by:1.3,look:[t<8.7?0:.6,t<8.7?-.8:.7],lid:t<7.95?0:1}});
  pose(tea,{x:-4,z:4,s:1.12,ry:t<7.5?1.75:1.2,arms:t<5.4?[[-.2,.5],[-1.4+.1*Math.sin(t*8),.1]]:hit?[[-2.3,.4],[-2.3,.4]]:[[-.2,.75],[-.2,.75]],head:hit?[-.5,0,0]:[-.15,0,.05*Math.sin(t*6)],f:{talk:talk('teacher'),mouth:hit?'open':'flat',by:hit?1.4:0,bt:hit?0:-.4,look:[.3,hit?-.8:-.2],lid:blink(1)}});
  K.forEach((c,i)=>{if(i===2)return;const e=i%2?1:-1;pose(c,{x:e*5.2,z:i<2?-.9:3.5,ry:hit?-e*.8:e*0,y:hit&&t<9?Math.abs(Math.sin(t*8+i))*.5:0,arms:hit?[[-2.6,.25],[-2.6,.25]]:[[-.9,.1],[-.9,.1]],head:hit?[-.45,0,0]:[0,-e*.5,0],f:{mouth:hit?'open':'smile',by:hit?1.2:0,look:[-e*.6,hit?-.8:0],lid:blink(i*.6)}})});
  room.tiles.forEach((m,i)=>{const o=m.userData;m.position.copy(o);m.rotation.set(0,0,0);if(o.x===0&&(o.z===1)){const a=P(t,7.66,7.8);m.position.y=o.y+a*1.6;m.rotation.set(.25*a,0,.3*a)}else if(hit&&Math.abs(o.x)<5&&Math.abs(o.z-1)<5)m.position.y=o.y+.35*Math.abs(Math.sin((t-7.68)*22+i))*Math.exp(-(t-7.68)*4)});
  if(t<5.4){const k=(t-3)/2.4;view(L3([7.6,6.6,19.5],[7,6.4,18],k),[-1.1,5,0],52)}
  else if(t<7.45){const k=(t-5.4)/2;view(L3([1.6,7.6,10],[1.1,7.5,8.6],k),[0,6.9,1.5],44)}
  else{view(L3([2,5.4,20],[1.2,4.6,18.5],P(t,7.5,10)),[0,6.7,0],50);shake(t,7.68,.45)}
  light(0,4,2,17,[6,26,34]);burst(t,7.68,0,room.ceiling-.2,2.2,{life:1.7,v:4.5,up:1.5,g:7,w:3,c:['#ffffff','#fff0b8','#dff6ff'],sz:1.1})}
 else if(t<18){const s=grow(t,12.75,1.5,2.12,4),g1=t>12.75;
  const hi=t>=15.4;
  pose(boy,{z:-8,s,sq:sqz(t,12.75)*.8,arms:!g1?[[-.3,.75],[-.3,.75+.15*Math.sin(t*9)]]:hi?[[-.4,.9-.5*P(t,16,16.5)],[-.4,.9-.5*P(t,16,16.5)]]:[[-.2,1.25],[-.2,1.25]],head:hi?[.2*P(t,16,16.4),lp(.35,0,P(t,15.9,16.2)),0]:[g1?.15:.1,0,.06*Math.sin(t*6)],sway:hi?.03*Math.sin(t*5)*P(t,16,16.5):0,
   f:hi?(t<16.05?{mouth:'grin',by:.8,look:[.4,0]}:{mouth:'wobble',talk:bt*.5,by:1.4,bt:.7,look:[0,.95],lid:1.12}):{mouth:g1?'open':'grin',talk:bt,by:.8,bt:-.2,look:[0,.4],lid:blink()}});
  [[-4.9,1.5],[-3.3,4.2],[3.4,4.2],[5,1.5]].forEach(([x,z],i)=>pose(K[i],{x,z,ry:Math.PI-(x*.12),...(g1?cheer(t,i):{arms:[[0,.1],[i%2?-1.2:0,.1]],y:0,head:[-.35,0,idle(t,i)],f:{mouth:'smile'}})}));
  if(t<12.75){const k=(t-10)/2.75;view(L3([1.5,5.4,17],[.8,5,15],k),[0,6,-6],46);light(0,4,-3,19)}
  else if(!hi){const k=lp(P(t,12.45,13),P(t,12.6,15),.3);view(L3([.8,5,15],[2.5,3.4,27],k),L3([0,6,-6],[0,11.6,-8],k),lp(46,56,k));shake(t,12.8,.3);light(0,9,-6,27)}
  else{const k=(t-15.4)/2.6;view(L3([7,24,14],[5,23.5,12],k),L3([0,18.6,-8],[0,18.2,-8],k),52);light(0,14,-10,30)}
  if(t<15.4)burst(t,12.95,0,2,1,{life:2.4,v:7,up:26,g:14,w:12,c:['#ff4d6d','#ffd21f','#38c6ff','#43d15f','#b06bff'],sz:1.1})}
 else if(t<20.5){const u=t-18;const kick=.5*(Math.pow(Math.abs(Math.sin(cl(u-.25,0,2)*Math.PI/.85)),.7));const a=-.42-.3*kick;
  pose(boy,{x:3,z:2.6,ry:Math.PI,s:4,legs:[a,0],knees:[.25*(1-kick),0],arms:[[.35,.08],[.35,.08]],lean:0,head:[.12,-.95,0],f:{mouth:'wobble',by:1,bt:.7,look:[-.5,.7]}});
  view(L3([35,10,8],[33,9.5,7.5],u/2.5),[2.4,10,-1],51);for(const k of[.67,1.52])shake(t,18+k,.22);burst(t,18.67,5,3,-3.6,{life:.7,v:4,up:4,n:24,c:['#ffffff','#ffe27a']});light(5,5,0,20)}
 else if(t<25||t<27.1){const s=t<23.6?4:grow(t,23.6,1.1,4,5.2);const sad=t>=25;
  const br=.02*Math.sin(t*2.4);
  pose(boy,{x:-7.2,z:-2,ry:t<25?.35:.12,s,sq:sqz(t,23.6)*.5+br*.3,drop:1.52,legs:[-1.5,-1.5],knees:[.05,.05],arms:t>23.6&&t<24.8?[[-.4,.45],[-.4,.45]]:[[-.55,.12],[-.55,.12]],head:sad?[.3-.12*P(t,25.8,26.3),0,0]:[t<22.1?.35:t<23.6?.08:.2,t<22.1?.35:.1,0],
   f:sad?{mouth:'sad',talk:bt*.7,by:.7,bt:.9,look:[.3,.5],lid:blink()?.85:0,tear:t>25.7?.05+((t-25.7)*.7%1):0}:t<22.2?{mouth:'sad',by:.4,bt:.8,look:[.6,.7],lid:blink()?.85:0}:t<23.6?{mouth:'grin',talk:bt,by:1,bt:.8,look:[t>22.9?-.9:.6,.2]}:{mouth:'open',by:1.4,bt:.5,look:[0,.5],lid:1.12}});
  pose(mom,{x:5.2,z:-1.2,ry:-.75,s:1.05,arms:t<22?[[-.9,.15],[-.9,.15]]:[[-1.3,.1],[-1.3,.1]],head:[-.5,-.15,0],f:{talk:talk('mom'),mouth:'flat',by:.8,bt:.8,look:[-.5,-.7],lid:blink(.8)}});
  if(t<22.1)view(L3([1.6,2.4,8.6],[1.9,2.5,7.6],(t-20.5)/1.6),[4.2,4.5,-1.5],50);
  else if(t<23.55)view(L3([-2.6,13,17],[-3,13,15.4],(t-22.1)/1.45),[-7,11.2,-1],44);
  else if(t<25)view(L3([4,7,36],[4,7.5,39],P(t,23.6,24.8)),[-2,8.6,-2],50);
  else view(L3([-5.4,17,23],[-5.8,16.4,19.5],(t-25)/2.1),[-7.1,13.4,-1],46);
  shake(t,23.62,.5);light(-1,7,-1,26);burst(t,23.65,-7,1,3,{life:1,v:9,up:6,c:['#ffffff','#a6f08f'],sz:1.4})}
 else{const s=t<27.6?lp(5.2,1,P(t,27.1,27.55)):1;const w=P(t,27.6,28.2),h=P(t,28.1,28.4),run=w>0&&w<1?Math.sin(t*20)*.7:0;
  pose(boy,{x:lp(1.2,4.05,w),z:3,s,ry:P(t,27.45,27.65)*1.45,legs:[run,-run],arms:[[lp(-run*.8,-1.55,h),-.12*h],[lp(run*.8,-1.55,h),-.12*h]],lean:.1*h,sq:t>27.5&&t<27.9?.1*Math.sin((t-27.5)*16):0,head:[-.12*h,-.95*h,0],f:h>.5?{lid:0,mouth:'smile',by:.6}:{mouth:'smile',by:1,look:[.3,0]}});
  pose(mom,{x:5.75,z:3,s:1.08,ry:-1.25,arms:[[lp(-1.1,-1.15,h),lp(.5,-.1,h)],[lp(-1.1,-1.15,h),lp(.5,-.1,h)]],lean:.08*h,head:[.05*h,.9*h,0],f:h>.5?{lid:0,mouth:'smile',by:.6}:{mouth:'open',by:1,look:[-.3,0]}});
  view(L3([4.2,5,17],[4.9,4.2,13],P(t,27.1,29.6)),L3([4,5,0],[5,4.2,2],P(t,27.1,29)),50);light(4,4,2,17);
  burst(t,27.15,1.2,3,3,{life:.9,v:7,up:7,g:6,c:['#ffe45c','#ffffff','#ff9de0'],sz:.9});
  showHearts(t,28.3,4.95,6,2.6)}
}
// moods: playful | tense | tender | warm     sfx: grow shrink thump debris cheer whoosh sparkle pop
const sound=()=>{const s=x=>B().find(b=>b[1]===x)[0];return{moods:[[0,'playful'],[s(15.4),'tense'],[s(18),'tender'],[s(27.1),'warm']],
 sfx:[['grow',s(.95)-.15],['thump',s(.95),.4],['grow',s(7.45)-.05],['thump',s(7.68)],['debris',s(7.68)],['grow',s(12.75)-.15],['thump',s(12.75)+.1,.6],['cheer',s(12.75)+.15],['thump',s(18)+.6,.8],['thump',s(18)+1.4,.8],['grow',s(23.6)-.15],['thump',s(23.6)+.05],['shrink',s(27.1)],['sparkle',s(27.55)],['sparkle',s(28.4)],...[3,5.4,7.45,10,15.4,18,20.5,22.1,25].map(x=>['whoosh',s(x)])]}};
run({scene,sound});
