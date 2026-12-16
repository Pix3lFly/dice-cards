import numpy as np,cv2,base64,io,json
from PIL import Image,ImageDraw
A=np.array(Image.open('hf_a.png')).copy()          # 840x590 RGBA (crop of mock at 120,110)
H,W=A.shape[:2]
# --- wood tile from the clean wood band (x 50-72, y 220-460) ---
src=A[220:460,52:66,:3].astype(np.float32)
prof=src.mean(1)                      # vertical profile: plank seams + shading (240x3)
rng=np.random.default_rng(3)
Wd=256;Hd=240
def pnoise(sx,sy):
  r=rng.normal(0,1,(Hd,Wd));F=np.fft.fft2(r);fy=np.fft.fftfreq(Hd)[:,None];fx=np.fft.fftfreq(Wd)[None,:]
  f=np.real(np.fft.ifft2(F*np.exp(-((fx*sx)**2+(fy*sy)**2)*2*np.pi**2)));return (f/f.std()).astype(np.float32)
n=pnoise(40,6);g=pnoise(6,.8)
wood=prof[:,None,:]*(1+.05*n[...,None]+.06*g[...,None])
# make the vertical profile tile: blend the last rows into the first
wood=wood.clip(0,255).astype(np.uint8)
Image.fromarray(wood).save('wood.png')
# --- fill the inside of the rim with wood ---
inner=np.zeros((H,W),np.uint8);x0,y0,x1,y1,r=47,46,793,556,16
cv2.rectangle(inner,(x0+r,y0),(x1-r,y1),255,-1);cv2.rectangle(inner,(x0,y0+r),(x1,y1-r),255,-1)
for cx,cy in [(x0+r,y0+r),(x1-r,y0+r),(x0+r,y1-r),(x1-r,y1-r)]:cv2.circle(inner,(cx,cy),r,255,-1)
WT=np.tile(wood,(H//wood.shape[0]+1,W//wood.shape[1]+1,1))[:H,:W]
m=inner>0
B=A.copy()
# inside the rim: see-through (the panel's own wood shows), only a soft shadow under the rim
d=cv2.distanceTransform(inner,cv2.DIST_L2,5);sh=np.clip(1-d/14,0,1)*.5
B[m,:3]=0;B[m,3]=(sh[m]*255).astype(np.uint8)
W2=np.tile(wood,(2,1,1));Image.fromarray(wood).save('wood.png')
Image.fromarray(B).save('frame_clean.png')
# erase the arrow buttons from the rim: fill rows 100..225 with the plain side rim
side=B[420:460].copy();
for y in range(120,226):
  B[y,0:70]=side[(y-120)%40,0:70];B[y,W-70:W]=side[(y-120)%40,W-70:W]
# --- 9-slice source (big corners: they hold the gold horns + scrolls) ---
cL,cR,cT,cB=140,140,125,150
TL=B[0:cT,0:cL];TR=B[0:cT,W-cR:W];BL=B[H-cB:H,0:cL];BR=B[H-cB:H,W-cR:W]
col=B[0:cT,700:701];top=np.repeat(col,40,1)                 # clean wood band between ribbon end and horn
top[46:]=0
bot=B[H-cB:H,300:340].copy();lef=B[420:460,0:cL];rig=B[420:460,W-cR:W]
cen=np.zeros((40,40,4),np.uint8)
row1=np.concatenate([TL,top,TR],1);row2=np.concatenate([lef,cen,rig],1);row3=np.concatenate([BL,bot,BR],1)
S=np.concatenate([row1,row2,row3],0);Image.fromarray(S).save('frame9.png');print('frame9',S.shape)
# --- banner: crop, erase words + number ---
bx0,bx1,by0,by1=163,697,0,76
Bn=A[by0:by1,bx0:bx1].copy()
def erase(a,x0,y0,x1,y1):
  L=a[y0:y1,x0-4:x0,:3].astype(float).mean(1);R=a[y0:y1,x1:x1+4,:3].astype(float).mean(1);t=np.linspace(0,1,x1-x0)[None,:,None]
  a[y0:y1,x0:x1,:3]=(L[:,None,:]*(1-t)+R[:,None,:]*t).clip(0,255).astype(np.uint8)
erase(Bn,278-bx0,20,614-bx0,64)
# number: inpaint the dark digit inside the coin
coin=Bn[...,:3].copy();cx,cy=219-bx0,41
mk=np.zeros(Bn.shape[:2],np.uint8);g=cv2.cvtColor(coin,cv2.COLOR_RGB2GRAY)
yy,xx=np.ogrid[:Bn.shape[0],:Bn.shape[1]];inside=(xx-cx)**2+(yy-cy)**2<20**2
mk[inside&(g<175)]=255;mk=cv2.dilate(mk,np.ones((7,7),np.uint8))
Bn[...,:3]=cv2.inpaint(coin,mk,6,cv2.INPAINT_TELEA)
Image.fromarray(Bn).save('banner.png');print('banner',Bn.shape,'coin',cx,cy)
# --- arrows ---
for k,(x0,x1) in {'l':(2,62),'r':(778,839)}.items():
  a=A[112:212,x0:x1].copy();Image.fromarray(a).save(f'arrow_{k}.png')
