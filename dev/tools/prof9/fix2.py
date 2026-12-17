import numpy as np,cv2,json,base64,io
from PIL import Image
D='/home/claude/pr';OUT=json.load(open(f'{D}/assets.json'))
def put(name,arr,q=90):
  b=io.BytesIO();Image.fromarray(arr).save(b,'WEBP',quality=q,method=6);OUT[name]='data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode()
  Image.fromarray(arr).save(f'{D}/o_{name}.png');print(name,arr.shape,len(b.getvalue()))
def parch(rgb):
  hsv=cv2.cvtColor(rgb,cv2.COLOR_RGB2HSV).astype(int);H,S,V=hsv[...,0],hsv[...,1],hsv[...,2]
  return (H>=8)&(H<=26)&(S<150)&(V>140)
def clear(im,seeds,grow=1):
  rgb=np.ascontiguousarray(im[...,:3]);p=parch(rgb).astype(np.uint8)
  n,lab=cv2.connectedComponents(p,connectivity=4);keep=np.zeros_like(p,bool)
  for (x,y) in seeds:
    if p[y,x]:keep|=lab==lab[y,x]
  if grow:keep=cv2.dilate(keep.astype(np.uint8),np.ones((3,3),np.uint8))>0
  soft=cv2.GaussianBlur(keep.astype(np.float32),(0,0),1.2)
  im=im.copy();im[...,3]=(im[...,3]*(1-soft)).astype(np.uint8);return im,keep
src=np.array(Image.open(f'{D}/p2.png').convert('RGBA'))
# rebuild frame from scratch (original crops) then clear parchment from centre + many inner seeds
A=np.array(Image.open(f'{D}/p2_rb.png').convert('RGBA'))
fl=lambda x:x[:,::-1]
TL=A[135:335,145:320];BL=A[1010:1190,145:320];TM=A[135:335,340:440];BM=A[1010:1190,330:430];LS=A[420:470,145:320];C=A[420:470,340:440]
F=np.concatenate([np.concatenate([TL,TM,fl(TL)],1),np.concatenate([LS,C,fl(LS)],1),np.concatenate([BL,BM,fl(BL)],1)],0)
h,w=F.shape[:2];seeds=[(x,y) for x in range(80,w-80,10) for y in range(110,h-90,10)]
F2,k=clear(F,seeds);put('frame',F2)
for k2 in ['red','gold','box','gbar','tabon','taboff','banner']:
  im=np.array(Image.open(f'{D}/o_{k2}.png'))
  if k2=='gbar':  # restore alpha lost by rembg
    im[...,3]=A[880:1010,201:997,3]
  hh,ww=im.shape[:2];seeds=[(x,0) for x in range(0,ww,3)]+[(x,hh-1) for x in range(0,ww,3)]+[(0,y) for y in range(0,hh,3)]+[(ww-1,y) for y in range(0,hh,3)]
  im2,_=clear(im,seeds);put(k2,im2)
json.dump(OUT,open(f'{D}/assets.json','w'))
