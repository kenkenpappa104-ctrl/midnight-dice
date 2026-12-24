import sys
from PIL import Image
out,h,*fs=sys.argv[1:];ims=[Image.open(f).convert('RGB') for f in fs];ims=[i.resize((int(i.width*int(h)/i.height),int(h))) for i in ims]
o=Image.new('RGB',(sum(i.width+5 for i in ims),int(h)));x=0
for i in ims:o.paste(i,(x,0));x+=i.width+5
o.save(out)
