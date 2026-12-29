# ユメモンの絵の切り抜き：python3 map/yume/src/cut.py 名まえ 元の絵 [名まえ 元の絵 …]
# 無地のうすいグレーの背景を抜き、体の大きさをそろえて map/yume/art/名まえ.webp（900×900）に書く。元の絵は src/img/名まえ.jpg に残す
import sys,os
import numpy as np
from PIL import Image,ImageFilter
from scipy import ndimage as nd
H=os.path.dirname(os.path.abspath(__file__));ART=os.path.join(H,'../art');IMG=os.path.join(H,'img');N=900
# 閉じたすき間でも、背景でない所（しろ目など）を守る。名まえ:[(x,y)…] は「ここは背景」と教える点（元の絵を1000として）
HOLE={'n7b':[(631,477),(360,475),(398,512),(366,506),(641,526),(622,541),(338,527),(355,561),(633,622),(410,594),(324,632),(364,616),(583,609),(360,676),(322,700)],'n7c':[(690,456),(292,535),(326,549),(669,568),(331,609),(635,618),(338,636),(661,658),(618,674),(677,674),(362,674),(653,716),(334,719)],'n52':[(505,437),(390,636)],'n52b':[(542,337),(495,442),(524,492),(370,549),(364,581),(307,658)],'n52c':[(390,187),(295,223),(524,273),(554,321),(582,335),(507,434),(716,447),(523,445),(669,520),(779,657)],'n51c':[(593,123),(379,295),(357,304),(632,335),(326,349),(650,412),(416,490),(414,507)],'n36':[(504,851)],'n36b':[(559,845)],'n36c':[(503,837)],'n22c':[(357,800)],'n47b':[(636,653)],'n47c':[(611,363),(649,619)],'n40':[(626,789),(556,785),(591,789),(438,787),(357,793)],'n40b':[(620,767),(384,771),(667,777),(578,767),(441,772),(336,781),(600,376),(655,607),(516,324)],'n40c':[(378,760),(435,757),(325,771),(666,765),(602,766),(721,779),(680,255),(750,621),(321,336)],'n8b':[(572,261),(655,478),(636,511),(463,289),(566,285)],'n8c':[(473,228),(544,204),(304,421),(349,200),(625,197)],'n4b':[(612,520),(500,792)],'n4c':[(494,193),(438,252),(539,448),(412,709),(343,715),(409,753),(551,790)],'n20':[(776,497)],'n17':[(342,497),(324,549),(655,562),(642,512)],'n1':[(230,231),(227,207)],'n7':[(391,513),(563,510),(618,557),(418,512),(413,530),(678,563),(335,554),(324,565),(361,614),(296,635),(303,575),(417,586),(593,603),(721,650),(669,641)],'n46':[(559,255),(328,242),(641,296),(398,363),(464,274),(369,280),(264,314),(291,666),(272,685)],'n28':[(699,607)],'n4':[(655,530),(334,536)],'n0':[(683,573)],'n8':[(532,225),(297,512),(691,521)],'n11':[(335,464),(509,583),(432,503),(437,518),(463,552),(561,582),(483,602),(499,627),(564,649)]}
# 火などの光：[(x,y,半径,強さ)…]。強さは小さいほど濃い（なければ75）。うすい光を、すけるように残す
GLOW={'n23b':[(704,444,95,45),(704,555,64,45),(664,352,58,45)],'n23c':[(724,231,115,45),(733,373,67,45),(627,147,56,45),(683,384,38,45)],'n20':[(218,250,135,18)],'n31':[(503,205,112)],'n24':[(x,y,46) for x,y in [(389,181),(573,158),(686,221),(744,296),(775,397),(789,523),(772,670),(704,766),(275,336),(231,563),(264,678)]],'n8':[(300,625,60),(700,512,60),(292,380,45)],'n11':[(590,635,95,24),(612,592,40,40)],'n0':[(770,455,110)],'n4':[(205,560,75),(785,590,75)]}
# 体のまわりぜんぶの光：(背景とみなす差の上限,強さ)。ふちの線で止まる
SOFT={'n8b':(45,50),'n8c':(45,50),'n0b':(45,60),'n0c':(45,60),'n1':(45,60),'n9':(45,60),'n13':(45,40),'n46':(45,60),'n39':(45,60)}
# 足もとの影：(この高さより下, 影とみなす差の上限)。背景といっしょに消す
SHAD={**{f'n40{t}':(775,50) for t in('','b','c')},**{f'n36{t}':(862,62) for t in('','b','c')},**{f'n23{t}':(822,60) for t in('','b','c')}}
SOFT.update({**{f'n47{t}':(45,50) for t in('','b','c')},'n51':(22,30),'n51b':(45,50),'n51c':(45,50),'n7c':(16,40),**{f'n40{t}':(22,30) for t in('','b','c')},'n23':(45,50)})
def cut(name,src):
    im=Image.open(src).convert('RGB').resize((1600,1600),1);a=np.asarray(im).astype('f4')
    # 背景の色は、ふちから少しずつ変わるので、面でならす
    h,w,_=a.shape;m=np.zeros((h,w),bool);m[:60]=m[-60:]=1;m[:,:60]=m[:,-60:]=1
    y,x=np.nonzero(m);y=y[::97];x=x[::97];A=np.c_[np.ones(len(x)),x/w,y/h,(x/w)**2,(y/h)**2,x*y/w/h]
    Y,X=np.mgrid[0:h,0:w];B=np.stack([np.ones((h,w)),X/w,Y/h,(X/w)**2,(Y/h)**2,X*Y/w/h],-1)
    bg=np.stack([B@np.linalg.lstsq(A,a[y,x,c],rcond=None)[0] for c in range(3)],-1).astype('f4')
    d=np.abs(a-bg).max(-1);near=nd.binary_opening(d<7,iterations=1);lab,n=nd.label(near)
    out=set(np.unique(np.r_[lab[0],lab[-1],lab[:,0],lab[:,-1]]))-{0}
    size=nd.sum(near,lab,range(n+1))
    for px,py in HOLE.get(name,[]):
        k=lab[int(py*1.6),int(px*1.6)]
        if not k:  # 点がふちに重なったら、すぐ近くのいちばん広い所
            q=lab[int(py*1.6)-14:int(py*1.6)+15,int(px*1.6)-14:int(px*1.6)+15];q=q[q>0];k=np.bincount(q).argmax() if len(q) else 0
        if k: out.add(k)
        else: print(name,'背景でない点',px,py)
    if name in SHAD:
        sy,st=SHAD[name];l3,_=nd.label(np.isin(lab,list(out))|((d<st)&(Y/1.6>sy)));o3=np.isin(l3,list(set(np.unique(l3[np.isin(lab,list(out))]))-{0}))
    else: o3=0
    # 知らせ：閉じていて、背景と同じ色の大きな所
    for k in range(1,n+1):
        if size[k]>int(os.environ.get('MIN','500')) and k not in out:
            cy,cx=nd.center_of_mass(lab==k);print(name,'閉じた所',int(cx/1.6),int(cy/1.6),'広さ',int(size[k]))
    o=np.isin(lab,list(out))|(o3>0);fg=~o;fl,k=nd.label(fg);s=nd.sum(fg,fl,range(1,k+1));big=max(s)
    keep=np.isin(fl,[i+1 for i,v in enumerate(s) if v>max(60,big*.00015)])
    # 半透明：背景との差で決める（光や水たまりのふちを、やわらかく残す）。体の中は不透明
    inn=nd.binary_erosion(nd.binary_fill_holes(keep)&keep,iterations=4);al=np.clip((d-3)/22,0,1);al=np.where(inn,1,al)*keep
    gm=np.zeros_like(o)
    for gx,gy,gr,*dv in GLOW.get(name,[]):
        r_=np.hypot(X/1.6-gx,Y/1.6-gy);g=r_<gr;l2,_=nd.label((o|(d<70))&g);k=set(np.unique(l2[o&g]))-{0};z=nd.binary_dilation(np.isin(l2,list(k)),iterations=1)&g
        gv=np.clip((d-4)/(dv[0] if dv else 75),0,1)*np.clip((gr-r_)/(gr*.25),0,1);al=np.where(z,np.where(gm,np.maximum(al,gv),gv),al);gm=gm|z;inn=inn&~z
    if name in SOFT:
        t,v=SOFT[name];l2,_=nd.label(o|(d<t));z=np.isin(l2,list((set(np.unique(l2[o]))|{l2[int(q*1.6),int(p*1.6)] for p,q in HOLE.get(name,[])})-{0}))
        al=np.where(z,np.clip((d-3)/v,0,1)*(1-o3),al);inn=inn&~nd.binary_dilation(z,iterations=1)
        lz,_=nd.label(al>.02);al=al*np.isin(lz,list(set(np.unique(lz[al>.5]))-{0}))  # 体から離れた、見えないほどうすい光は消す
    al=np.asarray(Image.fromarray((al*255).astype('u1')).filter(ImageFilter.GaussianBlur(.7))).astype('f4')/255;al=np.where(inn,1,al)
    # ふちに残る背景の色を取りのぞく
    c=np.where(al[...,None]>.02,(a-bg*(1-al[...,None]))/np.maximum(al[...,None],.02),a);c=np.clip(c,0,255)
    r=Image.fromarray(np.dstack([c,al*255]).astype('u1'),'RGBA')
    x0,y0,x1,y1=Image.fromarray(((al>.05)*255).astype('u1')).getbbox();s=max(x1-x0,y1-y0);p=int(s*.04);s+=2*p
    q=Image.new('RGBA',(s,s));q.paste(r.crop((x0,y0,x1,y1)),((s-(x1-x0))//2,s-p-(y1-y0)))  # 足もとをそろえる
    q=q.resize((N,N),1);os.makedirs(ART,exist_ok=True);os.makedirs(IMG,exist_ok=True);q.save(f'{ART}/{name}.webp',quality=86,method=6)
    dst=f'{IMG}/{name}.jpg'
    if os.path.abspath(src)!=dst: Image.open(src).convert('RGB').resize((1400,1400),1).save(dst,quality=88)
    print(name,os.path.getsize(f'{ART}/{name}.webp')//1024,'KB')
if __name__=='__main__':
    a=sys.argv[1:]
    for i in range(0,len(a),2): cut(a[i],a[i+1])
