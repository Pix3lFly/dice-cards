import asyncio,sys,json
from playwright.async_api import async_playwright
SHOTS=json.loads(sys.argv[1])
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    pg=await b.new_page(viewport={'width':390,'height':844})
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:200]))
    await pg.route('**/three.min.js',lambda r:r.fulfill(path='/home/claude/t/lib/three.min.js'))
    await pg.route('**/GLTFLoader.js',lambda r:r.fulfill(path='/home/claude/t/lib/GLTFLoader.js'))
    await pg.route('https://www.gstatic.com/**',lambda r:r.abort())
    await pg.goto('http://localhost:8799/index.html',timeout=120000);await pg.wait_for_timeout(7000)
    await pg.evaluate("()=>{window.__3&&(__3.R.render=()=>{});document.getElementById('splash').style.display='none';SV.m1=1;SV.played=12;SV.mt=SV.mt||{};['main','comm','shop','coll','jour','bat','batl'].forEach(k=>SV.mt[k]=1);document.getElementById('menu').style.display='flex';tab='main';menu('main');document.querySelectorAll('.tipc,#tipc').forEach(e=>e.remove())}")
    await pg.wait_for_timeout(1500)
    for name,js in SHOTS:
      try:
        await pg.evaluate("()=>{document.querySelectorAll('#menu .mpop,#v3tqa').forEach(e=>e.remove());const h=document.getElementById('help');if(h)h.style.display='none'}")
        await pg.evaluate("()=>{"+js+"}");await pg.wait_for_timeout(1500)
        await pg.screenshot(path='/tmp/ws_'+name+'.png')
      except Exception as e:print(name,'ERR',str(e)[:200])
    print('errs',errs);await b.close()
asyncio.run(main())
