"""Draws the page frame by frame. Called by make.sh."""
import sys,base64,functools,threading,http.server,subprocess,os,json,math
from concurrent.futures import ProcessPoolExecutor
from playwright.sync_api import sync_playwright
HERE=os.path.dirname(os.path.abspath(__file__));FPS=30
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a):pass
def page(p,w):
    s=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Q,directory=HERE));threading.Thread(target=s.serve_forever,daemon=True).start()
    b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium',args=['--headless','--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    g=b.new_page();err=[];g.on('pageerror',lambda e:err.append(str(e)));g.goto(f'http://127.0.0.1:{s.server_port}/index.html?w={w}');g.evaluate('boot')
    if err or not g.evaluate('!!window.kitReady'):sys.exit('episode.js failed: '+'; '.join(err or ['run() was not called']))
    return g
def frame(g,t):return base64.b64decode(g.evaluate('t=>frame(t)',t).split(',')[1])
def part(a):
    n,i0,i1=a;out=os.path.join(HERE,f'part{n}.mp4');tmp=os.path.join(HERE,f'tmp{n}.mp4')
    with sync_playwright() as p:
        g=page(p,1080)
        f=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-r',str(FPS),'-i','-','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-c:v','libx264','-preset','veryfast','-crf','18','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',tmp],stdin=subprocess.PIPE)
        for i in range(i0,i1):f.stdin.write(frame(g,i/FPS))
        f.stdin.close()
        if f.wait():raise SystemExit('ffmpeg failed')
    os.replace(tmp,out)
if __name__=='__main__':
    os.chdir(HERE)
    with sync_playwright() as p:
        g=page(p,540);info=g.evaluate('info()');json.dump(info,open('info.json','w'))
        if sys.argv[1]=='stills':
            os.makedirs('stills',exist_ok=True)
            for f in os.listdir('stills'):os.remove('stills/'+f)
            ts=[float(x) for x in sys.argv[2:]] or [info['duration']*(i+.5)/12 for i in range(12)]
            for k,t in enumerate(ts):open(f'stills/{k:03d}.jpg','wb').write(frame(g,t))
    if sys.argv[1]=='stills':
        c=min(6,len(ts));subprocess.run(['ffmpeg','-y','-loglevel','error','-i','stills/%03d.jpg','-vf',f'scale=320:-1,tile={c}x{math.ceil(len(ts)/c)}:padding=6','-frames:v','1','stills.jpg'],check=True);print('stills.jpg')
    else:
        n=math.ceil(info['duration']*FPS);w=max(1,min(4,(os.cpu_count() or 2)));cut=[round(n*i/w) for i in range(w+1)]
        with ProcessPoolExecutor(w) as ex:list(ex.map(part,[(i,cut[i],cut[i+1]) for i in range(w)]))
        open('parts.txt','w').write(''.join(f'file part{i}.mp4\n' for i in range(w)))
