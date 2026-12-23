from pathlib import Path
import wave
import numpy as np
rate=24000
mix=np.zeros(rate*36)
def strike(at,key,v):
    i=round(rate*at)
    a=mix[i:i+rate*5]
    t=np.arange(len(a))/rate
    hz=440*2**((key-69)/12)
    for k,g in enumerate([1,.43,.18,.09,.035,.014],1):
        p=2*np.pi*t*hz*k*(1+.00012*k*k)
        a+=v*g*(1-np.exp(-190*t))*np.exp(-t*(.68+.33*k+hz/1350))*(np.sin(p)+.47*np.sin(p*1.0014))

bars=[
(38,53,57,64,62,57),(34,50,57,65,64,60),(41,53,60,69,67,64),
(36,52,55,62,60,55),(31,50,58,65,62,57),(38,53,60,64,62,57),
(34,53,57,65,69,72),(36,52,55,67,69,76),(41,53,60,77,76,72),
(33,52,60,69,72,76),(34,53,62,74,72,69),(41,57,60,67,65,77)]
for i,(bass,l,r,a,b,c) in enumerate(bars):
    for offset,pitch,gain in [(0,bass,.48),(.39,l,.33),(.76,r,.31),(.08,a,.5),(1.47,b,.42),(2.24,c,.33)]:
        strike(i*3+offset,pitch,gain)
    if 4<=i<=9:
        strike(i*3+1.12,l+12,.21)
        strike(i*3+1.9,r,.27)
for lag,gain in [(.091,.14),(.177,.13),(.273,.08),(.39,.06)]:
    n=int(rate*lag)
    mix[n:]+=gain*mix[:-n]
t=np.arange(len(mix))/rate
mix*=np.clip(t*12,0,1)*np.clip((36-t)/1.55,0,1)**2
with wave.open(str(Path(__file__).resolve().parents[2]/'public/creative-133/tide.wav'),'wb') as out:
    out.setparams((1,2,rate,0,'NONE','NONE'))
    out.writeframes((mix*29300/np.max(abs(mix))).astype('<i2').tobytes())
