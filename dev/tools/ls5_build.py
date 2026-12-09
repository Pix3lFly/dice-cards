# builds dev/add/5M_land.js from 5M_land.src.js + 5M_land.css and puts it into the three index.html copies
import re
src=open('dev/add/5M_land.src.js').read();css=open('dev/add/5M_land.css').read().replace('\\','\\\\').replace('`','\\`').replace('${','\\${')
js=src.replace('/*CSS*/',css);open('dev/add/5M_land.js','w').write(js)
for q in ['index.html','/home/claude/v5/index.html','/home/claude/v5/site/index.html']:
  h=open(q).read();tag='<script id="v4_5M_land">'
  if tag in h:
    i=h.index(tag);j=h.index('</script>',i);h=h[:i+len(tag)]+js+h[j:]
  else:
    i=h.index('<script id="v4_5L_herofit3">');j=h.index('</script>',i)+9;h=h[:j]+tag+js+'</script>'+h[j:]
  open(q,'w').write(h)
print('built',len(js))
