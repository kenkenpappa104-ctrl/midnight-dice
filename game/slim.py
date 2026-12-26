# 切り抜き絵の「透明の度合い」だけを軽くする（色のデータはそのまま写すので画質は変わらない）
#   python3 slim.py [品質] [--write]   すでに軽い絵はそのまま
import io,glob,struct,sys
import numpy as np
from PIL import Image
from concurrent.futures import ThreadPoolExecutor
def chunks(b):
    p=12;o=[]
    while p<len(b):
        n=struct.unpack('<I',b[p+4:p+8])[0];o.append((b[p:p+4],b[p+8:p+8+n]));p+=8+n+(n&1)
    return o
def join(c):
    d=b''.join(k+struct.pack('<I',len(v))+v+(b'\0' if len(v)&1 else b'') for k,v in c);return b'RIFF'+struct.pack('<I',len(d)+4)+b'WEBP'+d
def slim(f,q):
    b=open(f,'rb').read();c=chunks(b);old=dict(c)
    if b'ALPH' not in old:return f,b,b,0
    im=Image.open(f).convert('RGBA');best=b
    t=io.BytesIO();im.save(t,'webp',quality=0,alpha_quality=q,method=6);al=dict(chunks(t.getvalue())).get(b'ALPH')
    if al and len(al)<len(old[b'ALPH'])*.93:best=join([(k,al if k==b'ALPH' else v) for k,v in c])
    n=Image.open(io.BytesIO(best)).convert('RGBA');return f,b,best,int(np.abs(np.asarray(im)[...,3].astype(int)-np.asarray(n)[...,3]).max())
if __name__=='__main__':
    q=int(sys.argv[1]) if len(sys.argv)>1 else 40
    with ThreadPoolExecutor(4) as x:R=list(x.map(lambda f:slim(f,q),sorted(glob.glob('img/n*.webp')+glob.glob('img/hero.webp'))))
    print('品質',q,'前',sum(len(r[1]) for r in R),'後',sum(len(r[2]) for r in R),'透明の差の最大',max(r[3] for r in R))
    if '--write' in sys.argv:
        for f,a,b,_ in R:
            if a!=b:open(f,'wb').write(b)
