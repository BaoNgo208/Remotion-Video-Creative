"""Original score for the postcard film. Synthesize each voice offline."""
import json,wave,struct,zlib
from pathlib import Path
import numpy as np
root=Path(__file__).resolve().parents[2]/'public'/'creative-139'
seconds=json.loads((root/'narration.json').read_text(encoding='utf8'))['duration_seconds']
sr=24000
music=np.zeros(round(sr*seconds))
def play(start,key,length,gain,kind='felt'):
    a=int(start*sr)
    if a>=len(music):return
    segment=music[a:a+int(sr*length)]
    t=np.arange(len(segment))/sr
    phase=t*2*np.pi*440*2**((key-69)/12)
    if kind=='bow':
        phase+=.04*np.sin(2*np.pi*4.6*t)
        sound=(np.sin(phase*.998)+np.sin(phase*1.002)+.35*np.sin(phase*2)+.14*np.sin(phase*3))*.55
        env=np.sin(np.pi*t/length)**1.4
    else:
        sound=.62*np.sin(phase)+.38*np.sin(phase*1.002)+.34*np.sin(phase*2.001)*np.exp(-1.9*t)+.14*np.sin(phase*3.004)*np.exp(-3*t)+.06*np.sin(phase*5.02)*np.exp(-6*t)
        env=(1-np.exp(-t*94))*np.exp(-t*(.72 if kind=='felt' else 1.28))*np.clip((length-t)*4,0,1)
    segment+=sound*env*gain
# D minor, F major, borrowed subdominant and suspended dominant
chords=[(38,53,57,60,64),(34,53,57,62,65),(41,53,57,60,67),(36,52,55,62,64),
        (31,50,53,58,65),(33,52,55,61,64),(36,53,57,60,65),(33,52,57,60,67)]
paths=[[0,1,2,3,4,0,1,5],[2,6,1,3,0,4,5,5],[0,7,4,1,4,0,5,0],[1,2,3,7,1,4,6,3]]
motifs=[[(0,4),(.68,3),(1,2),(2.4,1)],[(.5,2),(1.5,3)],[(0,1),(1,2),(1.5,3),(2,4)],[(.25,3),(2,2)],[(0,4),(1.55,3),(2,2)],[(1,1),(1.5,2),(2.3,3)],[(0,4),(1,3),(2,1)],[(.05,2)]]
beat=seconds/384
for bar in range(128):
    x=bar*3*beat
    act=[0,1,1,2,2,3,0,2,3,1,3,0,2,1,3,0][bar//8]
    chord=chords[paths[act][bar%8] if bar<126 else 0]
    play(x,chord[0],4,.54)
    if bar==127:
        play(x+.06,69,3,.35)
        break
    for k in (1,2,3):
        play(x+beat*(.045*k if act==0 else .48*k),chord[k],3.2,.24)
    if act in (1,2,3):
        play(x,chord[1]-12,4.1,.26,'bow')
        play(x+.36,chord[3],3.7,.17,'bow')
    if act==3 or 270<x<301:
        play(x+beat*2.45,chord[4],2.2,.18)
    for q,k in motifs[(bar+(2 if act==2 else 0))%8]:
        if act==2 and bar%3==0 and q>1:continue
        play(x+beat*q+.04,chord[k]+12,3.6,.35 if act==2 else .43,'bell' if act==3 else 'felt')
for delay,mix in [(.147,.16),(.26,.12),(.409,.09),(.77,.07)]:
    n=int(delay*sr)
    music[n:]+=mix*music[:-n]
music*=.153/np.std(music)
music=np.tanh(music*1.08)*.9
music[:sr]*=np.linspace(0,1,sr)
music[-3*sr:]*=np.linspace(1,0,3*sr)
with wave.open(str(root/'tide-waltz.wav'),'wb') as output:
    output.setparams((1,2,sr,0,'NONE','NONE'))
    output.writeframes((music*32767).astype('<i2').tobytes())
# Monochrome ink flecks on a transparent seamless tile
def block(tag,data):
    return struct.pack('>I',len(data))+tag+data+struct.pack('>I',zlib.crc32(tag+data))
grain=np.random.default_rng(139).integers(0,256,(240,240),dtype=np.uint8)
pix=np.stack([np.where(grain>133,255,0),abs(grain.astype(int)-128)//4],axis=-1).astype('uint8')
(root/'ink.png').write_bytes(b'\x89PNG\r\n\x1a\n'+block(b'IHDR',struct.pack('>IIBBBBB',240,240,8,4,0,0,0))+block(b'IDAT',zlib.compress(b''.join(b'\0'+row.tobytes() for row in pix)))+block(b'IEND',b''))
