# flick_t.js の続き：A→B→A となるコマ（一瞬だけ別の絵）と、まっ黒・まっ白のコマを探す
import sys,json,itertools
from PIL import Image
import numpy as np
D=sys.argv[1];F=json.load(open(D+'/f.json'))
d=lambda a,b:(np.abs(a-b)>75).mean()  # はっきり変わった面積の割合（揺れや淡い光の演出は数えない）
# コマは前後して届くことがあるので、時刻の順に並べる
for t,g in itertools.groupby(F,key=lambda x:x[0]):
    g=sorted(g,key=lambda x:x[2]);A=[np.asarray(Image.open(f'{D}/{f}').convert('L').resize((78,78)),float) for _,f,_ in g];bad=[]
    for i in range(1,len(A)-1):
        for j in range(i+1,min(i+5,len(A))):
            p,q=d(A[i-1],A[i]),d(A[j],A[i])
            if p>.06 and q>.06 and d(A[i-1],A[j])<.4*min(p,q):
                bad.append((g[i][1],round(p*100),g[j][2]-g[i][2]));break
    m=[a.mean() for a in A];ex=[g[i][1] for i in range(len(A)) if m[i]<4 or m[i]>235]
    print('NG' if bad or ex else 'OK',t,f'{len(A)}コマ',('一瞬 '+' '.join(f'{f}({p}%,{ms}ms)' for f,p,ms in bad[:6])) if bad else '',('黒か白 '+' '.join(ex[:4])) if ex else '')
