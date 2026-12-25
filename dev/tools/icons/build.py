# builds dev/add/ED_icons.js from ED_icons.src.js + the cut icons (dev/art/icons6/png) + a few existing game images
import os,io,re,json,base64
from PIL import Image
R=os.path.abspath(os.path.join(os.path.dirname(__file__),'../../..'))
A=os.path.join(R,'dev/art/icons6')
def uri(im,px=96,q=80):
  im=im.convert('RGBA'); a=im.getchannel('A'); bb=a.point(lambda v:255 if v>20 else 0).getbbox()
  if bb: im=im.crop(bb)
  w,h=im.size; S=int(max(w,h)*1.04); sq=Image.new('RGBA',(S,S)); sq.paste(im,((S-w)//2,(S-h)//2))
  sq=sq.resize((px,px),Image.LANCZOS); b=io.BytesIO(); sq.save(b,'WEBP',quality=q,method=6)
  return 'data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode()
ART={}
for f in sorted(os.listdir(A+'/png')): ART[f[:-4]]=uri(Image.open(A+'/png/'+f))
ART['mirror']=uri(Image.open(R+'/dev/art/cards8/mirror.png'))
# existing game art: board tiles (const D), coin and gem, jail chip
s=open(R+'/index.html',encoding='utf-8').read()
def ex(k,start=0):
  m=re.search(r"[\"']?\b"+k+r"\b[\"']?\s*:\s*['\"](data:image/[^'\"]+)",s[start:])
  return Image.open(io.BytesIO(base64.b64decode(m.group(1).split(',',1)[1])))
d0=s.find('const D={"atk"')
for k in ['atk','heal','gold','trap','free','mon','shop','book']: ART['t_'+k]=uri(ex(k,d0))
ART['t_portal']=uri(ex('portal',s.find('const I={"barrier"')))
ART['coin']=uri(ex('coin',s.find('const U={"b_castle"')),64)
ART['gem']=uri(ex('gem',s.find('const U={"b_castle"')),64)
ART['t_jail']=uri(ex('st_jail'),64)
src=open(R+'/dev/add/ED_icons.src.js',encoding='utf-8').read()
out=src.replace('/*ART*/{}',json.dumps(ART,separators=(',',':')))
open(R+'/dev/add/ED_icons.js','w',encoding='utf-8').write(out)
print(len(ART),'icons',len(out)//1024,'KB')
