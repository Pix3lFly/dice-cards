# V5 (9 Dec): landscape skin window plate from Pix's mock-up (photo 13, 1672x941; crop 340,30 → src.png, rembg → src_rb.png).
# Heroes, pedestals, labels, title, price, pill, tile contents and button words are erased; the game draws them live.
# usage: run in dev/art/skinls → plate_ls.webp (+ plate_ls.json with the crop box)
import numpy as np,cv2,json
from PIL import Image
from scipy import ndimage as nd
S=np.asarray(Image.open('src.png').convert('RGB')).copy();A=np.asarray(Image.open('src_rb.png').getchannel('A')).copy();H,W=A.shape
def rowfill(rgb,x0,y0,x1,y1,ws=3,blur=0):
  out=rgb.copy().astype(float);L=rgb[y0:y1,x0-ws:x0].astype(float).mean(1);R=rgb[y0:y1,x1:x1+ws].astype(float).mean(1)
  t=np.linspace(0,1,x1-x0)[None,:,None];out[y0:y1,x0:x1]=L[:,None,:]*(1-t)+R[:,None,:]*t
  if blur:out[y0:y1,x0:x1]=cv2.GaussianBlur(out[y0:y1,x0:x1],(1,blur),0)
  n=np.random.default_rng(3).normal(0,1.4,out[y0:y1,x0:x1].shape);out[y0:y1,x0:x1]+=n
  return np.clip(out,0,255).astype(np.uint8)
def rect(x0,y0,x1,y1):m=np.zeros((H,W),bool);m[y0:y1,x0:x1]=True;return m
P=S.copy()
# 1) the hero band (heroes, glows, pedestals, labels, » arrows) gets the blurred hall from the portrait skin window's plate
#    (same design family, already cleaned: /tmp/sk_plate.png = window.__SK5.plate), scaled to the band and blended into the walls
band=rect(136,203,874,552)
PP=np.asarray(Image.open('portrait_plate.png').convert('RGB'))
hall=cv2.resize(PP[232:560,104:676],(738,349),interpolation=cv2.INTER_CUBIC)
F=P.copy();F[203:552,136:874]=hall
yy,xx=np.mgrid[0:H,0:W]
a=np.clip(np.minimum(xx-136,874-xx)/34.0,0,1)*np.clip((552-yy)/6.0,0,1)*np.clip((yy-203)/6.0,0,1)*band
a=a[...,None].astype(np.float32)
P=np.clip(P*(1-a)+F*a,0,255).astype(np.uint8)
# 2) title off the ribbon
P=rowfill(P,292,138,722,198,4,5)
# 3) price ribbon text
P=rowfill(P,298,560,700,602,4,3)
# 4) status pill text
P=rowfill(P,398,624,590,656,3,3)
# 5) tiles: contents cleared, then the first tile (rounded shape only) copied over the other two; crown above the third removed
P=rowfill(P,198,676,350,776,3,3)
tm=np.zeros((126,186),np.uint8);cv2.rectangle(tm,(14,14),(171,111),1,-1);tm=cv2.dilate(tm,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(27,27)));tm=cv2.GaussianBlur(tm.astype(np.float32),(0,0),2)[...,None]
T1=P[664:790,181:367].astype(np.float32)
for x0 in (403,622):
  P[664:790,x0:x0+186]=np.clip(T1*tm+P[664:790,x0:x0+186]*(1-tm),0,255).astype(np.uint8)
P=rowfill(P,662,630,780,666,4,3)
# the third tile's selection glow: the area around it from around the first tile
gm=np.zeros((H,W),np.float32);gm[664:793,606:822]=1;gm=cv2.GaussianBlur(gm,(0,0),6)[...,None]
sh=np.zeros_like(P);sh[664:793,606:822]=P[664:793,387:603]
P=np.clip(P*(1-gm)+sh*gm,0,255).astype(np.uint8)
P[664:790,622:808]=np.clip(T1*tm+P[664:790,622:808]*(1-tm),0,255).astype(np.uint8)
# the selected third tile's glow around it
for x0 in (403,622):pass
# 6) button words
P=rowfill(P,226,808,372,858,4,3);P=rowfill(P,628,808,776,858,4,3)
# alpha: rembg outline, inside made solid
b=(A>100).astype(np.uint8);ff=b.copy();fl=np.zeros((H+2,W+2),np.uint8);cv2.floodFill(ff,fl,(0,0),1);inside=((b|(1-ff))>0).astype(np.uint8)
inside=cv2.erode(inside,np.ones((5,5),np.uint8));AA=np.maximum(A,inside*255).astype(np.uint8)
keep=rect(26,96,964,888)|rect(270,0,725,140)
# around the dragon: sky, the castle behind the wing and the top bar's gem are background, not window
hsv=cv2.cvtColor(S,cv2.COLOR_RGB2HSV);hu,sa,va=[hsv[...,i].astype(int) for i in range(3)]
sky=((hu>=88)&(hu<=132)&(sa>50))
bgtop=rect(270,0,725,124)&sky
bgtop|=rect(470,0,560,34)
bgtop|=rect(560,0,680,78)&((sa<130)|((hu>=88)&(hu<=150)))
bgtop=nd.binary_opening(bgtop,iterations=1)
keep&=~bgtop
# holes inside the dragon (mouth, eye) stay solid
dr=nd.binary_fill_holes((A>100)&rect(270,0,725,140)&~bgtop);AA=np.maximum(AA,(dr*255).astype(np.uint8))
AA=np.where(keep,AA,0).astype(np.uint8);AA=cv2.GaussianBlur(AA,(3,3),0)
ring=keep&~rect(44,112,948,868)&~rect(270,0,725,140)
AA[ring&(((hu>=35)&(hu<=132)&(sa>40))|((sa<45)&(va>140)))]=0
AA=np.maximum(AA,(rect(42,112,950,868)*255).astype(np.uint8))
ys,xs=np.where(AA>8);bb=[int(xs.min()),int(ys.min()),int(xs.max())+1,int(ys.max())+1]
Image.fromarray(np.dstack([P,AA])).crop(bb).save('plate_ls.webp',quality=90,method=6)
Image.fromarray(np.dstack([P,AA])).crop(bb).save('plate_ls.png')
json.dump({'crop':bb},open('plate_ls.json','w'));print(bb)
