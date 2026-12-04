# V5 (4 Dec): level a square-platform base so its platform top is flat (Pix: hero tiles on bases must be flat on the ground).
# The platform top plane is fitted to up-facing triangles inside the platform; the whole model is turned about the platform
# centre so that plane is horizontal, then scaled about the centre by cos(tilt) so the platform is still exactly one unit.
import sys,json,base64,numpy as np;sys.path.insert(0,'/home/claude/dice-cards/dev/tools');import glbview;from sqbase import write_glb,raw_glb
def plane(P,F):
  T=P[F];C=T.mean(1);N=np.cross(T[:,1]-T[:,0],T[:,2]-T[:,0]);Ar=np.linalg.norm(N,axis=1);N=N/(Ar[:,None]+1e-12)
  pl=(N[:,1]>.85)&(C[:,0]>.12)&(C[:,0]<.88)&(C[:,2]>.12)&(C[:,2]<.88);top=pl&(C[:,1]>np.percentile(C[pl,1],40))
  w=np.sqrt(Ar[top]);M=np.c_[C[top,0],C[top,2],np.ones(top.sum())]*w[:,None];a,b,c=np.linalg.lstsq(M,C[top,1]*w,rcond=None)[0]
  return a,b,c
def level(P,F):
  a,b,c=plane(P,F);n=np.array([-a,1,-b]);n/=np.linalg.norm(n);up=np.array([0,1.,0])
  v=np.cross(n,up);s=np.linalg.norm(v);co=n@up
  if s<1e-9:return P,0,c+.5*a+.5*b
  vx=np.array([[0,-v[2],v[1]],[v[2],0,-v[0]],[-v[1],v[0],0]]);R=np.eye(3)+vx+vx@vx*((1-co)/s**2)
  ctr=np.array([.5,a*.5+b*.5+c,.5]);Q=(P-ctr)@R.T*co+ctr
  a2,b2,c2=plane(Q,F);return Q,np.degrees(np.arccos(co)),c2+.5*a2+.5*b2,(a2,b2)
if __name__=='__main__':
  for path in sys.argv[1:]:
    s=open(path).read();i=s.index('={m:')+4;j=s.index(',g:"',i);m=json.loads(s[i:j]);g=s[j+4:s.index('"',j+4)]
    open('/tmp/lv.glb','wb').write(base64.b64decode(g));J,P,UV,F,_=glbview.load('/tmp/lv.glb');img,mime=raw_glb('/tmp/lv.glb')
    Q,deg,py,rest=level(P,F);m['plat']=float(py);m['lv']=round(deg,2)
    write_glb('/tmp/lv2.glb',Q,UV,F,img,mime);g2=base64.b64encode(open('/tmp/lv2.glb','rb').read()).decode()
    head=s[:s.index('window.')]
    ns=s[s.index('window.'):s.index('={m:')]
    open(path,'w').write(head.replace('*/',' Levelled: platform turned flat by level.py */',1)+ns+'={m:'+json.dumps(m)+',g:"'+g2+'"};\n')
    print(path,'tilt %.1f deg'%deg,'new plat %.3f'%py,'residual slope',np.round(rest,4))
