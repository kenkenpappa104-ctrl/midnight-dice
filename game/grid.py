import sys
from PIL import Image,ImageDraw
# grid.py n x0 y0 x1 y1 out 刻み
n,o=sys.argv[1],sys.argv[6];b=list(map(int,sys.argv[2:6]));s=int(sys.argv[7])
i=Image.open(f'img/{n}.jpg').convert('RGB').resize((1932,1932)).crop(b);k=1400/max(b[2]-b[0],b[3]-b[1])
i=i.resize((int((b[2]-b[0])*k),int((b[3]-b[1])*k)),3).point(lambda v:int(255*(v/255)**.6));d=ImageDraw.Draw(i)
for x in range(-(-b[0]//s)*s,b[2],s):d.line([((x-b[0])*k,0),((x-b[0])*k,i.height)],fill=(255,255,0));d.text(((x-b[0])*k+2,2),str(x),fill='white')
for y in range(-(-b[1]//s)*s,b[3],s):d.line([(0,(y-b[1])*k),(i.width,(y-b[1])*k)],fill=(255,255,0));d.text((2,(y-b[1])*k+2),str(y),fill='white')
i.save(o)
