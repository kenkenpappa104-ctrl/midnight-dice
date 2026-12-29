# 背景の取りこみ：python3 map/yume/src/addbg.py bg_0 元の絵 → art/bg_0.webp（900×1600）。元の絵は src/img/ に残す。bg_0 は、町のほかの画面の背景 bg にも使う
import sys,os
from PIL import Image
H=os.path.dirname(os.path.abspath(__file__));k,f=sys.argv[1:3];im=Image.open(f).convert('RGB');w,h=im.size;t=min(w/9,h/16);x,y=int((w-t*9)/2),int((h-t*16)/2)
q=im.crop((x,y,int(x+t*9),int(y+t*16)));d=f'{H}/img/{k}.jpg'
if os.path.abspath(f)!=d: q.save(d,quality=90)
for n in [k]+(['bg'] if k=='bg_0' else []): q.resize((900,1600),1).save(f'{H}/../art/{n}.webp',quality=82,method=6)
print(k,im.size,os.path.getsize(f'{H}/../art/{k}.webp')//1024,'KB')
