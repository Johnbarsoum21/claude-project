"""Makes audio.wav: original music that follows the story moods, sound effects, and the voice (or cartoon talking sounds)."""
import json,os
import numpy as np
from scipy.signal import butter,sosfilt
from scipy.io import wavfile
os.chdir(os.path.dirname(os.path.abspath(__file__)));TM=json.load(open('timing.json'));INFO=json.load(open('info.json'));DUR=TM['duration']
sr=48000;N=int(sr*DUR);mus=np.zeros(N);fx=np.zeros(N);rg=np.random.default_rng(3)
def add(b,x,t,g=1):
    i=max(0,int(t*sr));x=x[:max(0,N-i)];b[i:i+len(x)]+=x*g
T=lambda d:np.arange(int(d*sr))/sr
hz=lambda m:440*2**((m-69)/12)
def pluck(m,d=.5):
    t=T(d);f=hz(m);return (np.sin(2*np.pi*f*t)+.45*np.sin(4*np.pi*f*t)*np.exp(-t*9)+.2*np.sin(8*np.pi*f*t)*np.exp(-t*22))*np.exp(-t*7)*np.minimum(1,t*400)
def pad(m,d):
    t=T(d);f=hz(m);e=np.minimum(1,t/.25)*np.minimum(1,(d-t)/.35);return sum(np.sin(2*np.pi*f*k*t)/k**2 for k in(1,1.003,2,3))*e
def bass(m,d=.32):t=T(d);return np.tanh(1.6*np.sin(2*np.pi*hz(m)*t))*np.exp(-t*5)*np.minimum(1,t*200)
def sweep(a,b,d,vib=0):
    t=T(d);f=a*(b/a)**(t/d)+vib*np.sin(2*np.pi*9*t);p=2*np.pi*np.cumsum(f)/sr;return (np.sin(p)+.3*np.sin(2*p))*np.minimum(1,t*60)*np.minimum(1,(d-t)*20)
