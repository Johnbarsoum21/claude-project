"""Works out when every word is spoken. Reads script.json, and voice.mp3 / voice.wav / voice.m4a if one is here. Writes timing.json.
With a voice: words are matched to the sound (or taken from words.json: [["word",start,end],...] if the voice tool gave exact times).
Without one: words get a natural reading speed, and audio.py plays cartoon talking sounds."""
import json,os,re,subprocess,glob
import numpy as np
from scipy.io import wavfile
os.chdir(os.path.dirname(os.path.abspath(__file__)))
S=json.load(open('script.json'));lines=S['lines'];LEAD=.1
W=[(i,w) for i,l in enumerate(lines) for w in l['text'].split()]
if len({l['id'] for l in lines})<len(lines):raise SystemExit('every line needs its own id')
weight=lambda w:1.6+len(re.sub(r'\W','',w))
src=next((f for e in('mp3','wav','m4a','ogg') for f in glob.glob('voice.'+e)),None)
if os.path.exists('track.wav'):os.remove('track.wav')
if src:
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',src,'-ac','1','-ar','48000','-c:a','pcm_s16le','track.wav'],check=True)
    sr,v=wavfile.read('track.wav');v=v/32768;end=len(v)/sr+LEAD
    if os.path.exists('words.json'):
        X=json.load(open('words.json'))
        if len(X)!=len(W):raise SystemExit(f'words.json has {len(X)} words, script.json has {len(W)}')
        T=[(a+LEAD,b+LEAD) for _,a,b in X]
    else:
        h=480;r=np.array([np.sqrt(np.mean(v[i:i+h]**2)) for i in range(0,len(v)-h,h)]);on=r>max(.004,.09*np.percentile(r,95))
        seg=[];s=None;last=0
        for i,o in enumerate(list(on)+[False]*30):
            if o:s=i if s is None else s;last=i
            elif s is not None and i-last>14:seg.append((s/100,(last+1)/100));s=None
        seg=[q for q in seg if q[1]-q[0]>.08]
        # phrases = text between punctuation; match them to sound segments in order with the least length error
        ph=[];cur=[]
        for k,(i,w) in enumerate(W):
            cur.append(k)
            if re.search(r'[.,!?;:…]["\']?$',w) or k+1==len(W) or W[k+1][0]!=i:ph.append(cur);cur=[]
        total=sum(b-a for a,b in seg);unit=total/sum(weight(w) for _,w in W)
        plen=[unit*sum(weight(W[k][1]) for k in p) for p in ph];n,m=len(ph),len(seg);INF=1e9
        D=np.full((n+1,m+1),INF);D[0,0]=0;B={}
        spoken=lambda a,b:sum(q[1]-q[0] for q in seg[a:b])
        for i in range(n+1):
            for j in range(m+1):
                if D[i,j]>=INF:continue
                for pi in range(1,4):
                    for sj in range(1,6):
                        if i+pi<=n and j+sj<=m:
                            L=sum(plen[i:i+pi]);c=D[i,j]+(L-spoken(j,j+sj))**2/L+.05*(pi-1)+sum(max(0,seg[q+1][0]-seg[q][1]-.18)*.8 for q in range(j,j+sj-1))
                            if c<D[i+pi,j+sj]:D[i+pi,j+sj]=c;B[i+pi,j+sj]=(i,j)
        T=[None]*len(W)
        blocks=[]
        if D[n,m]<INF:
            i,j=n,m
            while i:a,b=B[i,j];blocks.append((sum(ph[a:i],[]),seg[b:j]));i,j=a,b
        else:blocks=[(list(range(len(W))),seg)]
        for ks,sg in blocks:
            tot=sum(b-a for a,b in sg);ww=[weight(W[k][1]) for k in ks];c=0
            def at(x,lo):
                for a,b in sg:
                    if x<b-a or (lo and x<=b-a):return a+x
                    x-=b-a
                return sg[-1][1]
            for k,q in zip(ks,ww):T[k]=(at(c/sum(ww)*tot,False)+LEAD,at((c+q)/sum(ww)*tot,True)+LEAD);c+=q
else:
    t=.12;T=[]
    for k,(i,w) in enumerate(W):
        d=.035*weight(w)+.05;T.append((t,t+d));t+=d+.05
        if re.search(r'[.!?…]["\']?$',w):t+=.42
        elif re.search(r'[,;:]$',w):t+=.18
    end=T[-1][1]
dur=S.get('duration') or max(round(end+1.3,1),30 if 26<end<29.8 else 0)
for i,l in enumerate(lines):l['words']=[[w,round(T[k][0],3),round(T[k][1],3)] for k,(q,w) in enumerate(W) if q==i]
json.dump({'duration':dur,'voice':S.get('voice'),'lines':lines},open('timing.json','w'),indent=1)
print(f'{len(W)} words, voice: {src or S.get("voice")}, video length {dur}s');[print(f"  {l['words'][0][1]:6.2f}  {l['id']:10} {l['text']}") for l in lines]
