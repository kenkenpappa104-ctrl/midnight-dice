# 背景が共通の絵から、背景だけの絵を作る（img/plate.jpg）。使い方: python3 plate.py n72 n73 ...
import sys,numpy as np
from PIL import Image,ImageFilter
A=[];W=[]
for n in sys.argv[1:]:
    A.append(np.asarray(Image.open(f'img/{n}.jpg').convert('RGB')).astype('f4'))
    a=Image.open(f'img/{n}.webp').getchannel('A').resize((1060,1060)).crop((30,30,1030,1030)).filter(ImageFilter.MaxFilter(11)).resize(A[-1].shape[1::-1])
    W.append(np.asarray(a)<40)
A=np.array(A);W=np.array(W);o=np.zeros(A.shape[1:],'f4')
for y in range(0,A.shape[1],100):
    B=np.where(W[:,y:y+100,:,None],A[:,y:y+100],np.nan)
    with np.errstate(all='ignore'):
        import warnings;warnings.simplefilter('ignore');o[y:y+100]=np.nanmedian(B,0)
U=np.isnan(o[...,0]);print("背景が見えない所",U.mean());o=np.nan_to_num(o);Image.fromarray((U*255).astype("u1")).save("img/plate_no.png")
Image.fromarray(o.astype('u1')).save('img/plate.jpg',quality=90)
