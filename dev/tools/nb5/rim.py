import sys,io,numpy as np,cv2;sys.path.insert(0,'/home/claude/dice-cards/dev/tools');sys.path.insert(0,'.');import glbview
from ortho import basetex
from PIL import Image,ImageDraw
def rim(f,S=1000,reg=None):
  J,P,UV,F,_=glbview.load(f);raw,_,_=basetex(f);T=np.asarray(Image.open(io.BytesIO(raw)).convert('RGB'));H,W=T.shape[:2];fz=lambda v:(v+1)*S/2
  im=Image.new('RGB',(S,S),'white');d=ImageDraw.Draw(im);cy=P[F].mean(1)
  for t in np.argsort(cy[:,1]):
    uv=UV[F[t]].mean(0);c=T[min(H-1,int(uv[1]*H)),min(W-1,int(uv[0]*W))];d.polygon([(fz(a[0]),fz(a[2])) for a in P[F[t]]],fill=tuple(int(x) for x in c))
  A=np.asarray(im).astype(int);r,g,b=A[...,0],A[...,1],A[...,2]
  m=((r>140)&(g<70)&(b<80)&(r-g>100)).astype(np.uint8)
  if reg:x0,x1,z0,z1=[int(fz(v)) for v in reg];mm=np.zeros_like(m);mm[z0:z1,x0:x1]=m[z0:z1,x0:x1];m=mm
  n,lab,st,_=cv2.connectedComponentsWithStats(m);k=1+np.argmax(st[1:,4]);ys,xs=np.nonzero(lab==k)
  (cx,cz),(w,h),ang=cv2.minAreaRect(np.stack([xs,ys],1).astype(np.float32))
  return (cx/S*2-1,cz/S*2-1),(w/S*2,h/S*2),ang,(lab==k)
if __name__=='__main__':
  for n in sys.argv[1:]:
    c,wh,a,_=rim(n+'.glb',reg=(-.6,1,-.1,1));print(n,np.round(c,3),np.round(wh,3),round(a,1))
