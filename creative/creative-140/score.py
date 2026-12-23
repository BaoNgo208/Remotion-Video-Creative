"""Generate the score and a stationary paper grain with the standard library and NumPy."""
import wave
from pathlib import Path
import json
import struct
import zlib
import numpy as np

folder = Path(__file__).resolve().parents[2]/'public/creative-140'
length = json.loads((folder/'narration.json').read_text('utf8'))['duration_seconds']
sr = 24000
out = np.zeros(round(length*sr))
rng = np.random.default_rng(140)

def tone(at, key, duration, gain, style='felt', bend=0):
    offset = round(at*sr)
    t = np.arange(min(round(duration*sr), len(out)-offset))/sr
    if len(t)==0:
        return
    freq = 440*2**((key-69)/12)
    env = np.minimum(1,(duration-t)*10)
    if style=='silk':
        cents = bend*np.exp(-t*6)+0.125*np.sin(32*t)*np.minimum(1,t*2)
        phase = np.cumsum(2*np.pi*freq*2**(cents/12)/sr)
        sound = (np.sin(phase)+.18*np.sin(2*phase)+.06*np.sin(3*phase))*np.exp(-t*1.05)*(1-np.exp(-52*t))
    elif style=='air':
        sound = (np.sin(t*freq*6.283)+.42*np.sin(t*freq*6.301))*np.sin(np.pi*t/duration)**1.6
    else:
        phase = 2*np.pi*freq*t
        fall = 23 if style=='wood' else 1.5
        sound = (np.sin(phase)*np.exp(-fall*t)+.38*np.sin(2.003*phase)*np.exp(-2*fall*t)+.18*np.sin(3.009*phase)*np.exp(-4*fall*t))*(1-np.exp(-240*t))
    out[offset:offset+len(t)] += gain*env*sound

# Unfinished opening phrase. The final two notes arrive with the reverse shot.
for time,key,b in [(0.06,69,-1.4),(.81,72,.3),(1.39,74,-1),(2.66,76,-2),
                   (6.78,72,-.7),(8.07,69,.6),(10.21,64,-1),(12.19,67,-.7),
                   (90.22,64,1),(92.5,67,-2),(95.62,69,-1),
                   (104.96,69,-1.4),(105.71,72,.3),(106.29,74,-1),(107.56,76,-2),
                   (109.22,72,1),(110.43,69,-.8),(111.67,62,-1),(114.6,64,-.25),(116.1,62,.55)]:
    tone(time,key,2.94,.39,'silk',b)
for at in (3.59,3.77,4.08,4.26):
    tone(at,88,.22,.155)
for at in (.6,10.68,108.76):
    tone(at,95,.65,.105)
    tone(at+.006,101,.5,.058)
chords=[(50,57,64,69,72),(46,53,62,65,69),(53,60,64,67,72),(48,55,62,67,69),
        (43,50,58,65,69),(45,52,60,64,67)]
def bars(start,step,order,density,level):
    for j,h in enumerate(order):
        base=start+j*step
        chord=chords[h]
        for k in [1,2,3]:
            tone(base+.05*k,chord[k]-12,step*1.45,.106*level,'air')
        tone(base,chord[0],3.6,.33*level)
        for m,beat in enumerate([.24,.48,.72,.875][:density]):
            tone(base+beat*step, chord[[2,1,4,3,2,4][(m+j)%6]],2.85,.245*level)
        if density>=3:
            for k in ([.25,.75] if density==3 else [.125,.25,.5,.625,.75,.94]):
                tone(base+step*k,76 if k==.25 else 69,.25,.12,'wood')
bars(0,3.55,[0,1,2,3],1,.76)
bars(14.3,3.5,[4,0,1,5,0,2,3,1,4,5],2,1)
bars(49.74,4.2,[0,4,1],1,.85)
bars(62.3,3,[2,3,0,1],3,1)
bars(74.3,2.48,[4,5,0,3,4],4,.93)
bars(86.8,4.2,[1,2,3],2,.86)
bars(99.4,2.8,[5],1,.73)
bars(104.85,3.45,[0,1,2,3,0],2,.86)
tone(120.15,62,2.5,.36)
# Frying shallots in the small break before the memory returns.
n=int(2.6*sr)
s=rng.normal(size=n)
out[102*sr:102*sr+n]+=.045*np.sin(np.arange(n)*np.pi/n)**2*(s-np.roll(s,1)*.7)
for delay,weight in ((.123,.11),(.231,.08),(.371,.055),(.54,.04)):
    lag=round(sr*delay)
    out[lag:]+=out[:-lag]*weight
t=np.arange(len(out))/sr
out*=np.minimum(1,t*9)*np.minimum(1,(length-t)*.49)
with wave.open(str(folder/'song-nuoc.wav'),'wb') as wav:
    wav.setparams((1,2,sr,0,'NONE','not compressed'))
    wav.writeframes((np.tanh(1.65*out)*30800).astype('<i2').tobytes())

# Stationary cold-press paper texture.
def block(tag,data):
    return struct.pack('>I',len(data))+tag+data+struct.pack('>I',zlib.crc32(tag+data))
w,h=720,1280
grain=rng.normal(134,43,(h,w))
for scale,amount in [(2,17),(5,7),(20,4)]:
    grain+=rng.normal(0,amount,(h//scale,w//scale)).repeat(scale,axis=1).repeat(scale,axis=0)
rows=b''.join(b'\0'+row.tobytes() for row in grain.clip(0,255).astype('u1'))
(folder/'paper.png').write_bytes(b'\x89PNG\r\n\x1a\n'+block(b'IHDR',struct.pack('>IIBBBBB',w,h,8,0,0,0,0))+block(b'IDAT',zlib.compress(rows))+block(b'IEND',b''))
