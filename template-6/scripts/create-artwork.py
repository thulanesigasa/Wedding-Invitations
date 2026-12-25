"""Original flat-colour Namib landscape prints. Render with Pillow."""
from PIL import Image, ImageDraw
from pathlib import Path
import math, random
ROOT=Path(__file__).resolve().parents[1]/'public/templates/desert-promise'
ROOT.mkdir(parents=True,exist_ok=True)
S=2
def canvas(w,h):
 im=Image.new('RGB',(w*S,h*S),'#efd5ac')
 return im,ImageDraw.Draw(im)
def poly(d,pts,c):d.polygon([(int(x*S),int(y*S)) for x,y in pts],fill=c)
def line(d,pts,c,w=1):d.line([(int(x*S),int(y*S)) for x,y in pts],fill=c,width=max(1,int(w*S)),joint='curve')
def ellipse(d,box,c):d.ellipse(tuple(int(x*S) for x in box),fill=c)
def save(im,name,w,h):im.resize((w,h),Image.Resampling.LANCZOS).save(ROOT/(name+'.webp'),quality=90,method=6)
def ridge(d,pts,w,h,c):poly(d,[(0,h),*pts,(w,h)],c)
def acacia(d,x,y,size,seed=1):
 r=random.Random(seed)
 def pt(a,b):return (x+a*size,y+b*size)
 line(d,[pt(0,0),pt(-.06,-.21),pt(.02,-.45),pt(-.07,-.62)],'#41302a',.035*size)
 for dx,dy in [(-.65,-.74),(-.32,-.88),(.14,-.91),(.52,-.73),(.68,-.65)]:
  line(d,[pt(-.025,-.40),pt(dx*.45,dy*.82),pt(dx,dy)],'#41302a',.017*size)
  for t in range(12):
   tx=dx+r.uniform(-.21,.21);ty=dy+r.uniform(-.07,.07)
   ellipse(d,(*pt(tx-.11,ty-.04),*pt(tx+.11,ty+.04)),'#46392c')
def hatches(d,base,seed,count):
 r=random.Random(seed)
 for i in range(count):
  x=r.uniform(0,1500);y=base+r.uniform(0,130)
  if y>1090:continue
  line(d,[(x,y),(x+r.uniform(7,30),y+r.uniform(-2,3))],'#8a4834',.7)
w,h=1500,1100
im,d=canvas(w,h)
ellipse(d,(900,95,1160,355),'#fff0c9')
ridge(d,[(0,560),(200,492),(362,470),(544,534),(710,445),(930,410),(1140,470),(1360,407),(1500,441)],w,h,'#c48c6a')
ridge(d,[(0,620),(200,554),(390,520),(590,520),(848,410),(1100,510),(1340,410),(1500,440)],w,h,'#ad6950')
ridge(d,[(0,420),(170,390),(340,400),(540,520),(780,660),(1000,726),(1500,760)],w,h,'#d28b51')
poly(d,[(0,420),(170,390),(340,400),(540,520),(780,660),(1000,726),(0,800)],'#e6a463')
poly(d,[(170,390),(340,400),(540,520),(780,660),(1000,726),(740,700),(560,614),(350,500)],'#b75f3f')
ridge(d,[(0,880),(300,820),(550,825),(725,750),(960,610),(1190,550),(1500,590)],w,h,'#d78253')
poly(d,[(725,750),(960,610),(1190,550),(1500,590),(1500,676),(1190,655),(975,700),(825,794)],'#f0a36a')
poly(d,[(725,750),(960,610),(1190,550),(1115,621),(989,674),(825,794)],'#a75539')
ridge(d,[(0,1015),(257,925),(450,890),(780,912),(1050,855),(1500,808)],w,h,'#a54e37')
poly(d,[(0,1015),(257,925),(450,890),(780,912),(1050,855),(1500,808),(1500,895),(1050,935),(745,994),(420,969),(0,1100)],'#c46d47')
hatches(d,960,10,240)
acacia(d,1040,900,116)
save(im,'dunes',w,h)
w,h=1200,400
im,d=canvas(w,h)
ridge(d,[(0,100),(200,58),(400,128),(530,102),(650,148),(840,76),(1000,118),(1200,85)],w,h,'#d5a076')
ridge(d,[(0,185),(180,136),(340,162),(510,235),(700,166),(920,127),(1200,154)],w,h,'#bd7654')
ridge(d,[(0,322),(250,178),(530,254),(760,202),(1200,108)],w,h,'#e5ad71')
path=[(96,280),(200,266),(336,228),(588,272),(804,196),(1080,140)]
line(d,path,'#a56344',3)
for i in range(1,len(path)-1):
 ellipse(d, (path[i][0]-5,path[i][1]-5,path[i][0]+5,path[i][1]+5),'#f6dfbb')
acacia(d,1105,160,62,4)
save(im,'trail',w,h)
w,h=740,780
im,d=canvas(w,h)
ellipse(d,(450,70,630,250),'#fff0ce')
ridge(d,[(0,400),(170,265),(300,310),(410,260),(680,370),(740,320)],w,h,'#cd996f')
ridge(d,[(0,540),(130,430),(288,360),(450,420),(740,390)],w,h,'#d68c56')
ridge(d,[(0,650),(240,540),(400,570),(740,520)],w,h,'#b26844')
acacia(d,223,650,235,5)
# Canvas canopy and shadow
poly(d,[(303,655),(600,654),(652,690),(378,704)],'#99583f')
poly(d,[(275,562),(420,400),(623,553),(603,571),(435,470),(300,575)],'#f4d7a4')
poly(d,[(420,400),(623,553),(565,551),(435,470)],'#e5b780')
line(d,[(310,560),(310,655)],'#503b30',4);line(d,[(606,555),(606,650)],'#503b30',4)
line(d,[(420,400),(420,657)],'#72513c',3)
line(d,[(275,562),(251,664)],'#76513c',2);line(d,[(623,553),(658,669)],'#76513c',2)
save(im,'acacia',w,h)
