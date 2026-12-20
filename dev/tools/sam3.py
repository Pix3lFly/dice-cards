import sys,numpy as np,cv2
from rembg import new_session, remove
from PIL import Image
h=sys.argv[1];box=[int(x) for x in sys.argv[2].split(',')];extra=[tuple(int(t) for t in p.split(':')) for p in sys.argv[3:]]
s=new_session('sam')
im=Image.open('/home/claude/dice-cards/dev/art/sp/P_%s.png'%h).convert('RGBA');W,H=im.size;f=640/max(W,H)
sm=im.convert('RGB').resize((int(W*f),int(H*f)))
pr=[{'type':'rectangle','data':[int(b*f) for b in box],'label':1}]+[{'type':'point','data':[int(x*f),int(y*f)],'label':l} for x,y,l in extra]
m=np.array(remove(sm,session=s,sam_prompt=pr,only_mask=True).convert('L').resize((W,H),Image.BILINEAR))
b=(m>128).astype(np.uint8);n,lab,st,_=cv2.connectedComponentsWithStats(b,8);keep=np.zeros_like(b)
for i in range(1,n):
  if st[i,4]>1500:keep[lab==i]=1
inv=keep*255;msk=np.zeros((H+2,W+2),np.uint8);ff=inv.copy();cv2.floodFill(ff,msk,(0,0),255);keep=((inv|cv2.bitwise_not(ff))>0).astype(np.uint8)
al=cv2.GaussianBlur(keep.astype(np.float32),(3,3),0);a=np.array(im);a[...,3]=(np.minimum(al,1)*a[...,3]).astype(np.uint8)
ys,xs=np.where(a[...,3]>10);a=a[ys.min():ys.max()+1,xs.min():xs.max()+1];Image.fromarray(a).save('/tmp/samt/b_%s.png'%h)
o=Image.fromarray(a);bg=Image.new('RGBA',o.size,(40,30,60,255));bg.alpha_composite(o);bg.thumbnail((700,300));bg.save('/tmp/samt/chk_%s.png'%h);print(h,a.shape)
