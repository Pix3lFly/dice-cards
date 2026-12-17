import numpy as np,cv2,json,base64,io
from PIL import Image
D='/home/claude/pr';OUT=json.load(open(f'{D}/assets.json'))
def put(name,arr,q=90):
  b=io.BytesIO();Image.fromarray(arr).save(b,'WEBP',quality=q,method=6);OUT[name]='data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode()
  Image.fromarray(arr).save(f'{D}/o_{name}.png');print(name,arr.shape,len(b.getvalue()))
A=np.array(Image.open(f'{D}/p2_rb.png').convert('RGBA'));fl=lambda x:x[:,::-1]
TL=A[135:335,145:320];BL=A[1010:1190,145:320];TM=A[135:335,340:440];BM=A[1010:1190,330:430];LS=A[420:470,145:320];C=A[420:470,340:440]
F=np.concatenate([np.concatenate([TL,TM,fl(TL)],1),np.concatenate([LS,C,fl(LS)],1),np.concatenate([BL,BM,fl(BL)],1)],0)
hsv=cv2.cvtColor(np.ascontiguousarray(F[...,:3]),cv2.COLOR_RGB2HSV).astype(int)
p=((hsv[...,0]>=5)&(hsv[...,0]<=28)&(hsv[...,1]<185)&(hsv[...,2]>105)).astype(np.uint8)
n,lab=cv2.connectedComponents(p,connectivity=4);h,w=p.shape;keep=lab==lab[h//2,w//2]
keep=cv2.morphologyEx(keep.astype(np.uint8),cv2.MORPH_CLOSE,np.ones((7,7),np.uint8))
d=cv2.distanceTransform(keep,cv2.DIST_L2,5)
fa=np.clip(1-(d-4)/26,0,1);fa[keep==0]=1
F[...,3]=(F[...,3]*fa).astype(np.uint8);put('frame',F)
print('centre colour',A[300:400,250:330,:3].reshape(-1,3).mean(0),A[600:610,600:700,:3].reshape(-1,3).mean(0))
json.dump(OUT,open(f'{D}/assets.json','w'))
