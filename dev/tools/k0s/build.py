import numpy as np,json,glob,cv2
from PIL import Image
from scipy import ndimage as nd
AN=json.load(open('an.json'));AX,AY=384,524.56
a=np.array(Image.open('fr/idle_0_0.png'))[...,3];ys=np.where(a>40)[0];FIGPX=ys.max()-ys.min()
SC=160/FIGPX  # final px per render px
def outline(im):
  a=np.array(im).astype(np.float32);al=a[...,3]
  d=cv2.dilate((al>40).astype(np.uint8),np.ones((3,3),np.uint8),1).astype(np.float32)
  oa=(d*235/255)[...,None];fa=al[...,None]/255;oc=np.array([26,18,34],np.float32)
  outa=fa+oa*(1-fa);rgb=(a[...,:3]*fa+oc*oa*(1-fa))/np.maximum(outa,1e-4)
  return Image.fromarray(np.concatenate([rgb,outa*255],-1).clip(0,255).astype(np.uint8))
meta={'upx':round(320*SC,3),'figpx':160,'dirs':[0,45,90,135,180],'a':{}}
for k,n in AN.items():
  L=T=10**9;R=B=-1
  for f in glob.glob(f'fr/{k}_*.png'):
    al=np.array(Image.open(f))[...,3];ys,xs=np.where(al>8)
    if len(xs):L=min(L,xs.min());R=max(R,xs.max());T=min(T,ys.min());B=max(B,ys.max())
  pad=5;hw=max(AX-L,R-AX)+pad;L,R=int(AX-hw),int(AX+hw);T-=pad;B=max(B,AY)+pad
  CW=int(round((R-L)*SC/2)*2);CH=int(round((B-T)*SC))
  at=Image.new('RGBA',(CW*n,CH*5),(0,0,0,0))
  for d in range(5):
    for i in range(n):
      im=Image.open(f'fr/{k}_{d}_{i}.png').crop((L,T,R,B)).resize((CW,CH),Image.LANCZOS)
      at.paste(outline(im),(i*CW,d*CH))
  a=np.array(at).astype(np.float32);m=a[...,3]>2
  idx=nd.distance_transform_edt(~m,return_distances=False,return_indices=True);a[...,:3]=np.where(m[...,None],a[...,:3],a[idx[0],idx[1],:3])
  Image.fromarray(a.astype(np.uint8)).save(f'/home/claude/dice-cards/m/k0s_{k}.webp','WEBP',quality=88,method=6,exact=True)
  meta['a'][k]={'n':n,'cw':CW,'ch':CH,'ax':round((AX-L)/(R-L),4),'fy':round((B-AY)/(B-T),4)}
  print(k,CW,CH,at.size)
json.dump(meta,open('meta.json','w'));print(json.dumps(meta))
