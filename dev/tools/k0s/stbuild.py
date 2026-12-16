import numpy as np,json,cv2,sys
from PIL import Image
from scipy import ndimage as nd
from paint import paint
PRE=sys.argv[1];OUT=sys.argv[2];AX,AY=512,784.6;FIG=330
ims=[np.array(paint(Image.open(f'{PRE}_{y}.png'))) for y in [0,45,90,135,180]]
L=T=10**9;R=B=-1
for a in ims:
  ys,xs=np.where(a[...,3]>8);L=min(L,xs.min());R=max(R,xs.max());T=min(T,ys.min());B=max(B,ys.max())
ys=np.where(ims[0][...,3]>40)[0];figpx=ys.max()-ys.min();SC=FIG/figpx
pad=8;hw=max(AX-L,R-AX)+pad;L,R=int(AX-hw),int(AX+hw);T-=pad;B=int(max(B,AY)+pad)
CW=int(round((R-L)*SC/2)*2);CH=int(round((B-T)*SC))
def outline(im,r=2):
  a=np.array(im).astype(np.float32);al=a[...,3]
  d=cv2.dilate((al>40).astype(np.uint8),cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(2*r+1,2*r+1)),1).astype(np.float32)
  d=cv2.GaussianBlur(d,(3,3),.6)
  oa=(d*.92)[...,None];fa=al[...,None]/255;oc=np.array([30,20,40],np.float32)
  outa=fa+oa*(1-fa);rgb=(a[...,:3]*fa+oc*oa*(1-fa))/np.maximum(outa,1e-4)
  return Image.fromarray(np.concatenate([rgb,outa*255],-1).clip(0,255).astype(np.uint8))
at=Image.new('RGBA',(CW*5,CH),(0,0,0,0))
for i,a in enumerate(ims):at.paste(outline(Image.fromarray(a).crop((L,T,R,B)).resize((CW,CH),Image.LANCZOS)),(i*CW,0))
a=np.array(at).astype(np.float32);m=a[...,3]>2
idx=nd.distance_transform_edt(~m,return_distances=False,return_indices=True);a[...,:3]=np.where(m[...,None],a[...,:3],a[idx[0],idx[1],:3])
Image.fromarray(a.astype(np.uint8)).save(OUT,'WEBP',quality=92,method=6,exact=True)
# upx: final px per model height unit (model normalised to height 1; canvas 1024 px = 1.5 units)
meta={'cw':CW,'ch':CH,'ax':round((AX-L)/(R-L),4),'fy':round((B-AY)/(B-T),4),'upx':round(1024/1.5*SC,3)}
print(json.dumps(meta))
prev=Image.new('RGBA',at.size,(90,130,70,255));prev.alpha_composite(Image.open(OUT).convert('RGBA'));prev.resize((at.width//2,at.height//2)).save('st_atlas_prev.png')
