import sys,numpy as np,cv2
from PIL import Image
h=sys.argv[1];masks=sys.argv[2].split(',');x0,x1=[int(v) for v in sys.argv[3].split(',')]
im=Image.open('/home/claude/dice-cards/dev/art/sp/P_%s.png'%h).convert('RGBA');W,H=im.size
keep=np.zeros((H,W),np.uint8)
for m in masks:keep|=np.load(m).astype(np.uint8)
keep[:,:x0]=0;keep[:,x1:]=0
n,lab,st,_=cv2.connectedComponentsWithStats(keep,8);k2=np.zeros_like(keep)
for i in range(1,n):
  if st[i,4]>1500:k2[lab==i]=1
inv=k2*255;msk=np.zeros((H+2,W+2),np.uint8);ff=inv.copy();cv2.floodFill(ff,msk,(0,0),255);k2=((inv|cv2.bitwise_not(ff))>0).astype(np.uint8)
k2=cv2.morphologyEx(k2,cv2.MORPH_OPEN,np.ones((5,5),np.uint8))
al=cv2.GaussianBlur(k2.astype(np.float32),(3,3),0);a=np.array(im);a[...,3]=(np.minimum(al,1)*a[...,3]).astype(np.uint8)
ys,xs=np.where(a[...,3]>10);a=a[ys.min():ys.max()+1,xs.min():xs.max()+1];Image.fromarray(a).save('/tmp/samt/b_%s.png'%h)
o=Image.fromarray(a);bg=Image.new('RGBA',o.size,(40,30,60,255));bg.alpha_composite(o);bg.thumbnail((700,300));bg.save('/tmp/samt/chk_%s.png'%h);print(a.shape)
