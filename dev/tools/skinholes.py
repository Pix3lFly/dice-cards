import numpy as np
from PIL import Image, ImageFilter
from rembg import remove,new_session
from scipy import ndimage
S='/home/claude/dice-cards/dev/art/skins/'
s=new_session('isnet-general-use')
import os; os.makedirs('out',exist_ok=True)
for t in ['b0','b1','b2']:
  for k in 'kvsfih':
    im=Image.open(f'{S}{t}_{k}.png').convert('RGBA'); a=np.asarray(im).copy()
    wbg=Image.new('RGBA',im.size,(255,255,255,255)); wbg.alpha_composite(im)
    big=wbg.convert('RGB').resize((im.width*4,im.height*4),Image.LANCZOS)
    pad=Image.new('RGB',(big.width+200,big.height+200),(255,255,255)); pad.paste(big,(100,100))
    r=np.asarray(remove(pad,session=s,only_mask=True))[100:-100,100:-100]
    r=np.asarray(Image.fromarray(r).resize(im.size,Image.BILINEAR)).astype(int)
    np.save(f'out/{t}_{k}_m.npy',r)
    print(t,k,flush=True)
import numpy as np, sys
from PIL import Image
from scipy import ndimage
S='/home/claude/dice-cards/dev/art/skins/'
KEEP={('b1','s'):[(209,164)],('b0', 'k'): [(101, 92), (96, 126), (72, 151), (142, 183), (140, 184), (82, 195)], ('b0', 'i'): [(166, 18), (153, 20), (162, 42), (161, 50)], ('b2', 'v'): [(203, 72)], ('b2', 'i'): [(159, 29)]}
BOX={('b2','i'):[(125,0,209,70)],('b0','i'):[(140,0,186,60)]}
def fix(t,k):
    im=Image.open(f'{S}{t}_{k}.png').convert('RGBA'); a=np.asarray(im).copy()
    r=np.load(f'out/{t}_{k}_m.npy')
    rgb=a[...,:3].astype(int); al=a[...,3]
    nw=(rgb.min(2)>226)&((rgb.max(2)-rgb.min(2))<24)&(al>0)
    c=nw&(r<90)
    lab,n=ndimage.label(c)
    keep=np.zeros_like(c)
    for q in range(1,n+1):
        m=lab==q
        ys=np.where(m)[0]
        if any(m[y,x] for x,y in KEEP.get((t,k),[])): continue
        if any(m[y0:y1,x0:x1].any() and m[y0:y1,x0:x1].sum()>m.sum()*0.5 for x0,y0,x1,y1 in BOX.get((t,k),[])): continue
        ring=ndimage.binary_dilation(m,iterations=2)&~m&(al>128)
        if ring.sum()>0:
            rr=rgb[ring]; blu=((rr[:,2]>rr[:,0]+40)&(rr.mean(1)>165)).mean()
            if blu>0.6: continue
        if m.sum()>=5: keep|=m
    # fringe: light pixels next to removed area
    fr=ndimage.binary_dilation(keep,iterations=1)&(rgb.min(2)>200)&((rgb.max(2)-rgb.min(2))<34)&(r<160)&~keep
    na=al.copy(); na[keep]=0; na[fr]=(na[fr]*0.35).astype(np.uint8)
    out=a.copy(); out[...,3]=na
    return a,out,keep|fr
if __name__=='__main__':
    sheet=Image.new('RGB',(1520,1560),(20,20,20)); y=0
    for t in ['b0','b1','b2']:
        x=0; h=0
        for k in 'kvsfih':
            a,out,m=fix(t,k)
            v=a.copy(); v[m]=[255,0,255,255]
            for arr,dx in [(v,0),(out,0)]:
                pass
            bg=Image.new('RGBA',(a.shape[1],a.shape[0]),(40,60,120,255)); bg.alpha_composite(Image.fromarray(v))
            bg2=Image.new('RGBA',(a.shape[1],a.shape[0]),(40,60,120,255)); bg2.alpha_composite(Image.fromarray(out))
            sheet.paste(bg.convert('RGB'),(x,y)); sheet.paste(bg2.convert('RGB'),(x,y+250)); x+=a.shape[1]+12
            Image.fromarray(out).save(f'out/{t}_{k}.png')
        y+=510
    sheet.save('/tmp/fixsheet.png')
