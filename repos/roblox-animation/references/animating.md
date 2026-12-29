# Animating

`scene(t)` draws one moment. It must depend only on `t` (seconds), because frames are drawn in several pieces at once. No `Math.random()` and no saved state.

## Time comes from the words
- `on('door')` start of a script line, `on('door',4)` its fifth word, `off('door')` its end, `total()` video length.
- Cut between shots on these. Put each effect on the exact word: `const hit=on('ceiling',3)`.
- Change the shot every 2 to 4 seconds.

## Characters
`const hero=mk(HEROES.gamerBoy)`; or `mk({...HEROES.gamerBoy, shirt:'#ff5a5a', glass:1})`. A character is about 5.6 units tall and faces +z.

`pose(hero,{...})` every frame it is on screen (characters not posed are hidden):

| Field | Meaning |
|---|---|
| `x,y,z,ry` | place and turn (radians; `Math.PI` shows the back) |
| `s` | size, 1 is normal |
| `sq` | squash and stretch, e.g. `sqz(t,hit)` |
| `arms:[[swing,out],[swing,out]]` | swing -1.5 points forward, -2.7 is up |
| `legs:[a,b]`, `knees:[a,b]` | walking: `const r=Math.sin(t*10)*.6; legs:[r,-r]` |
| `lean`, `sway`, `head:[nod,turn,tilt]` | body and head |
| `drop:1.52, legs:[-1.5,-1.5]` | sitting on the floor |
| `f` | face: `mouth` smile, grin, open, wobble, sad, flat; `by` brow height; `bt` brow worry (minus = cheeky); `look:[x,y]` -1..1; `lid` 1 open, 0 closed; `tear` 0..1; `talk:talk('hero')` |

`by:1.3` with `mouth:'open'` gives a shocked round mouth. `...cheer(t,i)` jumps with arms up.

## Motion, camera, effects
- `P(t,a,b)` smooth 0 to 1, `lp(x,y,k)` mix, `L3(p,q,k)` mix positions, `grow(t,start,length,from,to)` springy size change.
- `view([camera],[target],fov)`. Wide: camera z 12 to 18. Close-up: 7 to 9 away, at head height (about 4.6 × size). Captions sit in the lower third, so keep faces in the upper half.
- `light(x,y,z,radius)` aims the sun at the actors: call it in every shot, with a radius that covers them.
- `shake(t,start,.3)` after `view`. `burst(t,start,x,y,z,{life,v,up,g,n,w,sz,c:[colors]})` for confetti or dust, one per shot. `showHearts(t,start,x,y,z)`. `say('Not me!',x,y,z,(t-start)/.4)` speech bubble.

## Places and props
- `show(A)` picks the visible location; add prop groups you want: they stay visible unless you set `.visible=false`.
- `space` also needs `sky('#5a4bff','#a06bff','#ffb0ea','#c79bff')`; call `sky()` to return to blue.
- Props are boxes: `const coin=grp(S);box(coin,1,1,.2,'#ffd021');` then move `coin.position` in `scene`. Create them once, outside `scene`.
- New location: copy a function in `sets.js`. Use `ground`, `box`, `bld`, `tree`, `cloud`, and keep x -4..4, z -2..6 clear.

## Sound
`sound()` returns `moods` ([start, `playful` / `tense` / `tender` / `warm`]) and `sfx` ([name, time, volume]): `grow`, `shrink`, `thump`, `debris`, `cheer`, `whoosh`, `sparkle`, `pop`. The music drops under the voice by itself.
