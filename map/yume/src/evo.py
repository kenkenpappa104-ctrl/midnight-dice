# 3段階が横に並んだ1枚の絵から、2段階めと3段階めを切り出す：python3 map/yume/src/evo.py n8 元の絵 出す場所
# → 出す場所/n8b.jpg・n8c.jpg（正方形。まわりはその場の背景の色でうめ、矢印を消す）。このあと cut.py で切り抜く
# SPL＝名まえ:[2段階めの左右, 3段階めの左右, 矢印の四角…]（幅2000の絵の上の座標。並びかたは絵ごとに少しちがう）
import sys
import numpy as np
from PIL import Image
SPL={'n8':[(630,1268),(1288,1950),(600,645,722,725),(1165,645,1282,725)],'n4':[(692,1237),(1262,1955),(595,530,698,605),(1236,530,1340,605)],'n0':[(706,1285),(1285,1990),(625,640,730,710),(1220,640,1325,710)]}
def run(n,src,out):
    im=Image.open(src).convert('RGB');w,h=im.size
    if w!=2000: im=im.resize((2000,round(h*2000/w)),1)
    a=np.asarray(im).astype('f4');h,w,_=a.shape;f=lambda X,Y:np.stack([np.ones_like(X),X,Y,X*X,Y*Y,X*Y],-1)
    m=np.zeros((h,w),bool);m[:50]=m[-50:]=1;m[:,:40]=m[:,-40:]=1;y,x=np.nonzero(m);y=y[::53];x=x[::53];k=np.linalg.lstsq(f(x/w,y/h),a[y,x],rcond=None)[0]
    for (x0,x1),t in zip(SPL[n][:2],'bc'):
        s=h;c=(x0+x1)//2-s//2;Y,X=np.mgrid[0:s,0:s];q=(f(np.clip((X+c)/w,0,1),Y/h)@k).astype('f4');l=max(x0,0);r=min(x1,w);v=a[:,l:r].copy()
        for b0,c0,b1,c1 in SPL[n][2:]:
            p0,p1=max(b0,l),min(b1,r)
            if p0<p1: v[c0:c1,p0-l:p1-l]=q[c0:c1,p0-c:p1-c]
        q[:,l-c:r-c]=v;Image.fromarray(np.clip(q,0,255).astype('u1')).save(f'{out}/{n}{t}.jpg',quality=95)
for i in range(1,len(sys.argv)-1,2): run(sys.argv[i],sys.argv[i+1],sys.argv[-1])
