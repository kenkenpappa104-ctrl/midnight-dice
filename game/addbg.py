# 専用背景を取り込む：python3 addbg.py s0 元画像 → img/bg_s0.webp（あれば自動で使われる）
# 引数なしなら、img/bg_*.jpg から全部を作り直す（Q を変えて、全体の容量を調整するとき）
import sys,glob
from PIL import Image
from concurrent.futures import ThreadPoolExecutor
Q=50
def web(k): Image.open(f'img/bg_{k}.jpg').convert('RGB').resize((900,1600),1).save(f'img/bg_{k}.webp',quality=Q,method=6)
if len(sys.argv)>2:
    k,f=sys.argv[1:3];i=Image.open(f).convert('RGB')
    w,h=i.size;t=min(w,round(h*9/16));i=i.crop(((w-t)//2,0,(w-t)//2+t,h))
    i.save(f'img/bg_{k}.jpg',quality=90);web(k)
else:
    with ThreadPoolExecutor(4) as x: list(x.map(web,[p[7:-4] for p in glob.glob('img/bg_*.jpg')]))
