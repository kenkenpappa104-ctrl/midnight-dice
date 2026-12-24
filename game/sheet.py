import re
from PIL import Image
B=dict((k,eval(v)) for k,v in re.findall(r'(n\d+):(\[[\d,]+\])',open('mkimg.py').read()))
for p,(a,b) in enumerate([(31,41),(41,50)]):
    o=Image.new('RGB',(2000,1160),(44,54,70))
    for j,k in enumerate(range(a,b)):
        i=Image.open(f'img/n{k}.webp').convert('RGBA').resize((1000,1000));t=i.resize((400,400));o.paste(t,(j%5*400,j//5*580),t)
        x,y,w=B[f'n{k}'];c=i.crop((x,y,x+w,y+w)).resize((170,170));o.paste(c,(j%5*400+110,j//5*580+402),c)
    o.save(f'k{p+1}.png')
