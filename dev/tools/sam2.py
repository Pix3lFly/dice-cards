import sys,numpy as np,cv2
from rembg import new_session, remove
from PIL import Image
P={'f':[(600,956,1),(600,1076,1),(260,1076,1),(940,1076,1),(600,1176,1),(130,1046,1),(1070,1046,1),(60,1206,0),(1100,1206,0),(400,872,0),(800,872,0)],
'h':[(600,956,1),(600,1076,1),(230,1076,1),(970,1076,1),(600,1176,1),(90,1056,1),(1110,1056,1),(100,906,0),(400,880,0),(900,880,0),(400,1236,0),(800,1236,0)]}
h=sys.argv[1];s=new_session('sam')
im=Image.open('/home/claude/dice-cards/dev/art/sp/P_%s.png'%h).convert('RGBA');W,H=im.size;f=640/max(W,H)
sm=im.convert('RGB').resize((int(W*f),int(H*f)))
pr=[{'type':'point','data':[int(x*f),int(y*f)],'label':l} for x,y,l in P[h]]
m=np.array(remove(sm,session=s,sam_prompt=pr,only_mask=True).convert('L').resize((W,H),Image.BILINEAR))
b=(m>128).astype(np.uint8);n,lab,st,_=cv2.connectedComponentsWithStats(b,8);keep=np.zeros_like(b)
for i in range(1,n):
  if st[i,4]>2000:keep[lab==i]=1
inv=keep*255;msk=np.zeros((H+2,W+2),np.uint8);ff=inv.copy();cv2.floodFill(ff,msk,(0,0),255);keep=((inv|cv2.bitwise_not(ff))>0).astype(np.uint8)
al=cv2.GaussianBlur(keep.astype(np.float32),(3,3),0);a=np.array(im);a[...,3]=(np.minimum(al,1)*a[...,3]).astype(np.uint8)
ys,xs=np.where(a[...,3]>10);a=a[ys.min():ys.max()+1,xs.min():xs.max()+1];Image.fromarray(a).save('/tmp/samt/b_%s.png'%h)
o=Image.fromarray(a);bg=Image.new('RGBA',o.size,(40,30,60,255));bg.alpha_composite(o);bg.thumbnail((700,300));bg.save('/tmp/samt/chk_%s.png'%h);print(h,a.shape)
