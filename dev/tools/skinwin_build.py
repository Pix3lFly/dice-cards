import cv2,numpy as np
from scipy import ndimage as nd
P0=cv2.imread('plate0.png');A=cv2.imread('alpha.png',0);H,W=P0.shape[:2]
hsv0=cv2.cvtColor(P0,cv2.COLOR_BGR2HSV)
def inp(img,mask,r=7,meth=cv2.INPAINT_TELEA):return cv2.inpaint(img,(mask>0).astype(np.uint8)*255,r,meth)
def rowfill(img,x0,y0,x1,y1,blur=0):
  out=img.copy();a=img[y0:y1,x0-2:x0+1].astype(float).mean(1);b=img[y0:y1,x1-1:x1+2].astype(float).mean(1)
  t=np.linspace(0,1,x1-x0)[None,:,None];out[y0:y1,x0:x1]=(a[:,None,:]*(1-t)+b[:,None,:]*t).astype(np.uint8)
  if blur:out[y0:y1,x0:x1]=cv2.GaussianBlur(out[y0:y1,x0:x1],(1,blur),0)
  n=np.random.default_rng(3).normal(0,1.6,out[y0:y1,x0:x1].shape);out[y0:y1,x0:x1]=np.clip(out[y0:y1,x0:x1]+n,0,255).astype(np.uint8);return out
def rect(x0,y0,x1,y1):m=np.zeros((H,W),bool);m[y0:y1,x0:x1]=True;return m
yy,xx=np.mgrid[0:H,0:W]
def ell(cx,cy,rx,ry):return ((xx-cx)/rx)**2+((yy-cy)/ry)**2<=1
hh,ss,vv=[hsv0[...,i].astype(int) for i in range(3)]
cream=(vv>185)&(ss<140)
P=P0.copy()
# ---- 1) knight (left hero) removed from the hall
R=rect(78,292,338,548)|(rect(118,540,292,590))
bgl=(((hh>=112)&(hh<=170)&(vv<185))|(vv<62))
kn=R&(~bgl|(vv>150));kn|=rect(118,540,292,590);kn=nd.binary_closing(kn,iterations=4);kn=nd.binary_fill_holes(kn);kn=nd.binary_dilation(kn,iterations=8)&R
mid=rect(318,290,392,700)&(((hh<=40)&(ss>70)&(vv>110))|(vv>190));mid=nd.binary_dilation(mid,iterations=5)&rect(312,290,392,700)
chev=rect(318,412,400,488)&(((hh<=35)&(ss>90)&(vv>120))|(vv>200));chev=nd.binary_dilation(chev,iterations=4)
P=inp(P,kn|chev|mid,11,cv2.INPAINT_NS)
# ---- 2) right half of the hero band = mirror of the left half
y0,y1,cx=262,702,390
L=P[y0:y1,:cx];Rm=L[:,::-1]
band=P[y0:y1].copy();band[:,W-cx:]=Rm[:,:cx]
f=16;wgt=np.ones((y1-y0,1,1));wgt[:f,0,0]=np.linspace(0,1,f)
P[y0:y1,W-cx:]=(band[:,W-cx:]*wgt+P[y0:y1,W-cx:]*(1-wgt)).astype(np.uint8)
P=rowfill(P,336,300,444,700,9)
# soft focus behind the heroes (hides the patched wall), a touch darker so the heroes pop
for cxh in (205,575):
  m=np.zeros((H,W),np.float32);cv2.ellipse(m,(cxh,420),(150,175),0,0,360,1,-1);m=cv2.GaussianBlur(m,(0,0),22)[...,None]
  bl=cv2.GaussianBlur(P,(0,0),7).astype(np.float32)*0.86;P=(P*(1-m)+bl*m).astype(np.uint8)
# ---- 3) title text off the ribbon
P=rowfill(P,186,156,604,216,5)
# ---- 4) tiles: third tile made plain (copy of the middle one) then contents cleared
P[852:1028,490:676]=P[852:1028,295:481]
for x0 in (106,301,496):
  P=rowfill(P,x0+12,876,x0+166,1006,3)
