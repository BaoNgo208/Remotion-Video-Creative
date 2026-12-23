"""Original score 'Bốn cái cằm' and a small seamless print texture. Offline, 30 fps."""
import json
from pathlib import Path
import wave
import struct
import zlib
import numpy as np

here = Path(__file__).resolve().parent
dest = here.parents[1] / 'public' / 'creative-lemo-152'
info = json.loads((dest / 'narration.json').read_text(encoding='utf-8'))
rate = 24000
fps = info['fps']
per = rate // fps
total = per * info['duration_frames']
rng = np.random.default_rng(152)
band = np.zeros(total)
pi = np.pi
tau = 2*pi

def mix(frame, samples):
    start = int(round(frame * per))
    n = min(len(samples),total-start)
    if n > 0:
        band[start:start+n] += samples[:n]

def note(at, key, length, amp, part='vibes'):
    t = np.arange(int(length*per))/rate
    hz = 440*2**((key-69)/12)
    a = tau*hz*t
    if part == 'bass':
        a += .24*(1-np.exp(-25*t))
        s = (.83*np.sin(a)+.68*np.sin(2*a+.1)+.36*np.sin(3*a+.3)+
             np.exp(-10*t)*(.37*np.sin(4*a)+.22*np.sin(5*a)+.08*np.sin(8*a)))
        s = s*np.exp(-4*t)+.067*rng.standard_normal(len(t))*np.exp(-98*t)
    elif part == 'keys':
        s = np.sin(a+.87*np.sin(2*a)*np.exp(-10*t))+.2*np.sin(2*a)
        s *= np.exp(-3.85*t)
    else:
        s = np.sin(a)+.29*np.sin(a*3.996)*np.exp(-7*t)+.109*np.sin(9.24*a)*np.exp(-15*t)
        s *= np.exp(-2.74*t)*(.9+.1*np.cos(31*t))
    mix(at,amp*s*np.minimum(1, t*310)*np.clip((t[-1]-t)*13,0,1))

def brush(at, length, amp, air=False):
    t = np.arange(int(length*per))/rate
    z = rng.standard_normal(t.size)
    high = np.convolve(z,np.ones(5 if air else 2)/2,mode='same')
    high -= np.convolve(high,np.ones(22)/22,mode='same')
    env = np.sin(pi*t/t[-1])**2 if air else np.exp(-20*t)*(1-np.exp(-620*t))
    mix(at,high*amp*env)

# F6/9, D7b9, Gm9, C13, Am7, Ab13, Gm9 and C9. The inner voices move by step.
chords = [
  (41,[57,62,67,72]),(38,[54,60,63,69]),(43,[58,62,65,69]),(36,[58,62,64,69]),
  (45,[55,60,64,67]),(44,[54,60,65,70]),(43,[53,58,62,69]),(36,[52,58,62,67])]
beat = 16
for bar in range(39):
    at = 4+bar*beat*4
    i = (bar + (2 if 8<=bar<16 else 0))%8
    root,voicing = chords[i]
    nxt = chords[(i+1)%8][0]
    quiet = at>=2200
    for k, pitch in enumerate([root,root+(3 if i in [2,4,6] else 4),root+7,nxt-1]):
        a = at+k*beat
        if 2100<=a<2210 or a>2412:continue
        sparse = quiet or 800<a<1010 or 288<a<485
        if k%2==0 or not sparse:
            note(a,pitch,17 if k%2==0 else 13,.224 if k%2==0 else .178,'bass')
        brush(a+.24,10,.023 if k%2 else .017)
        if not sparse and k%2:brush(a+10.5,6,.013)
        if k==1 or k==3:brush(a-6,15,.017,True)
    if not (813<at<997 or 2081<at<2208 or at>2401):
        for k in ([0] if quiet else [0,2.66 if bar%2 else 1.67]):
            for j,key in enumerate(voicing):
                note(at+k*beat+j*.22,key,29 if quiet else 19,.072 if not k else .052,'keys')
# A short question rising a sixth, then a hanging ninth and a delayed reply.
for start,off,notes in [
    (4,0,[69,72,74,76,72]),(132,-2,[70,69,65]),(218,0,[65,69,72,76]),
    (384,0,[79,76,74]),(470,0,[67,70,72]),(535,0,[69,72,74,76,72]),
    (664,0,[74,77,81,79]),(762,0,[70,74,76]),
    (1009,0,[77,76,72,69]),(1107,0,[67,69,72]),(1192,0,[65,69,72,77]),
    (1312,0,[70,69,67]),(1410,0,[64,67,72]),(1512,0,[65,69,72,76]),
    (1720,0,[64,67,70]),(1840,0,[70,74]),(2219,0,[72,69,65]),(2356,0,[65,69,72])]:
    for n,midi in enumerate(notes):
        note(start+[0,10.6,16,32,42.6][n],midi+off,30,.106 if n else .145)
for a,k in [(19,76),(228,77),(303,74),(782,79),(1014,81),(1632,65),(1649,69),(1683,72),
            (1901,77),(1933,77),(1987,72),(2023,69),(2060,65),(2323,72),(2410,69),(2425,65)]:
    note(a,k,42,.166)
# Tongs, spoon against glass, rustle, an airy exhale over the shoulder release.
for hit in [5,1592]:
    brush(hit,4,.12)
    note(hit,87,3,.135)
    note(hit+1,79,4,.13)
for hit in [539,571,757,781,805]:
    note(hit,96,5,.06)
    note(hit+.16,91,6,.063)
brush(2323,6,.04,True)
f = np.arange(total)/per
band *= np.clip(f/6,0,1)*np.clip((2456-f)/34,0,1)
band *= np.clip((2106-f)/5,0,1)+np.clip((f-2209)/14,0,1)
brush(2182,24,.022,True)
# Smooth the backing around spoken phrases while leaving voice samples untouched.
with wave.open(str(dest/'narration.wav'),'rb') as wav:
    signal = np.frombuffer(wav.readframes(wav.getnframes()),'<i2')/32768.
rms = np.sqrt(np.mean(np.pad(signal,(0,total-len(signal))).reshape(-1,per)**2,axis=1))
activity = np.convolve(np.clip(rms/.058,0,1),np.ones(9)/9,'same')
band *= 1-.29*np.interp(f,np.arange(len(activity)),activity)
music = np.tanh(band*1.77)*.94
with wave.open(str(dest/'bon-cai-cam.wav'),'wb') as wav:
    wav.setparams((1,2,rate,0,'NONE','not compressed'))
    wav.writeframes((music*32767).astype('<i2').tobytes())

def chunk(tag, payload):
    return struct.pack('>I',len(payload))+tag+payload+struct.pack('>I',zlib.crc32(tag+payload))
noise = rng.standard_normal((320,320))
pixels = np.clip(126+noise*45+np.roll(noise,1,axis=0)*18,0,255).astype('uint8')
(dest/'paper.png').write_bytes(b'\x89PNG\r\n\x1a\n'+chunk(b'IHDR',struct.pack('>IIBBBBB',320,320,8,0,0,0,0))+
    chunk(b'IDAT',zlib.compress(b''.join(b'\0'+row.tobytes() for row in pixels)))+chunk(b'IEND',b''))
