import asyncio,json
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    pg=await b.new_page(viewport={'width':390,'height':844})
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:200]))
    pg.on('console',lambda m:errs.append('CONSOLE '+m.text[:160]) if m.type=='error' else None)
    await pg.route('**/three.min.js',lambda r:r.fulfill(path='/home/claude/t/lib/three.min.js'))
    await pg.route('**/GLTFLoader.js',lambda r:r.fulfill(path='/home/claude/t/lib/GLTFLoader.js'))
    await pg.route('https://www.gstatic.com/**',lambda r:r.abort())
    await pg.goto('http://localhost:8799/index.html',timeout=120000);await pg.wait_for_timeout(7000)
    await pg.evaluate("()=>{window.__3&&(__3.R.render=()=>{});document.getElementById('splash').style.display='none';SV.m1=1;SV.played=12;SV.mt=SV.mt||{};['main','comm','shop','coll','jour','bat','batl'].forEach(k=>SV.mt[k]=1);document.getElementById('menu').style.display='flex';tab='main';menu('main');document.querySelectorAll('.tipc,#tipc').forEach(e=>e.remove())}")
    await pg.wait_for_timeout(1500)
    n=0
    for t in ['main','shop','coll','comm','jour']:
      await pg.evaluate("t=>{document.querySelectorAll('#menu .mpop').forEach(e=>e.remove());menu(t)}",t);await pg.wait_for_timeout(1200)
      await pg.screenshot(path=f'/tmp/tour_{t}_0.png');n+=1
      labels=await pg.evaluate("""()=>{const out=[];document.querySelectorAll('#mb [class*=tab] > button, #mb [class*=tab] > div[onclick], #mb .itabs > *, #mb .stab, #mb [class*=tabs] > *').forEach((e,i)=>{if(e.offsetParent!==null)out.push((e.textContent||'').trim().slice(0,20)||('#'+i))});return [...new Set(out)]}""")
      print(t,labels)
      for i,l in enumerate(labels[:8]):
        ok=await pg.evaluate("""l=>{const c=[...document.querySelectorAll('#mb [class*=tab] > button, #mb [class*=tab] > div[onclick], #mb .itabs > *, #mb .stab, #mb [class*=tabs] > *')].find(e=>e.offsetParent!==null&&(((e.textContent||'').trim().slice(0,20))===l));if(c){c.click();return true}return false}""",l)
        await pg.wait_for_timeout(1200)
        if ok: await pg.screenshot(path=f'/tmp/tour_{t}_{i+1}.png')
    print(json.dumps(errs[:30]));await b.close()
asyncio.run(main())
