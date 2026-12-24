import sys
from PIL import Image,ImageDraw
# python3 zoom.py n6 out x0 y0 x1 y1 : 1932px基準の目盛りつき拡大
n,o=sys.argv[1:3];b=list(map(int,sys.argv[3:7]))
m=Image.open(f'img/{n}.jpg').convert('RGB');k=m.size[0]/1932;z=1350/max(b[2]-b[0],b[3]-b[1])
c=m.crop([int(v*k) for v in b]).resize((int((b[2]-b[0])*z),int((b[3]-b[1])*z)),3);d=ImageDraw.Draw(c)
for x in range((b[0]+19)//20*20,b[2],20):
    d.line([((x-b[0])*z,0),((x-b[0])*z,c.size[1])],fill=(255,255,0) if x%100==0 else (0,150,170))
    if x%40==0:d.text(((x-b[0])*z+2,1),str(x),fill='yellow')
for y in range((b[1]+19)//20*20,b[3],20):
    d.line([(0,(y-b[1])*z),(c.size[0],(y-b[1])*z)],fill=(255,255,0) if y%100==0 else (0,150,170));d.text((1,(y-b[1])*z),str(y),fill='yellow')
c.save(o)
