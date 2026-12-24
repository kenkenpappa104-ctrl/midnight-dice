# tmpart/nX.png に生成り色のフチをつけて img/nX.webp にする
import glob,numpy as np,sys
from PIL import Image
from scipy import ndimage as nd
for f in sorted(glob.glob('tmpart/n*.png')):
    i=Image.open(f).convert('RGBA');q=np.asarray(i).astype('f4');a=q[...,3]
    # 厚塗りの絵に合わせて、くすませて暗くし、下ほど影を落とす
    c=q[...,:3]/255;g=c.mean(-1,keepdims=True);hot=np.clip((c.max(-1,keepdims=True)-.8)*4,0,1)*np.clip((c.max(-1,keepdims=True)-c.min(-1,keepdims=True)-.45)*4,0,1)
    m=(g+(c-g)*.78)**1.18*.86;y=np.linspace(0,1,c.shape[0])[:,None,None];m=m*(1-.34*y**1.6)
    n=nd.gaussian_filter(np.random.default_rng(3).random(g.shape[:2]),2.2);n=((n-n.mean())/n.std())[...,None];m=m*(1+.035*n)+np.array([.008,.012,.03])
    m=m*(1-hot*.7)+c*hot*.7;q[...,:3]=np.clip(m,0,1)*255;i=Image.fromarray(q.astype('u1'))
    d=nd.distance_transform_edt(~(a>200));r=np.clip(5.5-d,0,1)*255
    o=Image.new('RGBA',i.size,(232,222,200,0));o.putalpha(Image.fromarray(r.astype('u1')));o.alpha_composite(i)
    o.resize((760,760),1).save('img/'+f.split('/')[1][:-4]+'.webp',quality=58,method=5)
