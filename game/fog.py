# bg.png の中央に霧を描き足して、共通背景を仕上げる → img/bg.webp
import numpy as np,scipy.ndimage as nd
from PIL import Image,ImageDraw
o=np.asarray(Image.open('bg.png').convert('RGB')).astype('f4');N=1200;r=np.random.default_rng(5)
cl=sum(nd.gaussian_filter(nd.zoom(r.random((k*2,k)),(N/k/2,N/k),order=3)[:N,:N],1)*a for k,a in[(5,.45),(10,.28),(22,.17),(50,.1)]);cl=(cl-cl.mean())/cl.std()
y=np.arange(N);ys=[0,150,330,480,620,760,880,1200]
C=np.array([[24,38,54],[36,56,72],[62,88,102],[92,122,130],[126,154,158],[132,140,154],[120,116,134],[120,116,134]],'f4')
g=np.stack([np.interp(y,ys,C[:,i]) for i in range(3)],-1)[:,None,:]+0*o
x=np.arange(N)[None,:,None];g=g+np.clip((x-560)/500,0,1)*np.array([6,-14,0])   # 右は紫がかる
g=g+(cl*11)[...,None]
M=Image.new('L',(N,N),0);d=ImageDraw.Draw(M)
d.polygon([(430,300),(560,230),(700,250),(800,300),(850,420),(880,520),(860,600),(930,690),(930,800),(860,880),(690,905),(560,880),(360,880),(345,740),(440,600)],fill=255)
m=nd.gaussian_filter(np.asarray(M).astype('f4')/255,26);m=np.clip(m+(cl*.10)*(m>.02)*(m<.98),0,1)[...,None]
o=o*(1-m)+g*m
# 石畳に残った影のかすは、やわらかい落ち影にまとめる
M=Image.new('L',(N,N),0);d=ImageDraw.Draw(M);d.polygon([(690,935),(760,900),(850,893),(880,925),(840,965),(740,975)],fill=255);s=nd.gaussian_filter(np.asarray(M).astype('f4')/255,14)[...,None]
o=o*(1-s*.93)+(np.array([92,84,80])+cl[...,None]*5)*s*.93
i=Image.fromarray(o.clip(0,255).astype('u1'));i.save('bg2.png');i.save('img/bg.webp',quality=74,method=6)
