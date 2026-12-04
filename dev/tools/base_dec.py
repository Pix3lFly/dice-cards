# V5 (4 Dec): shrink a big Meshy base GLB (millions of tiny triangles) by vertex clustering inside each UV chart
# (keeps texture seams), keeping the original colour texture bytes. usage: base_dec.py src.glb grid out.glb
import sys,json,struct,numpy as np
sys.path.insert(0,'/home/claude/dice-cards/dev/tools');import glbview
from sqbase import write_glb
import scipy.sparse as sp,scipy.sparse.csgraph as cg
src,g,out=sys.argv[1],int(sys.argv[2]),sys.argv[3]
J,P,UV,F,T=glbview.load(src)
b=open(src,'rb').read();jl=struct.unpack('<I',b[12:16])[0];J=json.loads(b[20:20+jl]);o=20+jl;BIN=b[o+8:]
mt=J['materials'][0]['pbrMetallicRoughness']['baseColorTexture']['index'];im=J['images'][J['textures'][mt]['source']];v=J['bufferViews'][im['bufferView']]
img=BIN[v.get('byteOffset',0):v.get('byteOffset',0)+v['byteLength']];mime=im.get('mimeType','image/jpeg')
nv=len(P);r=np.concatenate([F[:,0],F[:,1],F[:,2]]);c=np.concatenate([F[:,1],F[:,2],F[:,0]])
ncomp,chart=cg.connected_components(sp.coo_matrix((np.ones(len(r)),(r,c)),shape=(nv,nv)),directed=False)
lo=P.min(0);ext=(P.max(0)-lo).max();q=np.floor((P-lo)/ext*g).astype(np.int64)
pk=(q[:,0]*(g+1)+q[:,1])*(g+1)+q[:,2]
key=pk*(ncomp+1)+chart;uk,inv=np.unique(key,return_inverse=True);n=len(uk);cnt=np.bincount(inv,minlength=n).astype(float)[:,None]
upk,pinv=np.unique(pk,return_inverse=True);pc=np.bincount(pinv).astype(float)[:,None]
Pc=np.stack([np.bincount(pinv,P[:,i]) for i in range(3)],1)/pc;Pn=np.zeros((n,3));Pn[inv]=Pc[pinv]
Un=np.stack([np.bincount(inv,UV[:,i],n) for i in range(2)],1)/cnt
Fn=inv[F];ok=(Fn[:,0]!=Fn[:,1])&(Fn[:,1]!=Fn[:,2])&(Fn[:,0]!=Fn[:,2]);Fn=Fn[ok]
Fs=np.sort(Fn,1);_,ui=np.unique(Fs,axis=0,return_index=True);Fn=Fn[np.sort(ui)]
write_glb(out,Pn,Un,Fn,img,mime);print('charts',ncomp,'verts',len(Pn),'tris',len(Fn))
