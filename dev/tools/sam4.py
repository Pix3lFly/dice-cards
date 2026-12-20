import sys,numpy as np,cv2
from rembg import new_session, remove
from PIL import Image
s=new_session('sam')
im=Image.open('/home/claude/dice-cards/dev/art/sp/P_h.png').convert('RGBA');W,H=im.size;f=640/max(W,H)
sm=im.convert('RGB').resize((int(W*f),int(H*f)))
def M(pr):return np.array(remove(sm,session=s,sam_prompt=pr,only_mask=True).convert('L').resize((W,H),Image.BILINEAR))>128
A=M([{'type':'rectangle','data':[int(b*f) for b in (150,896,1050,1300)],'label':1}])
B=M([{'type':'rectangle','data':[int(b*f) for b in (380,880,820,1010)],'label':1}])
gem=M([{'type':'point','data':[int(600*f),int(890*f)],'label':1}])
keep=(A|B).astype(np.uint8);keep[:, :165]=0;keep[:,1035:]=0
g=gem.astype(np.uint8);gy,gx=np.where(g);print('gem',gy.min() if len(gy) else None,len(gy))
if 0<len(gy)<20000:keep|=g
n,lab,st,_=cv2.connectedComponentsWithStats(keep,8);k2=np.zeros_like(keep)
for i in range(1,n):
  if st[i,4]>1500:k2[lab==i]=1
inv=k2*255;msk=np.zeros((H+2,W+2),np.uint8);ff=inv.copy();cv2.floodFill(ff,msk,(0,0),255);k2=((inv|cv2.bitwise_not(ff))>0).astype(np.uint8)
k2=cv2.morphologyEx(k2,cv2.MORPH_OPEN,np.ones((5,5),np.uint8))
al=cv2.GaussianBlur(k2.astype(np.float32),(3,3),0);a=np.array(im);a[...,3]=(np.minimum(al,1)*a[...,3]).astype(np.uint8)
ys,xs=np.where(a[...,3]>10);a=a[ys.min():ys.max()+1,xs.min():xs.max()+1];Image.fromarray(a).save('/tmp/samt/b_h.png')
o=Image.fromarray(a);bg=Image.new('RGBA',o.size,(40,30,60,255));bg.alpha_composite(o);bg.thumbnail((700,300));bg.save('/tmp/samt/chk_h.png');print(a.shape)
