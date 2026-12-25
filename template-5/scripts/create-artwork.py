"""Original supersampled ink engraving for the fictional Merewood House."""
from PIL import Image, ImageDraw
import math, random
S=3
w,h=920,560
im=Image.new("RGBA",(w*S,h*S),(0,0,0,0)); d=ImageDraw.Draw(im)
ink=(37,60,80,255); fine=(82,100,116,230); pale=(82,100,116,115)
def ln(points, fill=ink, width=1):
 d.line([(round(x*S),round(y*S)) for x,y in points],fill=fill,width=max(1,round(width*S)),joint='curve')
def rect(box,fill=None,outline=ink,width=1):
 d.rectangle(tuple(round(x*S) for x in box),fill=fill,outline=outline,width=max(1,round(width*S)))
def arc(box,start,end,fill=ink,width=1):
 d.arc(tuple(round(x*S) for x in box),start=start,end=end,fill=fill,width=max(1,round(width*S)))
def ellipse(box,outline=ink,width=1):
 d.ellipse(tuple(round(x*S) for x in box),outline=outline,width=max(1,round(width*S)))
def poly(points,fill=None,outline=ink,width=1):
 if fill:d.polygon([(round(x*S),round(y*S)) for x,y in points], fill=fill)
 ln(points+[points[0]],outline,width)
rng=random.Random(1527)
# Grounds, delicate vanishing lines.
for i in range(27):
 y=445+i*3; x=95+rng.randrange(190); ln([(x,y),(825-rng.randrange(160),y)],pale,.5)
for x in range(285,681,48):ln([(x,448),(460+(x-460)*1.56,525)],fine,.65)
# Long wings and central classical pediment.
for x0,x1 in [(114,335),(585,806)]:
 rect((x0,287,x1,437),outline=ink,width=2.2)
 poly([(x0-13,285),(x0+30,244),(x1-24,244),(x1+10,285)],width=2)
 for k in range(9):
  ln([(x0+9+k*24,285),(x0+45+k*20,245)],fine,.8)
 for xx in [x0+18,x0+87,x0+155]:
  rect((xx,312,xx+43,390),outline=ink,width=1.6)
  arc((xx,298,xx+43,339),180,360,ink,1.8)
  ln([(xx+21.5,301),(xx+21.5,390)],fine,1)
  for yy in [327,348,369]:ln([(xx,yy),(xx+43,yy)],fine,.8)
  rect((xx-3,390,xx+46,395),outline=ink)
 for yy in range(408,434,7):
  ln([(x0+4,yy),(x1-4,yy)],pale,.65)
 ln([(x0,293),(x1,293)],ink,1.8)
# Main body portico.
rect((335,211,585,437),outline=ink,width=2.4)
poly([(318,211),(460,107),(602,211)],width=2.6)
poly([(333,204),(460,119),(587,204)],width=1.3)
for i in range(9):ln([(348+i*24,194),(460,124)],pale,.7)
ellipse((440,145,480,185),width=1.7)
ln([(460,147),(460,183)],fine,.8);ln([(441,165),(479,165)],fine,.8)
rect((327,211,593,222),outline=ink,width=2.1)
rect((332,222,588,229),outline=ink,width=1.4)
# Pilasters
for x in [344,396,511,563]:
 rect((x,237,x+14,421),outline=ink,width=1.6)
 rect((x-4,229,x+18,237),outline=ink,width=1.3)
 rect((x-4,421,x+18,430),outline=ink,width=1.3)
 for k in [4,8,11]:ln([(x+k,239),(x+k,419)],fine,.6)
# Tall arch door and transom.
ln([(421,428),(421,304)],ink,2);ln([(499,428),(499,304)],ink,2)
arc((421,266,499,342),180,360,ink,2)
ln([(431,428),(431,305)],ink,1.3);ln([(489,428),(489,305)],ink,1.3)
arc((431,277,489,331),180,360,ink,1.3)
ln([(460,278),(460,425)],ink,1.2)
ln([(431,315),(489,315)],ink,1.2)
for x in [436,464]:
 rect((x,326,x+20,371),outline=fine,width=.8);rect((x,380,x+20,418),outline=fine,width=.8)
ellipse((450,375,454,379),width=1);ellipse((466,375,470,379),width=1)
for x in [367,526]:
 rect((x,269,x+31,326),outline=ink,width=1.3);ln([(x+15.5,269),(x+15.5,326)],fine,.8);ln([(x,297),(x+31,297)],fine,.8)
 for yy in range(343,419,8):ln([(x,yy),(x+31,yy)],pale,.6)
for i in range(3):rect((324-i*9,430+i*6,596+i*9,436+i*6),outline=ink,width=1.2)
# Hand-drawn oaks as a framing motif. No texture/dither: fine contour curves and clustered leaf outlines.
def tree(base_x,base_y,height,spread):
 def branch(x,y,angle,length,thick,depth):
  x2=x+math.cos(angle)*length;y2=y+math.sin(angle)*length
  ln([(x,y),(x+math.cos(angle+.10)*length*.48,y+math.sin(angle+.10)*length*.48),(x2,y2)],ink,thick)
  if depth>0:
   for k in [-.58,.43]:branch(x2,y2,angle+k,length*rng.uniform(.54,.75),max(.7,thick*.61),depth-1)
  else:
   for j in range(5):
    a=rng.uniform(0,math.tau); dx=math.cos(a)*rng.uniform(1,spread*.12); dy=math.sin(a)*rng.uniform(1,spread*.10)
    xx=x2+dx;yy=y2+dy
    ellipse((xx-5,yy-2.6,xx+5,yy+2.6),fine,.65)
 branch(base_x,base_y,-math.pi/2,height*.48,4.1,4)
 for side in [-1,1]:branch(base_x,base_y-height*.39,-math.pi/2+side*.97,height*.32,2.1,3)
tree(99,448,226,138);tree(818,447,220,130)
# Ground sprigs and subtle foundation strokes.
for x in [84,126,162,760,794,851]:
 ln([(x,448),(x-3,435)],fine,.8);ln([(x,448),(x+5,438)],fine,.8)
im.resize((w,h),Image.Resampling.LANCZOS).save('public/templates/classic-affair/merewood-house.webp',lossless=True)
