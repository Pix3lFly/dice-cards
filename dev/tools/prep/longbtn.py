# 25 Dec (Pix): landscape Casual / Ranked buttons twice as long. The game's own button pictures (dev/art/prep/u_*_src.png)
# are widened without stretching the art: a plain column left of the icon and one right of the text are repeated.
import os
from PIL import Image
import numpy as np
R=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','..'))
for k,L,Rc in [('u_cas',63,354),('u_rnk',48,339)]:
  im=np.array(Image.open(os.path.join(R,'dev/art/prep',k+'_src.png')).convert('RGBA'))
  H,W=im.shape[:2];NW=2*W;extra=NW-W;e1=extra//2;e2=extra-e1
  out=np.concatenate([im[:,:L],np.repeat(im[:,L:L+1],e1,axis=1),im[:,L:Rc],np.repeat(im[:,Rc:Rc+1],e2,axis=1),im[:,Rc:]],axis=1)
  Image.fromarray(out).save(os.path.join(R,'dev/art/prep',k+'_long.png'));print(k,out.shape)
