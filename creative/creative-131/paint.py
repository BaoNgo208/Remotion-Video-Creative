import numpy as np, zlib,struct,json
from pathlib import Path
from math import sin,cos,pi
from fontTools.ttLib import TTFont
from fontTools.pens.basePen import BasePen
root=Path(__file__).parent
out=root/'../../public/creative-131'
def png(path,a):
 def chunk(k,b):return struct.pack('>I',len(b))+k+b+struct.pack('>I',zlib.crc32(k+b))
 h,w,d=a.shape
 raw=np.concatenate([np.zeros((h,1),np.uint8),a.reshape(h,-1)],axis=1)
 path.write_bytes(b'\x89PNG\r\n\x1a\n'+chunk(b'IHDR',struct.pack('>2I5B',w,h,8,6 if d==4 else 2,0,0,0))+chunk(b'IDAT',zlib.compress(raw.tobytes(),4))+chunk(b'IEND',b''))
def rgb(c):return np.array(list(bytes.fromhex(c)),dtype=np.float32)
ink='07142b';gold='ffc579';cream='ffefce';sea='67dfd5';red='ef704d';dark='101d34'
S=1.5
rng=np.random.default_rng(131)
def canvas(w=720,h=1280,c=None):
 global W,H,X,Y,A
 W,H=w,h
 Y,X=np.ogrid[:round(h*S),:round(w*S)]
 Y=(Y.astype('f')+.5)/S-h/2
 X=(X.astype('f')+.5)/S-w/2
 A=np.zeros((len(Y),X.size,4),'f')
 if c:A[:,:,:3]=rgb(c);A[:,:,3]=255
def fill(m,c,alpha=1):
 if isinstance(c,str):c=rgb(c)
 m=np.broadcast_to(m,A.shape[:2])
 if m.dtype==bool and alpha==1:
  A[m,:3]=c if c.ndim==1 else c[m];A[m,3]=255
 else:
  z=(m*alpha).astype('f')[:,:,None]
  A[:,:,:3]+=(c-A[:,:,:3])*z
  A[:,:,3:]+=z*(255-A[:,:,3:])
def circ(x,y,r,c,th=0,alpha=1):
 u=max(0,int((x-r+W/2)*S)-2);v=max(0,int((y-r+H/2)*S)-2)
 sl=np.s_[v:v+int(2*r*S)+5,u:u+int(2*r*S)+5]
 D=(X[:,sl[1]]-x)**2+(Y[sl[0]]-y)**2
 m=D<=r*r
 if th:m&=D>max(0,r-th)**2
 a=A[sl]
 a[m,:3]+=(rgb(c)-a[m,:3])*alpha
 a[m,3]+=(255-a[m,3])*alpha
def poly(points,c):
 pts=np.array(points)*S+[W*S/2,H*S/2]
 m=np.zeros(A.shape[:2],bool)
 for (x,y),(u,v) in zip(pts,np.roll(pts,1,axis=0)):
  if y==v:continue
  rows=np.arange(max(0,round(min(y,v))),min(len(A),round(max(y,v))))
  ends=np.clip(np.rint(x+(rows+.5-y)*(u-x)/(v-y)).astype(int),0,A.shape[1]-1)
  m[rows,ends]^=True
 m=(np.cumsum(m,axis=1,dtype=np.uint16)%2==1)
 fill(m,c)
def line(x,y,u,v,c,w=1):
 d=max(.001,np.hypot(v-y,u-x))*2/w
 a,b=(v-y)/d,(x-u)/d
 poly([(x-a,y-b),(x+a,y+b),(u+a,v+b),(u-a,v-b)],c)
def star(x,y,r,c=cream):
 poly([(x+cos(i*pi/4)*r*(.18 if i%2 else .72),y+sin(i*pi/4)*r*(.18 if i%2 else 1)) for i in range(8)],c)
def save(name,grain=0):
 if grain:A[:,:,:3]+=rng.normal(0,grain,A.shape[:2])[:,:,None]
 a=A.clip(0,255).astype('B')
 png(out/(name+'.png'),a)
def sky():
 canvas(840,1440,ink)
 d=np.exp(-((Y-130+X*.55)/270)**2)
 A[:,:,:3]+=d[:,:,None]*[9,38,55]
 for i in range(1900):
  x,y=rng.uniform([-420,-720],[420,720])
  circ(x,y,rng.uniform(.48,1.6),rng.choice([cream,sea,gold]),0,rng.uniform(.25,1))
 for x,y in [(-260,-280),(215,-515),(260,100),(-205,145),(150,-185),(-292,290)]:star(x,y,11)
 save('sky',3)
if __name__=='__main__':sky()

