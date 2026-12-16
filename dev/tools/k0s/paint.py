import numpy as np,cv2
from PIL import Image
def paint(im):
  a=np.array(im).astype(np.float32);rgb=a[...,:3]/255;al=a[...,3]
  rgb=rgb**1.45                                  # deeper mid-tones
  hsv=cv2.cvtColor((rgb*255).clip(0,255).astype(np.uint8),cv2.COLOR_RGB2HSV).astype(np.float32)
  hsv[...,1]=np.clip(hsv[...,1]*1.4,0,255)       # richer colours
  v=hsv[...,2]/255;hsv[...,2]=np.where(v>.8,.8+(v-.8)*.55,v)*255   # no blown-out whites
  rgb=cv2.cvtColor(hsv.astype(np.uint8),cv2.COLOR_HSV2RGB).astype(np.float32)
  # ink lines inside the figure
  lum=cv2.cvtColor(rgb.astype(np.uint8),cv2.COLOR_RGB2GRAY);lum=cv2.GaussianBlur(lum,(3,3),0)
  ed=cv2.Canny(lum,60,150);ed=cv2.dilate(ed,np.ones((2,2),np.uint8));ed=cv2.GaussianBlur(ed.astype(np.float32),(3,3),.7)/255
  ed*=(cv2.erode((al>200).astype(np.uint8),np.ones((5,5),np.uint8))>0)
  ink=np.array([28,18,30],np.float32);rgb=rgb*(1-ed[...,None]*.6)+ink*ed[...,None]*.6
  return Image.fromarray(np.concatenate([rgb,al[...,None]],-1).clip(0,255).astype(np.uint8))
