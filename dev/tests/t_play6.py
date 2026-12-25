import sys,asyncio
from playwright.async_api import async_playwright
FONT=open('/home/claude/lib/LilitaOne.ttf','rb').read()
CSS="@font-face{font-family:'Lilita One';src:url(/__f.ttf)}"
TAG=sys.argv[1] if len(sys.argv)>1 else 'a'
EXTRA=sys.argv[2] if len(sys.argv)>2 else ''
if EXTRA.startswith('@'): EXTRA=open(EXTRA[1:]).read()
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
    for (w,h,n) in [(390,844,'P'),(891,411,'L')]:
      c=await b.new_context(viewport={'width':w,'height':h},device_scale_factor=2)
      pg=await c.new_page()
      async def rt(route):
        u=route.request.url
        if u.endswith('/__f.ttf'): return await route.fulfill(body=FONT,content_type='font/ttf')
        if 'fonts.googleapis' in u: return await route.fulfill(body=CSS,content_type='text/css')
        if 'localhost' not in u: return await route.abort()
        await route.continue_()
      await pg.route('**/*',rt)
      await pg.goto('http://localhost:8799/index.html',timeout=90000)
      for _ in range(80):
        await pg.wait_for_timeout(500)
        if await pg.evaluate('typeof window.__spInfo==="function"'): break
        if _==6: await pg.evaluate('window.__3=window.__3||{R:{render(){}},stub:1}')
      await pg.evaluate("()=>{window.__3&&(__3.R.render=()=>{});document.getElementById('splash').style.display='none';SV.m1=1;SV.played=12;SV.mt=SV.mt||{};['main','comm','shop','coll','jour','bat','batl'].forEach(k=>SV.mt[k]=1);document.getElementById('menu').style.display='flex';tab='main';menu('main')}")
      await pg.wait_for_timeout(3500)
      if EXTRA:
        r=await pg.evaluate(EXTRA)
        if r: print(n,r)
        await pg.wait_for_timeout(1500)
      await pg.screenshot(path=f'/home/claude/t/play_{TAG}_{n}.png')
      if n=='P':
        info=await pg.evaluate("(()=>{const p=document.querySelector('#mb .b4p:not(.bs)');if(!p)return 'no panel';const out=[p.className];const walk=(e,d)=>{if(d>7)return;const cs=getComputedStyle(e);const r=e.getBoundingClientRect();out.push('  '.repeat(d)+e.tagName.toLowerCase()+(e.className&&e.className.baseVal===undefined?'.'+String(e.className).replace(/ /g,'.'):'')+' '+Math.round(r.width)+'x'+Math.round(r.height)+' bg:'+cs.backgroundImage.replace(/data:[^)]+/g,'DATA').slice(0,90)+' '+cs.backgroundColor+' bd:'+cs.borderTopWidth+' '+cs.borderTopColor+' rad:'+cs.borderTopLeftRadius+' sh:'+cs.boxShadow.slice(0,80)+(e.children.length?'':' txt:'+(e.textContent||'').slice(0,30)));if(e.tagName!=='svg')[...e.children].forEach(c=>walk(c,d+1))};walk(p,0);return out.join('\\n')})()")
        open(f'/home/claude/t/play_{TAG}_dom.txt','w').write(info)
      await c.close()
    await b.close()
asyncio.run(main())
