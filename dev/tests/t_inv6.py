# usage: prep.py TAG "JS to run after the Play page opens" [sizes like 390x844,891x411] [lang]
import sys,asyncio,os
from playwright.async_api import async_playwright
FONT=open('/home/claude/lib/LilitaOne.ttf','rb').read()
CSS="@font-face{font-family:'Lilita One';src:url(/__f.ttf)}"
TAG=sys.argv[1]; EXTRA=sys.argv[2] if len(sys.argv)>2 else ''
if EXTRA.startswith('@'): EXTRA=open(EXTRA[1:]).read()
SIZES=[tuple(map(int,s.split('x'))) for s in (sys.argv[3] if len(sys.argv)>3 else '390x844,891x411').split(',')]
LANG=sys.argv[4] if len(sys.argv)>4 else 'en'
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
    for (w,h) in SIZES:
      n=f'{w}x{h}'
      c=await b.new_context(viewport={'width':w,'height':h},device_scale_factor=2)
      pg=await c.new_page()
      errs=[]
      pg.on('pageerror',lambda e: errs.append(str(e)[:160]))
      async def rt(route):
        u=route.request.url
        if u.endswith('/__f.ttf'): return await route.fulfill(body=FONT,content_type='font/ttf')
        if 'fonts.googleapis' in u: return await route.fulfill(body=CSS,content_type='text/css')
        if 'localhost' not in u: return await route.abort()
        await route.continue_()
      await pg.route('**/*',rt)
      await pg.goto('http://localhost:8799/index.html',timeout=90000)
      for i in range(80):
        await pg.wait_for_timeout(500)
        if await pg.evaluate('typeof window.__spInfo==="function"'): break
        if i==6: await pg.evaluate('window.__3=window.__3||{R:{render(){}},stub:1}')
      if LANG=='ar':
        await pg.evaluate("()=>window.__setLang&&__setLang('ar')"); await pg.wait_for_timeout(800); await pg.reload(timeout=90000)
        for i in range(80):
          await pg.wait_for_timeout(500)
          if await pg.evaluate('typeof window.__spInfo==="function"'): break
          if i==6: await pg.evaluate('window.__3=window.__3||{R:{render(){}},stub:1}')
      await pg.evaluate("()=>{window.__3&&window.__3.R&&(__3.R.render=()=>{});document.getElementById('splash').style.display='none';SV.m1=1;SV.played=12;SV.mt=SV.mt||{};['main','comm','shop','coll','jour','bat','batl'].forEach(k=>SV.mt[k]=1);document.getElementById('menu').style.display='flex';tab='main';menu('main')}")
      await pg.wait_for_timeout(3000)
      INV=open('/tmp/inv.js').read()
      for step in EXTRA.split(';;'):
        try:
          r=await pg.evaluate(step)
        except Exception as e: print('STEPERR',step[:60],str(e)[:120]); continue
        await pg.wait_for_timeout(1500)
        print('=====',step[:80]); print(await pg.evaluate(INV))
        await pg.screenshot(path=f'/home/claude/t/iv_{TAG}_{abs(hash(step))%1000}.png')
      pass
      if os.path.exists('/tmp/dump.js'):
        open(f'/home/claude/t/pp_{TAG}_{n}.txt','w').write(await pg.evaluate(open('/tmp/dump.js').read()))
      if errs: print(n,'ERRORS',errs[:5])
      await c.close()
    await b.close()
asyncio.run(main())
