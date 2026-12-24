import sys
from PIL import Image
o=Image.new('RGB',(2000,2000),(70,200,90))
for j in range(4):
    i=Image.open(f'img/n{int(sys.argv[1])+j}.webp').convert('RGBA');o.paste(i,(j%2*1000,j//2*1000),i)
o.save('k1.png')
