import asyncio,sys
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    pg=await b.new_page(viewport={'width':390,'height':844})
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:300]))
    pg.on('console',lambda m:print('C',m.text[:200]) if 'dice' in m.text.lower() else None)
    await pg.route('**/three.min.js',lambda r:r.fulfill(path='/home/claude/t/lib/three.min.js'))
    await pg.route('**/GLTFLoader.js',lambda r:r.fulfill(path='/home/claude/t/lib/GLTFLoader.js'))
    await pg.route('https://www.gstatic.com/**',lambda r:r.abort())
    await pg.goto('http://localhost:8799/index.html',timeout=120000);await pg.wait_for_timeout(8000)
    await pg.evaluate("()=>{document.getElementById('splash').style.display='none';SV.m1=1;SV.played=12;SV.wins=3;SV.mt=SV.mt||{};['main','comm','shop','coll','jour','bat','batl'].forEach(k=>SV.mt[k]=1);document.getElementById('menu').style.display='flex';menu('main');document.querySelectorAll('.tipc,#tipc').forEach(e=>e.remove())}")
    await pg.wait_for_timeout(1500)
    print('dice5',await pg.evaluate("()=>!!window.__dice5"))
    await pg.evaluate("()=>__pfEditPic('dice')");await pg.wait_for_timeout(2500)
    await pg.screenshot(path='/tmp/d1.png')
    await pg.evaluate("()=>{window.__isVip=()=>true;__pfEditPic('dice')}");await pg.wait_for_timeout(1500)
    await pg.evaluate("()=>{document.querySelector('.dcs button[data-id=lava]').click()}");await pg.wait_for_timeout(800)
    await pg.screenshot(path='/tmp/d2.png')
    print('sel',await pg.evaluate("()=>SV.dice"))
    import base64,json
    d=json.loads(await pg.evaluate("()=>JSON.stringify(['classic','ruby','ocean','candy','emerald','frost','neon','gold','lava','obsidian','galaxy','dragon','diamond','prism'].map(k=>__dicePv(k)))"))
    from PIL import Image;import io
    im=Image.new('RGB',(160*7,320),(70,45,20))
    for i,u in enumerate(d):
      t=Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).convert('RGBA');im.paste(t,((i%7)*160,(i//7)*160),t)
    im.save('/tmp/pv.png')
    await b.close();print('errs',errs)
asyncio.run(main())