def bodies():
 canvas(440,440)
 r=np.hypot(X,Y)
 circ(0,0,205,sea);circ(0,0,200,'14779b')
 for p in [
 [(-186,-66),(-153,-115),(-101,-143),(-69,-129),(-50,-151),(-13,-145),(-40,-113),(-19,-88),(-61,-77),(-70,-44),(-97,-35),(-118,5),(-82,35),(-122,19),(-162,-35)],
 [(-96,25),(-50,21),(-22,43),(20,61),(3,97),(-21,103),(-44,152),(-39,173),(-63,148),(-69,103),(-100,69)],
 [(72,-63),(55,-86),(86,-130),(121,-132),(168,-79),(182,-34),(133,-45),(103,-74)],
 [(48,-37),(89,-54),(113,-41),(136,-8),(183,0),(158,31),(127,46),(125,84),(84,122),(73,74),(64,40),(27,34),(15,8)],
 [(-66,-172),(-18,-191),(25,-181),(6,-148),(-30,-131)]]:
  poly(p,'91d7b3')
 for i in range(40):
  x,y=rng.uniform(-155,155,2)
  if x*x+y*y<140**2:
   w=rng.uniform(12,50)
   poly([(x-w,y),(x,y-4),(x+w,y-4),(x+w*.3,y+3)],'d0f5da')
 fill((r<200)&(np.hypot(X+85,Y+38)>202),ink,.64)
 fill((r<200)&(np.hypot(X+85,Y+38)>174)&((X-Y)%6<2),ink,.42)
 fill((r<200)&((abs(Y)%44<1.1)|((X/np.sqrt(np.maximum(1,40000-Y*Y))+.5)%.25<.006)),cream,.38)
 save('earth',6)
 canvas(360,360)
 d=np.hypot(X,Y)
 A[:,:,:3]=rgb('ff982a');A[:,:,3]=145*np.maximum(0,1-d/179)**2
 fill((d<135)&(d<116+17*np.cos(np.arctan2(Y,X)*32)),gold)
 for r,c in [(93,ink),(89,gold),(82,'ff913b'),(71,'ffcc66'),(63,'fff2a8')]:circ(0,0,r,c)
 save('sun',5)
 canvas(320,320)
 circ(0,0,150,cream)
 z=Y+6*np.sin(X/38)+.00065*X**2
 fill((X*X+Y*Y<150**2)&(np.sin(z*.12)+.28*np.cos(z*.35)>.1),'c06340')
 fill((X*X+Y*Y<150**2)&(np.sin(z*.34)>.77),'eb9d5c')
 fill(((X-44)/37)**2+((Y-43)/19)**2<1,'983b30')
 fill((X*X+Y*Y<150**2)&((X+68)**2+(Y+20)**2>166**2),ink,.57)
 save('giant',6)
 for name,c in [('mars',red),('moon',cream)]:
  canvas(128,128);circ(0,0,60,c)
  for i in range(24):
   x,y=rng.uniform(-42,42,2)
   if x*x+y*y<2100:circ(x,y,rng.uniform(2,12),ink,0,.15)
  fill((X*X+Y*Y<3600)&((X+25)**2+(Y+14)**2>62**2),ink,.52)
  save(name,5)
 canvas(160,160)
 A[:,:,:3]=rgb(gold);A[:,:,3]=220*np.exp(-(X*X+Y*Y)/620)
 star(0,0,66);circ(0,0,8,'ffffff');save('spark')
def wheels():
 for name,rx,ry in [('orbit',260,260),('oval',264,158),('dial',307,307),('split',284,284)]:
  canvas(640,640)
  r=np.hypot(X/rx,Y/ry)
  a=np.arctan2(Y,X)
  fill(abs(r-1)<(.012 if name=='oval' else .005),'8a2518' if name=='oval' else gold)
  if name in ['dial','split']:
   for k in [.97,.89,.87,.63,.38]:fill(abs(r-k)<.0025,cream)
   fill((r>.91)&(r<.96)&((a*180/pi)%2<.38),gold)
   fill((r>.89)&(r<1)&((a*180/pi)%15<.55),cream)
   for i in range(12):
    t=i*pi/6
    circ(.76*rx*cos(t),.76*rx*sin(t),5,cream)
   if name=='split':A[X+.32*Y<0]=0
  save(name)
 canvas(720,1280,'673827')
 fill(((Y+np.sin(X*.012)*2)%104)<4,'361b19')
 fill(((Y+12*np.sin(X*.011+Y*.08))%7)<1,'421f17',.32)
 save('desk',6)
 canvas(586,676,'edcb90')
 A[:,:,:3]-=(np.hypot(X,Y)/420)[:,:,None]**3*[32,47,43]
 for k in [16,23]:
  fill(((abs(X)>293-k)|(abs(Y)>338-k))&(abs(X)<295-k)&(abs(Y)<340-k),'74432c')
 r=np.hypot(X,Y)
 for i in [64,115,166,219,234,244]:
  fill(abs(r-i)<1,'603324')
 fill((r>219)&(r<233)&((np.arctan2(Y,X)*180/pi)%3<.64),'603324')
 fill((r<244)&((np.arctan2(Y,X)*180/pi)%30<.4),'825038')
 for i in [-1,1]:
  for j in [-1,1]:star(222*i,263*j,23,'743326')
 save('sheet',7)
 canvas(380,460)
 line(36,45,162,209,ink,39);line(36,45,162,209,'ae5c30',25);line(44,43,169,209,gold,5)
 for r,c in [(148,ink),(142,gold),(134,'86472d'),(123,cream),(118,ink)]:
  circ(-36,-68,r,c)
 fill(((X+36)**2+(Y+68)**2<116**2)&(abs(X+Y+162)<23),sea,.29)
 star(-71,-99,41)
 save('glass',3)
