"""Original score and foley for the 30 fps cut. Run with Python and NumPy."""
import json
import wave
from pathlib import Path

import numpy as np

HERE = Path(__file__).resolve().parent
MEDIA = HERE.parents[1] / "public" / "creative-lemo-150"
plan = json.loads((HERE / "visual-plan.json").read_text(encoding="utf8"))
rate = 24000
fps = plan["fps"]
length = round(rate * plan["duration_frames"] / fps)
music = np.zeros(length)
fx = np.zeros(length)
tau = np.pi * 2
rng = np.random.default_rng(150)

def times(seconds):
    return np.arange(round(seconds * rate)) / rate

def add(layer, at, signal):
    i = round(at * rate)
    n = min(length - i, len(signal))
    if n > 0:
        layer[i:i+n] += signal[:n]

def env(t, attack, release):
    return np.minimum(1, t/attack) * np.minimum(1, (t[-1]-t)/release)

def play(at, key, dur, gain, tone="plucked", bend=0):
    hz = 440 * 2 ** ((key - 69) / 12)
    t = times(dur)
    phase = tau * hz * t
    if tone == "bow":
        a = phase + .12 * np.sin(27 * t)
        wavelet = .63*np.sin(a) + .30*np.sin(a*1.004) + .19*np.sin(2*a) + .07*np.sin(3*a)
        wavelet *= env(t, .53, .79)
    elif tone == "string":
        # A sliding harmonic and a slow vibrato echo the bend of a monochord.
        cents = bend*np.exp(-9*t) + 13*np.sin(29*t)*np.minimum(1,t*1.8)
        a = tau * hz / rate * np.cumsum(2 ** (cents/1200))
        wavelet = (np.sin(a) + .19*np.sin(2*a) + .095*np.sin(3*a))*env(t,.018,.30)*np.exp(-1.45*t)
    elif tone == "wood":
        wavelet = (np.sin(phase)+.53*np.sin(phase*3.74))*np.exp(-36*t)*env(t,.002,.027)
    elif tone == "key":
        wavelet = (np.sin(phase) + .31*np.sin(phase*2.002) + .16*np.sin(phase*4.009)*np.exp(-5*t))*env(t,.008,.34)*np.exp(-1.28*t)
    else:
        wavelet = (np.sin(phase)+.24*np.sin(phase*2.001)+.23*np.sin(phase*3.96)*np.exp(-8*t))*np.exp(-3.5*t)*env(t,.004,.17)
    add(music, at, gain * wavelet)

# D, F sharp, A, E. First a single rising question, then its inversion at the shore.
for at, key, bend in [(.55,62,-125),(1.51,66,-55),(2.18,69,98),(3.63,64,135),
                      (16.01,62,-84),(17.32,66,-140),(18.44,69,47),(20.16,76,-213),
                      (26.4,71,-131),(28.2,69,110),(44.55,69,-82),(46.3,76,-128),
                      (47.54,78,45),(49.1,81,-220),(69.9,76,116),(71.03,69,-76),
                      (73.29,66,85),(76.02,64,-40),(80.05,69,-142),(81.4,66,63),
                      (82.31,64,115),(83.56,62,-92)]:
    play(at,key,2.35,.48,"string",bend)

chords = [
 (50,57,64,66), (47,54,62,69), (43,50,59,66), (45,52,59,64),
 (50,57,62,66), (43,50,59,62), (47,54,61,66), (45,52,59,64)]
# Four quarter notes per bar, 96 BPM. Bowed voicings open up at orbital scale.
for bar, harmony in enumerate([0,1,2,3,0,5,0,3,1,6,2,3,0,5,3,0,1,2,0,3,6,5,3,1,6,2,5,3,1,5,0,2,3,0]):
    at = .40 + bar*2.5
    notes = chords[harmony]
    if bar in (14,20):
        continue
    for j, note in enumerate(notes[:3]):
        play(at+j*.033,note,3.36,(.154 if 22<=bar<=27 else .094)*(1 if j!=1 else .77),"bow")
    if bar in (0,9,19,21,33):
        continue
    play(at,notes[0]-12,1.88,.36,"key")
    for j, step in enumerate([1,2,3,2] if bar%2==0 else [2,1,3,1]):
        if j==3 and bar in (13,19,31,32):
            continue
        play(at+j*.625, notes[step]+(12 if j==2 else 0), 1.9,
             .23 if 11<=bar<=18 else .145,"plucked" if 10<=bar<=21 else "key")
    if 11<=bar<=18 or 23<=bar<=26:
        for j in [0,1,2.5,3]:
            play(at+j*.625, 65 if j!=2.5 else 72, .23, .15 if j!=0 else .24,"wood")

for frame, key in [(67,81),(148,78),(322,74),(506,81),(700,71),(807,62),(965,74),
                   (1056,78),(1192,81),(1371,86),(1686,74),(1822,67),(1888,69),(2521,81)]:
    play(frame/fps,key,1.48,.19,"key")

# Reflected plucks, then a short taper on both ends of the cue.
for delay, amount in [(.163,.15),(.306,.105),(.431,.06)]:
    off = round(delay * rate)
    music[off:] += amount * music[:-off]
clock = np.arange(length) / rate
music *= env(clock,.44,1.62)
music *= np.interp(clock,[35.65,36.32,36.92,37.53,50,51,52.1,54,82,85.93],
                         [1,.27,.23,.98,1,.47,.42,.97,1,.1])
music = .91*np.tanh(.182*music / np.sqrt(np.mean(music**2)))

def click(frame, frequency, decay, level):
    t = times(.15)
    s = .32*rng.normal(size=len(t)) + np.sin(t*tau*frequency) + .37*np.sin(t*tau*frequency*2.35)
    add(fx,frame/fps,level*env(t,.001,.03)*s*np.exp(-decay*t))

for f in [11,417]:
    click(f,1150,120,.84)
    click(f+1,530,81,.67)
click(1105,1530,32,.32)
click(1106,2260,15,.16)
for f in (65,314,703,1056,1371,1686,1822):
    click(f,1240,61,.11)
for offset in (70,74.1,77.73,81.9):
    t = times(4.35)
    wash = rng.normal(size=len(t))
    foam = np.convolve(wash, np.ones(12)/12, mode="same")
    sea = np.convolve(foam, np.ones(94)/94, mode="same")
    add(fx,offset,(sea*1.54+foam*.27)*np.sin(np.pi*t/4.35)**2)
fx = .9*np.tanh(fx)*env(clock,.01,.79)
for name, samples in [("vet-sang.wav",music),("con-song.wav",fx)]:
    with wave.open(str(MEDIA / name),"wb") as file:
        file.setparams((1,2,rate,0,"NONE",""))
        file.writeframes(np.round(32767*samples).astype("<i2").tobytes())
