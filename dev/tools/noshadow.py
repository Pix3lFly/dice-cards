# 16 Dec (Pix): remove the baked floor shadow under the Play-page hero pictures (b0/b1/b2 _ k v s f i h)
# Shadow = low-saturation grey pixels in the bottom band that lie BELOW the lowest solid (coloured or dark) pixel of their column.
import sys,numpy as np
from PIL import Image
from scipy import ndimage as nd
def clean(path,out,band=.2,st=45,rmin=0,bmin=110):
    im=np.array(Image.open(path).convert('RGBA')).astype(int)
    a=im[...,3];rgb=im[...,:3];H,W=a.shape
    rows=np.where(a.max(1)>15)[0];top,bot=rows.min(),rows.max();hh=bot-top;y0=int(bot-hh*band)
    sat=rgb.max(-1)-rgb.min(-1);br=rgb.mean(-1)
    solid=(a>200)&((sat>=st)|(br<bmin))
    grey=(a>0)&(sat<st)&(br>=bmin)&(br<246)&(rgb[...,0]>=rmin)
    m=np.zeros_like(a,bool)
    for x in range(W):
        col=np.where(solid[y0:,x])[0]
        yl=y0+col.max() if len(col) else y0-1
        sel=grey[yl+2:,x] if len(col) else grey[y0:,x]
        if len(col):m[yl+2:,x]=sel
        else:m[y0:,x]=sel
    lab,n=nd.label(m,structure=np.ones((3,3)))
    for c in range(1,n+1):
        xs=np.where(lab==c)[1];ys=np.where(lab==c)[0]
        if xs.max()-xs.min()<W*.18 and ys.max()<bot-2:m[lab==c]=False
    faint=(a<150)&(a>0);faint[:int(bot-hh*.10)]=False;m|=faint
    im[m,3]=0
    Image.fromarray(im.astype(np.uint8)).save(out);return int(m.sum())
if __name__=='__main__':print(clean(sys.argv[1],sys.argv[2]))
def clean_float(path,out,st=75,span=False,cut=None):
    """floating hero (Spectre): the shadow is a wide ellipse under the tail; clear every unsaturated pixel from the ellipse's top row down"""
    im=np.array(Image.open(path).convert('RGBA')).astype(int)
    a=im[...,3];rgb=im[...,:3];H,W=a.shape;sat=rgb.max(-1)-rgb.min(-1)
    y=H-1
    while a[y].max()<20:y-=1
    bot=y;ys=bot
    for yy in range(bot,max(0,bot-40),-1):
        xs=np.where(a[yy]>20)[0]
        if not len(xs):continue
        un=(sat[yy,xs]<st).mean()
        if un>=.45:ys=yy
        elif yy<bot-3:break
    m=np.zeros_like(a,bool);m[ys:,:]=(sat[ys:,:]<st)&(a[ys:,:]>0)
    m[ys:,:]|=(a[ys:,:]<200)&(a[ys:,:]>0)
    xs=np.where(a[ys-1]>120)[0]
    if cut is not None:m[ys+cut:,:]|=a[ys+cut:,:]>0
    if span and len(xs):
        lab,n=nd.label(a[ys-1]>120);mid=W//2
        # the tail's span just above the ellipse: the run nearest the middle
        runs=[np.where(lab==c)[0] for c in range(1,n+1)];r=min(runs,key=lambda q:abs(q.mean()-mid))
        ob=np.ones(W,bool);ob[max(0,r.min()-2):r.max()+3]=False
        m[ys:,ob]|=a[ys:,ob]>0
    im[m,3]=0;Image.fromarray(im.astype(np.uint8)).save(out);return int(m.sum()),bot-ys
def specks(path):
    im=np.array(Image.open(path).convert('RGBA'));a=im[...,3]
    rows=np.where(a.max(1)>15)[0];top,bot=rows.min(),rows.max();y0=int(bot-(bot-top)*.14)
    lab,n=nd.label(a>20,structure=np.ones((3,3)));tot=(a>20).sum()
    for c in range(1,n+1):
        cm=lab==c;ys=np.where(cm)[0]
        if cm.sum()<tot*.01 and ys.min()>=y0:im[cm,3]=0
    Image.fromarray(im).save(path)
