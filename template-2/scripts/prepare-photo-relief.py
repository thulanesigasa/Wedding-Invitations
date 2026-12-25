from PIL import Image,ImageOps,ImageEnhance,ImageDraw,ImageFilter
from pathlib import Path
import argparse
parser=argparse.ArgumentParser(description='Prepare licensed source photographs and hand-authored depth relief; no network.')
parser.add_argument('source_dir',type=Path,help='Directory containing the three original licensed source JPEGs, named by Pexels ID then -hi.jpg')
args=parser.parse_args()
root=Path(__file__).resolve().parents[1]/'public/templates/coastal-vows'
photos=args.source_dir
assets=[('horizon','34468314',.89),('shore','3488259',.97),('terrace','31224897',.91)]
for name,id,saturation in assets:
    image=ImageOps.exif_transpose(Image.open(photos/f'{id}-hi.jpg')).convert('RGB')
    image.thumbnail((1700,1700),Image.Resampling.LANCZOS)
    image=ImageEnhance.Color(image).enhance(saturation)
    image.save(root/f'{name}.webp',format='WEBP',quality=85,method=6)
    w=480; h=round(w*image.height/image.width)
    depth=Image.new('L',(w,h),35);d=ImageDraw.Draw(depth)
    def poly(points,val):d.polygon([(round(x*w),round(y*h)) for x,y in points],fill=val)
    def ellipse(box,val):d.ellipse((round(box[0]*w),round(box[1]*h),round(box[2]*w),round(box[3]*h)),fill=val)
    def path(points,val,width):d.line([(round(x*w),round(y*h)) for x,y in points],fill=val,width=round(width*w),joint='curve')
    if name=='horizon':
        # Background sky, water surface, visible limestone shelves and near fynbos.
        poly([(0,.46),(1,.46),(1,1),(0,1)],103)
        poly([(0,.56),(.13,.54),(.26,.57),(.32,.64),(.43,.62),(.54,.65),(.55,.72),(.63,.71),(.56,.83),(.43,.88),(.47,1),(0,1)],205)
        poly([(0,.75),(.09,.73),(.27,.84),(.41,.94),(.68,1),(0,1)],227)
        poly([(.95,.49),(1,.50),(1,1),(.78,1),(.77,.81),(.83,.7),(.89,.62)],220)
    elif name=='shore':
        # Blurred distant sea; shallow bokeh sands are progressively closer.
        poly([(0,.73),(.15,.69),(.29,.62),(.43,.65),(.56,.66),(.69,.70),(.86,.77),(1,.81),(1,1),(0,1)],197)
        poly([(0,.9),(.17,.87),(.38,.77),(.61,.78),(.79,.83),(1,.91),(1,1),(0,1)],230)
        # Manually traced small annular gold bands; the ring openings remain far.
        ellipse((.407,.487,.534,.68),225);ellipse((.423,.503,.515,.666),70)
        ellipse((.482,.507,.568,.688),238);ellipse((.500,.521,.55,.667),83)
    else:
        # Ocean and distant rock; lawn and white wall are nearer.
        poly([(0,.46),(.2,.44),(.37,.47),(.6,.445),(1,.42),(1,1),(0,1)],95)
        poly([(0,.34),(.17,.30),(.30,.43),(.40,.5),(.65,.50),(.8,.59),(1,.57),(1,1),(0,1)],125)
        poly([(0,.60),(.30,.61),(.50,.61),(.68,.64),(1,.65),(1,1),(0,1)],178)
        poly([(0,.91),(.25,.89),(.55,.95),(1,.91),(1,1),(0,1)],222)
        # Real photographed foliage, left post and bent branches form a near relief.
        path([(.14,.91),(.15,.66),(.16,.50),(.21,.42),(.31,.34),(.43,.29),(.51,.30),(.64,.33),(.74,.405),(.83,.52),(.87,.68),(.88,.9)],235,.055)
        poly([(.065,.55),(.11,.39),(.22,.31),(.39,.25),(.49,.29),(.49,.38),(.33,.38),(.19,.49),(.17,.64),(.105,.67)],227)
    depth=depth.filter(ImageFilter.GaussianBlur(max(2,w*.013)))
    depth.convert('RGB').save(root/f'{name}-depth.webp',format='WEBP',lossless=True,method=6)
    print(name,image.size,depth.size,(root/f'{name}.webp').stat().st_size)
