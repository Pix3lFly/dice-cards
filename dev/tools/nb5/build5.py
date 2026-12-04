# V5 (4 Dec): Pix's Default-board base models (Meshy remesh 10k). Each has a square platform with a red rim; the rim is found from a
# top view (rim.py), the model is turned so the rim is square to the axes and scaled uniformly so the platform's outer frame
# (rim × 1.25, measured on the forest) is one unit; the platform's centre goes to (.5,.5). Nothing else is stretched.
import sys,json,base64,numpy as np;sys.path.insert(0,'/home/claude/dice-cards/dev/tools');sys.path.insert(0,'.')
import glbview;from sqbase import write_glb;from ortho import basetex;from rim import rim
def build(n):
  J,P,UV,F,_=glbview.load(n+'.glb');img,mime,_=basetex(n+'.glb');P=P.copy()
  # the artifact can hold 256 MiB in all, so the 4096 colour texture is stored as JPEG quality 95 with full colour (4:4:4), same size
  import io;from PIL import Image;bb=io.BytesIO();Image.open(io.BytesIO(img)).convert('RGB').save(bb,'JPEG',quality=95,subsampling=0);img,mime=bb.getvalue(),'image/jpeg'
  (cx,cz),(w,h),a,_=rim(n+'.glb',reg=(-.6,1,-.1,1))
  th=np.radians(a+90 if a<-45 else a)  # image angle of the rim's sides
  ct,st=np.cos(-th),np.sin(-th);x=P[:,0]-cx;z=P[:,2]-cz;xr=x*ct-z*st;zr=x*st+z*ct
  s=1/(1.25*np.sqrt(w*h))
  # platform height: tops of triangles over the rim's inside
  cen=P[F].mean(1);inside=(np.abs((cen[:,0]-cx)*ct-(cen[:,2]-cz)*st)<w*.4)&(np.abs((cen[:,0]-cx)*st+(cen[:,2]-cz)*ct)<h*.4)
  plat=float(np.percentile(cen[inside,1],75)) if inside.any() else 0.
  Q=np.stack([xr*s+.5,P[:,1]*s,zr*s+.5],1)
  write_glb(f'{n}_n5.glb',Q,UV,F,img,mime)
  m={'plat':plat*s,'px':.5,'pz':.5,'sq':1,'n5':1,'ext':2,'ry':-99,'p1':[0,1],'p2':[1,0],'v4':1}
  print(n,'ang',round(np.degrees(th),1),'scale',round(s,3),'plat',round(plat*s,4),'x',round(Q[:,0].min(),2),round(Q[:,0].max(),2),'z',round(Q[:,2].min(),2),round(Q[:,2].max(),2))
  b=base64.b64encode(open(f'{n}_n5.glb','rb').read()).decode()
  open(f'/home/claude/dice-cards/m/nb5_{n}.js','w').write(f"/* v5 (4 Dec): Pix's Default-board {n} model (Meshy remesh 10k, original colour texture); turned and scaled (uniformly) so its platform is one tile at (.5,.5) by nb5 build5.py */window.__NB5=window.__NB5||{{}};window.__NB5.{n}={{m:{json.dumps(m)},b:\"{b}\"}};\n")
for n in sys.argv[1:]:build(n)
