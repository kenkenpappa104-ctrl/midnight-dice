# いただいた絵に共通する背景（霧の街）だけを、人物を除いた中央値で復元する
import numpy as np,glob
from PIL import Image,ImageFilter
from scipy import ndimage as nd
N=1200;im=[];mk=[]
for f in sorted(glob.glob('img/*.jpg')):
    k=f[4:-4]
    try:w=Image.open(f'img/{k}.webp').convert('RGBA')
    except Exception:continue
    # webpは1060の枠に30の余白 → 元の座標へ戻す
    a=w.split()[3].resize((1060,1060)).crop((30,30,1030,1030)).resize((N,N)).filter(ImageFilter.MaxFilter(31))
    im.append(np.asarray(Image.open(f).convert('RGB').resize((N,N),1)));mk.append(np.asarray(a)>10)
im=np.stack(im);mk=np.stack(mk);print(im.shape,(~mk).sum(0).min(),((~mk).sum(0)<3).mean())
import warnings;warnings.simplefilter('ignore')
m=np.concatenate([np.nanmedian(np.where(mk[:,y:y+100,:,None],np.nan,im[:,y:y+100].astype('f4')),0) for y in range(0,N,100)]);bad=((~mk).sum(0)<2)|np.isnan(m).any(-1)
# 足りない所は、粗い解像度から順に、まわりの色をなめらかに広げて埋める
w=(~bad).astype('f4');v=np.nan_to_num(m)*w[...,None]
def fill(v,w):
    if v.shape[0]<8 or w.min()>0:return v/np.maximum(w,1e-6)[...,None]
    h=v.shape[0]//2;V=v[:2*h,:2*h].reshape(h,2,h,2,3).mean((1,3));W=w[:2*h,:2*h].reshape(h,2,h,2).mean((1,3))
    U=fill(V,W);U=np.stack([nd.zoom(U[...,i],v.shape[0]/h,order=1) for i in range(3)],-1)[:v.shape[0],:v.shape[1]]
    c=np.minimum(w,1)[...,None];return v+(1-c)*U
f=fill(v,w);f=np.stack([nd.gaussian_filter(f[...,i],14) for i in range(3)],-1)
al=np.clip(nd.distance_transform_edt(~bad)/22,0,1)[...,None];o=np.nan_to_num(m)*al+f*(1-al)
o+=np.random.default_rng(1).normal(0,1.6,o.shape[:2])[...,None] # 段差を防ぐ粒子
i=Image.fromarray(o.clip(0,255).astype('u1'));i.save('bg.png');i.save('img/bg.webp',quality=72,method=6)
