import cv2,numpy as np
im=cv2.imread('/mnt/user-data/uploads/4b9f15e6-image.png')
S=3
big=cv2.resize(im,None,fx=S,fy=S,interpolation=cv2.INTER_CUBIC)
def gc(name,box,pad=6,fgfix=None,bgfix=None,it=6):
  x0,y0,x1,y1=[v*S for v in box];P=pad*S
  X0,Y0,X1,Y1=x0-P,y0-P,x1+P,y1+P;crop=big[Y0:Y1,X0:X1].copy()
  m=np.full(crop.shape[:2],cv2.GC_BGD,np.uint8);m[P:-P,P:-P]=cv2.GC_PR_FGD
  if fgfix is not None:
    for (a,b,c,d) in fgfix:m[(b*S-Y0):(d*S-Y0),(a*S-X0):(c*S-X0)]=cv2.GC_FGD
  if bgfix is not None:
    for (a,b,c,d) in bgfix:m[(b*S-Y0):(d*S-Y0),(a*S-X0):(c*S-X0)]=cv2.GC_BGD
  bg=np.zeros((1,65));fg=np.zeros((1,65));cv2.grabCut(crop,m,None,bg,fg,it,cv2.GC_INIT_WITH_MASK)
  a=np.where((m==cv2.GC_FGD)|(m==cv2.GC_PR_FGD),255,0).astype(np.uint8)
  n,lab,st,_=cv2.connectedComponentsWithStats(a);
  if n>1:k=1+np.argmax(st[1:,4]);a=np.where(lab==k,255,0).astype(np.uint8)
  a=cv2.GaussianBlur(cv2.erode(a,np.ones((3,3))),(5,5),0)
  out=np.dstack([crop,a]);cv2.imwrite(name+'.png',out);return out
gc('pl_banL',(126,468,162,548),pad=4)
gc('pl_banR',(358,468,396,548),pad=4)
gc('pl_canL',(122,712,162,790),pad=4)
gc('pl_canR',(380,712,420,790),pad=4)
gc('pl_rocks',(108,1218,200,1280),pad=4)
gc('pl_leafTL',(102,1012,182,1110),pad=3)
gc('pl_leafBR',(355,1222,442,1282),pad=3)
# pedestal: inpaint the feet/sword first
ped=im.copy();m=np.zeros(im.shape[:2],np.uint8)
hsv=cv2.cvtColor(im,cv2.COLOR_BGR2HSV)
reg=np.zeros_like(m);reg[690:742,225:345]=1
feet=(reg>0)&(((hsv[...,1]<70)&(hsv[...,2]>110))|((hsv[...,0]>85)&(hsv[...,0]<110)&(hsv[...,2]>160)))
m[feet]=255;m=cv2.dilate(m,np.ones((7,7)));ped=cv2.inpaint(ped,m,7,cv2.INPAINT_TELEA)
big2=cv2.resize(ped,None,fx=S,fy=S,interpolation=cv2.INTER_CUBIC)
big_s=big;big=big2
gc('pl_ped',(160,722,380,795),pad=5)
big=big_s
print('ok')
