import sys,numpy as np,cv2
from rembg import new_session, remove
from PIL import Image
PTS={'v':[(195,325),(200,370),(60,355),(330,355)],'s':[(200,335),(210,352),(30,350),(372,348)],'f':[(200,318),(200,358),(60,360),(340,360)],
'i':[(205,322),(205,358),(40,358),(370,358)],'h':[(200,318),(200,357),(50,350),(350,350)]}
s=new_session('sam')
for h in sys.argv[1]:
  im=Image.open('/home/claude/dice-cards/dev/art/sp/P_%s.png'%h).convert('RGBA');W,H=im.size;sc=min(400/W,440/H)
  pr=[{"type":"point","data":[int(x/sc),int(y/sc)],"label":1} for x,y in PTS[h]]
  f=640/max(W,H);sm=im.convert('RGB').resize((int(W*f),int(H*f)));pr=[{'type':'point','data':[int(x/sc*f),int(y/sc*f)],'label':1} for x,y in PTS[h]]
  m=np.array(remove(sm,session=s,sam_prompt=pr,only_mask=True).convert('L').resize((W,H),Image.BILINEAR))
  b=(m>128).astype(np.uint8)
  n,lab,st,_=cv2.connectedComponentsWithStats(b,8)
  keep=np.zeros_like(b)
  for i in range(1,n):
    if st[i,4]>2000:keep[lab==i]=1
  inv=keep*255;msk=np.zeros((H+2,W+2),np.uint8);ff=inv.copy();cv2.floodFill(ff,msk,(0,0),255);keep=((inv|cv2.bitwise_not(ff))>0).astype(np.uint8)
  al=cv2.GaussianBlur(keep.astype(np.float32),(3,3),0)
  a=np.array(im);a[...,3]=(np.minimum(al,1)*a[...,3]).astype(np.uint8)
  ys,xs=np.where(a[...,3]>10);a=a[ys.min():ys.max()+1,xs.min():xs.max()+1]
  Image.fromarray(a).save('/tmp/samt/b_%s.png'%h)
  o=Image.fromarray(a);bg=Image.new('RGBA',o.size,(40,30,60,255));bg.alpha_composite(o);bg.thumbnail((700,300));bg.save('/tmp/samt/chk_%s.png'%h);print(h,a.shape)
