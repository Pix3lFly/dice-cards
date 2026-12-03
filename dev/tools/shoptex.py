# V5 (3 Dec): shop prop texture pass — awning stripes: white → warm cream, red → deeper red; a little more contrast;
# unsharp mask; saved as PNG (no JPEG loss). usage: shoptex.py shop.glb out.glb
import sys,io,json,numpy as np
sys.path.insert(0,'/home/claude/dice-cards/dev/tools');import glbview
from sqbase import write_glb
from PIL import Image,ImageDraw,ImageFilter
J,P,UV,F,T=glbview.load(sys.argv[1]);A=np.asarray(T).astype(float);H,W=A.shape[:2]
# awning faces: upper part of the model whose texture is the white or red stripe colour
c=P[F].mean(1);hi=c[:,1]>np.percentile(P[:,1],55)
uv=UV[F].mean(1);col=A[(uv[:,1]*(H-1)).astype(int).clip(0,H-1),(uv[:,0]*(W-1)).astype(int).clip(0,W-1)]
mx,mn=col.max(1),col.min(1);white=(mn>170)&(mx-mn<70);red=(col[:,0]>140)&(col[:,1]<90)&(col[:,2]<90)
sel=hi&(white|red)
mask=Image.new('L',(W,H),0);d=ImageDraw.Draw(mask)
for f in F[sel]:d.polygon([(UV[k,0]*W,UV[k,1]*H) for k in f],fill=255)
mask=np.asarray(mask.filter(ImageFilter.MaxFilter(7)).filter(ImageFilter.GaussianBlur(1.5))).astype(float)[:,:,None]/255
B=A.copy();r,g,b=A[:,:,0],A[:,:,1],A[:,:,2];mxa,mna=A.max(2),A.min(2)
wh=np.clip((mna-150)/40,0,1)*np.clip((80-(mxa-mna))/30,0,1)            # whitish
rd=np.clip((r-120)/40,0,1)*np.clip((110-g)/40,0,1)*np.clip((110-b)/40,0,1)  # reddish
cream=np.stack([r*1.0,g*.88,b*.66],2)
deep=np.stack([r*.84,g*.18,b*.22],2)
B=B*(1-wh[:,:,None])+cream*wh[:,:,None];B=B*(1-rd[:,:,None])+deep*rd[:,:,None]
B=A*(1-mask)+B*mask
# whole texture: a little more contrast + saturation
m=B.mean(2,keepdims=True);B=(B-m)*1.12+m;B=(B-128)*1.06+128
im=Image.fromarray(np.clip(B,0,255).astype(np.uint8)).filter(ImageFilter.UnsharpMask(radius=2,percent=110,threshold=2))
bo=io.BytesIO();im.save(bo,'PNG',optimize=True);im.save(sys.argv[2]+'.png')
write_glb(sys.argv[2],P,UV,F,bo.getvalue(),'image/png');print('sel faces',int(sel.sum()),'png',len(bo.getvalue()))
