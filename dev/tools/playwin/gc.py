import cv2,numpy as np,sys
from PIL import Image
def cut(img,fg_rects,bg_pad=3,it=8,prfg_rects=()):
  a=np.array(img.convert('RGB'));h,w=a.shape[:2]
  m=np.full((h,w),cv2.GC_PR_BGD,np.uint8)
  for (x0,y0,x1,y1) in prfg_rects:m[y0:y1,x0:x1]=cv2.GC_PR_FGD
  for (x0,y0,x1,y1) in fg_rects:m[y0:y1,x0:x1]=cv2.GC_FGD
  m[:bg_pad,:]=m[-bg_pad:,:]=cv2.GC_BGD;m[:,:bg_pad]=m[:,-bg_pad:]=cv2.GC_BGD
  b=np.zeros((1,65),np.float64);f=np.zeros((1,65),np.float64)
  cv2.grabCut(cv2.cvtColor(a,cv2.COLOR_RGB2BGR),m,None,b,f,it,cv2.GC_INIT_WITH_MASK)
  al=np.where((m==cv2.GC_FGD)|(m==cv2.GC_PR_FGD),255,0).astype(np.uint8)
  al=cv2.morphologyEx(al,cv2.MORPH_OPEN,np.ones((3,3),np.uint8))
  # keep largest component
  n,lab,st,_=cv2.connectedComponentsWithStats(al);
  if n>1:k=1+np.argmax(st[1:,4]);al=np.where(lab==k,255,0).astype(np.uint8)
  al=cv2.GaussianBlur(al,(3,3),0.8)
  return Image.fromarray(np.dstack([a,al]))
if __name__=='__main__':
  im=Image.open('hf.png')
  r=cut(im,[(70,80,770,540)],prfg_rects=[(15,20,825,582)])
  r.save('hf_a.png')
  bg=Image.new('RGBA',r.size,(255,0,255,255));bg.alpha_composite(r);bg.save('hf_chk.png')
