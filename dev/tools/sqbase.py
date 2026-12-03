# V5 (3 Dec): turn a Meshy base (nb4) into a perfect square base for Board 1.
# Local result: square x,z in [-1,1]; the hero platform is the quarter x,z in [0,1] (flat, one tile);
# the other three quarters (the theme) are raised by DH. Writes a GLB that keeps the original texture bytes.
# usage: sqbase.py src.glb meta.json out.glb [DH]
import sys,json,struct,numpy as np
sys.path.insert(0,'/home/claude/dice-cards/dev/tools');import glbview
from scipy.spatial import cKDTree

def raw_glb(path):
  b=open(path,'rb').read();jl=struct.unpack('<I',b[12:16])[0];J=json.loads(b[20:20+jl]);o=20+jl;BIN=b[o+8:o+8+struct.unpack('<I',b[o:o+4])[0]]
  im=J['images'][0];v=J['bufferViews'][im['bufferView']];return BIN[v.get('byteOffset',0):v.get('byteOffset',0)+v['byteLength']],im.get('mimeType','image/jpeg')

def write_glb(out,P,UV,F,img,mime):
  parts=[];views=[];accs=[]
  def addb(d,t=None):
    off=sum(len(x) for x in parts);parts.append(d+b'\0'*((4-len(d)%4)%4));v={'buffer':0,'byteOffset':off,'byteLength':len(d)}
    if t:v['target']=t
    views.append(v);return len(views)-1
  def add(a,t,typ,ct,mm=False):
    x={'bufferView':addb(a.tobytes(),t),'componentType':ct,'count':len(a) if a.ndim>1 else a.size,'type':typ}
    if mm:x['min']=a.min(0).tolist();x['max']=a.max(0).tolist()
    accs.append(x);return len(accs)-1
  ii=add(F.astype(np.uint32).reshape(-1),34963,'SCALAR',5125)
  at={'POSITION':add(P.astype(np.float32),34962,'VEC3',5126,True),'TEXCOORD_0':add(UV.astype(np.float32),34962,'VEC2',5126)}
  ib=addb(img)
  G={'asset':{'version':'2.0'},'scene':0,'scenes':[{'nodes':[0]}],'nodes':[{'mesh':0}],'meshes':[{'primitives':[{'attributes':at,'indices':ii,'material':0}]}],
     'materials':[{'pbrMetallicRoughness':{'baseColorTexture':{'index':0},'metallicFactor':0,'roughnessFactor':1}}],'textures':[{'source':0,'sampler':0}],
     'samplers':[{'magFilter':9729,'minFilter':9987,'wrapS':33071,'wrapT':33071}],'images':[{'bufferView':ib,'mimeType':mime}],
     'accessors':accs,'bufferViews':views,'buffers':[{'byteLength':sum(len(x) for x in parts)}]}
  js=json.dumps(G,separators=(',',':')).encode();js+=b' '*((4-len(js)%4)%4);bn=b''.join(parts)
  open(out,'wb').write(b'glTF'+struct.pack('<II',2,12+8+len(js)+8+len(bn))+struct.pack('<I',len(js))+b'JSON'+js+struct.pack('<I',len(bn))+b'BIN\0'+bn)

def clip(V,U,T,axis,keep_pos):
  """split triangles (unindexed: T = list of 3 vertex rows) at plane coord[axis]=0; returns triangles all on one side"""
  out=[]
  for tri in T:
    p=[V[i] for i in tri];u=[U[i] for i in tri];d=[q[axis] for q in p]
    if all(x>=-1e-9 for x in d) or all(x<=1e-9 for x in d):out.append((p,u));continue
    for side in (1,-1):
      poly=[]
      for k in range(3):
        a,b=k,(k+1)%3;da,db=d[a]*side,d[b]*side
        if da>=0:poly.append((p[a],u[a]))
        if (da>0 and db<0) or (da<0 and db>0):
          t=da/(da-db);poly.append((p[a]+(p[b]-p[a])*t,u[a]+(u[b]-u[a])*t))
      for k in range(1,len(poly)-1):out.append(([poly[0][0],poly[k][0],poly[k+1][0]],[poly[0][1],poly[k][1],poly[k+1][1]]))
  return out

