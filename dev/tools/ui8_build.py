# V5 (5 Dec): Pix's shop / jail break / monster fight window designs (board game). rembg cut-out (<name>_rb.png), inside made solid;
# all live parts erased: big areas (cards, dice, gold pill, buttons, subtitle) by a smooth inpaint done at 1/4 size, text on banners and
# pills by a row-by-row colour blend (keeps the banner / pill shading). usage: ui8_build.py <dir>
import sys,os,json,numpy as np,cv2
from PIL import Image
D=sys.argv[1]
def rowfill(rgb,rc,ws=3):
  x0,y0,x1,y1=rc;out=rgb.copy().astype(float)
  L=rgb[y0:y1,x0-ws:x0].astype(float).mean(1);R=rgb[y0:y1,x1:x1+ws].astype(float).mean(1)
  t=np.linspace(0,1,x1-x0)[None,:,None];out[y0:y1,x0:x1]=L[:,None,:]*(1-t)+R[:,None,:]*t
  return np.clip(out,0,255).astype(np.uint8)
def smooth(rgb,mask,sig=12):
  # normalised blur: the erased areas get the panel colour around them (brown pixels only, gold frame and bright bits left out)
  h,w=mask.shape;s=4;sm=cv2.resize(rgb,(w//s,h//s),interpolation=cv2.INTER_AREA).astype(np.float32);mm=cv2.resize(mask,(w//s,h//s),interpolation=cv2.INTER_NEAREST)
  mm=cv2.dilate(mm,np.ones((5,5),np.uint8));hsv=cv2.cvtColor(sm.astype(np.uint8),cv2.COLOR_RGB2HSV);v=hsv[...,2].astype(np.float32);sat=hsv[...,1]
  hue=hsv[...,0];wt=((mm==0)&(v<175)&(v>25)&(hue>=4)&(hue<=28)).astype(np.float32)
  f=None
  for sg in (sig*6,sig*2.5,sig):
    num=cv2.GaussianBlur(sm*wt[...,None],(0,0),sg);den=cv2.GaussianBlur(wt,(0,0),sg)[...,None];g=num/np.maximum(den,1e-6)
    f=g if f is None else np.where(den>.04,g,f)
  up=cv2.resize(f,(w,h),interpolation=cv2.INTER_CUBIC);a=cv2.GaussianBlur(mask.astype(np.float32),(0,0),4)[...,None]
  return np.clip(rgb*(1-a)+up*a,0,255).astype(np.uint8)
SPEC={
 'shop':{'big':[(150,258,1018,1200)],'keep':[(0,985,345,1400),(818,995,1200,1400),(60,150,205,365),(960,150,1120,365)],'rows':[]},
 'jail':{'big':[(245,306,1000,382),(205,376,1058,532),(80,634,1162,980),(228,990,1014,1058)],'keep':[],'cut':1100,'rows':[(366,546,896,606)]},
 'mon': {'big':[(135,306,1106,382),(205,376,1058,532),(80,630,1162,972)],'keep':[],'rows':[(366,546,896,606),(226,998,716,1050),(900,998,1112,1050)]}}
info={}
for n,S in SPEC.items():
  src=np.asarray(Image.open(os.path.join(D,n+'.png')).convert('RGB')).copy();A=np.asarray(Image.open(os.path.join(D,n+'_rb.png')).getchannel('A')).copy()
  rgb=src.copy()
  for rc in S['rows']:rgb=rowfill(rgb,rc)
  m=np.zeros(rgb.shape[:2],np.uint8)
  for x0,y0,x1,y1 in S['big']:m[y0:y1,x0:x1]=1
  for x0,y0,x1,y1 in S['keep']:m[y0:y1,x0:x1]=0
  rgb=smooth(rgb,m)
  b=(A>100).astype(np.uint8);ff=b.copy();h,w=b.shape;fl=np.zeros((h+2,w+2),np.uint8);cv2.floodFill(ff,fl,(0,0),1);inside=((b|(1-ff))>0).astype(np.uint8)
  inside=cv2.erode(inside,np.ones((5,5),np.uint8));A=np.maximum(A,inside*255).astype(np.uint8);A=np.maximum(A,m*255).astype(np.uint8)
  if S.get('cut'):A[S['cut']:]=0
  ys,xs=np.where(A>8);bb=[int(xs.min()),int(ys.min()),int(xs.max())+1,int(ys.max())+1]
  Image.fromarray(np.dstack([rgb,A])).crop(bb).save(os.path.join(D,n+'8.webp'),quality=90,method=6)
  info[n]={'bb':bb,'W':w,'H':h};print(n,bb,os.path.getsize(os.path.join(D,n+'8.webp')))
json.dump(info,open(os.path.join(D,'ui8.json'),'w'))
