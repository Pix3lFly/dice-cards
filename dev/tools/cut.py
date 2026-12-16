import numpy as np, cv2, json, sys
from PIL import Image
from scipy import ndimage as nd
S=np.array(Image.open('sheet.png').convert('RGB')).astype(np.float32)
# row regions (x0,y0,x1,y1, expected frames)
ROWS={
 'idle':(585,28,1265,145,6),
 'walk':(575,160,1268,258,8),
 'run':(578,272,1270,360,7),
 'atk':(612,376,1525,488,7),
 'skill':(612,500,1525,615,6),
 'hit':(472,662,788,762,3),
 'stun':(810,662,1112,762,3),
 'win':(1142,657,1520,762,3),
 'die':(477,818,948,940,4),
}
def bgmap(a):
  hsv=cv2.cvtColor(a.astype(np.uint8),cv2.COLOR_RGB2HSV).astype(np.float32)
  cand=(hsv[...,2]<95)&((hsv[...,1]<120)|(hsv[...,2]<60))
  w=nd.gaussian_filter(cand.astype(np.float32),9)+1e-4
  bg=np.stack([nd.gaussian_filter(a[...,c]*cand,9)/w for c in range(3)],-1)
  return bg,cand
def cut(name):
  x0,y0,x1,y1,n=ROWS[name];a=S[y0:y1,x0:x1].copy();bg,cand=bgmap(a)
  d=np.sqrt(((a-bg)**2).sum(-1))
  seed=d<30
  lab,_=nd.label(seed)
  border=set(np.unique(np.concatenate([lab[0],lab[-1],lab[:,0],lab[:,-1]])))-{0}
  bgm=np.isin(lab,list(border))
  fg=~bgm
  fg=nd.binary_opening(fg,iterations=1)
  # drop tiny bits
  l2,k=nd.label(fg);sz=nd.sum(fg,l2,range(1,k+1))
  sl=nd.find_objects(l2)
  ok=[i+1 for i,s in enumerate(sz) if s>=60 and not ((sl[i][0].stop-sl[i][0].start)<=6 and (sl[i][1].stop-sl[i][1].start)>25)]
  keep=np.isin(l2,ok);fg=keep
  # soft alpha on edge
  edge=fg&~nd.binary_erosion(fg,iterations=2)
  al=fg.astype(np.float32)
  soft=np.clip((d-14)/(40-14),0,1)
  al[edge]=np.maximum(soft[edge],.0)
  al=nd.gaussian_filter(al,.6)*fg+ (al*(~fg))
  al=np.clip(al,0,1)
  # unmix bg
  A=np.maximum(al,1e-3)[...,None]
  col=np.clip((a-(1-A)*bg)/A,0,255)
  col=np.where(al[...,None]>.98,a,col)
  rgba=np.concatenate([col,al[...,None]*255],-1).astype(np.uint8)
  # split frames by column projection
  colp=fg.sum(0)>0
  segs=[];inn=False
  for x,v in enumerate(colp):
    if v and not inn:s0=x;inn=True
    if not v and inn:segs.append([s0,x]);inn=False
  if inn:segs.append([s0,len(colp)])
  # merge small gaps until n segments
  while len(segs)>n:
    gaps=[segs[i+1][0]-segs[i][1] for i in range(len(segs)-1)]
    # merge the pair whose combined width is smallest relative to gap
    i=int(np.argmin([g+ (segs[i+1][1]-segs[i][0])*0.02 for i,g in enumerate(gaps)]))
    segs[i]=[segs[i][0],segs[i+1][1]];del segs[i+1]
  out=[]
  for j,(s0,s1) in enumerate(segs):
    sub=rgba[:,s0:s1];m=sub[...,3]>20;ys=np.where(m.any(1))[0]
    fr=sub[ys[0]:ys[-1]+1]
    Image.fromarray(fr).save(f'f/{name}{j}.png');out.append((fr.shape[1],fr.shape[0]))
  print(name,len(segs),out)
import os;os.makedirs('f',exist_ok=True)
for k in (sys.argv[1:] or ROWS):cut(k)
