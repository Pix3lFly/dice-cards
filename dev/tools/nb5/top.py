import sys,numpy as np;sys.path.insert(0,'/home/claude/dice-cards/dev/tools');import glbview
from PIL import Image,ImageDraw
def top(f,S=600):
  J,P,UV,F,T=glbview.load(f);T=np.asarray(T);H,Wd=T.shape[:2];fz=lambda v:(v+1)*S/2
  im=Image.new('RGB',(S,S),'white');hm=Image.new('F',(S,S),-9);d=ImageDraw.Draw(im);dh=ImageDraw.Draw(hm)
  cy=P[F].mean(1)
  for t in np.argsort(cy[:,1]):
    tri=P[F[t]];uv=UV[F[t]].mean(0);col=tuple(int(x) for x in T[min(H-1,int(uv[1]*H)),min(Wd-1,int(uv[0]*Wd))][:3])
    pts=[(fz(a[0]),fz(a[2])) for a in tri];d.polygon(pts,fill=col);dh.polygon(pts,fill=float(cy[t,1]))
  for k in range(-10,11):
    v=fz(k/10);c=(255,0,0) if k%5==0 else (255,170,170);d.line([(v,0),(v,S)],fill=c);d.line([(0,v),(S,v)],fill=c)
  return im,np.asarray(hm)
if __name__=='__main__':
  ims=[]
  for n in sys.argv[1:]:
    im,hm=top(n+'.glb');np.save(n+'_hm.npy',hm);ims.append(im)
  W=Image.new('RGB',(610*len(ims),600),'white');[W.paste(q,(i*610,0)) for i,q in enumerate(ims)];W.save('tops_'+'_'.join(sys.argv[1:])+'.png')
