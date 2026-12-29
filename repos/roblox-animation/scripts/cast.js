// Ready-made characters. Copy one, change colours, or write a new object for a custom one.
// style: messy | short | cap | bun | pony   spike: three shades for messy hair   skin: warm bright tones
// extras: hood, phones, crown, cape, pack, glass, lash, scarf, skirt, stripe, badge (each a colour or 1)
const H={black:['#2b2836','#1f1d28','#383447'],brown:['#a5642f','#8a4f22','#bd7a3e'],blond:['#ffd98a','#f2bf5f','#ffe9b3'],red:['#ff7a3d','#e85f25','#ff9a5c'],blue:['#3f8cff','#2a6fe0','#6aa9ff'],white:['#ffffff','#e4ebf7','#f4f8ff']};
const cap=(skin,shirt,pants,shoes,x)=>({skin,shirt,pants,shoes,...x});
export const HEROES={
 yellowHoodie:cap('#ffbf85','#ffcf1f','#2f86ff','#ff3b3b',{cuff:'#ffb300',hood:1,style:'messy',spike:H.black}),
 gamerBoy:cap('#ffcf9e','#2f8cff','#3d4bd8','#ffffff',{cuff:'#1f6fe0',hood:1,style:'messy',spike:H.brown,phones:'#ff4d6d'}),
 pinkJacketGirl:cap('#ffc794','#ff6fb5','#35cfc4','#ffffff',{style:'pony',lash:1,hair:'#6b3b22',hair2:'#7d4a2c',brow:'#5a3018',badge:'#ffe45c'}),
 superKid:cap('#e8a066','#ff4d4d','#2f6bff','#ffd21f',{style:'messy',spike:H.black,cape:'#ffcf1f',badge:'#ffe45c'}),
 schoolGirl:cap('#d98f5a','#7a63ff','#ff8fc7','#ffd21f',{style:'pony',lash:1,pack:'#ff8a3d'}),
 capBoy:cap('#c98148','#ff5a5a','#38c6ff','#ffffff',{style:'cap',cap:'#27c46b',stripe:'#ffffff'}),
 princeKid:cap('#ffd0a0','#7a63ff','#ffffff','#ffb300',{style:'messy',spike:H.blond,brow:'#a5722a',crown:1,cape:'#ff4d6d'}),
 explorer:cap('#ffc48c','#3ccf7a','#ffb84d','#c9784a',{style:'messy',spike:H.red,brow:'#a5441a',pack:'#ff7a3d'}),
 iceKid:cap('#ffd9b8','#8fe6ff','#3f8cff','#ffffff',{cuff:'#5fd0ff',hood:1,style:'messy',spike:H.white,brow:'#8aa0c0'}),
 blueHairGirl:cap('#ffcf9e','#ffcf1f','#ff6fb5','#7a63ff',{style:'bun',hair:'#3f8cff',hair2:'#6aa9ff',brow:'#2a5fc0',lash:1,glass:1}),
 sportsBoy:cap('#a9683a','#ff8a1f','#ffffff','#2f86ff',{style:'short',stripe:'#ffffff'}),
 littleKid:cap('#ffcf9e','#35cfc4','#ff7a6b','#ffd21f',{style:'short',hair:'#8a4f22',hair2:'#a5642f',brow:'#6b3b18',stripe:'#ffe45c'})};
export const MOM=cap('#f5b07a','#ff5fa8','#ffd84d','#ffb300',{cuff:'#ffd84d',scarf:'#22cfc0',skirt:1,style:'bun',lash:1});
export const DAD=cap('#e8a066','#3fa9ff','#c9a26a','#8a5a34',{style:'short',stripe:'#ffffff'});
export const TEACHER=cap('#ffcf9e','#3ccf7a','#7a63ff','#ff8a3d',{style:'bun',hair:'#a5522d',hair2:'#c06a3c',brow:'#8a4322',lash:1,glass:1});
export const FRIENDS=[HEROES.capBoy,cap('#d98f5a','#b06bff','#ff8fc7','#ffd21f',{style:'pony',lash:1}),cap('#ffd9b0','#ff9b2f','#20c2a8','#ff4d6d',{style:'short',hair:'#c8682b',hair2:'#c8682b',brow:'#9a4c1d',stripe:'#ffffff'}),cap('#b9743f','#2fd0ff','#ffcf1f','#8a5cff',{style:'short',stripe:'#ffee58'})];
