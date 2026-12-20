import sys,numpy as np
from rembg import new_session, remove
from PIL import Image
h,out,kind=sys.argv[1],sys.argv[2],sys.argv[3];data=[int(x) for x in sys.argv[4].split(',')]
im=Image.open('/home/claude/dice-cards/dev/art/sp/P_%s.png'%h).convert('RGB');W,H=im.size;f=640/max(W,H)
sm=im.resize((int(W*f),int(H*f)))
s=new_session('sam')
pr=[{'type':kind,'data':[int(b*f) for b in data],'label':1}]
m=np.array(remove(sm,session=s,sam_prompt=pr,only_mask=True).convert('L').resize((W,H),Image.BILINEAR))>128
np.save(out,m);print(out,m.sum())
