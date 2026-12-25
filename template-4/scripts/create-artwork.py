"""Original Golden Hour illustrations, generated offline with Pillow and NumPy."""
from PIL import Image, ImageDraw, ImageFilter
import numpy as np
from pathlib import Path
import math
OUT=Path('public/templates/golden-hour'); OUT.mkdir(parents=True,exist_ok=True)
W,H=1800,960
def rgb(h): return tuple(int(h[i:i+2],16) for i in (1,3,5))
def smooth(points, step=12):
    result=[]
    p=[points[0],*points,points[-1]]
    for i in range(1,len(p)-2):
        a,b,c,d=map(np.asarray,p[i-1:i+3])
        for t in np.linspace(0,1,step,endpoint=False):
            x=.5*((2*b)+(-a+c)*t+(2*a-5*b+4*c-d)*t*t+(-a+3*b-3*c+d)*t*t*t)
            result.append(tuple(x))
    return result+[points[-1]]
def shape(draw,points,fill): draw.polygon(smooth(points)+[(W+12,H+10),(-12,H+10)],fill=fill)
def path(draw, points, fill, width): draw.line(smooth(points,24),fill=fill,width=width,joint='curve')
def scene(night=False):
    sky='#2f2838' if night else '#efbd91'
    im=Image.new('RGB',(W,H),sky); d=ImageDraw.Draw(im)
    # A few broad hand-painted atmospheric bands rather than a synthetic gradient.
    if not night:
        d.ellipse((-400,-880,1900,500),fill='#f3cda7')
        d.ellipse((-490,-932,1600,395),fill='#f7d6b6')
        d.ellipse((1325,132,1458,265),fill='#ffe2a4')
        d.ellipse((1337,144,1446,253),fill='#ffecca')
    else:
        d.ellipse((-500,-900,2100,465),fill='#393142')
        d.ellipse((1365,125,1410,170),fill='#fff0ce')
        for x,y,r in [(1022,90,3),(1165,150,2),(1535,84,2),(700,132,2),(1610,236,2),(1240,70,1),(908,205,2),(245,122,2),(398,180,1),(1738,150,2)]:
            d.ellipse((x-r,y-r,x+r,y+r),fill='#eedab4')
    # Long Cape Fold mountain silhouettes with distinct ridges.
    ridges=[
    ([(-12,430),(115,375),(250,343),(360,390),(475,305),(565,289),(695,365),(813,272),(906,211),(995,277),(1080,320),(1180,374),(1320,346),(1470,309),(1590,365),(1812,392)],'#bfa18d','#555060'),
    ([(-12,481),(190,419),(350,457),(505,381),(640,382),(782,459),(955,383),(1120,414),(1272,389),(1433,412),(1610,390),(1812,451)],'#bf8d70','#49444f'),
    ([(-12,560),(190,485),(390,525),(575,464),(760,531),(925,486),(1135,524),(1325,462),(1530,486),(1812,448)],'#ad8060','#3f3a3d'),
    ([(-12,617),(260,540),(455,560),(650,606),(840,537),(1020,560),(1240,522),(1450,566),(1812,526)],'#827455','#3b3b35'),
    ([(-12,627),(210,618),(440,587),(640,649),(850,646),(1050,590),(1275,603),(1470,645),(1812,594)],'#b58a59','#584a3c'),
    ([(-12,750),(250,694),(490,716),(825,652),(1120,674),(1430,733),(1812,672)],'#ad7748','#493c32')]
    for pts,c,e in ridges: shape(d,pts,e if night else c)
    # vineyard terraces, perspective rows converge toward the horizon
    for k in range(9):
      y=620+k*44; x=-40+k*28; c=('#725d3b' if not night else '#313a30')
      path(d,[(x,y),(330,y-13),(610,y-53),(800,y-60),(1010,y-50)],c,max(3,int(k*1.3+3)))
      for j in range(14):
        u=j/14; xx=x+(1010-x)*u; yy=y-60*min(u,1-u)*2
        r=3+k*.7
        if yy>H-4: continue
        d.ellipse((xx-r*1.5,yy-r,xx+r*1.5,yy+r),fill=('#897041' if not night else '#434438'))
    # Raised terrace, pale stone and dry grass
    d.polygon([(1040,620),(1800,605),(1800,960),(836,960)],fill='#c99d72' if not night else '#704f3e')
    d.polygon([(1040,620),(1800,605),(1800,633),(1018,652)],fill='#f0bc94' if not night else '#976d4d')
    # stone pavillion on the terrace with simple sunlit fabric entrance
    d.polygon([(1335,563),(1525,537),(1664,597),(1480,624)],fill='#e8bc91' if not night else '#694e3d')
    d.polygon([(1335,563),(1480,624),(1480,661),(1335,610)],fill='#b1845e' if not night else '#4d3b34')
    d.polygon([(1480,624),(1664,597),(1664,633),(1480,661)],fill='#dfb58a' if not night else '#916748')
    d.polygon([(1323,568),(1425,509),(1538,537),(1525,548)],fill='#845a42' if not night else '#362e2b')
    d.rectangle((1495,631,1526,654),fill='#b67b4b' if not night else '#f9c075')
    # wedding arch and cream linen, subtle small lights
    arch='#623f2b' if not night else '#2b2925'
    path(d,[(1115,684),(1115,576),(1143,540),(1205,520),(1256,540),(1282,578),(1282,680)],arch,11)
    fabric='#fff0d7' if not night else '#d5bd99'
    d.polygon([(1122,565),(1158,541),(1192,532),(1174,560),(1152,620),(1128,665),(1100,664)],fill=fabric)
    d.polygon([(1240,544),(1279,575),(1294,665),(1276,665),(1242,620),(1217,552)],fill=fabric)
    # cypresses, individual irregular shapes for natural silhouette
    for x,y,s in [(65,740,1.4),(130,678,.88),(178,653,.72),(1712,713,1.12),(1760,690,.94),(1670,643,.65),(942,636,.54)]:
        tree='#4d5039' if not night else '#283633'
        pts=[(x,y-230*s),(x-15*s,y-190*s),(x-31*s,y-112*s),(x-25*s,y-35*s),(x,y-18*s),(x+24*s,y-34*s),(x+29*s,y-112*s),(x+15*s,y-185*s)]
        d.polygon(smooth(pts+[pts[0]],10),fill=tree);d.rectangle((x-4*s,y-20*s,x+4*s,y),fill='#5d4631')
    # rows of ceremony chairs on the terrace; after dark they become a dinner table
    if not night:
        for row in range(4):
          for col in range(4):
            x=1050+row*30+col*61;y=746+row*30; d.rectangle((x,y,x+28,y+18),fill='#f2ceaa');d.line((x+3,y+18,x+3,y+34),fill='#82553a',width=3);d.line((x+25,y+18,x+25,y+34),fill='#82553a',width=3)
    else:
        d.polygon([(1000,767),(1440,705),(1640,760),(1160,841)],fill='#f1d7ac')
        d.polygon([(1160,841),(1640,760),(1640,782),(1160,867)],fill='#b8956e')
        for i in range(9):
            x=1090+i*53;y=788-i*7
            d.ellipse((x-18,y-6,x+18,y+6),fill='#e9c593')
            d.rectangle((x-3,y-25,x+3,y),fill='#e5b56d')
            d.ellipse((x-7,y-33,x+7,y-19),fill='#ffd189')
        path(d,[(1040,678),(1260,563),(1460,555),(1720,668)],'#433b2e',4)
        for x,y in smooth([(1040,678),(1260,563),(1460,555),(1720,668)],8)[::3]:
          d.ellipse((x-5,y-4,x+5,y+5),fill='#ffcf77')
    return im
