"""Original score for creative-135. Run from the project root with Python and NumPy."""
from pathlib import Path
import wave
import json
import numpy as np

root = Path("public/creative-135")
duration = json.loads((root/"narration.json").read_text(encoding="utf8"))["duration_seconds"]
sr = 24000
out = np.zeros(round(duration*sr))
rng = np.random.default_rng(135)
tau = 2*np.pi

def times(start, length):
    i = int(sr*start)
    v = out[i:i+int(length*sr)]
    return np.arange(len(v))/sr, v

def tone(start, length, note, gain, kind):
    t, target = times(start,length)
    phase = tau*440*2**((note-69)/12)*t
    if kind == "bow":
        phase += .042*np.sin(tau*4.1*t)
        y = np.sin(phase)+.51*np.sin(phase*1.003+.3)+.36*np.sin(2.001*phase)+.16*np.sin(phase*3)
        env = np.minimum(1,t/.86)*np.minimum(1,(length-t)/1.58)
    elif kind == "key":
        y = np.sin(phase)+.46*np.sin(phase*1.998)*np.exp(-2*t)+.18*np.sin(3.012*phase)*np.exp(-4*t)+.17*np.sin(5.013*phase)*np.exp(-7*t)
        env = (1-np.exp(-95*t))*np.exp(-1.26*t)*np.minimum(1,(length-t)/.4)
    else:
        y = np.sin(phase+1.4*(1-np.exp(-26*t)))+.22*np.sin(phase*2)
        env = np.minimum(1,t*100)*np.exp(-6*t)*np.minimum(1,(length-t)/.2)
    target += y*env*gain

# 4/4. The same three intervals pass from the high keys to the cello register.
chords = [
 [38,45,53,64,69], [34,41,50,60,65], [31,43,53,58,62],
 [33,40,50,55,61], [41,48,57,60,67], [36,43,52,58,62],
 [35,42,50,57,64], [38,45,54,61,69]]
sections = [
 (0,12,[0,1,6,3],1), (39.54,11,[2,1,3,6,0],2),
 (73.6,7,[0,6,1,2],0), (99.97,7,[1,4,5,0],1),
 (122.93,9,[2,3,0,5,4],1), (154.78,11,[6,3,1,0],2),
 (190.54,8,[2,1,4,5],0), (218.87,6,[0,1,3,7],1), (240.08,2,[7,0],0)]
for si,(start,bars,sequence,drive) in enumerate(sections):
    end = sections[si+1][0] if si+1<len(sections) else duration
    beat = (end-start)/(bars*4)
    for k in range(bars):
        chord = chords[sequence[k%len(sequence)]]
        b = start+4*k*beat
        for j,n in enumerate(chord[:4]):
            tone(b+.074*j,beat*4+1.47,n,[.29,.14,.105,.054][j],"bow")
        melody = [chord[4],chord[4]-1,chord[4]-5] if k%2==0 else [chord[2]+12,chord[3],chord[4]]
        if drive==0:
            melody = [n-12 for n in melody]
        for j,offset in enumerate(([0,1.5,2.5] if k%2==0 else [.5,2,3.5])[:3 if drive or k%2==0 else 1]):
            tone(b+offset*beat,3.5,melody[j],(.24-.04*j)*(1.25 if drive==0 else 1),"key")
        if drive:
            for j in ([0,1.5,2,2.75,3.5] if drive==2 else [0,2.5]):
                tone(b+j*beat,.91,chord[0]+(12 if j%1 else 0),.23 if j==0 else .13,"pulse")
        if drive==2:
            for j in [1,2.5,3,3.5]:
                t, sl = times(b+j*beat,.26)
                sl += rng.normal(size=len(t))*.034*np.exp(-29*t)*np.minimum(1,t*400)

# Reverse swells and diffusion tails at chapter cuts.
for s in [9.55,24.12,39.54,57.88,73.6,99.97,114.47,132.9,154.78,179.72,209.01,229.95,240.08]:
    t,sl = times(s-1.5,2.8)
    wind = np.convolve(rng.normal(size=len(t)),np.hanning(48)/20,mode="same")
    sl += (.15*wind+.09*np.sin(tau*(105*t+12*t*t)))*np.exp(-4*np.abs(t-1.5))
dry = out.copy()
for d,g in [(.127,.12),(.236,.09),(.432,.118),(.81,.067),(1.22,.044)]:
    delay = int(sr*d)
    out[delay:] += dry[:-delay]*g
out = .86*np.tanh(out*.98)
out[:sr] *= np.linspace(0,1,sr)
out[-sr*3:] *= np.linspace(1,0,sr*3)**1.3
with wave.open(str(root/"afterimage.wav"),"wb") as f:
    f.setparams((1,2,sr,0,"NONE","not compressed"))
    f.writeframes((out*32767).astype("<i2").tobytes())
