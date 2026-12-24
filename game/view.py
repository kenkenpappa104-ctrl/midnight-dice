import sys
from PIL import Image
for n in sys.argv[1:]:
    i=Image.open(f'img/{n}.webp').convert('RGBA');o=Image.new('RGBA',i.size,(0,170,110,255));o.alpha_composite(i);o.convert('RGB').save(f'v{n}.png')
