# 外伝の専用背景を取り込む：python3 addbg.py s0 元画像 → img/bg_s0.webp（あれば自動で使われる）
import sys
from PIL import Image
k,f=sys.argv[1:3];i=Image.open(f).convert('RGB')
w,h=i.size;t=min(w,round(h*9/16));i=i.crop(((w-t)//2,0,(w-t)//2+t,h))
i.save(f'img/bg_{k}.jpg',quality=90)
i.resize((900,1600),1).save(f'img/bg_{k}.webp',quality=76,method=6)
