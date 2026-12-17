import numpy as np,cv2,json,base64,io
from PIL import Image
from rembg import remove,new_session
D='/home/claude/pr';OUT=json.load(open(f'{D}/assets.json'))
def put(name,arr,q=90):
  b=io.BytesIO();Image.fromarray(arr).save(b,'WEBP',quality=q,method=6);OUT[name]='data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode()
  Image.fromarray(arr).save(f'{D}/o_{name}.png');print(name,arr.shape,len(b.getvalue()))
# frame: parchment inside -> transparent (soft edge)
F=np.array(Image.open(f'{D}/o_frame.png'));h,w=F.shape[:2]
rgb=np.ascontiguousarray(F[...,:3]);m=np.zeros((h+2,w+2),np.uint8)
lab=cv2.cvtColor(rgb,cv2.COLOR_RGB2LAB)
cv2.floodFill(lab.copy(),m,(w//2,h//2),0,(18,8,12),(18,8,12),cv2.FLOODFILL_MASK_ONLY|cv2.FLOODFILL_FIXED_RANGE|(255<<8))
inner=m[1:-1,1:-1]>0
inner=cv2.morphologyEx(inner.astype(np.uint8),cv2.MORPH_CLOSE,np.ones((9,9),np.uint8))>0
a=F[...,3].astype(float);soft=cv2.GaussianBlur(inner.astype(np.float32),(0,0),2)
F[...,3]=(a*(1-soft)).astype(np.uint8);put('frame',F)
s=new_session('u2net')
for k in ['red','gold','box','gbar','tabon','taboff','banner']:
  im=np.array(Image.open(f'{D}/o_{k}.png'))
  pad=12;big=np.zeros((im.shape[0]+2*pad,im.shape[1]+2*pad,3),np.uint8);big[:]=(240,215,170);big[pad:-pad,pad:-pad]=im[...,:3]
  o=np.array(remove(Image.fromarray(big),session=s))[pad:-pad,pad:-pad]
  im[...,3]=np.minimum(im[...,3],o[...,3]);put(k,im)
json.dump(OUT,open(f'{D}/assets.json','w'))
