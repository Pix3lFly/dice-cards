# V6 (25 Dec): Battle Preparation Play page art. Ribbons cut from Pix's mock-up (dev/art/prep/mock_P.png) with OpenCV GrabCut,
# words erased by a row blend, holes filled (pieces: dev/art/prep/{title,rh,rb,parch}_fin.png).
# This script turns them into webp data URIs and builds dev/add/EC_prep.js from dev/add/EC_prep.src.js (/*ART*/ placeholder).
import base64,io,json,os
from PIL import Image
R=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','..'))
art={}
for k in ['title','rh','rb','parch']:
    im=Image.open(os.path.join(R,'dev/art/prep',k+'_fin.png')).convert('RGBA');b=io.BytesIO();im.save(b,'WEBP',quality=90,method=6)
    art[k]='data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode();print(k,im.size,len(art[k]))
for k,f in [('clong','u_cas_long'),('rlong','u_rnk_long')]:
    im=Image.open(os.path.join(R,'dev/art/prep',f+'.png')).convert('RGBA');b=io.BytesIO();im.save(b,'WEBP',quality=88,method=6)
    art[k]='data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode();print(k,im.size,len(art[k]))
src=open(os.path.join(R,'dev/add/EC_prep.src.js'),encoding='utf-8').read()
open(os.path.join(R,'dev/add/EC_prep.js'),'w',encoding='utf-8').write(src.replace('/*ART*/{}',json.dumps(art)))
print('built dev/add/EC_prep.js')
