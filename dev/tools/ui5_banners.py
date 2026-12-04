# V5 (4 Dec): Pix — the Opponent Found flags (blue fleur-de-lis, red bat) become the purple crossed-swords flags of the other windows.
# Keeps the found flags' shape and gold border; recolours the cloth with the purple of the search window's flags (row by row)
# and pastes the swords emblem from the search window. usage: ui5_banners.py <dir>  (rewrites <dir>/found.png, keeps found_orig.png)
import sys,os,numpy as np,cv2
from PIL import Image
D=sys.argv[1];src=os.path.join(D,'found_orig.png')
if not os.path.exists(src):Image.open(os.path.join(D,'found.png')).save(src)
F=np.asarray(Image.open(src).convert('RGB')).astype(float);S=np.asarray(Image.open(os.path.join(D,'search.png')).convert('RGB')).astype(float)
def fill(m):
  m=m.astype(np.uint8);ff=m.copy();h,w=m.shape;fl=np.zeros((h+2,w+2),np.uint8);cv2.floodFill(ff,fl,(0,0),1);return (m|(1-ff)).astype(bool)
def big(m):
  n,l,st,_=cv2.connectedComponentsWithStats(m.astype(np.uint8));return l==(1+np.argmax(st[1:,cv2.CC_STAT_AREA]))
def field(A,rc,col):
  x0,y0,x1,y1=rc;a=A[y0:y1,x0:x1];r,g,b=a[...,0],a[...,1],a[...,2]
  m={'blue':(b>r+22)&(b>55),'red':(r>g+60)&(r>100)&(r>b+45),'purple':(b>g+40)&(r>g+20)&(g<120)}[col]
  m=big(cv2.morphologyEx(m.astype(np.uint8),cv2.MORPH_CLOSE,np.ones((5,5),np.uint8)));full=fill(m);return m,full
out=F.copy()
for side,(frc,col,src_rc) in {'l':((115,380,255,590),'blue',(110,375,265,595)),'r':((945,380,1085,590),'red',(940,375,1095,595))}.items():
  sm,sf=field(S,src_rc,'purple')
  if side=='l':fm,ff=field(F,frc,col);x0_,y0_,x1_,y1_=frc;LM=np.zeros(F.shape[:2],bool);LM[y0_:y1_,x0_:x1_]=ff
  else:  # the two flags mirror each other in the design (left centre ~183, right ~1017): use the left shape, mirrored
    M=LM[:,::-1];M=np.roll(M,1200-F.shape[1],axis=1);x0_,y0_,x1_,y1_=frc;ff=M[y0_:y1_,x0_:x1_];fm=ff
  # purple per relative row (median of cloth pixels in the search flag)
  sx0,sy0,sx1,sy1=src_rc;ys=np.where(sf.any(1))[0];prof=[]
  for y in ys:
    row=S[sy0+y,sx0:sx1][sm[y]];prof.append(np.median(row,0) if len(row) else prof[-1] if prof else np.array([120,50,170]))
  prof=np.array(prof)
  x0,y0,x1,y1=frc;fy=np.where(ff.any(1))[0];Y0,Y1=fy[0],fy[-1]
  # new cloth colour: row colour from the profile, keeping the found flag's shading (its luminance relative to its own row mean)
  # the search flag's cloth, its emblem filled with each row's cloth colour, stretched over this flag's cloth
  SC=S[sy0:sy1,sx0:sx1].copy();se0=cv2.dilate((sf&~sm).astype(np.uint8),np.ones((7,7),np.uint8)).astype(bool)&sf
  for y in range(SC.shape[0]):
    ok=sm[y]&~se0[y]
    if ok.any():SC[y][se0[y]]=np.median(SC[y][ok],0)
  SC=cv2.GaussianBlur(SC.astype(np.float32),(0,0),1.2)
  syy,sxx=np.where(sf);fxx=np.where(ff.any(0))[0]
  part=cv2.resize(SC[syy.min():syy.max()+1,sxx.min():sxx.max()+1],(fxx[-1]-fxx[0]+1,Y1-Y0+1),interpolation=cv2.INTER_AREA)
  reg=out[y0:y1,x0:x1];sub=reg[Y0:Y1+1,fxx[0]:fxx[-1]+1];msk=ff[Y0:Y1+1,fxx[0]:fxx[-1]+1]
  mf=cv2.GaussianBlur(msk.astype(np.float32),(3,3),0)[...,None];sub[:]=sub*(1-mf)+part*mf
  # soften the seam between cloth and the gold border
  out[y0:y1,x0:x1]=reg
  # swords emblem from the search flag: inside its cloth, not purple
  se=sf&~sm;se=cv2.dilate(se.astype(np.uint8),np.ones((3,3),np.uint8)).astype(bool)&sf
  yy,xx=np.where(se);ex0,ex1,ey0,ey1=xx.min(),xx.max()+1,yy.min(),yy.max()+1
  emb=S[sy0+ey0:sy0+ey1,sx0+ex0:sx0+ex1];al=cv2.GaussianBlur(se[ey0:ey1,ex0:ex1].astype(np.float32),(3,3),0)
  # size: same share of the cloth width as on the search flag
  sw=sf.any(0).sum();fw=ff.any(0).sum();k=fw/sw;nw,nh=max(1,int(emb.shape[1]*k)),max(1,int(emb.shape[0]*k))
  emb=cv2.resize(emb,(nw,nh),interpolation=cv2.INTER_AREA);al=cv2.resize(al,(nw,nh),interpolation=cv2.INTER_AREA)[...,None]
  # place: same relative spot (centre x of the cloth, same relative height as on the search flag)
  sfy=np.where(sf.any(1))[0];rel=((ey0+ey1)/2-sfy[0])/(sfy[-1]-sfy[0]);fx=np.where(ff.any(0))[0]
  cx=x0+(fx[0]+fx[-1])/2;cy=y0+Y0+rel*(Y1-Y0);px,py=int(round(cx-nw/2)),int(round(cy-nh/2))
  out[py:py+nh,px:px+nw]=out[py:py+nh,px:px+nw]*(1-al)+emb*al
Image.fromarray(np.clip(out,0,255).astype(np.uint8)).save(os.path.join(D,'found.png'));print('ok')
