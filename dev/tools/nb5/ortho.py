import sys,json,struct,io,numpy as np;sys.path.insert(0,'/home/claude/dice-cards/dev/tools');import glbview
from PIL import Image,ImageDraw
def basetex(f):
  b=open(f,'rb').read();jl=struct.unpack('<I',b[12:16])[0];J=json.loads(b[20:20+jl]);o=20+jl;BIN=b[o+8:]
  ti=J['materials'][0]['pbrMetallicRoughness']['baseColorTexture']['index'];im=J['images'][J['textures'][ti]['source']];v=J['bufferViews'][im['bufferView']]
  return BIN[v.get('byteOffset',0):v.get('byteOffset',0)+v['byteLength']],im.get('mimeType'),J['textures'][ti]['source']
def view(f,yaw,pit,S=500):
  J,P,UV,F,_=glbview.load(f);raw,_,_=basetex(f);T=np.asarray(Image.open(io.BytesIO(raw)).convert('RGB'));H,W=T.shape[:2]
  y,p=np.radians(yaw),np.radians(pit)
  R1=np.array([[np.cos(y),0,-np.sin(y)],[0,1,0],[np.sin(y),0,np.cos(y)]]);Q=P@R1.T
  R2=np.array([[1,0,0],[0,np.cos(p),-np.sin(p)],[0,np.sin(p),np.cos(p)]]);Q=Q@R2.T
  im=Image.new('RGB',(S,S),'white');d=ImageDraw.Draw(im);f2=lambda a:((a[0]+1.1)*S/2.2,(1.1-a[1])*S/2.2)
  dep=Q[F].mean(1)[:,2]
  n=np.cross(P[F[:,1]]-P[F[:,0]],P[F[:,2]]-P[F[:,0]]);n/=np.linalg.norm(n,axis=1,keepdims=True)+1e-9;sh=.65+.35*np.clip(n@np.array([.3,.8,.5]),0,1)
  for t in np.argsort(-dep):
    uv=UV[F[t]].mean(0);c=T[min(H-1,int(uv[1]*H)),min(W-1,int(uv[0]*W))]*sh[t];d.polygon([f2(Q[i]) for i in F[t]],fill=tuple(int(x) for x in c))
  return im
if __name__=='__main__':
  f=sys.argv[1];ims=[view(f,yw,pt) for yw,pt in [(45,35),(225,35),(0,0),(90,0)]]
  Wd=Image.new('RGB',(2000,500));[Wd.paste(q,(i*500,0)) for i,q in enumerate(ims)];Wd.save(sys.argv[2])
