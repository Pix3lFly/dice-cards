# V5 (3 Dec): Board 1 base, light reshape. The model stays whole (no cuts). Local result:
#  - footprint stretched evenly to the square x,z in [-1,1] (= 2×2 tiles in the game);
#  - the round platform smoothly grown to a circle of radius .5 centred at (.5,.5) (= exactly 1 tile, in the corner facing the board);
#  - the rest follows a smooth (harmonic) displacement that is 0 at the outer edge, so the outline stays square.
# usage: padgrow.py src.glb meta.json out.glb      (meta = the nb4 metadata: plat, px, pz)
import sys,json,numpy as np
sys.path.insert(0,'/home/claude/dice-cards/dev/tools');import glbview
from sqbase import raw_glb,write_glb
import scipy.sparse as sp,scipy.sparse.linalg as sla
RP=.345   # outer edge of the round platform's rim in the source models (same on all 7)
def build(src,M,out,R1=.5):
  J,P,UV,F,T=glbview.load(src);img,mime=raw_glb(src);P=P.copy()
  px,pz=M['px'],M['pz']
  def R(x,z,k):
    for _ in range(k):x,z=z,-x
    return x,z
  rot=[k for k in range(4) if R(np.sign(px),np.sign(pz),k)[0]>0 and R(np.sign(px),np.sign(pz),k)[1]>0][0]
  P[:,0],P[:,2]=R(P[:,0],P[:,2],rot);PX,PZ=R(px,pz,rot)
  lo=P[:,[0,2]].min(0);hi=P[:,[0,2]].max(0);c=(lo+hi)/2;h=(hi-lo)/2
  sx,sz=1/h[0],1/h[1];sy=np.sqrt(sx*sz)
  P[:,0]=(P[:,0]-c[0])*sx;P[:,2]=(P[:,2]-c[1])*sz;P[:,1]*=sy;plat=M['plat']*sy
  C0=np.array([(PX-c[0])*sx,(PZ-c[1])*sz]);ax,az=RP*sx,RP*sz;C1=np.array([.5,.5])
  # displacement field on a grid: fixed inside the platform ellipse (→ circle R1 at C1) and outside the square (0)
  N=241;L=1.06;xs=np.linspace(-L,L,N);X,Z=np.meshgrid(xs,xs,indexing='ij')
  qx=(X-C0[0])/ax;qz=(Z-C0[1])/az;rho=np.hypot(qx,qz)
  fix=np.zeros((N,N),bool);val=np.zeros((N,N,2))
  m=rho<=1.0;fix|=m;val[m,0]=C1[0]+R1*qx[m]-X[m];val[m,1]=C1[1]+R1*qz[m]-Z[m]
  m=(np.abs(X)>1.0)|(np.abs(Z)>1.0);fix|=m;val[m]=0
  idx=np.arange(N*N).reshape(N,N);rows=[];cols=[]
  for di,dj in((1,0),(-1,0),(0,1),(0,-1)):
    a=idx[max(0,-di):N-max(0,di),max(0,-dj):N-max(0,dj)].ravel();b=idx[max(0,di):N+min(0,di),max(0,dj):N+min(0,dj)].ravel();rows.append(a);cols.append(b)
  A=sp.coo_matrix((np.ones(sum(len(r) for r in rows)),(np.concatenate(rows),np.concatenate(cols))),shape=(N*N,N*N)).tocsr()
  Lp=sp.diags(np.asarray(A.sum(1)).ravel())-A;f=fix.ravel();u=~f;D=np.zeros((N*N,2));D[f]=val.reshape(-1,2)[f]
  Luu=Lp[u][:,u].tocsc();Luf=Lp[u][:,f]
  for k in range(2):D[u,k]=sla.spsolve(Luu,-Luf@D[f,k])
  D=D.reshape(N,N,2)
  def samp(x,z):
    fi=(x+L)/(2*L)*(N-1);fj=(z+L)/(2*L)*(N-1);i0=np.clip(np.floor(fi).astype(int),0,N-2);j0=np.clip(np.floor(fj).astype(int),0,N-2);tx=np.clip(fi-i0,0,1)[:,None];tz=np.clip(fj-j0,0,1)[:,None]
    return D[i0,j0]*(1-tx)*(1-tz)+D[i0+1,j0]*tx*(1-tz)+D[i0,j0+1]*(1-tx)*tz+D[i0+1,j0+1]*tx*tz
  # inside the platform use the exact map (the grid is only for the surroundings)
  q=np.stack([(P[:,0]-C0[0])/ax,(P[:,2]-C0[1])/az],1);inn=np.hypot(q[:,0],q[:,1])<=1
  d=samp(P[:,0],P[:,2]);Pn=P.copy();Pn[:,0]+=d[:,0];Pn[:,2]+=d[:,1]
  Pn[inn,0]=C1[0]+R1*q[inn,0];Pn[inn,2]=C1[1]+R1*q[inn,1]
  Pn[:,0]=np.clip(Pn[:,0],-1,1);Pn[:,2]=np.clip(Pn[:,2],-1,1)
  # fold check: share of faces whose top-down winding flipped
  def area(Q):a,b,c_=Q[F[:,0]][:,[0,2]],Q[F[:,1]][:,[0,2]],Q[F[:,2]][:,[0,2]];return (b[:,0]-a[:,0])*(c_[:,1]-a[:,1])-(b[:,1]-a[:,1])*(c_[:,0]-a[:,0])
  a0,a1=area(P),area(Pn);big=np.abs(a0)>1e-6;flip=float(((np.sign(a0)!=np.sign(a1))&big).mean())
  write_glb(out,Pn,UV,F,img,mime)
  return {'plat':float(plat),'px':.5,'pz':.5,'sq':1,'flip':round(flip,4)}