def noise(d,lo,hi):return sosfilt(butter(2,[lo,hi],'band',fs=sr,output='sos'),rg.standard_normal(int(d*sr)))
kick=lambda:np.sin(2*np.pi*(50*T(.22)+45*(1-np.exp(-T(.22)*30))/30*1.8))*np.exp(-T(.22)*14)
# ---- music: each mood runs until the next one starts
moods=[(float(t),m) for t,m in INFO.get('moods') or [[0,'playful']]]+[(DUR,None)]
CH=[(60,64,67),(67,71,74),(69,72,76),(65,69,72)]
def playful(a,b):
    q=0
    while a+q*.5<b-.05:
        t=a+q*.5;c=CH[(q//4)%4];add(mus,kick(),t,.38) if q%2==0 else add(mus,noise(.09,1500,7000)*np.exp(-T(.09)*40),t,.35)
        add(mus,bass(c[0]-24),t,.3)
        for k,n in enumerate((c[0]+12,c[2]) if q%2==0 else (c[1]+12,c[2]+12)):add(mus,pluck(n),t+k*.25,.24)
        q+=1
def tense(a,b):
    for n in(57,60,63):add(mus,pad(n,max(.6,b-a)),a,.05)
    for k in range(int((b-a)/.25)):add(mus,pluck(57 if k%2 else 45,.25),a+k*.25,.12)
def tender(a,b):
    q=0
    while a+q*1.8<b-.3:
        t=a+q*1.8;c=((57,60,64),(53,57,60),(60,64,67),(55,59,62))[q%4]
        for n in c:add(mus,pad(n,2),t,.06)
        for k in range(4):add(mus,pluck(c[k%3]+12,.9),t+k*.45,.16)
        q+=1
def warm(a,b):
    q=0
    while a+q*.75<b-.4:
        c=((65,69,72),(67,71,74),(60,64,67))[min(q,2)] if q<3 else ((69,72,76),(65,69,72),(60,64,67))[q%3];t=a+q*.75
        for n in c:add(mus,pad(n,1),t,.07)
        for k,n in enumerate((c[0],c[1],c[2],c[0]+12)):add(mus,pluck(n+12,1),t+k*.1875,.22)
        add(mus,bass(c[0]-24,.7),t,.26);q+=1
for (a,m),(b,_) in zip(moods,moods[1:]):{'playful':playful,'tense':tense,'tender':tender,'warm':warm}[m](a,b)
# ---- sound effects
def play(k,t,g=1):
    if k=='grow':add(fx,sweep(220,800,.45,8),t,.2*g);add(fx,pluck(84,.5),t+.45,.25*g)
    elif k=='shrink':add(fx,sweep(900,230,.5,10),t,.2*g)
    elif k=='thump':add(fx,sweep(130,38,.35)*np.exp(-T(.35)*9),t,.75*g);add(fx,noise(.2,150,1500)*np.exp(-T(.2)*22),t,.5*g)
    elif k=='debris':add(fx,noise(1,2500,8000)*np.exp(-T(1)*4),t,.2*g)
    elif k=='cheer':x=T(2.2);add(fx,noise(2.2,500,2600)*np.minimum(1,x*4)*np.minimum(1,(2.2-x)*1.2)*(1+.4*np.sin(2*np.pi*7*x)),t,.2*g)
    elif k=='whoosh':add(fx,noise(.22,700,4000)*np.sin(np.pi*T(.22)/.22)**2,t-.11,.15*g)
    elif k=='sparkle':[add(fx,pluck(n,.8),t+i*.07,.13*g) for i,n in enumerate((84,88,91,96,100))]
    elif k=='pop':add(fx,sweep(300,900,.09),t,.3*g)
    else:raise SystemExit('unknown sound effect: '+k)
for e in INFO.get('sfx') or []:play(*e)
# ---- voice
vo=np.zeros(N)
if os.path.exists('track.wav'):
    q,v=wavfile.read('track.wav');v=v.astype(float)/max(1,np.abs(v).max());k0=int(.1*sr);v=v[:N-k0];vo[k0:k0+len(v)]=v
elif TM.get('voice')!='silent':   # cartoon talking sounds, one pitch per speaker
    keys=[];n=0
    for l in TM['lines']:
        w=l.get('mouth','narrator');keys+=[w] if w not in keys else [];f=[230,300,180,390,260,340][keys.index(w)%6]
        for word,a,b in l['words']:
            for j in range(max(1,len(word)//4)):
                d=.12;t=T(d);ff=f*(1+.12*np.sin(n*2.3));p=2*np.pi*np.cumsum(ff*(1+.06*np.sin(np.pi*t/d)))/sr
                x=sum(np.sin(k*p)*np.exp(-((k*ff-700-250*np.sin(n*1.7))/600)**2)+np.sin(k*p)*.25/k for k in range(1,14));add(vo,x*np.sin(np.pi*t/d)**.6,a+j*.1,.2);n+=1
# keep the voice level and clearly above the music
lp=lambda x,f:sosfilt(butter(1,f,fs=sr,output='sos'),x)
rms=np.sqrt(np.clip(lp(vo**2,3),0,None));gain=lp(np.where(rms>.012,(.16/np.maximum(rms,.03))**.6,1.0),5);vo=np.tanh(vo*np.clip(gain,.5,2.8)*1.35)
env=np.clip(np.sqrt(np.clip(lp(vo**2,2.5),0,None))/.12,0,1);look=int(.08*sr);env=np.concatenate([env[look:],np.zeros(look)])
x=np.tanh((mus*.42*(1-.62*env)+fx*.62*(1-.45*env)+vo*1.25)*1.05)
x[-int(.25*sr):]*=np.linspace(1,0,int(.25*sr));x*=.85/np.abs(x).max();wavfile.write('audio.wav',sr,(np.stack([x,x],1)*32767).astype(np.int16))
