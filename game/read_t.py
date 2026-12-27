# read_t.js の続き：文字を消した絵から、文字の下の明るさを測る
import sys,json,re
from PIL import Image
import numpy as np
tag=sys.argv[1];J=json.load(open(f'rd_{tag}.json'));bad={};tot=0
lin=lambda c:np.where(c<=.03928,c/12.92,((c+.055)/1.055)**2.4)
lum=lambda a:(lin(np.asarray(a,float)/255)*[.2126,.7152,.0722]).sum(-1)
for j in J:
    im=np.asarray(Image.open(f"rd_{j['id']}b.png").convert('RGB'));L=j['L']
    for t in L:
        m=re.findall(r'[\d.]+',t['c'])
        if len(m)<3: continue
        tot+=1;c=np.array([float(x) for x in m[:3]]);a=(float(m[3]) if len(m)>3 else 1)*t['op'];x0,y0,x1,y1=[int(v) for v in t['b']]
        p=im[y0:y1+1,x0:x1+1].reshape(-1,3).astype(float)
        if not len(p): continue
        q=p*(1-a)+c*a;l1,l2=lum(q),lum(p);r=(np.maximum(l1,l2)+.05)/(np.minimum(l1,l2)+.05)
        w=np.percentile(r,15);need=2.0 if t['sh'] else 3.0  # 影か縁のある文字は、影が差をおぎなう
        if w<need: bad.setdefault(('薄い',str(t['p'])[:18],t['s'] if t['f']<0 else re.sub(r'\d+','#',t['s'])),[]).append((round(float(w),2),j['t']))
        if len(t['h'])>=2: bad.setdefault(('隠れ',str(t['p'])[:18],re.sub(r'\d+','#',t['s'])+' ←'+str(t['h'][0])[:20]),[]).append((0,j['t']))
    for i,t in enumerate(L):
        for u in L[i+1:]:
            if t['s']==u['s']: continue
            a,b=t['b'],u['b'];w=min(a[2],b[2])-max(a[0],b[0]);h=min(a[3],b[3])-max(a[1],b[1])
            if w>4 and h>5 and h>.35*min(a[3]-a[1],b[3]-b[1]): bad.setdefault(('重なり',str(t['p'])[:18]+'/'+str(u['p'])[:14],re.sub(r'\d+','#',t['s'][:12]+' × '+u['s'][:12])),[]).append((0,j['t']))
print(f'{tag} 場面{len(J)} 文字{tot} 気になる{len(bad)}')
for k,v in sorted(bad.items(),key=lambda x:(x[0][0],min(x[1]))): print(*k,'|',min(v)[0],f'{len(v)}場面',min(v)[1])