def build(src,M,out,DH=.13,TH=.035,RR=.345):
  J,P,UV,F,T=glbview.load(src);img,mime=raw_glb(src)
  P=P.copy();F=F.copy()
  # 1) rotate (multiples of 90°, keeps winding) so the platform corner is at +x,+z
  px,pz=M['px'],M['pz'];rot=0
  def R(x,z,k):
    for _ in range(k):x,z=z,-x
    return x,z
  for k in range(4):
    a,b=R(np.sign(px),np.sign(pz),k)
    if a>0 and b>0:rot=k;break
  P[:,0],P[:,2]=R(P[:,0],P[:,2],rot);PX,PZ=R(px,pz,rot)
  raw=P.copy()                     # rotated, unwarped: used to look up the platform texture
  # 2) square warp: centre the footprint, push its outline out to the square |x|,|z|=1
  c=(P[:,[0,2]].min(0)+P[:,[0,2]].max(0))/2;P[:,0]-=c[0];P[:,2]-=c[1];PX-=c[0];PZ-=c[1];raw[:,0]-=c[0];raw[:,2]-=c[1]
  th=np.arctan2(P[:,2],P[:,0]);r=np.hypot(P[:,0],P[:,2]);NB=180;bi=((th+np.pi)/(2*np.pi)*NB).astype(int)%NB
  rm=np.array([np.percentile(r[bi==k],99.5) if (bi==k).sum() else np.nan for k in range(NB)])
  rm=np.where(np.isnan(rm),np.nanmean(rm),rm);rm=np.convolve(np.r_[rm[-3:],rm,rm[:3]],np.ones(7)/7,'valid')
  cb=-np.pi+(np.arange(NB)+.5)*2*np.pi/NB
  def rmax(t):return np.interp(t,np.r_[cb-2*np.pi,cb,cb+2*np.pi],np.r_[rm,rm,rm])
  sq=1/np.maximum(np.abs(np.cos(th)),np.abs(np.sin(th)))
  f=np.minimum(sq/rmax(th),sq/np.maximum(r,1e-9))
  P[:,0]*=f;P[:,2]*=f
  yb=P[:,1].min();yP=M['plat']
  # ground height of the theme: the most common height of up-facing area outside the platform quarter
  v0,v1,v2=P[F[:,0]],P[F[:,1]],P[F[:,2]];n=np.cross(v1-v0,v2-v0);a=np.linalg.norm(n,axis=1);n/=np.maximum(a,1e-12)[:,None]
  if (n[:,1]<0).mean()>.5:F=F[:,::-1];n=-n
  cc=(v0+v1+v2)/3;up=(n[:,1]>.9)&~((cc[:,0]>0)&(cc[:,2]>0))
  h,e=np.histogram(cc[up,1],bins=80,weights=a[up]);g=(e[h.argmax()]+e[h.argmax()+1])/2
  # 3) cut every triangle on the planes x=0 and z=0
  tris=clip(P,UV,F,0,1);
  V2=[];U2=[];T2=[]
  for p,u in tris:
    i=len(V2);V2+=p;U2+=u;T2.append([i,i+1,i+2])
  V2=np.array(V2);U2=np.array(U2);tris=clip(V2,U2,np.array(T2),2,1)
  Vq=[];Uq=[];Vl=[];Ul=[]
  for p,u in tris:
    cx=(p[0][0]+p[1][0]+p[2][0])/3;cz=(p[0][2]+p[1][2]+p[2][2])/3
    (Vq if (cx>1e-6 and cz>1e-6) else Vl).extend(p);(Uq if (cx>1e-6 and cz>1e-6) else Ul).extend(u)
  Vq=np.array(Vq);Uq=np.array(Uq);Vl=np.array(Vl);Ul=np.array(Ul)
  # 4) platform quarter: everything pushed down under the new plate
  # keep only the outer cliff of that quarter (it becomes the plate's outer sides); everything else there is dropped
  if len(Vq):
    t3=Vq.reshape(-1,3,3);nq=np.cross(t3[:,1]-t3[:,0],t3[:,2]-t3[:,0]);nq/=np.maximum(np.linalg.norm(nq,axis=1),1e-12)[:,None];cq=t3.mean(1)
    kq=(np.abs(nq[:,1])<.6)&((cq[:,0]>.85)|(cq[:,2]>.85))&(((nq[:,0]>.3)&(cq[:,0]>.85))|((nq[:,2]>.3)&(cq[:,2]>.85)))
    Vq=t3[kq].reshape(-1,3);Uq=Uq.reshape(-1,3,2)[kq].reshape(-1,2)
  Vq[:,1]=np.minimum(Vq[:,1],yP-TH*.6)
  # 5) theme quarters: raised by DH at the ground and above, fading to 0 at the bottom of the cliff
  def lift(V):
    w=np.clip((V[:,1]-yb)/max(g-yb,1e-6),0,1);V=V.copy();V[:,1]+=DH*w;return V
  # inner walls: copies of the outer cliff (x=-1 side and z=-1 side), turned 180° and moved onto the cut lines
  nl=np.cross(Vl[1::3]-Vl[0::3],Vl[2::3]-Vl[0::3]);nl/=np.maximum(np.linalg.norm(nl,axis=1),1e-12)[:,None]
  cl=(Vl[0::3]+Vl[1::3]+Vl[2::3])/3
  W=[];WU=[]
  for ax,oth in ((0,2),(2,0)):
    m=(cl[:,ax]<-.8)&(cl[:,oth]<0)&(np.abs(nl[:,1])<.75)&(nl[:,ax]<-.3)
    idx=np.where(m)[0];vv=np.stack([Vl[idx*3],Vl[idx*3+1],Vl[idx*3+2]],1).reshape(-1,3).copy();uu=np.stack([Ul[idx*3],Ul[idx*3+1],Ul[idx*3+2]],1).reshape(-1,2)
    vv[:,0]*=-1;vv[:,2]*=-1;vv[:,ax]-=1      # 180° about y, then onto the cut line
    keep=np.ones(len(vv)//3,bool)
    vv3=vv.reshape(-1,3,3);keep&=(vv3[:,:,oth].min(1)>-1e-6)&(vv3[:,:,oth].max(1)<1+1e-6)
    W.append(vv3[keep].reshape(-1,3));WU.append(uu.reshape(-1,3,2)[keep].reshape(-1,2))
  # cut-face curtains: every theme edge lying on a cut line gets a two-sided strip down to under the plate,
  # so nothing is see-through where the cut went through the ground or through a model (tower, rock...)
  nL=len(Vl)//3;Vt=Vl.reshape(-1,3,3);Ut=Ul.reshape(-1,3,2);CV=[];CU=[]
  for ax,oth in ((0,2),(2,0)):
    on=np.abs(Vt[:,:,ax])<1e-7
    for a,b in ((0,1),(1,2),(2,0)):
      m=on[:,a]&on[:,b]&(Vt[:,a,oth]>=-1e-7)&(Vt[:,b,oth]>=-1e-7)&(np.abs(Vt[:,a,oth]-Vt[:,b,oth])>1e-7)
      for t in np.where(m)[0]:CV.append((Vt[t,a],Vt[t,b],ax));CU.append((Ut[t,a],Ut[t,b]))
  # drop curtain pieces from thin things crossing the cut (handles, flag poles): keep only joined runs at least .05 long
  if CV:
    par=list(range(len(CV)));key={}
    def fd(i):
      while par[i]!=i:par[i]=par[par[i]];i=par[i]
      return i
    for i,(A,B,_a) in enumerate(CV):
      for X in (A,B):
        kk=tuple(np.round(X*1e5).astype(int))
        if kk in key:par[fd(i)]=fd(key[kk])
        else:key[kk]=i
    ln={}
    for i,(A,B,_a) in enumerate(CV):r_=fd(i);ln[r_]=ln.get(r_,0)+np.linalg.norm(A-B)
    keep=[i for i in range(len(CV)) if ln[fd(i)]>=.05];CV=[CV[i] for i in keep];CU=[CU[i] for i in keep]
  Vl=lift(np.vstack([Vl]+W));Ul=np.vstack([Ul]+WU)
  yS0=yP-TH*.6
  CT=[];CTU=[]
  for (A,B,ax),(ua,ub) in zip(CV,CU):
    A=lift(A[None])[0];B=lift(B[None])[0];A2=A.copy();B2=B.copy();A2[1]=B2[1]=yS0
    # the two sides are 2 mm apart so they never share vertices (shared ones would get a zero normal = black in the game)
    o_=np.zeros(3);o_[ax]=-.002;Ab,Bb,A2b,B2b=A+o_,B+o_,A2+o_,B2+o_
    for tri,uu in (((A,B,B2),(ua,ub,ub)),((A,B2,A2),(ua,ub,ua)),((Ab,B2b,Bb),(ua,ub,ub)),((Ab,A2b,B2b),(ua,ua,ub))):
      CT+=list(tri);CTU+=list(uu)
  if CT:Vl=np.vstack([Vl,np.array(CT)]);Ul=np.vstack([Ul,np.array(CTU)])
  # 6) the plate: one tile, x,z in [0,1], top at yT, its texture = the old round platform pressed into the square
  yT=yP+TH*.4
  # the round platform: outer edge of its rim at r≈.345 (measured: the height dip just outside the rim on all 7 bases)
  rr=RR;pt=np.hypot(raw[:,0]-PX,raw[:,2]-PZ);fc=raw[F].mean(1);tf=F[(np.hypot(fc[:,0]-PX,fc[:,2]-PZ)<rr+.05)&(fc[:,1]>yP-.03)]
  tc=raw[tf].mean(1)[:,[0,2]];ty=raw[tf].mean(1)[:,1];kd=cKDTree(tc)
  def uvat(x,z):
    d,ii=kd.query([x,z],k=40);best=None
    for j in sorted(np.atleast_1d(ii),key=lambda j:-ty[j]):
      A,B,C=raw[tf[j],:][:,[0,2]];v0_,v1_,v2_=B-A,C-A,np.array([x,z])-A;den=v0_[0]*v1_[1]-v1_[0]*v0_[1]
      if abs(den)<1e-14:continue
      s=(v2_[0]*v1_[1]-v1_[0]*v2_[1])/den;t=(v0_[0]*v2_[1]-v2_[0]*v0_[1])/den
      if s>=-1e-4 and t>=-1e-4 and s+t<=1+1e-4:return UV[tf[j][0]]*(1-s-t)+UV[tf[j][1]]*s+UV[tf[j][2]]*t
    return UV[tf[np.atleast_1d(ii)[0]][0]]
  N=48;gs=np.linspace(0,1,N+1)
  def sq2disk(a,b):return a*np.sqrt(1-b*b/2),b*np.sqrt(1-a*a/2)
  TV=[];TU=[]
  grid={}
  for i,x in enumerate(gs):
    for j,z in enumerate(gs):
      a,b=sq2disk(2*x-1,2*z-1);grid[i,j]=uvat(PX+a*rr*.97,PZ+b*rr*.97)
  for i in range(N):
    for j in range(N):
      q=[(i,j),(i+1,j),(i+1,j+1),(i,j+1)]
      for tri in ((0,2,1),(0,3,2)):
        for k in tri:TV.append([gs[q[k][0]],yT,gs[q[k][1]]]);TU.append(grid[q[k]])
  # plate sides (texture of the rim, run down)
  yS=yP-TH*.6
  for side in range(4):
    for i in range(N):
      if side==0:a,b=(gs[i],0),(gs[i+1],0);ua,ub=grid[i,0],grid[i+1,0]
      elif side==1:a,b=(1,gs[i]),(1,gs[i+1]);ua,ub=grid[N,i],grid[N,i+1]
      elif side==2:a,b=(gs[i+1],1),(gs[i],1);ua,ub=grid[i+1,N],grid[i,N]
      else:a,b=(0,gs[i+1]),(0,gs[i]);ua,ub=grid[0,i+1],grid[0,i]
      A=[a[0],yT,a[1]];B=[b[0],yT,b[1]];C=[b[0],yS,b[1]];D=[a[0],yS,a[1]]
      for tri,uu in (((A,B,C),(ua,ub,ub)),((A,C,D),(ua,ub,ua))):TV+=tri;TU+=uu
  TV=np.array(TV,float);TU=np.array(TU,float)
  # fix plate side winding to face outward (check normal vs. outward direction)
  V=np.vstack([Vq,Vl,TV]);U=np.vstack([Uq,Ul,TU])
  # 7) re-index (merge equal position+uv) so normals come out smooth
  key=np.round(np.hstack([V*1e5,U*1e6])).astype(np.int64);uk,inv=np.unique(key,axis=0,return_index=False,return_inverse=True);inv=inv.ravel()
  Vn=np.zeros((len(uk),3));Un=np.zeros((len(uk),2));Vn[inv]=V;Un[inv]=U
  Fn=inv.reshape(-1,3);ok=(Fn[:,0]!=Fn[:,1])&(Fn[:,1]!=Fn[:,2])&(Fn[:,0]!=Fn[:,2]);Fn=Fn[ok]
  # make every face point up/outward like the source (source faces were up-wound); the plate/sides were built that way
  write_glb(out,Vn,Un,Fn,img,mime)
  meta={'plat':float(yT),'px':.5,'pz':.5,'sq':1,'ground':float(g+DH),'yb':float(yb)}
  return meta,len(Vn),len(Fn)

if __name__=='__main__':
  M=json.load(open(sys.argv[2]));DH=float(sys.argv[4]) if len(sys.argv)>4 else .13
  print(json.dumps(build(sys.argv[1],M,sys.argv[3],DH)))