# ---- 5) price ribbon: text + gems off
hsv=cv2.cvtColor(P,cv2.COLOR_BGR2HSV);h2,s2,v2=[hsv[...,i].astype(int) for i in range(3)]
col=P[724:765,650:656].astype(float).mean(1);P[724:765,112:656]=np.clip(col[:,None,:]+np.random.default_rng(4).normal(0,1.5,(41,544,3)),0,255).astype(np.uint8)
# ---- 6) pill text off
P=rowfill(P,294,806,490,842,3)
# ---- 7) buttons: text off (Close stays in the plate; Equip is cut as its own layer)
P=rowfill(P,142,1066,310,1130,3)
P=rowfill(P,462,1076,652,1132,3)
cv2.imwrite('plate1.png',P)
rgba=np.dstack([P,A]);cv2.imwrite('plate.png',rgba)
eq=P[1024:1148,396:712].copy();cv2.imwrite('btn_eq.png',eq)
# ---- 8) pedestals (from the original picture)
S=P0.copy();ft=rect(132,522,276,588)&~ell(200,600,118,14);S=inp(S,ft,9)
S=rowfill(S,140,598,274,643,3)
ms=ell(200,567,119,24)|rect(81,567,320,620)|ell(200,612,119,20)|ell(201,628,143,30)|rect(57,628,346,645)|ell(201,645,143,18)
x0,y0,x1,y1=54,540,348,666;m=(ms[y0:y1,x0:x1]*255).astype(np.uint8);m=cv2.GaussianBlur(m,(5,5),0)
cv2.imwrite('ped_stone.png',np.dstack([S[y0:y1,x0:x1],m]))
G=P0.copy();gm=(rect(452,520,648,590)&~rect(512,560,590,618));G=inp(G,gm,9)
G=rowfill(G,462,620,648,663,3)
mg=ell(550,575,160,32)|rect(390,575,710,640)|ell(550,640,160,32)
wl=np.zeros((H,W),np.uint8);cv2.fillPoly(wl,[np.array([[366,590],[446,598],[446,684],[372,656]])],1);cv2.fillPoly(wl,[np.array([[734,590],[654,598],[654,684],[728,656]])],1)
mg=mg|(wl>0)|rect(512,560,590,618)
x0,y0,x1,y1=360,528,740,696;m=(mg[y0:y1,x0:x1]*255).astype(np.uint8);m=cv2.GaussianBlur(m,(7,7),0)
cv2.imwrite('ped_gold.png',np.dstack([G[y0:y1,x0:x1],m]))
# ---- 9) the » arrows
C=P0[412:488,318:400].copy();hc=cv2.cvtColor(C,cv2.COLOR_BGR2HSV);mc=(((hc[...,0]<=35)&(hc[...,1]>90)&(hc[...,2]>120))|(hc[...,2]>205)).astype(np.uint8)*255
mc=cv2.GaussianBlur(cv2.dilate(mc,np.ones((3,3))),(3,3),0);cv2.imwrite('chev.png',np.dstack([C,mc]))
# crown (for the selected Legendary tile), from above the third tile
cr=P0[842:884,550:618].copy();hcr=cv2.cvtColor(cr,cv2.COLOR_BGR2HSV);mcr=(((hcr[...,1]>80)&(hcr[...,2]>110))|(hcr[...,2]>200)).astype(np.uint8)*255;mcr=cv2.GaussianBlur(mcr,(3,3),0)
cv2.imwrite('crown.png',np.dstack([cr,mcr]))
# gems (for priced skins)
gmz=P0[712:776,108:196].copy();hg=cv2.cvtColor(gmz,cv2.COLOR_BGR2HSV);mgz=(((hg[...,0]>=85)&(hg[...,0]<=125)&(hg[...,1]>70))|((hg[...,2]>215)&(hg[...,1]<80))).astype(np.uint8)*255
mgz=cv2.morphologyEx(mgz,cv2.MORPH_CLOSE,np.ones((5,5)));mgz=cv2.GaussianBlur(mgz,(3,3),0);cv2.imwrite('gems.png',np.dstack([gmz,mgz]))
print('ok')
