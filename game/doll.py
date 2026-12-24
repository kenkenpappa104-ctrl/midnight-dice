# 仮の絵：シグレの絵（img/n37）を左右反転・塗り替え・描き足しして、マリエッタ(n50)を作る。本番の絵が届いたら不要
import numpy as np,sys
from PIL import Image,ImageDraw,ImageFilter,ImageOps
from scipy import ndimage as nd
def base():
    j=Image.open('img/n37.jpg').convert('RGB').resize((1000,1000),1);p=Image.new('RGB',(1060,1060));p.paste(j,(30,30));p=ImageOps.mirror(p.resize((1000,1000),1))
    a=np.asarray(ImageOps.mirror(Image.open('img/n37.webp').convert('RGBA')))[...,3]>128
    a[:344,612:735]=0;a[262:285,300:372]=0
    L,n=nd.label(a);z=np.bincount(L.ravel());z[0]=0;a=L==z.argmax()
    d=nd.distance_transform_edt(a);return p,np.clip(d-6,0,1)
if __name__=='__main__' and len(sys.argv)>1:
    p,a=base();o=Image.new('RGB',(1000,1000),'#667');o.paste(p,(0,0),Image.fromarray((a*255).astype('u1')))
    x,y,w=map(int,sys.argv[1:4]);o=o.crop((x,y,x+w,y+w)).resize((1500,1500),1);D=ImageDraw.Draw(o);s=1500/w;st=20 if w<350 else 50
    for v in range(0,1000,st):
        if x<=v<x+w:D.line(((v-x)*s,0,(v-x)*s,1500),fill='#f0f');D.text(((v-x)*s+2,2),str(v),fill='#ff0')
        if y<=v<y+w:D.line((0,(v-y)*s,1500,(v-y)*s),fill='#f0f');D.text((2,(v-y)*s+2),str(v),fill='#ff0')
    o.save(sys.argv[4])
def grad(l,st):
    x=[s[0] for s in st];return np.stack([np.interp(l,x,[s[1][c]/255 for s in st]) for c in range(3)],-1)
