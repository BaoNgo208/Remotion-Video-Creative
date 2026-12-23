"""Original instrumental score, generated offline. Run from project root."""
from pathlib import Path
import json
import wave
import numpy as np
import zlib, struct
assets = Path("public/creative-143")
sr = 24000
length = json.loads((assets / "narration.json").read_text(encoding="utf8"))["duration_seconds"]
mix = np.zeros(round(length*sr))
rng = np.random.default_rng(143)
def chunk(name, data):
    return struct.pack(">I",len(data))+name+data+struct.pack(">I",zlib.crc32(name+data))
rows = b''.join(b'\0'+rng.bytes(256) for _ in range(256))
(assets/"stock.png").write_bytes(b'\x89PNG\r\n\x1a\n'+chunk(b'IHDR',struct.pack('>2I5B',256,256,8,0,0,0,0))+chunk(b'IDAT',zlib.compress(rows))+chunk(b'IEND',b''))

def note(at,key,dur,level,kind="keys"):
    start = round(at*sr)
    buf = mix[start:start+round(sr*dur)]
    t = np.arange(len(buf))/sr
    phase = np.pi*2*440*2**((key-69)/12)*t
    attack = .006
    decay = 3
    if kind=="keys":
        y = np.sin(phase+.38*np.exp(-6*t)*np.sin(phase*3.01))+.26*np.sin(phase*2.006)+.13*np.sin(phase*3.98)*np.exp(-4*t)
    elif kind=="felt":
        y = .54*np.sin(phase)+.46*np.sin(phase*1.003)+.2*np.sin(phase*2)
        attack = .42
        decay = 1.2
    elif kind=="horn":
        y = np.tanh(2*np.sin(phase-.48*np.exp(-64*t))+.65*np.sin(phase*2))+.18*np.sin(3*phase)
        attack = .025
        decay = 1.1
    elif kind=="bass":
        y = np.sin(phase)+.42*np.sin(phase*2)+.19*np.sin(phase*3)
        attack = .013
    elif kind=="alloy":
        y = np.sin(phase)+.55*np.sin(phase*2.71)+.33*np.sin(phase*4.61)
        attack = .001
        decay = 6
    else:
        n = rng.normal(size=len(t))
        y = (n-np.roll(n,1))*.24 if kind=="brush" else np.convolve(n,np.ones(80)/10,"same")
        attack = .002 if kind=="brush" else .32
        decay = 5 if kind=="brush" else 1.8
    buf += level*y*np.exp(-decay*t/dur)*np.clip(t/attack,0,1)*np.clip((dur-t)/min(.3,dur*.25),0,1)

changes = [(38,57,64,65),(34,53,60,62),(41,57,60,67),(36,55,62,64)]
def night(at,bar,count,gain):
    for i in range(count):
        b = at+i*bar
        root,a,c,d = changes[i%4]
        for k in (root,a,c):
            note(b,k,bar*1.42,.095*gain,"felt")
        for off,key in zip([.04,.29,.45,.79],[a+12,d+12,c+12,a+7]):
            note(b+off*bar,key,bar*.67,gain*(.073 if off<.4 else .043))
night(.18,4.45,8,1)
note(.01,0,2.6,.028,"air")
for at in (17.86,19.5,21.1,52.7,61.98,84.58,105.72):
    note(at,31,2.3,.15,"bass")
    note(at,0,2,.047,"air")
def news(start,bars,beat,level):
    for i in range(bars):
        root,a,c,d = changes[i%4]
        b = start+beat*4*i
        for j,k in enumerate([root,root+7,a-12,changes[(i+1)%4][0]+1]):
            pos = b+j*beat
            note(pos,k,beat*1.2,.19*level,"bass")
            note(pos,0,.17,.058*level,"brush")
            if j%2:
                note(pos+.65*beat,0,.12,.055*level,"brush")
                note(pos,49,.15,.061*level,"alloy")
            if j in [0,2]:
                for chord in (a,c,d):
                    note(pos+beat*(.64 if j==2 else 0),chord,.48,.061*level)
        if i%3!=1:
            for off,key in zip([.67,1.65,2,3.33], [a+7,d+7,c+7,d] if i%2==0 else [c,d,a+12,c+7]):
                note(b+off*beat,key,.29,.062*level,"horn")
news(35.27,16,.45,1)
note(64,38,.58,.14,"bass")
news(67.36,10,.565,.71)
night(90.1,5.01,3,.74)
for at,k in zip([94.74,96.8,99.12,102.54,104.7,105.51],[73,61,68,73,66,54]):
    note(at,k,1.35,.082,"alloy")
night(105.7,4.45,4,1)
for key in [38,57,64,67,76]:
    note(122.82,key,4,.082,"felt")
# Short room reflections and a soft ceiling leave space for the voice.
for seconds,vol in [(.113,.12),(.271,.09),(.423,.06)]:
    delay=round(sr*seconds)
    mix[delay:] += vol*mix[:-delay]
clock=np.arange(len(mix))/sr
mix=np.tanh(1.62*mix)*np.clip(clock/.45,0,1)*np.clip((length-clock)/1.4,0,1)
with wave.open(str(assets/"orange-glass.wav"),"wb") as out:
    out.setparams((1,2,sr,0,"NONE","not compressed"))
    out.writeframes((mix*32000).astype("<i2").tobytes())