def cosmos():
 canvas(900,620)
 r=np.hypot(X,Y*2.1)
 A[:,:,:3]=rgb('67bfd2')
 A[:,:,3]=np.maximum(0,1-r/450)*88
 for i in range(8200):
  u=rng.uniform(0,1)
  t=u*5+rng.normal(0,.24)+pi*(i%2)
  rad=u*405+rng.normal(0,19)
  circ(rad*cos(t),rad*sin(t)*.47,rng.uniform(.6,2.4),cream if i%3 else sea,0,rng.uniform(.25,1))
 fill(np.exp(-(r/82)**2),gold)
 fill(np.exp(-(r/34)**2),cream)
 save('spiral')
 canvas(720,1280)
 fade=np.clip((Y+370)/490,0,1)
 A[:,:,:3]=rgb('e58354');A[:,:,3]=fade*189
 for i,c in enumerate(['705069','373d60','172843',ink]):
  y=38+72*i+45*np.sin(X/93+i)+14*np.sin(X/31)+6*np.sin(X*.35)+3*np.sin(X*2)
  if i==3:y=232+.0012*X**2+np.sin(X/31)*8+np.sin(X*.58)*2
  fill(Y>y,c)
 # A still cloaked figure, boots planted in the ridge
 circ(0,122,13,ink)
 poly([(-9,130),(-20,143),(-26,197),(-12,198),(-15,236),(-6,236),(0,198),(6,236),(14,236),(12,198),(24,199),(17,144),(6,131)],ink)
 poly([(-9,134),(-20,142),(-41,166),(-20,159),(-16,149),(12,138)],red)
 save('ridge',3)
 canvas(720,1280)
 fill((np.hypot(X,Y+119)>294)&(Y< -119)|(abs(X)>294)|(Y>213),'382535')
 fill((np.abs(np.hypot(X,Y+119)-302)<5)&(Y< -119)|((abs(abs(X)-302)<5)&(Y>=-119)),gold)
 fill((abs(X)<8)|(abs(Y+91)<7),'362431')
 fill(abs(Y-215)<10,'ad6240')
 save('arch',6)
 canvas(620,180)
 for x,u,w in [(-286,-206,24),(-206,-72,36),(-72,113,48),(113,265,62)]:
  mask=(X>=x)&(X<u)&(abs(Y)<w)
  fill(mask,'8b4228');fill(mask&(Y<.32*w),'d58a44');fill(mask&(Y<-.18*w),'ffc57a');fill(mask&(Y<-.68*w),'ad572c')
  fill(mask&(abs(Y+w*.48)<3),cream)
  for a in [x,x+11,u-7]:fill(mask&(abs(X-a)<3),ink)
 fill((abs(X-269)<14)&(abs(Y)<75),gold)
 fill((abs(X-283)<8)&(abs(Y)<71),dark)
 fill(((X-290)/12)**2+(Y/66)**2<1,sea)
 save('scope',6)
 canvas(700,510)
 curve=146*(1-(X/310)**2)
 fill(abs(Y)<curve,cream)
 fill(abs(Y)<curve-12,'22556b')
 for i in range(-9,10):
  a=i*.1
  line(302*sin(a),-151*cos(a)**2,342*sin(a),-209*cos(a)**2,gold,3)
 circ(0,0,142,sea)
 a=np.arctan2(Y,X)
 fill((np.hypot(X,Y)<136)&(np.sin(a*97)>.18),'237888')
 circ(0,0,103,ink)
 save('eye',3)
if __name__=='__main__':
 bodies();wheels();cosmos()
