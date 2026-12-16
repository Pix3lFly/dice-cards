import numpy as np, json
from PIL import Image
ANIM={'idle':6,'walk':8,'atk':7,'hit':3,'stun':3,'win':3,'die':4}
SC={'idle':1.0,'walk':1.2,'atk':1.06,'hit':1.12,'stun':1.06,'win':1.0,'die':1.0}
UP=1.5;CW,CH=230,150;AX,FY=95,144   # cell (unscaled px), anchor x, feet y
def anchor(a):
  al=a[...,3]>128;H=al.shape[0];ys=np.where(al.any(1))[0];bot=ys[-1]
  r,g,b=a[...,0].astype(int),a[...,1].astype(int),a[...,2].astype(int)
  sword=(b>190)&(r<200)&(g>150)
  band=al[int(bot-H*.22):bot+1]&~sword[int(bot-H*.22):bot+1]
  xs=np.where(band)[1]
  return (np.median(xs) if len(xs) else al.shape[1]/2),bot
cells=[];meta={}
for n,c in ANIM.items():
  meta[n]=[]
  for j in range(c):
    im=Image.open(f'f/{n}{j}.png').convert('RGBA');s=SC[n]
    if s!=1:im=im.resize((round(im.width*s),round(im.height*s)),Image.LANCZOS)
    a=np.array(im);ax,bot=anchor(a)
    cell=Image.new('RGBA',(CW,CH),(0,0,0,0));x=int(round(AX-ax));y=int(round(FY-bot))
    cell.alpha_composite(im,(max(0,x),max(0,y)),(max(0,-x),max(0,-y)))
    meta[n].append(len(cells));cells.append(cell)
COLS=8;ROWS=(len(cells)+COLS-1)//COLS
W,H=int(CW*UP),int(CH*UP)
at=Image.new('RGBA',(W*COLS,H*ROWS),(0,0,0,0))
for i,c in enumerate(cells):at.paste(c.resize((W,H),Image.LANCZOS),((i%COLS)*W,(i//COLS)*H))
# premultiply-safe: bleed colour into transparent pixels to avoid dark fringes
a=np.array(at).astype(np.float32);al=a[...,3:4]/255
from scipy import ndimage as nd
rgb=a[...,:3];m=(al[...,0]>.02)
idx=nd.distance_transform_edt(~m,return_distances=False,return_indices=True)
rgb2=rgb[idx[0],idx[1]];a[...,:3]=np.where(m[...,None],rgb,rgb2)
at=Image.fromarray(a.clip(0,255).astype(np.uint8))
at.save('k2d_atlas.png');at.save('k2d_knight.webp','WEBP',quality=92,method=6,exact=True)
meta={'cols':COLS,'rows':ROWS,'cw':CW,'ch':CH,'ax':AX/CW,'fy':(CH-FY)/CH,'fig':106/CH,'a':meta}
json.dump(meta,open('k2d.json','w'));print(at.size,json.dumps(meta))
prev=Image.new('RGBA',at.size,(110,150,80,255));prev.alpha_composite(at);prev.save('atlas_prev.png')
