# V5 (5 Dec): Pix's LEVEL UP (skill upgrade) window design. rembg cut-out (lvup_rb.png), inside made solid; subtitle, skill names,
# descriptions and value pills erased (row by row colour blend), medallion insides refilled (radial gradient), so live text sits on top.
import sys,os,json,numpy as np,cv2
from PIL import Image
D=sys.argv[1]
def rowfill(rgb,rc,pv=0,ws=3):
  x0,y0,x1,y1=rc;out=rgb.copy().astype(float)
  L=rgb[y0:y1,x0-ws:x0].astype(float).mean(1);R=rgb[y0:y1,x1:x1+ws].astype(float).mean(1)
  t=np.linspace(0,1,x1-x0)[None,:,None];out[y0:y1,x0:x1]=L[:,None,:]*(1-t)+R[:,None,:]*t
  return np.clip(out,0,255).astype(np.uint8)
src=np.asarray(Image.open(os.path.join(D,'lvup.png')).convert('RGB')).copy()
A=np.asarray(Image.open(os.path.join(D,'lvup_rb.png')).getchannel('A')).copy();rgb=src.copy()
SUB=(312,468,772,518);ROWS=[(296,590,954,724),(296,786,954,918),(296,982,957,1114)];MED=[(211,656),(211,852),(211,1050)];RI=int(sys.argv[2]) if len(sys.argv)>2 else 57
rgb=rowfill(rgb,SUB)
for rc in ROWS:rgb=rowfill(rgb,rc)
yy,xx=np.mgrid[0:rgb.shape[0],0:rgb.shape[1]]
for cx,cy in MED:
  d=np.hypot(xx-cx,yy-cy);ring=(d>RI-3)&(d<RI-1);c=rgb[ring].astype(float).mean(0);m=d<RI-1
  f=np.clip(1-d/RI,0,1)[...,None];col=c*(1+.55*f)
  rgb[m]=np.clip(col[m],0,255).astype(np.uint8)
b=(A>100).astype(np.uint8);ff=b.copy();h,w=b.shape;fl=np.zeros((h+2,w+2),np.uint8);cv2.floodFill(ff,fl,(0,0),1);inside=((b|(1-ff))>0).astype(np.uint8)
inside=cv2.erode(inside,np.ones((5,5),np.uint8));A=np.maximum(A,inside*255).astype(np.uint8)
ys,xs=np.where(A>8);bb=[int(xs.min()),int(ys.min()),int(xs.max())+1,int(ys.max())+1]
Image.fromarray(np.dstack([rgb,A])).crop(bb).save(os.path.join(D,'lvup.webp'),quality=92,method=6)
json.dump({'bb':bb,'W':src.shape[1],'H':src.shape[0],'SUB':SUB,'ROWS':ROWS,'MED':MED,'RI':RI},open(os.path.join(D,'lvup.json'),'w'));print(bb,os.path.getsize(os.path.join(D,'lvup.webp')))
