import sys,numpy as np
sys.path.insert(0,'/home/claude/dice-cards/dev/tools');import glbview
Q={'forest':(1,1)}
R={}
for k in ['castle','electric','fire','forest','ice','market','mine']:
  J,P,UV,F,T=glbview.load(k+'.glb');sx,sz=Q.get(k,(-1,1))
  v0,v1,v2=P[F[:,0]],P[F[:,1]],P[F[:,2]];n=np.cross(v1-v0,v2-v0);a=np.linalg.norm(n,axis=1);n=n/np.maximum(a,1e-12)[:,None];c=(v0+v1+v2)/3
  if (n[:,1]<0).mean()>.5:n=-n
  mn,mx=P.min(0),P.max(0);cx=mx[0] if sx>0 else mn[0];cz=mx[2] if sz>0 else mn[2]
  m=(np.abs(c[:,0]-cx)<.62)&(np.abs(c[:,2]-cz)<.62)&(n[:,1]>.97)
  ys=c[m,1];h,e=np.histogram(ys,bins=60,weights=a[m]);i=np.argmax(h);y0=(e[i]+e[i+1])/2
  sel=m&(np.abs(c[:,1]-y0)<.02)
  w=a[sel];px=(c[sel,0]*w).sum()/w.sum();pz=(c[sel,2]*w).sum()/w.sum()
  r=np.sqrt(np.percentile((c[sel,0]-px)**2+(c[sel,2]-pz)**2,95))
  R[k]=dict(plat=float(y0),px=float(px),pz=float(pz),r=float(r),bb=[mn.round(3).tolist(),mx.round(3).tolist()],sx=sx)
  print(k,R[k])
import json;json.dump(R,open('pads.json','w'))
