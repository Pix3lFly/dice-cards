# V5 (4 Dec): Pix's victory / defeat / forfeit window designs. Same method as ui5_build.py: rembg cut-out (isnet-general-use, <name>_rb.png),
# inside made solid, text and reward rows erased row by row (left/right colour blend), live text / rows / button text laid on top in the game.
# Also cuts the empty reward-row bar and the gold / chest / guild icons. usage: ui6_build.py <dir>
import sys,os,io,json,numpy as np,cv2
from PIL import Image
D=sys.argv[1];O=os.path.join(D,'out');os.makedirs(O,exist_ok=True)
SPEC={'victory':{'T':{'sub':(238,398,490,434),'rows':(80,460,648,806),'btn':(262,836,464,888)}},
      'defeat':{'T':{'sub':(195,500,538,540),'rows':(78,586,660,748),'btn':(262,768,465,818)}},
      'forfeit':{'T':{'sub':(338,576,842,634),'msg':(196,746,968,802),'btn':(452,918,712,976)}}}
def rowfill(rgb,rc,pv=3,ws=4):
  x0,y0,x1,y1=rc;y0-=pv;y1+=pv;out=rgb.copy().astype(float)
  L=rgb[y0:y1,x0-ws:x0].astype(float).mean(1);R=rgb[y0:y1,x1:x1+ws].astype(float).mean(1)
  t=np.linspace(0,1,x1-x0)[None,:,None];out[y0:y1,x0:x1]=L[:,None,:]*(1-t)+R[:,None,:]*t
  return np.clip(out,0,255).astype(np.uint8)
info={}
for name,S in SPEC.items():
  src=np.asarray(Image.open(os.path.join(D,name+'.png')).convert('RGB')).copy()
  A=np.asarray(Image.open(os.path.join(D,name+'_rb.png')).getchannel('A')).copy();rgb=src.copy()
  for k,rc in S['T'].items():rgb=rowfill(rgb,rc)
  b=(A>100).astype(np.uint8);ff=b.copy();h,w=b.shape;fl=np.zeros((h+2,w+2),np.uint8);cv2.floodFill(ff,fl,(0,0),1);inside=((b|(1-ff))>0).astype(np.uint8)
  inside=cv2.erode(inside,np.ones((5,5),np.uint8));A=np.maximum(A,inside*255).astype(np.uint8)
  ys,xs=np.where(A>8);bb=[int(xs.min()),int(ys.min()),int(xs.max())+1,int(ys.max())+1]
  Image.fromarray(np.dstack([rgb,A])).crop(bb).save(os.path.join(O,name+'.webp'),lossless=True,quality=100,method=6)
  info[name]={'bb':bb,'T':S['T'],'W':src.shape[1],'H':src.shape[0]};print(name,bb)
# the empty reward-row bar (from the victory "Gold" row): icon, label and number erased
v=np.asarray(Image.open(os.path.join(D,'victory.png')).convert('RGB')).copy()
bx0,by0,bx1,by1=86,465,640,548;bar=rowfill(v,(102,467,624,546),pv=0)[by0:by1,bx0:bx1]
# alpha: the bar is the dark area; parchment around it is cut away (soft edge)
g=bar.astype(int);dark=((g.sum(2)<330)).astype(np.uint8);n,lab,st,_=cv2.connectedComponentsWithStats(dark);k=1+np.argmax(st[1:,4]);m=(lab==k).astype(np.uint8)
ff=m.copy();h,w=m.shape;fl=np.zeros((h+2,w+2),np.uint8);cv2.floodFill(ff,fl,(0,0),1);m=m|(1-ff);m=cv2.dilate(m,np.ones((3,3),np.uint8))
a=cv2.GaussianBlur(m.astype(np.float32),(3,3),0)
Image.fromarray(np.dstack([bar,(a*255).astype(np.uint8)])).save(os.path.join(O,'row.webp'),lossless=True,quality=100,method=6)
info['row']=[bx0,by0,bx1,by1]
json.dump(info,open(os.path.join(O,'ui6.json'),'w'))
