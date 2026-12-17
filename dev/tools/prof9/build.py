# 17 Dec: profile + edit-profile windows from Pix's designs (p2.png profile, p4.png edit profile; rembg cut p2_rb/p4_rb).
import numpy as np,cv2,os,json,base64,io
from PIL import Image
D='/home/claude/pr'
A=np.array(Image.open(f'{D}/p2_rb.png').convert('RGBA'))
B=np.array(Image.open(f'{D}/p4_rb.png').convert('RGBA'))
src2=np.array(Image.open(f'{D}/p2.png').convert('RGBA'))
src4=np.array(Image.open(f'{D}/p4.png').convert('RGBA'))
def rowfill(a,x0,y0,x1,y1,ws=4):
  a=a.copy();L=a[y0:y1,x0-ws:x0,:3].astype(float).mean(1);R=a[y0:y1,x1:x1+ws,:3].astype(float).mean(1)
  t=np.linspace(0,1,x1-x0)[None,:,None];a[y0:y1,x0:x1,:3]=(L[:,None,:]*(1-t)+R[:,None,:]*t).clip(0,255).astype(np.uint8);return a
def colfill(a,x0,y0,x1,y1,ws=4):
  a=a.copy();T=a[y0-ws:y0,x0:x1,:3].astype(float).mean(0);Bm=a[y1:y1+ws,x0:x1,:3].astype(float).mean(0)
  t=np.linspace(0,1,y1-y0)[:,None,None];a[y0:y1,x0:x1,:3]=(T[None]*(1-t)+Bm[None]*t).clip(0,255).astype(np.uint8);return a
fl=lambda x:x[:,::-1]
OUT={}
def put(name,arr,q=90):
  b=io.BytesIO();Image.fromarray(arr).save(b,'WEBP',quality=q,method=6);OUT[name]='data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode()
  Image.fromarray(arr).save(f'{D}/o_{name}.png');print(name,arr.shape,len(b.getvalue()))
# ---- frame 9-slice (left half mirrored -> symmetric, no X button) ----
TL=A[135:335,145:320];BL=A[1010:1190,145:320];TM=A[135:335,340:440];BM=A[1010:1190,330:430];LS=A[420:470,145:320];C=A[420:470,340:440]
F=np.concatenate([np.concatenate([TL,TM,fl(TL)],1),np.concatenate([LS,C,fl(LS)],1),np.concatenate([BL,BM,fl(BL)],1)],0)
put('frame',F)
# ---- top centre gem ornament ----
put('gem',A[126:200,515:685].copy())
# ---- X button ----
put('x',A[180:306,948:1078].copy())
# ---- red button (Close/Back) with gold surround, text erased ----
cb=src2[1012:1192,425:795].copy();cb[...,3]=A[1012:1192,425:795,3];cb=rowfill(cb,540-425,1052-1012,690-425,1112-1012,6);put('red',cb)
# ---- gold button (Copy), text erased ----
gb=src2[533:608,803:953].copy();gb[...,3]=A[533:608,803:953,3];gb=rowfill(gb,832-803,548-533,928-803,594-533,6);put('gold',gb)
# ---- stat box, inside erased ----
sb=src2[615:742,201:459].copy();sb[...,3]=A[615:742,201:459,3];sb=rowfill(sb,224-201,632-615,438-201,726-615,6);put('box',sb)
# ---- guild bar, inside erased ----
gg=src2[880:1010,201:997].copy();gg[...,3]=A[880:1010,201:997,3];gg=rowfill(gg,226-201,898-880,975-201,992-880,6);put('gbar',gg)
# ---- icons (rembg each) ----
from rembg import remove,new_session
s=new_session('u2net')
IC={'star':(226,630,324,724),'cup':(486,630,580,724),'shield':(773,630,864,724),'swords':(226,760,324,854),'crown':(481,760,580,854),'chart':(770,760,860,854)}
for k,(x0,y0,x1,y1) in IC.items():
  im=Image.fromarray(src2[y0:y1,x0:x1,:3]);o=np.array(remove(im,session=s));put('i_'+k,o)
# ---- edit profile: banner + tabs ----
bn=src4[138:252,352:808].copy();bn[...,3]=B[138:252,352:808,3];bn=rowfill(bn,462-352,172-138,700-352,226-138,6);put('banner',bn)
tb=src4[432:514,278:584].copy();tb[...,3]=B[432:514,278:584,3];tb=rowfill(tb,365-278,450-432,505-278,498-432,6);put('tabon',tb)
tf=src4[432:514,580:884].copy();tf[...,3]=B[432:514,580:884,3];tf=rowfill(tf,672-580,450-432,790-580,498-432,6);put('taboff',tf)
json.dump(OUT,open(f'{D}/assets.json','w'));print('total',sum(len(v) for v in OUT.values()))