scene(False).save(OUT/'valley-light.webp',quality=91,method=6)
scene(True).save(OUT/'valley-evening.webp',quality=91,method=6)
# Taller companion artwork: a quiet pair under an ancient olive tree, painted as flat silhouettes.
W,H=960,1160
im=Image.new('RGB',(W,H),'#d9a87f');d=ImageDraw.Draw(im)
d.ellipse((-450,-480,1290,900),fill='#efd0a7')
d.ellipse((655,142,800,287),fill='#ffe7b7')
shape(d,[(-12,670),(165,555),(340,613),(514,520),(645,685),(815,598),(972,640)],'#c19371')
shape(d,[(-12,770),(180,654),(426,722),(653,670),(820,760),(972,710)],'#b1845e')
shape(d,[(-12,917),(230,841),(468,880),(680,804),(972,832)],'#8b7551')
# Olive branches, soft irregular crowns
d.line(smooth([(234,1080),(244,870),(290,648),(210,472),(171,276)]),fill='#654732',width=48,joint='curve')
for pts in [[(250,760),(370,565),(490,454),(545,374)],[(235,723),(112,560),(48,421)],[(275,595),(381,437),(325,315)],[(195,485),(238,367),(190,224)]]:
   path(d,pts,'#654732',19)
for cx,cy,rx,ry in [(130,300,150,115),(300,320,170,120),(446,413,155,100),(100,465,135,95),(277,484,165,87),(510,325,120,81)]:
    for dx,dy,r in [(-.45,-.1,.55),(.1,-.24,.53),(.42,.16,.58),(-.1,.24,.63)]:
      x=cx+dx*rx;y=cy+dy*ry;d.ellipse((x-r*rx,y-r*ry,x+r*rx,y+r*ry),fill='#746e4d')
    d.ellipse((cx-rx*.48,cy-ry*.48,cx+rx*.58,cy+ry*.38),fill='#8c8456')
# silhouettes of couple, facing the view, quiet distinct figures
d.ellipse((525,724,578,790),fill='#5a3d2d');d.ellipse((625,704,678,771),fill='#463c31')
d.polygon([(532,787),(571,787),(592,863),(640,1065),(494,1065),(521,937)],fill='#f7e4cc')
d.polygon([(632,770),(670,770),(693,851),(677,945),(675,1060),(652,1060),(647,956),(629,1062),(604,1062),(612,947),(608,842)],fill='#554a39')
path(d,[(581,825),(605,870),(637,844)],'#a47651',12)
im.save(OUT/'olive-light.webp',quality=92,method=6)
print('Original local WebP illustrations created')
