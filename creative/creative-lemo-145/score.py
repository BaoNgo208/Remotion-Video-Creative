"""Compose the separate instrumental and mechanism layers from the shot clock."""
from pathlib import Path
import wave
import json
import numpy as np

job = Path(__file__).resolve().parent
public = job.parents[1] / "public" / job.name
plan = json.loads((job / "visual-plan.json").read_text(encoding="utf-8"))
with wave.open(str(public / "narration.wav")) as voice:
    sr = voice.getframerate()
    n = voice.getnframes()
    speech = np.frombuffer(voice.readframes(n), "<i2").astype(float)/32768
fps = plan["fps"]
music = np.zeros(n)
fx = np.zeros(n)
rng = np.random.default_rng(145)
tau = 2*np.pi

def add(dst, frame, audio):
    i = round(sr*frame/fps)
    size = min(n-i,len(audio))
    if size > 0:
        dst[i:i+size] += audio[:size]

def time(seconds):
    return np.arange(round(sr*seconds))/sr

def string(frame, key, vel, length=1.6, bow=False):
    t = time(length)
    hz = 440*2**((key-69)/12)
    phase = tau*hz*t
    if bow:
        phase += .19*np.sin(tau*4.8*t)
        env = np.minimum(1,t/.36)*np.minimum(1,(length-t)/.54)
        wavelet = np.sin(phase)+.28*np.sin(phase*2.003)+.13*np.sin(phase*3.002)
    else:
        env = (1-np.exp(-t*390))*np.exp(-5.1*t/length)*np.minimum(1,(length-t)/.08)
        wavelet = sum(w*np.sin(phase*i*(1+.00012*i*i))*np.exp(-t*(i-1)*3)
                      for i,w in enumerate([1,.54,.18,.21,.08,.04],1))
        wavelet += .063*rng.standard_normal(t.size)*np.exp(-t*55)
    add(music,frame,vel*env*wavelet)

def wood(frame, key):
    t = time(.16)
    a = np.exp(-t*46)*np.sin(tau*key*t)+.44*np.exp(-t*80)*np.sin(tau*key*2.62*t)
    add(music, frame, .145*a)

# A rising sixth folds back into a close pair of plucks. Answer it an
# octave down, leaving space at the locked tooth and the two releases.
harmony = [(50,57,62,65,69,76),(46,53,62,65,70,74),
           (48,55,60,64,67,74),(45,52,61,64,69,76),
           (43,50,58,62,65,69),(48,55,60,64,67,72),
           (41,48,57,60,65,72),(45,52,57,62,64,69)]
for bar, base in enumerate(range(0,2320,80)):
    if 1000 <= base < 1120:
        continue
    chord = harmony[(bar+(2 if bar>=14 else 0))%8]
    soft = 1120<=base<1840
    if soft or bar%4==3:
        string(base,chord[2],.155,3.08,True)
        string(base+34,chord[3],.092,1.97,True)
    string(base,chord[0],.43,2.17)
    pattern=[(0,2),(20,4),(30,3),(55,1),(70,3)]
    if bar%2: pattern=[(5,5),(20,4),(40,2),(60,3)]
    if soft: pattern=[(15,4),(55,2)]
    if 1840<=base<2160: pattern += [(10,1),(50,5)]
    for beat, degree in pattern:
        if 1015<base+beat<1120 or 1640<base+beat<1687: continue
        string(base+beat,chord[degree],.24 if degree>3 else .31,1.55)
    if 315<base<990 or 1830<=base<2260:
        for j in (10,40,70): wood(base+j,540 if j==40 else 765)
string(2305,62,.22,6.72,True)

def click(frame, tone=1, amp=.65):
    for delay,hz,w in [(0,2100,.47),(.005,3230,.69),(.014,1450,.4)]:
        t = time(.07)
        tip = np.sin(tau*hz*t*tone)+.46*np.sin(tau*hz*1.71*t*tone)
        tip += .28*rng.standard_normal(len(t))
        add(fx,frame+delay*fps,amp*w*tip*np.exp(-t*142))

for a,b in [(0,158),(284,367),(2241,2327)]:
    for j,k in enumerate(range(a,b,5)): click(k,1-.18*(j%2),.36)
for k in [180,220,262,1676,1797]:
    click(k,.85,.8)
for k in range(1858,2241,21):
    click(k,.87 if k%2 else 1,.69)
for j,k in enumerate(plan["count_frames"]):
    click(k,.8 if j%2 else 1,.93)
for start in (370,401,435,466):
    for j in range(6): click(start+j*3.2,.58+.042*j,.5)
for j,k in enumerate([687,707,728]):
    string(k, [57,62,69][j],.45)
for k in range(757,846,3):
    click(k,.6+(k-757)*.006,.19)

def air(start, duration, amp, low):
    t=time(duration)
    noise=rng.standard_normal(t.size)
    noise=np.convolve(noise,np.ones(low)/np.sqrt(low),'same')
    add(fx,start,amp*noise*np.sin(np.pi*t/duration)**2)

for k in [314,493,755,1268,2250]: air(k,.84,.055,24)
for k in [0,2241]:
    t=time(5.3 if k==0 else 2.82)
    env=np.minimum(t*6,1)*np.exp(-.56*t)*np.minimum(1,(t[-1]-t)*6)
    noise=np.convolve(rng.standard_normal(t.size),np.ones(125)/11.2,'same')
    add(fx,k,.116*env*(noise+.53*np.sin(tau*(91*t-2*t*t))+.39*np.sin(tau*146*t)))
air(2250,1.9,.067,9)

# Leave headroom for unaltered speech. Attenuate the beds together.
timeline=np.arange(n)/sr
fades=np.minimum(1,timeline/.21)*np.clip((n/sr-timeline)/.49,0,1)
music=np.tanh(music*1.55)*fades
fx=np.tanh(fx*1.38)*fades
bound=.15*np.abs(music)+.2*np.abs(fx)
room=np.minimum(1,(.978-np.abs(speech))/(bound+1e-8))
hop=sr//20
peaks=np.minimum.reduceat(room,np.arange(0,n,hop))
minima=np.minimum(np.minimum(peaks,np.r_[1,peaks[:-1]]),np.r_[peaks[1:],1])
safety=np.interp(np.arange(n),np.arange(0,n,hop),minima)
for file, samples in [('escale.wav',music),('contacts.wav',fx)]:
    with wave.open(str(public/file),'wb') as dest:
        dest.setparams((1,2,sr,n,'NONE','NONE'))
        dest.writeframes(np.asarray(samples*safety*32765,dtype='<i2').tobytes())
