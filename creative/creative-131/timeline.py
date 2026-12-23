from paint import *
plan=json.loads((root/'visual-plan.json').read_text('utf8'))
titles=[
'Trái Đất là|trung tâm vũ trụ?', 'Thuyết địa tâm','Vì sao sụp đổ?', 'Chuyện có thật?','Johannes Kepler','Bản đồ nào?', 'Nhìn qua kính','Galileo','Xa hơn nữa…','Đổi tâm','Vì sao ta tin?', '', 'Một điểm sáng|đổi chỗ','Điều mắt thấy','Cái tôi','Một chấm nhỏ','Nhìn sâu hơn','Một khởi đầu','Nếu ta sai?', 'Dám đặt câu hỏi','Còn bạn?', 'Điều gì từng khiến|bạn đổi ý?']
def ease(x):
 x=min(1,max(0,x));return x*x*(3-2*x)
def animate(i,p):
 layers=[]
 def add(name,x=360,y=594,s=1,a=0,o=1):
  layers.append([name,round(x,3),round(y,3),round(s,5),round(a,4),round(o,4)])
 def point(t,r,name,s,y=594,ry=None,o=1):
  add(name,360+r*cos(t),y+(r if ry==None else ry)*sin(t),s,0,o)
 q=ease(p)
 add('sky',360,640 if i in [11,14,20,21] else 660-40*p)
 if i==0:
  add('dial',360,603,1,-10*p,.82)
  point(-2.93+p*2.98,230,'sun',.49,603)
  add('earth',360,603,.52)
  point(2.3-p*2,160,'moon',.31,603)
 elif i in [1,4,5,16,18]:
  add('desk',360,640)
  if i==5:
   add('sheet',324-100*q,601,.82,-9-9*q)
   add('earth',324-100*q,601,.17)
  x=360+(121*q if i==5 else 0)
  add('sheet',x,592,1 if i!=5 else .68,(-8+16*q if i==5 else -4+4*q))
  if i==1:
   add('earth',s=.29)
   point(-2+4.3*p,115,'moon',.32,o=ease(p*5))
   point(2.6+2.3*p,219,'mars',.42,o=ease((p-.36)*6))
  if i in [4,18]:
   add('oval',s=.89,a=-22,o=ease((p-.19)*3))
   add('sun',185.5,664.5,.38)
   t=1+5.5*p
   add('mars',360+218*cos(t)+53*sin(t),594-88*cos(t)+130*sin(t),.44)
   if i==18:add('orbit',s=.84,o=1-q)
   if i==18:add('spark',360+218*cos(t)+53*sin(t),594-88*cos(t)+130*sin(t),.54,0,q)
  if i==5:add('sun',x,592,.51,0,q)
  if i==16:add('glass',256+190*q,585+100*q,1.12)
 elif i in [2,17]:
  for k in [-1,1]:add('split',360+k*155*q,594-k*60*q,1,90-90*k+k*27*q)
  add('earth',s=.42-.28*q,o=1-q)
  add('spark',s=1.8*q+.05,o=q)
  if i==17:add('spiral',360,594,.72,-20,q)
 elif i in [3,8,15]:
  add('spiral',360,580,(.69+.24*q if i==3 else 1.65-1.04*q),-26+9*p,.95 if i!=15 else q)
  if i==3:add('spark',360,580,1.3,0,ease(3*p))
  if i==8:
   for j in range(5):point(.55+j*1.24,570-310*q,'spiral',.21-.085*q,580)
  if i==15:
   add('earth',360-99*q,585+76*q,.71*(1-ease(p*1.54))+.021)
   add('spark',360-99*q,585+76*q,.47,0,ease((p-.57)*6))
 elif i==6:
  add('arch',360,640)
  add('scope',314+12*q,632-16*q,.86,-17-21*q)
  add('spark',603,400,.65+.32*q)
 elif i==7:
  add('dial',s=1.06,a=5*p)
  add('giant',s=.85-.26*q,a=-14)
  for j in range(4):
   x=[-235,-156,149,239][j]+20*p
   add('moon',360+x,594-x*.23,.117,0,ease(p*6-j*.82))
 elif i==9:
  t=ease((p-.26)*2.6)
  add('orbit',s=.86)
  add('earth',360-224*t,594,.37-.15*t)
  add('sun',584-224*t,594,.36+.38*t)
 elif i in [10,13]:
  add('dial',s=.92,a=-13+20*p,o=.6)
  add('eye',s=.94+.06*q)
  if i==10:add('earth',s=.22+.19*q)
  add('spark',281+79*q,563+31*q,.41 if i==10 else .99)
 elif i in [11,14,20,21]:
  if i==11:
   for j,(x,y) in enumerate([(118,464),(202,366),(334,415),(388,306),(558,263),(600,385)]):
    add('spark',x,y,.38,0,ease(8*p-j*.81))
  if i==14:add('dial',360+205*q,780-240*q,.92,10*p,.73)
  if i==20:add('spark',153+398*q,412-91*sin(p*pi),.7,0,1-ease(p*5-4))
  if i==21:
   for j in range(12):
    t=min(1,max(0,p*1.7-j*.012))
    add('spark',630-566*t,307+227*t,.38-j*.025,0,sin(pi*t))
  add('ridge',360,640)
 elif i==12:
  add('dial',s=1.03,a=-20,o=.36)
  for j in range(8):
   t=j/8
   add('mars',124+462*t,684-175*sin(t*pi),.23,0,.43*ease(19*(p-t)))
  add('mars',124+462*p,684-175*sin(p*pi),.5)
 elif i==19:
  add('dial',s=1,a=6*p,o=.34)
  for j in range(17):
   t=pi+j*.39
   x,y=(360+117*cos(t),510+105*sin(t)) if j<12 else (360,610+(j-12)*28)
   if j==16:y=788
   add('spark',x,y,.42 if j<16 else .71,0,ease(p*24-j))
 return layers
def build():
 data=[]
 for i,scene in enumerate(plan['scenes']):
  count=scene['end_frame']-scene['start_frame']
  samples=[animate(i,f/(count-1)) for f in [*range(0,count-1,4),count-1]]
  layers=[]
  for stack in zip(*samples):
   name=stack[0][0]
   assert all(l[0]==name for l in stack)
   w,h=struct.unpack('>II',(out/(name+'.png')).read_bytes()[16:24])
   keys=[l[1:] for l in stack]
   layers.append(dict(name=name,width=w/S,height=h/S,keys=keys if keys.count(keys[0])!=len(keys) else keys[:1]))
  data.append(dict(title=titles[i],layers=layers))
 (root/'motion.json').write_text(json.dumps(data,ensure_ascii=False,separators=(',',':')),'utf8')
if __name__=='__main__':build()
