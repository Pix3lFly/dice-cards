# V5 (4 Dec): build the window art from Pix's designs (see ui5_spec.py). Input: <name>.png (design) and <name>_rb.png (rembg cut-out,
# isnet-general-use). Output: out/<name>.webp (lossless) + sprites. usage: ui5_build.py <dir>
import sys,os,io,json,numpy as np,cv2
sys.path.insert(0,os.path.dirname(__file__));from ui5_spec import SPEC
from PIL import Image
D=sys.argv[1];O=os.path.join(D,'out');os.makedirs(O,exist_ok=True)
QM={'dl':(335,770,400,860),'dr':(812,772,877,862),'btn':(312,912,430,978)}   # "?" and "Roll" inside the sprites
def inpaint(rgb,mask,r=9):return cv2.inpaint(rgb,(mask>0).astype(np.uint8)*255,r,cv2.INPAINT_TELEA)
def rectmask(sh,rc,pad=5):m=np.zeros(sh[:2],np.uint8);x0,y0,x1,y1=rc;m[max(0,y0-pad):y1+pad,max(0,x0-pad):x1+pad]=255;return m
def rowfill(rgb,rc,pv=3,ws=4):
  '''erase text: every row of the box is refilled by blending the colours just left and right of it (keeps plate/ribbon gradients)'''
  x0,y0,x1,y1=rc;y0-=pv;y1+=pv;out=rgb.copy().astype(float)
  L=rgb[y0:y1,x0-ws:x0].astype(float).mean(1);R=rgb[y0:y1,x1:x1+ws].astype(float).mean(1)
  t=np.linspace(0,1,x1-x0)[None,:,None];out[y0:y1,x0:x1]=L[:,None,:]*(1-t)+R[:,None,:]*t
  # a little texture back: add the high-frequency part of a vertically-shifted copy is risky; keep it smooth but blend 2px edges
  return np.clip(out,0,255).astype(np.uint8)
def panel_like(a):
  r,g,b=[a[...,i].astype(int) for i in range(3)];return ((b>r+25)&(b>90))|((r>120)&(g<95)&(b<95)&(r>g+50))
for name,S in SPEC.items():
  src=np.asarray(Image.open(os.path.join(D,name+'.png')).convert('RGB')).copy()
  A=np.asarray(Image.open(os.path.join(D,name+'_rb.png')).getchannel('A')).copy()
  rgb=src.copy();info={}
  # sprites first (from the untouched design)
  for k,(x0,y0,x1,y1) in S.get('S',{}).items():
    cr=src[y0:y1,x0:x1].copy();m=(~panel_like(cr)).astype(np.uint8)
    m=cv2.morphologyEx(m,cv2.MORPH_OPEN,np.ones((3,3),np.uint8));n,lab,st,_=cv2.connectedComponentsWithStats(m);big=1+np.argmax(st[1:,cv2.CC_STAT_AREA]);m=(lab==big).astype(np.uint8)
    ff=m.copy();h,w=ff.shape;fl=np.zeros((h+2,w+2),np.uint8);cv2.floodFill(ff,fl,(0,0),1);m=m|(1-ff)   # fill holes
    m=cv2.GaussianBlur(m.astype(np.float32),(3,3),0)
    q=QM[k];qm=np.zeros(cr.shape[:2],np.uint8);qm[q[1]-y0:q[3]-y0,q[0]-x0:q[2]-x0]=255;cr=inpaint(cr,qm,7)
    Image.fromarray(np.dstack([cr,(m*255).astype(np.uint8)])).save(os.path.join(O,f'{name}_{k}.webp'),lossless=True,quality=100,method=6)
    info[k]=[x0,y0,x1,y1]
    big=np.zeros(rgb.shape[:2],np.uint8);big[y0:y1,x0:x1]=(cv2.dilate((m>.05).astype(np.uint8),np.ones((7,7),np.uint8))*255);rgb=inpaint(rgb,big,7)
  if 'ring' in S:
    cx,cy,ri,ro=S['ring'];yy,xx=np.mgrid[0:rgb.shape[0],0:rgb.shape[1]];rr=np.hypot(xx-cx,yy-cy)
    al=np.clip((rr-(ri-2))/3,0,1)*np.clip(((ro)-rr)/7,0,1);x0,y0,x1,y1=int(cx-ro-2),int(cy-ro-2),int(cx+ro+3),int(cy+ro+3)
    Image.fromarray(np.dstack([src[y0:y1,x0:x1],(al[y0:y1,x0:x1]*255).astype(np.uint8)])).save(os.path.join(O,f'{name}_ring.webp'),lossless=True,quality=100,method=6)
    info['ring']=[x0,y0,x1,y1];rgb=inpaint(rgb,((rr>ri-3)&(rr<ro+2)).astype(np.uint8)*255,9)
  for k,rc in S.get('T',{}).items():rgb=rowfill(rgb,rc)
  for k,(x,y,r) in S.get('C',{}).items():
    m=np.zeros(rgb.shape[:2],np.uint8);cv2.circle(m,(int(x),int(y)),int(r),255,-1);rgb=inpaint(rgb,m,9)
  # the cut-out left parts of the inside a little see-through: everything inside the outline is made solid (soft outer edge kept)
  b=(A>100).astype(np.uint8);ff=b.copy();h,w=b.shape;fl=np.zeros((h+2,w+2),np.uint8);cv2.floodFill(ff,fl,(0,0),1);inside=((b|(1-ff))>0).astype(np.uint8)
  inside=cv2.erode(inside,np.ones((5,5),np.uint8));A=np.maximum(A,inside*255).astype(np.uint8)
  for k,(x,y,r,cut) in S.get('P',{}).items():
    yy,xx=np.mgrid[0:rgb.shape[0],0:rgb.shape[1]];hole=(np.hypot(xx-x,yy-y)<r+1.5)&(yy<cut);A[hole]=0
  # crop to the art
  ys,xs=np.where(A>8);bb=[int(xs.min()),int(ys.min()),int(xs.max())+1,int(ys.max())+1];info['bb']=bb
  Image.fromarray(np.dstack([rgb,A])).crop(bb).save(os.path.join(O,f'{name}.webp'),lossless=True,quality=100,method=6)
  json.dump(info,open(os.path.join(O,name+'.json'),'w'));print(name,info)
