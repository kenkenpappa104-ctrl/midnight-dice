# 主人公の絵からアプリのアイコンを作る → ../icons/
import os
from PIL import Image,ImageDraw,ImageFilter
os.makedirs('../icons',exist_ok=True)
T=Image.open('img/title.webp').convert('RGB')
def die(s):  # 6の目の賽（傾き付き）
    q=4;n=s*q;d=Image.new('RGBA',(n*2,n*2),(0,0,0,0));D=ImageDraw.Draw(d);o=n//2
    D.rounded_rectangle((o,o,o+n,o+n),n//7,fill=(242,231,205,255),outline=(29,21,16,255),width=n//18)
    for x in(.3,.7):
        for y in(.24,.5,.76):
            r=n*.085;cx,cy=o+n*x,o+n*y;D.ellipse((cx-r,cy-r,cx+r,cy+r),fill=(20,15,22,255))
    return d.rotate(14,resample=3).resize((s*2,s*2),1)
def icon(box,dx,dy,ds,frame):
    S=1024;i=T.crop(box).resize((S,S),1).convert('RGBA')
    v=Image.new('L',(S,S),0);ImageDraw.Draw(v).ellipse((-60,-90,S+60,S+20),fill=255);v=v.filter(ImageFilter.GaussianBlur(120))
    i=Image.composite(i,Image.new('RGBA',(S,S),(13,11,16,255)),v.point(lambda a:90+a*165//255))
    d=die(ds);sh=Image.new('RGBA',d.size,(0,0,0,0));sh.putalpha(d.getchannel('A').point(lambda a:a*3//4));p=(dx-ds,dy-ds)
    L=Image.new('RGBA',(S,S),(0,0,0,0));L.paste(sh,(p[0]+8,p[1]+16));i=Image.alpha_composite(i,L.filter(ImageFilter.GaussianBlur(16)))
    L=Image.new('RGBA',(S,S),(0,0,0,0));L.paste(d,p);i=Image.alpha_composite(i,L)
    if frame:
        D=ImageDraw.Draw(i);D.rectangle((0,0,S-1,S-1),outline=(29,21,16),width=20);D.rectangle((20,20,S-21,S-21),outline=(201,162,90),width=16)
    return i.convert('RGB')
a=icon((395,20,745,370),770,770,300,1)   # ふつうのアイコン
m=icon((330,-30,810,450),660,690,215,0)  # 丸などに切り抜かれる端末用（大事な部分を中央80%に）
for n in(192,512): a.resize((n,n),1).save(f'../icons/icon-{n}.png',optimize=True); m.resize((n,n),1).save(f'../icons/maskable-{n}.png',optimize=True)
m2=icon((370,0,770,400),720,740,250,0); m2.resize((180,180),1).save('../icons/apple-touch-icon.png',optimize=True); a.resize((32,32),1).save('../icons/favicon-32.png')
