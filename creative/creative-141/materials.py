"""Original paper grain and score for Sân chơi trên mái nhà."""
from pathlib import Path
import json
import struct
import wave
import zlib
import numpy as np

out = Path(__file__).resolve().parents[2] / 'public' / 'creative-141'
rng = np.random.default_rng(141)
meta = json.loads((out/'narration.json').read_text(encoding='utf8'))
rate = 24000
n = round(meta['duration_seconds'] * rate)
mix = np.zeros(n)
tau = np.pi*2

def add(at, signal):
    k = round(rate*at)
    if k < n:
        mix[k:k+len(signal)] += signal[:n-k]

def pluck(at, key, velocity=1, length=1.9):
    t = np.arange(int(length*rate))/rate
    phase = tau*440*2**((key-69)/12)*(t+.000065*(1-np.exp(-95*t)))
    tone = sum(v*np.sin(phase*r)*np.exp(-d*t) for r,v,d in [
        (1, .75, 2.35), (1.0025, .31, 3), (2.001, .45, 4.7),
        (3.003, .29, 6), (5.007, .2, 14), (6.02, .1, 22)])
    add(at, velocity*tone*np.minimum(1,t*340)*np.clip((length-t)*5,0,1))

def bow(at, key, dur, amp):
    t = np.arange(int(rate*dur))/rate
    phase = tau*440*2**((key-69)/12)*t+.055*np.sin(tau*4.8*t)
    env = np.sin(np.pi*t/dur)**.73
    add(at, amp*env*(np.sin(phase)+.36*np.sin(phase*2.002)+.18*np.sin(phase*3.006)+.12*np.sin(phase*4.01)))

def tap(at,level,brush=False):
    t = np.arange(7000)/rate
    hiss = rng.standard_normal(len(t))
    if brush:
        s = np.diff(hiss,prepend=0)*np.exp(-17*t)*np.minimum(1,t*29)
    else:
        s = 1.5*np.sin(tau*(108*t-.24*np.exp(-54*t)))*np.exp(-24*t)+hiss*.7*np.exp(-75*t)
    add(at,level*s)

# A rising fourth and two falling notes. Changing bass and spacing follow the climb.
for k,at in enumerate([.14,1.03,2.65,3.24,3.81,4.35,4.88,5.36,5.85,6.31,6.76,7.2,7.64,8.06]):
    tap(at,.24 if k%2 else .31)
motifs = [
    [(0,62),(.75,67),(1.5,69),(2,67),(3,64)],
    [(0,62),(1,59),(1.5,62),(2.7,57)],
    [(.5,69),(1,71),(1.5,74),(2.5,71),(3,69)],
    [(0,67),(1.5,64),(2,62),(3.5,59)],
    [(0,59),(.5,62),(1.5,64),(3,67)],
    [(0,69),(.5,67),(1,64),(2.5,62)],
    [(0,64),(1.5,59),(2.5,57)],
    [(.5,62),(1,64),(2,67),(2.75,69),(3,74)]]
# Start, end, bass notes, melodic cells, intensity, brush.
for left,right,bass,cells,level,pulse in [
    (.3,8.75,[38,35,33],[0,1,7],.67,0),
    (8.75,18.35,[43,38,40,45],[2,0,4,5],.94,.095),
    (18.35,31.4,[35,43,40,33,38],[3,1,4,5,0],.77,.085),
    (31.4,41,[43,40,35,33],[2,5,3,6],.77,.072),
    (41,54.62,[35,38,40,33,35],[1,4,6,1,3],.66,.04),
    (54.62,61.18,[33,35],[6,1],.58,0),
    (61.18,73.22,[38,43,35,40,45],[0,4,1,7,5],.81,.085),
    (73.22,81.72,[40,35,33],[6,3,1],.68,.045),
    (81.72,92.56,[38,43,40,35],[1,2,5,3],.57,.025),
    (100.5,107.27,[35,38],[6,4],.54,0),
    (107.27,115.56,[43,45,38],[0,7,2],.83,.048),
    (115.56,123.15,[43,38],[3,0],.64,0)]:
    bar = (right-left)/len(bass)
    for j,(root,cell) in enumerate(zip(bass,cells)):
        start = left+bar*j
        bow(start,root,bar+.42,.33*level)
        bow(start+.06,root+19,bar+.29,.14*level)
        pluck(start,root+12,.32*level)
        for idx,(beat,note) in enumerate(motifs[cell]):
            if pulse==0 and idx%2 and left>90: continue
            pluck(start+beat*bar/4,note,level*(.55 if idx==0 else rng.uniform(.31,.48)))
        if pulse:
            tap(start,pulse*1.75)
            tap(start+bar*.365,pulse*.7,True)
            tap(start+bar*.52,pulse)
            tap(start+bar*.75,pulse,True)
for start,key,dur in [(93.35,35,4.6),(95.7,42,4.4),(97,36,4.5)]:
    bow(start,key,dur,.195)
for at in [83.99,84.79]:
    t=np.arange(7200)/rate
    add(at,.32*np.exp(-21*t)*np.sin(tau*(604*t+790*t*t)))
pluck(86.06,85,.19)
pluck(86.09,92,.11)
pluck(122.86,62,.33)
dry=mix.copy()
for delay,gain in [(.067,.13),(.129,.093),(.223,.077),(.351,.046),(.478,.024)]:
    offset=int(rate*delay)
    mix[offset:]+=dry[:-offset]*gain
t=np.arange(n)/rate
mix=np.tanh(mix*1.28)*np.clip(t*12,0,1)*np.clip((n/rate-t)/1.43,0,1)
with wave.open(str(out/'khoang-troi.wav'),'wb') as wf:
    wf.setparams((1,2,rate,n,'NONE',''))
    wf.writeframes((mix*31100).astype('<i2').tobytes())

# Seamless tonal layers of compressed paper fibres, rendered once.
w,h=720,1280
noise=rng.normal(0,23,(h,w))
for scale,amp in [(2,10),(5,7),(18,6),(70,9),(185,7)]:
    x,y=np.arange(w)/scale,np.arange(h)/scale
    a=rng.normal(0,amp,(int(y[-1])+2,int(x[-1])+2))
    b=np.array([np.interp(x,np.arange(len(row)),row) for row in a])
    noise+=np.array([np.interp(y,np.arange(len(col)),col) for col in b.T]).T
for _ in range(8500):
    x,y=rng.integers(w),rng.integers(h)
    noise[y,x:x+rng.integers(2,10)] +=rng.normal(0,46)
def chunk(k,b):
    return struct.pack('>I',len(b))+k+b+struct.pack('>I',zlib.crc32(k+b))
data=b''.join(bytes(1)+line.tobytes() for line in np.clip(noise+129,0,255).astype('u1'))
(out/'paper.png').write_bytes(bytes.fromhex('89504e470d0a1a0a')+chunk(b'IHDR',struct.pack('>IIBBBBB',w,h,8,0,0,0,0))+chunk(b'IDAT',zlib.compress(data))+chunk(b'IEND',b''))
