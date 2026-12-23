from paint import *
from functools import lru_cache
data=json.loads((root/'motion.json').read_text('utf8'))
scenes=json.loads((root/'visual-plan.json').read_text('utf8'))['scenes']
caps=json.loads((root/'captions.json').read_text('utf8'))
@lru_cache(None)
def plate(name):
 b=(out/(name+'.png')).read_bytes()
 w,h=struct.unpack('>II',b[16:24])
 return np.frombuffer(zlib.decompress(b[41:-16]),'B').reshape(h,-1)[:,1:].reshape(h,w,4)
class Outline(BasePen):
 def _moveTo(self,p):self.paths.append([p])
 def _lineTo(self,p):self.paths[-1].append(p)
 def _qCurveToOne(self,b,c):
  a=self.paths[-1][-1]
  for t in [.2,.4,.6,.8,1]:
   self._lineTo(tuple((1-t)**2*x+2*t*(1-t)*y+t*t*z for x,y,z in zip(a,b,c)))
fonts=[TTFont('C:/Windows/Fonts/'+s+'.ttf') for s in ['arialbd','timesbd']]
@lru_cache(None)
def glyph(ch,n):
 f=fonts[n];g=f.getBestCmap()[ord(ch)]
 gs=f.getGlyphSet();pen=Outline(gs);pen.paths=[]
 gs[g].draw(pen)
 return f['hmtx'][g][0],pen.paths
def label(a,line,size,y,n):
 k=size/fonts[n]['head'].unitsPerEm
 width=sum(glyph(c,n)[0] for c in line)*k
 assert width<=(618 if n else 571),(line,width)
 x=(360 if n else 350)-width/2
 mask=np.zeros(a.shape[:2],'B')
 for ch in line:
  w,paths=glyph(ch,n)
  for path in paths:
   ps=np.array(path)*[k,-k]+[x,y]
   ps*=zoom
   for (p,q),(u,v) in zip(ps,np.roll(ps,1,axis=0)):
    if q==v:continue
    rows=np.arange(round(min(q,v)),round(max(q,v)))
    cols=np.rint(p+(rows+.5-q)*(u-p)/(v-q)).astype(int)
    mask[rows,cols]^=1
  x+=w*k
 a[np.cumsum(mask,axis=1)%2==1]=rgb(cream if n else 'fffaf0')
def scene(i,f):
 a=np.zeros((*xx.shape,3),'f')
 last=scenes[i]['end_frame']-scenes[i]['start_frame']-1
 for layer in data[i]['layers']:
  keys=layer['keys']
  j=min(len(keys)-1,f//4)
  k=np.array(keys[j])
  if j+1<len(keys):k=k+(np.array(keys[j+1])-k)*(f-4*j)/min(4,last-4*j)
  x,y,s,angle,o=k
  if o<=0:continue
  b=plate(layer['name'])
  t=angle*pi/180
  u=((xx-x)*cos(t)+(yy-y)*sin(t))*S/s+b.shape[1]/2
  v=((yy-y)*cos(t)-(xx-x)*sin(t))*S/s+b.shape[0]/2
  m=(u>=0)&(u<b.shape[1])&(v>=0)&(v<b.shape[0])
  z=b[v[m].astype(int),u[m].astype(int)]
  a[m]+=(z[:,:3]-a[m])*(z[:,3:]*o/255)
 a+=(rgb(ink)-a)*np.interp(yy,[0,243,384,832,1152],[.86,.4,0,0,1])[:,:,None]
 title=data[i]['title'] if i!=9 else ('Địa tâm' if f<last*.45 else 'Nhật tâm')
 size=58 if len(title)>17 else 65
 alpha=min(1,1 if i==0 else max(0,(f-4)/6),1 if i==len(data)-1 else (last-f)/7)
 before=a.copy()
 for j,line in enumerate(title.split('|')):label(a,line,size,112+size*(.88+j*1.11),1)
 return before+(a-before)*alpha
def frame(i,f):
 a=scene(i,f)
 if i and f<10:
  b=scene(i-1,scenes[i]['start_frame']-scenes[i-1]['start_frame']-1)
  a=b+(a-b)*f/10
 m=(yy>951)&(yy<1075)&(xx>44)&(xx<656)
 a[m]=a[m]*.07+rgb('041020')*.93
 ms=(scenes[i]['start_frame']+f)*1000/30
 lines=next(c['text'] for c in caps if c['startMs']<=ms<c['endMs']).splitlines()
 for j,line in enumerate(lines):label(a,line,34,1025+46*(j-(len(lines)-1)/2),0)
 return a.reshape(h,2,w,2,3).mean((1,3)).astype('B')
def setup(width):
 global w,h,zoom,xx,yy
 w=width;h=w*16//9;zoom=w/360
 yy,xx=(np.indices((h*2,w*2),dtype='f')+.5)/zoom
setup(180)
for c in caps:
 for line in c['text'].splitlines():label(np.zeros((*xx.shape,3)),line,34,100,0)
for start in [0,6,12,18]:
 rows=[]
 for i in range(start,min(start+6,len(data))):
  length=scenes[i]['end_frame']-scenes[i]['start_frame']
  rows.append(np.hstack([frame(i,f) for f in [11,length//2,length-9]]))
 png(root/('sheet%d.png'%start),np.vstack(rows))
setup(90)
png(root/'sequence.png',np.vstack([np.hstack([frame(i,f) for f in range(t,t+10)]) for i,t in [(i,0) for i in range(1,len(data))]+[(9,67)]]))
