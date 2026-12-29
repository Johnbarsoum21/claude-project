// TEMPLATE: five shots that work with any hero and any location. Copy to episode.js, then change the acting to fit the story.
import {T,S,cam,box,grp,sky,mk,pose,run,on,off,total,talk,say,blink,burst,showHearts,cl,lp,P,grow,sqz,view,L3,shake,cheer,idle,light} from './engine.js';
import {LOCATIONS,show} from './sets.js';
import {HEROES,MOM,FRIENDS} from './cast.js';
const HERO='gamerBoy',PLACE_A='candyPark',PLACE_B='home';            // <- the user's choices
const hero=mk(HEROES[HERO]),mom=mk(MOM),K=FRIENDS.map(mk);
const A=LOCATIONS[PLACE_A](),Z=LOCATIONS[PLACE_B]();
// const coin=grp(S);box(coin,1,1,.2,'#ffd021');                      // props are built like this; set .visible per shot
function scene(t){const mouth=talk('hero'),s1=on('one'),s2=on('two'),s3=on('turn'),s4=on('end');   // line ids from script.json
 show(t<s3?A:Z);                                                      // space needs sky('#5a4bff','#a06bff','#ffb0ea','#c79bff')
 if(t<s1){                                                            // 1. the rule, shown at once
  pose(hero,{x:0,z:0,arms:[[-.4,.4+.1*Math.sin(t*9)],[-2.6+.2*Math.sin(t*9),.2]],head:[0,0,idle(t)],f:{mouth:'grin',by:.7,talk:mouth,lid:blink()}});
  view(L3([.4,3.4,12],[.2,3.2,10],t/s1),[0,3.4,0]);light(0,3,0,16)}
 else if(t<s2){                                                       // 2. first example, close
  pose(hero,{x:0,z:0,ry:.15,arms:[[-1.2,.1],[-1.2,.1]],f:{mouth:'smile',talk:mouth,look:[Math.sin(t*3),0],by:.8,lid:blink()}});
  view([1.2,4.8,7],[0,4.4,0],46);light(0,3,0,14)}
 else if(t<s3){                                                       // 3. second example, bigger, friends react
  const c=s2+.5;pose(hero,{x:0,z:-1,...cheer(t,1),sq:sqz(t,c)});K.forEach((k,i)=>pose(k,{x:[-5,-3.2,3.2,5][i],z:[1,3.4,3.4,1][i],ry:Math.PI-[-5,-3.2,3.2,5][i]*.12,...cheer(t,i)}));
  view(L3([1.5,5.6,15],[.8,5,18],P(t,s2,s3)),[0,4,-1]);shake(t,c,.25);light(0,4,0,18);burst(t,c,0,2,0,{life:2.2,v:6,up:20,g:14,w:8,c:['#ff4d6d','#ffd21f','#38c6ff','#43d15f','#b06bff']})}
 else if(t<s4){                                                       // 4. the cost, quiet close-up
  pose(hero,{x:2,z:4,arms:[[0,.05],[0,.05]],head:[.2,0,0],f:{mouth:'sad',talk:mouth,by:.7,bt:.9,look:[0,.5],lid:blink()?.85:0,tear:t>s3+1?.05+(t-s3)*.5%1:0}});
  view(L3([2.4,4.9,12],[2.1,4.7,9.6],P(t,s3,s4)),[2,4.3,4],46);light(2,3,4,14)}
 else{const h=P(t,s4+.5,s4+1);                                        // 5. the flip: a warm hug
  pose(hero,{x:lp(1,3.05,h),z:4,ry:1.45,arms:[[-1.55*h,-.12*h],[-1.55*h,-.12*h]],lean:.1*h,head:[-.12*h,-.95*h,0],f:{lid:h>.5?0:1,mouth:'smile',by:.6}});
  pose(mom,{x:4.75,z:4,s:1.08,ry:-1.25,arms:[[-1.15,.1],[-1.15,.1]],lean:.08*h,head:[.05*h,.9*h,0],f:{lid:h>.5?0:1,mouth:'smile',by:.6}});
  view(L3([3.4,5,17],[3.9,4.2,13.6],P(t,s4,s4+2.5)),[3.9,4.2,3]);light(4,4,3,17);showHearts(t,s4+1,3.95,6,3.6)}
}
const sound=()=>({moods:[[0,'playful'],[on('turn'),'tender'],[on('end'),'warm']],sfx:[['whoosh',on('one')],['whoosh',on('two')],['pop',on('two')+.5],['cheer',on('two')+.6],['whoosh',on('turn')],['sparkle',on('end')+.9]]});
run({scene,sound});