def main():
    p,al=base();c=np.asarray(p).astype('f4')/255;l=(c*[.3,.55,.15]).sum(-1)
    def M(*qs,b=2.2):
        k=Image.new('L',(1000,1000),0);D=ImageDraw.Draw(k)
        for q in qs:D.polygon(q,fill=255)
        return np.asarray(k.filter(ImageFilter.GaussianBlur(b)))[...,None]/255.
    skin=M([(478,232),(492,212),(505,208),(522,212),(534,236),(531,258),(518,276),(503,285),(486,276),(474,258),(473,240)],
      [(484,280),(512,280),(533,303),(548,325),(550,336),(524,360),(486,338),(489,310)],[(441,309),(455,305),(471,318),(474,332),(462,343),(431,343),(432,325)],[(543,307),(556,315),(560,340),(548,332)],
      [(602,387),(625,383),(655,352),(672,345),(700,362),(690,378),(640,385),(610,415),(598,402)],[(405,410),(420,415),(418,450),(396,492),(385,528),(345,545),(325,522),(368,490),(390,440)],b=1.3)
    ivory=M([(541,565),(575,560),(579,650),(590,770),(660,800),(660,880),(150,880),(180,735),(270,745),(300,775),(420,800),(445,785),(472,700),(520,625)],b=2)*(1-skin)
    hair=M([(470,196),(440,235),(250,250),(240,420),(330,480),(352,462),(385,425),(420,392),(412,372),(414,358),(418,345),(430,342),(431,310),(455,302),(474,318),(480,345),(474,374),(466,352),(476,330),(472,250),(480,228),(500,206)],[(515,205),(545,205),(552,250),(580,320),(600,385),(585,352),(562,350),(552,338),(536,318),(524,300),(519,278),(531,258),(535,238),(524,214)],b=1.6)*(1-skin)
    crown=M([(445,130),(560,130),(556,190),(545,212),(526,200),(506,217),(484,200),(456,214)],[(452,218),(468,215),(468,240),(448,240)],b=.8)
    dress=(1-skin)*(1-ivory)*(1-hair)*(1-crown)
    ll=np.clip((l-.12)/.8,0,1)
    D_=grad(ll,[(0,(8,8,12)),(.35,(14,34,32)),(.62,(24,72,60)),(.85,(66,128,98)),(1,(214,222,176))])
    H_=grad(ll,[(0,(18,8,10)),(.4,(74,26,24)),(.7,(150,66,44)),(.92,(214,130,84)),(1,(250,206,160))])
    C_=grad(np.clip((l-.25)/.7,0,1),[(0,(30,18,8)),(.4,(120,80,30)),(.75,(206,160,78)),(1,(255,240,190))])
    I_=grad(ll,[(0,(20,16,18)),(.4,(92,82,76)),(.8,(196,182,156)),(1,(248,240,216))])
    S_=np.clip(c*[1.04,1.0,.95],0,1)
    o=c*0+S_*skin+I_*ivory+H_*hair*(1-crown)+C_*crown*(1-skin)+D_*dress*(1-hair)*(1-crown)
    w=skin+ivory+hair*(1-crown)+crown*(1-skin)+dress;o/=np.maximum(w,.01)
    # 目を緑に光らせる
    e=M([(476,237),(496,237),(496,249),(476,249)],[(512,238),(533,238),(533,250),(512,250)],b=.8);bl=np.clip((c[...,2]-c[...,0])*4,0,1)[...,None]*e
    o=o*(1-bl)+np.stack([l*.55,np.clip(l*1.5,0,1),l*.8],-1)*bl
    # 青い宝石 → 緑
    g=M([(495,305),(515,305),(520,335),(505,335)],b=.8)*np.clip((c[...,2]-c[...,0])*4,0,1)[...,None];o=o*(1-g)+np.stack([l*.4,l*1.1,l*.75],-1)*g
    body=Image.fromarray((np.clip(o,0,1)*255).astype('u1')).convert('RGBA');body.putalpha(Image.fromarray((al*255).astype('u1')))
    q=4;Z=lambda:Image.new('RGBA',(1000*q,1000*q),(0,0,0,0));s=lambda P:[(x*q,y*q) for x,y in P]
    def bez(a,b,sag,n=40):
        m=((a[0]+b[0])/2+sag[0],(a[1]+b[1])/2+sag[1]);return[((1-t)**2*a[0]+2*t*(1-t)*m[0]+t*t*b[0],(1-t)**2*a[1]+2*t*(1-t)*m[1]+t*t*b[1]) for t in np.linspace(0,1,n)]
    T=[(588,196),(752,232),(690,150),(655,276)]  # 操り手板の先
    ST=[(T[0],(452,190),(-10,24)),(T[0],(438,312),(6,40)),(T[2],(508,135),(0,-34)),(T[3],(684,362),(6,0)),(T[1],(742,590),(26,0)),(T[1],(712,705),(40,20)),(T[3],(572,318),(-6,20))]
    back,front=Z(),Z()
    def line(L,pts,col,w):ImageDraw.Draw(L).line(s(pts),fill=col,width=int(w*q),joint='curve')
    for i,(a,b,g_) in enumerate(ST):
        L=front if i in(3,6) else back;pts=bez(a,b,g_);line(L,pts,(10,20,16,255),4.6);line(L,pts,(190,255,214,255),2)
    # 板（木と真鍮）
    F=ImageDraw.Draw(front)
    for a,b in((T[0],T[1]),(T[2],T[3])):
        line(front,[a,b],(16,10,10,255),23);line(front,[a,b],(84,50,32,255),16);dx,dy=b[0]-a[0],b[1]-a[1];n=np.hypot(dx,dy);nx,ny=-dy/n*4,dx/n*4
        for t in(-1,-.35,.4):line(front,[(a[0]+nx*t+dx*.04,a[1]+ny*t+dy*.04),(b[0]+nx*t-dx*.06,b[1]+ny*t-dy*.06)],((150,98,60,255),(56,32,22,255),(118,72,44,255))[int((t+1)*1.5)],1.4)
        for x,y in(a,b):F.ellipse(s([(x-14,y-14),(x+14,y+14)]),fill=(16,10,10,255));F.ellipse(s([(x-10,y-10),(x+10,y+10)]),fill=(176,130,60,255));F.ellipse(s([(x-7,y-8),(x+1,y-1)]),fill=(250,226,160,255));F.ellipse(s([(x-3,y-3),(x+4,y+4)]),fill=(40,24,14,255))
    cx,cy=671,213;F.ellipse(s([(cx-22,cy-22),(cx+22,cy+22)]),fill=(16,10,10,255));F.ellipse(s([(cx-17,cy-17),(cx+17,cy+17)]),fill=(186,140,66,255));F.ellipse(s([(cx-10,cy-10),(cx+10,cy+10)]),fill=(20,60,48,255));F.ellipse(s([(cx-7,cy-8),(cx+3,cy+1)]),fill=(150,255,204,255))
    # 球体関節・ひび・頬
    mk=Z();K=ImageDraw.Draw(mk);ink=(44,30,34,255)
    for pts,w_ in(([(431,330),(446,338),(466,334)],2),([(612,384),(620,392),(622,402)],2),([(650,357),(656,366),(655,378)],2),([(397,440),(407,447),(418,446)],2),([(368,490),(378,497),(390,497)],2),
      ([(526,214),(521,224),(526,231),(520,238)],1.5),([(521,224),(514,221)],1.1),([(524,250),(521,259),(526,266),(522,273)],1.5),([(521,259),(514,262),(511,268)],1.1),([(526,266),(530,262)],1.1),
      ([(496,276),(495,283)],1.2),([(510,276),(511,282)],1.2),([(452,309),(448,318),(454,324),(449,333)],1.3)):K.line(s(pts),fill=ink,width=int(w_*q),joint='curve')
    for x,y in((487,258),(521,256)):
        b=Z();ImageDraw.Draw(b).ellipse(s([(x-7,y-4),(x+7,y+5)]),fill=(214,84,84,120));mk=Image.alpha_composite(b.filter(ImageFilter.GaussianBlur(2.4*q)),mk)
    dn=lambda L:L.resize((1000,1000),1)
    r=dn(back);r.alpha_composite(body);r.alpha_composite(dn(mk));r.alpha_composite(dn(front))
    # 糸の淡い光と、生成り色のフチ
    a=np.asarray(r)[...,3]>110;d=nd.distance_transform_edt(~a);R=Image.new('RGBA',(1000,1000),(232,222,200,0));R.putalpha(Image.fromarray((np.clip(5.2-d,0,1)*255).astype('u1')));R.alpha_composite(r)
    # 絵を枠いっぱいに
    b=R.getbbox();m=max(b[2]-b[0],b[3]-b[1]);z=940/m;n=R.crop(b).resize((int((b[2]-b[0])*z),int((b[3]-b[1])*z)),1);O=Image.new('RGBA',(1000,1000),(232,222,200,0));O.paste(n,((1000-n.width)//2,985-n.height));print('bbox',b,z)
    O.save('img/n50.webp',quality=74,method=6)
if __name__=='__main__' and len(sys.argv)<2:main()
