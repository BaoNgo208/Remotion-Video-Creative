from pathlib import Path
import wave,numpy as np
out=Path(__file__).parent/'../../public/creative-131'
with wave.open(str(out/'narration.wav')) as w:
 rate=w.getframerate()
 voice=np.frombuffer(w.readframes(w.getnframes()),'<i2')/32768
music=np.zeros_like(voice)
def play(at,key,gain,length=3,bow=False):
 start=round(at*rate)
 target=music[start:start+round(length*rate)]
 t=np.arange(len(target))/rate
 f=440*2**((key-69)/12)
 p=2*np.pi*f*t
 if bow:
  envelope=np.sin(np.pi*t/length)**1.4
  y=(np.sin(p)+.55*np.sin(p*1.002)+.24*np.sin(2*p)+.07*np.sin(3*p))*envelope
 else:
  y=(np.sin(p)+.33*np.sin(p*2.002)*np.exp(-t*2)+.18*np.sin(p*3.01)*np.exp(-t*5)+.07*np.sin(p*5.04)*np.exp(-t*9))*(1-np.exp(-t*115))*np.exp(-t*1.35)
 target+=gain*y*np.minimum(1,(length-t)*12)
# D minor, descending bass under a rising fifth and falling third
chords=[[38,57,62,65,69,76],[34,53,58,62,69,74],[41,57,60,65,69,72],[36,55,60,64,67,74],[31,55,58,62,65,69],[33,52,57,62,64,69],[34,53,57,62,65,72],[36,55,60,62,67,76]]
beat=.75
for b in range(48):
 section=b//8
 c=chords[[[0,1,2,3,4,5,1,5],[0,4,1,3,2,3,4,5],[1,2,3,0,4,1,5,5],[0,3,1,2,4,0,1,3],[2,3,0,1,4,2,3,5],[1,3,2,4,1,5,0,0]][section][b%8]]
 at=b*3
 play(at,c[0],.47,4.9,True)
 play(at+.12,c[1],.24,4.3,True)
 play(at,c[0]+12,.46)
 if section in [1,2,4]:
  for j,index in enumerate([1,2,3,2,4,3,2,3]):
   play(at+j*.375,c[index],.18 if j%2 else .26,2)
 if section in [2,4,5]:play(at+.25,c[3],.16,4.6,True)
 for j,index in enumerate(([2,4,3] if b%2==0 else [4,3,2]) if section!=3 else [3,2]):
  play(at+[0,1.125,1.5][j],c[index]+(12 if section in [0,3,5] else 0),.38)
 if b%4==3 and b<47:play(at+2.25,c[5],.24)
for delay,g in [(.31,.16),(.53,.11),(.81,.08)]:
 n=int(rate*delay)
 music[n:]+=music[:-n]*g
t=np.arange(len(music))/rate
music*=np.minimum(1,t*2)*np.clip((146.43-t)/3.5,0,1)
music*=.94/abs(music).max()
with wave.open(str(out/'meridian.wav'),'wb') as w:
 w.setparams((1,2,rate,0,'NONE','NONE'))
 w.writeframes((music*32767).astype('<i2').tobytes())
with wave.open(str(out/'meridian.wav')) as w:
 bed=np.frombuffer(w.readframes(w.getnframes()),'<i2')/32768*.115
for a in [voice,bed,voice+bed]:
 print('RMS dB, peak, 3s RMS range',20*np.log10(a.std()),abs(a).max(),np.percentile(a[:144*rate].reshape(48,-1).std(1),[0,100]))
