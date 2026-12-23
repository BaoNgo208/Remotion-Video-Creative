"""Original cold-press grain and 'Mưa trên đá', a small instrumental waltz."""
from pathlib import Path
import json, wave
import numpy as np
import zlib, struct

folder = Path(__file__).resolve().parents[2] / 'public' / 'creative-lemo-144'
meta = json.loads((folder / 'narration.json').read_text(encoding='utf8'))
rng = np.random.default_rng(144)
def tooth(w, h):
    z=rng.normal(size=(h,w))
    if w==1080: return z
    rows=np.array([np.interp(np.linspace(0,w-1,1080),np.arange(w),r) for r in z])
    return np.array([np.interp(np.linspace(0,h-1,1920),np.arange(h),r) for r in rows.T]).T
v = 244 + 2.7*tooth(8,14)+2*tooth(40,81)+3*tooth(400,580)+5*tooth(1080,1920)
def chunk(k,b):
    return struct.pack('>I',len(b))+k+b+struct.pack('>I',zlib.crc32(k+b))
raw=b''.join(b'\0'+r.tobytes() for r in v.clip(0,255).astype('uint8'))
(folder/'grain.png').write_bytes(b'\x89PNG\r\n\x1a\n'+chunk(b'IHDR',struct.pack('>IIBBBBB',1080,1920,8,0,0,0,0))+chunk(b'IDAT',zlib.compress(raw))+chunk(b'IEND',b''))

rate = 24000
secs = meta['duration_seconds']
mix = np.zeros(round(secs*rate))
def play(at, dur, fn, amp):
    i = round(at*rate)
    y = mix[i:i+round(dur*rate)]
    if len(y):
        t = np.arange(len(y))/rate
        y += fn(t)*amp*np.minimum(1,t*800)*np.clip((dur-t)*22,0,1)

def sound(at, note, dur, amp, kind='wood'):
    def tone(t):
        phase = 2*np.pi*440*2**((note-69)/12)*t
        if kind=='reed':
            a = phase + .12*np.sin(31*t)*np.minimum(1,t*4)-1.5*(1-np.exp(-30*t))
            return (.87*np.sin(a)+.16*np.sin(a*2)+.075*np.sin(a*3)+.028*rng.standard_normal(len(t)))*np.minimum(1,t*9)*np.clip((dur-t)*4,0,1)
        if kind=='bass':
            return (np.sin(phase)+.44*np.sin(2*phase)+.14*np.sin(3*phase))*np.exp(-3.3*t)*(1-np.exp(-140*t))
        return (np.sin(phase)*np.exp(-5*t)+.38*np.sin(3.97*phase)*np.exp(-21*t)+.15*np.sin(6.2*phase)*np.exp(-48*t))
    play(at,dur,tone,amp)
def swish(at,dur,amp):
    play(at,dur,lambda t: np.convolve(rng.normal(size=len(t)),[.4,.29,-.15,-.12,-.1],mode='same')*np.sin(np.pi*t/dur)**2,amp)
# 3/4, 96 bpm. Pitched wood, breath, plucked bass. Thin out at the road.
chords = [(38,57,62,65),(34,53,57,62),(41,57,60,65),(36,55,60,64),
          (43,58,62,65),(38,57,60,65),(34,53,57,62),(33,52,57,61)]
beat=.625
for bar in range(46):
    s=bar*3*beat
    minor = 37<s<64
    r,a,b,c=chords[([0,4,6,7] if minor else [0,1,2,3,4,5,6,7])[bar%(4 if minor else 8)]]
    if bar>=43: r,a,b,c=chords[0]
    if 57.8<s<60: continue
    sound(s,r,1.6,.28,'bass')
    for j,p in enumerate([a,b,c]):
        sound(s+.033*j,p-12,1.54,.10,'bass')
    if s<80:
        for off,p in [(1,a),(1.08,b),(2,c),(2.65,b)]:
            if minor and off>1.1: continue
            sound(s+beat*off,p,.81,.102 if minor else .145)
        swish(s+beat-.08,.23,.038)
        if not minor: swish(s+beat*2,.19,.028)
    if bar in (0,4,10,16,34,38,42):
        for off,p,d in [(0.3,69,.68),(1,72,.52),(1.63,74,1.29),(3.2,77,.96),(4.27,72,1.45)]:
            sound(s+off*beat,p+(0 if bar!=34 else -5),d*beat,.14,'reed')
    if bar in (20,24,28,32,40):
        sound(s+.3,65,1.26,.1,'reed')
        sound(s+1.71,64,1.16,.085,'reed')

for i in range(14):
    sound(.14+i*.047,89+rng.integers(0,14),.055,.09)
for f in (39,455,1986,2146): swish((f-5)/30,.36,.13)
sound(899/30,81,.54,.31)
swish(899/30,.4,.14)
swish(31.42,3.25,.06)
for i in range(28):
    sound(31.6+rng.uniform(0,2.7),rng.integers(72,91),.16,.043)
for i in range(4): swish(56+i*.44,.17,.085)
swish(81.02,1.04,.18)
# Light room reflections; side-chain from supplied narration, which is read only.
for step,wet in [(1821,.13),(3627,.089),(5893,.069)]:
    mix[step:] += wet*mix[:-step]
with wave.open(str(folder/'narration.wav'),'rb') as f:
    voice = np.frombuffer(f.readframes(f.getnframes()),dtype='<i2')/32768.
levels = np.sqrt(np.mean(voice.reshape(-1,480)**2,axis=1))
env=np.convolve(np.clip(levels*9,0,1),np.ones(18)/18,mode='same')
t=np.arange(len(mix))/rate
mix *= (1-.24*np.interp(t,np.arange(len(env))*.02,env))*np.clip(t*5,0,1)*np.clip((secs-t)*.67,0,1)
mix *= np.clip((abs(t-59.26)-.51)*2.7,0,1)
with wave.open(str(folder/'mua-tren-da.wav'),'wb') as out:
    out.setparams((1,2,rate,0,'NONE',''))
    out.writeframes((29200*np.tanh(1.63*mix)).astype('<i2').tobytes())
