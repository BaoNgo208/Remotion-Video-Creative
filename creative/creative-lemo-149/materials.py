"""Rebuild the two original materials locally. No samples or online services."""
from pathlib import Path
import json, struct, zlib, wave
import numpy as np

HERE = Path(__file__).resolve().parent
OUT = HERE.parents[1] / 'public' / 'creative-lemo-149'
meta = json.loads((OUT/'narration.json').read_text('utf8'))
fps = meta['fps']
rng = np.random.default_rng(149)

def paper():
    # Continuous warped growth rings, uninked flecks, hemp fibres and rubbing arcs.
    h,w = 1280,720
    y,x = np.mgrid[:h,:w]
    def cloud(sx,sy):
        a = rng.normal(size=(h//sy+2,w//sx+2))
        def ease(t):
            return t*t*(3-2*t)
        u,v = ease(x%sx/sx),ease(y%sy/sy)
        i,j = y//sy,x//sx
        return (a[i,j]*(1-u)+a[i,j+1]*u)*(1-v)+(a[i+1,j]*(1-u)+a[i+1,j+1]*u)*v
    grain = (y+19*cloud(195,154)+3*cloud(73,59)+.8*cloud(43,13))*.49
    ink = 5*cloud(95,79)+4*cloud(4,5)+rng.normal(0,10,(h,w))
    ink += 6*np.sin(grain)+4*np.cos(grain*2.7)+2*cloud(51,2)
    ink += (rng.random((h,w))<.025)*rng.uniform(5,80,(h,w))
    for _ in range(54):
        a,b = rng.integers(0,w),rng.integers(0,h)
        i,j = slice(max(b-126,0),b+127),slice(max(a-126,0),a+127)
        r = np.hypot(x[i,j]-a,y[i,j]-b)
        ink[i,j] += np.sin(r*.71)*np.exp(-((r-76)/26)**2)*4
    for _ in range(4300):
        a,b = rng.uniform([0,0],[w,h])
        u = np.arange(rng.integers(8,46))
        th = rng.uniform(-1.2,1.2)
        i = (b+u*np.sin(th)+np.sin(u/10)).astype(int)%h
        j = (a+u*np.cos(th)).astype(int)%w
        ink[i,j] += rng.uniform(-24,38)*np.sin(np.pi*u/len(u))
    ink -= 15*np.maximum(0,1-np.minimum.reduce([x,y,w-x,h-y])/44)
    rgba = np.zeros((h,w,4),np.uint8)
    rgba[:,:,:3] = np.where((ink>0)[:,:,None],[255,238,191],[52,29,14])
    rgba[:,:,3] = np.clip(abs(ink)*1.32,0,92)
    def chunk(t,d):
        return struct.pack('>I',len(d))+t+d+struct.pack('>I',zlib.crc32(t+d))
    (OUT/'washi.png').write_bytes(b'\x89PNG\r\n\x1a\n'+chunk(b'IHDR',struct.pack('>IIBBBBB',w,h,8,6,0,0,0))+chunk(b'IDAT',zlib.compress(b''.join(b'\0'+row.tobytes() for row in rgba),8))+chunk(b'IEND',b''))

def score():
    sr = 32000
    sound = np.zeros(round(meta['duration_frames']*sr/fps))
    tau = 2*np.pi
    def time(d):
        return np.arange(round(d*sr))/sr
    def add(frame,s):
        a = round(frame*sr/fps)
        sound[a:a+len(s)] += s[:len(sound)-a]
    def string(f,p,v,koto=False):
        # Stretched partials with a bridge buzz on the short plectrum notes.
        hz = 440*2**((p-69)/12)
        t = time(3.75 if koto else 1.53)
        phase = tau*hz*(t+.00052*(1-np.exp(-58*t))+.000085*np.sin(t*30)*np.minimum(1,2*t))
        decay = .88 if koto else 2.73
        s = np.zeros_like(t)
        for n in range(1,14):
            partial = np.sin(phase*n*(1+.000076*n*n)+.19*n)
            s += partial*np.sin(n*.79)*np.exp(-(decay+.63*(n-1))*t)/n**.96
        if not koto:
            s += .19*np.tanh(7*np.sin(phase)*np.exp(-4*t))*np.exp(-4*t)
        s += rng.normal(0,.15,len(t))*np.exp(-130*t)
        add(f,v*s*np.minimum(1,t*700)*np.minimum(1,(t[-1]-t)*20))
    def tap(f,hz,v,d=.1):
        t = time(d)
        phase = tau*hz*(t+.0017*(1-np.exp(-t*98)))
        s = np.sin(phase)+.48*np.sin(phase*1.53)+.25*np.sin(phase*2.75)+rng.normal(0,.13,len(t))
        add(f,v*s*np.exp(-7*t/d)*np.minimum(1,1000*t))
    # D, E-flat, G, A, B-flat. Opening call, travelling phrases, then a broken answer.
    phrases = [
      (2,9,[62,69,70,69,65+2,None,62,None,57]),
      (94,16,[55,None,62,63,67,69,None,62]),
      (224,18,[50,57,None,65+2,63,62]),
      (341,13,[57,62,69,None,67,63,62,57,55,57,62,67,69]),
      (531,18,[50,None,57,62,None,67,69,None]),
      (676,13,[55,None,62,63,62,None,57,55]),
      (781,13,[50,57,62,69,67,63,62,57,55,None,57,62,63,67]),
      (965,11,[57,62,67,62,69,70,69,67,63,62,57,62]),
      (1105,8,[50,57,62,63,67,69,70,69,62]),
      (1269,20,[62,None,63,None,57,55]),
      (1391,17,[50,57,None,62,63,62]),
      (1495,14,[55,62,67,69,None,62,57,50]),
      (1612,12,[50,None,57,62,67,None,57,62,69,70,69,67,62])]
    for start,step,notes in phrases:
        for i,p in enumerate(notes):
            f=start+step*i
            if p is None: continue
            string(f,p,.34 if i%4 else .46,start in [94,224,531,1269,1391])
            if i%4==0 and start not in [2,1269,1391]:
                string(f+1,50 if i%8==0 else 55,.23,True)
    for f in list(range(403,530,25))+list(range(781,1104,22))+[1105,1123,1139,1152,1162,1170,1614,1662,1698,1722,1752]:
        tap(f,108,.28,.46)
    for f,p in [(1790,50),(1812,57),(1825,62),(1854,69),(1889,70),(1914,69),(1930,55),(1950,67),(1980,62),(1994,57),(2017,62),(2040,69),(2070,63),(2089,62),(2124,57),(2162,50),(2175,57),(2191,62),(2200,69),(2219,67),(2248,55),(2275,62),(2304,63),(2336,57),(2365,50),(2388,62),(2421,69),(2455,70),(2471,69),(2491,62)]:
        string(f,p,.31 if p>60 else .4,True)
    for f in [40,47,54,61,1281,1514,1578,1752,1769,2218]:
        tap(f,680 if f!=1514 else 128,.48 if f==1752 else .3,.17)
    for f in [895,899,906,1323,1341,1345,1465]:
        tap(f,1450,.14,.064)
    for start,n in [(2031,5),(2111,2),(2290,2)]:
        for k in range(n):
            tap(start+4*k,1560+56*k,.19,.23)
    for delay,amount in [(.072,.12),(.113,.09),(.186,.07)]:
        a = round(delay*sr)
        sound[a:] += amount*sound[:-a]
    # Reserve a breath at the missing bale and leave the voice untouched.
    frames = time(len(sound)/sr)*fps
    env = np.interp(frames,[0,3,1176,1183,1264,1270,2486,2528],[0,1,1,0,0,1,.84,0])
    with wave.open(str(OUT/'narration.wav'),'rb') as voice:
        x = np.frombuffer(voice.readframes(voice.getnframes()),dtype='<i2')/32768
        level = np.std(x.reshape(-1,800),axis=1)
    duck = np.convolve(np.minimum(level/.075,1),np.ones(10)/10,'same')
    env *= np.interp(frames,np.arange(len(duck)),1-.23*duck)
    data = .91*np.tanh(1.92*sound)*env
    with wave.open(str(OUT/'two-ledgers.wav'),'wb') as out:
        out.setparams((1,2,sr,0,'NONE','NONE'))
        out.writeframes(np.round(data*32767).astype('<i2').tobytes())

if __name__=='__main__':
    paper()
    score()
