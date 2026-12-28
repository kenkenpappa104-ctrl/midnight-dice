# 設定資料集の一覧に使う、小さい絵を作る（新しくなった絵だけ）
from PIL import Image
from multiprocessing import Pool
import glob,os
os.chdir(os.path.dirname(os.path.abspath(__file__))+'/..')
def one(f):
    o='book/t/'+('n30.webp' if f=='art/navi.webp' else os.path.basename(f))
    if os.path.exists(o) and os.path.getmtime(o)>=os.path.getmtime(f):return 0
    i=Image.open(f)
    if '/bg_' in f:i=i.crop((0,int(i.height*.22),i.width,int(i.height*.22)+int(i.width*.62))).resize((480,298),3)
    else:i=i.crop(i.getbbox());i.thumbnail((400,400),3)
    i.save(o,quality=80,method=4);return 1
if __name__=='__main__':
    os.makedirs('book/t',exist_ok=True)
    with Pool(4) as p:print('小さい絵',sum(p.map(one,glob.glob('art/n[0-9]*.webp')+['art/navi.webp']+['art/hero.webp']+glob.glob('art/bg_*.webp'))))