if __name__=='__main__':
  print(json.dumps(build(sys.argv[1],json.load(open(sys.argv[2])),sys.argv[3])))

def build_rect(src,rect,plat_y,out,rot=0):
  """V5 (4 Dec): same as build(), for a model whose platform is a square/rectangle (x0,x1,z0,z1 in source units, already in the
  +x,+z corner after `rot` quarter turns): the rectangle is mapped exactly onto [0,1]², the rest follows the harmonic field."""
  J,P,UV,F,T=glbview.load(src);img,mime=raw_glb(src);P=P.copy()
  def R(x,z,k):
    for _ in range(k):x,z=z,-x
    return x,z
  P[:,0],P[:,2]=R(P[:,0],P[:,2],rot)
  lo=P[:,[0,2]].min(0);hi=P[:,[0,2]].max(0);c=(lo+hi)/2;h=(hi-lo)/2;sx,sz=1/h[0],1/h[1];sy=np.sqrt(sx*sz)
  P[:,0]=(P[:,0]-c[0])*sx;P[:,2]=(P[:,2]-c[1])*sz;P[:,1]*=sy
  x0,x1,z0,z1=(rect[0]-c[0])*sx,(rect[1]-c[0])*sx,(rect[2]-c[1])*sz,(rect[3]-c[1])*sz
  N=241;L=1.06;xs=np.linspace(-L,L,N);X,Z=np.meshgrid(xs,xs,indexing='ij')
  fix=np.zeros((N,N),bool);val=np.zeros((N,N,2))
  m=(X>=x0)&(X<=x1)&(Z>=z0)&(Z<=z1);fix|=m;val[m,0]=(X[m]-x0)/(x1-x0)-X[m];val[m,1]=(Z[m]-z0)/(z1-z0)-Z[m]
  m=((np.abs(X)>1.0)|(np.abs(Z)>1.0))&~fix;fix|=m;val[m]=0
  idx=np.arange(N*N).reshape(N,N);rows=[];cols=[]
  for di,dj in((1,0),(-1,0),(0,1),(0,-1)):
    a=idx[max(0,-di):N-max(0,di),max(0,-dj):N-max(0,dj)].ravel();b=idx[max(0,di):N+min(0,di),max(0,dj):N+min(0,dj)].ravel();rows.append(a);cols.append(b)
  A=sp.coo_matrix((np.ones(sum(len(r) for r in rows)),(np.concatenate(rows),np.concatenate(cols))),shape=(N*N,N*N)).tocsr()
  Lp=sp.diags(np.asarray(A.sum(1)).ravel())-A;f=fix.ravel();u=~f;D=np.zeros((N*N,2));D[f]=val.reshape(-1,2)[f]
  Luu=Lp[u][:,u].tocsc();Luf=Lp[u][:,f]
  for k in range(2):D[u,k]=sla.spsolve(Luu,-Luf@D[f,k])
  D=D.reshape(N,N,2)
  fi=(P[:,0]+L)/(2*L)*(N-1);fj=(P[:,2]+L)/(2*L)*(N-1);i0=np.clip(np.floor(fi).astype(int),0,N-2);j0=np.clip(np.floor(fj).astype(int),0,N-2);tx=np.clip(fi-i0,0,1)[:,None];tz=np.clip(fj-j0,0,1)[:,None]
  d=D[i0,j0]*(1-tx)*(1-tz)+D[i0+1,j0]*tx*(1-tz)+D[i0,j0+1]*(1-tx)*tz+D[i0+1,j0+1]*tx*tz
  Pn=P.copy();Pn[:,0]+=d[:,0];Pn[:,2]+=d[:,1]
  inn=(P[:,0]>=x0)&(P[:,0]<=x1)&(P[:,2]>=z0)&(P[:,2]<=z1);Pn[inn,0]=(P[inn,0]-x0)/(x1-x0);Pn[inn,2]=(P[inn,2]-z0)/(z1-z0)
  Pn[:,0]=np.clip(Pn[:,0],-1,1);Pn[:,2]=np.clip(Pn[:,2],-1,1)
  write_glb(out,Pn,UV,F,img,mime)
  return {'plat':float(plat_y*sy),'px':.5,'pz':.5,'sq':1}
