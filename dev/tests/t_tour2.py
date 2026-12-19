import asyncio,json
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    pg=await b.new_page(viewport={'width':390,'height':844})
    errs=[];pg.on('pageerror',lambda e:errs.append((e.stack or str(e))[:400]))
    await pg.route('**/three.min.js',lambda r:r.fulfill(path='/home/claude/t/lib/three.min.js'))
    await pg.route('**/GLTFLoader.js',lambda r:r.fulfill(path='/home/claude/t/lib/GLTFLoader.js'))
    await pg.route('https://www.gstatic.com/**',lambda r:r.abort())
    await pg.goto('http://localhost:8799/index.html',timeout=120000);await pg.wait_for_timeout(7000)
    await pg.evaluate("()=>{document.getElementById('splash').style.display='none';SV.m1=1;SV.played=12;SV.mt=SV.mt||{};['main','comm','shop','coll','jour','bat','batl','tip_shop','tip_comm','tip_coll','tip_jour'].forEach(k=>SV.mt[k]=1);SV.tips=SV.tips||{};document.getElementById('menu').style.display='flex';tab='main';menu('main')}")
    await pg.wait_for_timeout(1500)
    async def shot(n,js,w=1500):
      try:
        await pg.evaluate("()=>{document.querySelectorAll('.tipc,#tipc,#menu .mpop').forEach(e=>e.remove());"+js+"}");await pg.wait_for_timeout(w)
        await pg.evaluate("()=>document.querySelectorAll('.tipc,#tipc').forEach(e=>e.remove())")
        await pg.screenshot(path='/tmp/t2_'+n+'.png')
      except Exception as e:print(n,'ERR',str(e)[:150])
    await shot('set',"tab='comm';menu('comm');const b=[...document.querySelectorAll('#mb [class*=tab] > *')].find(e=>/Settings/.test(e.textContent));b&&b.click();setTimeout(()=>{const l=document.querySelector('#mb .flst')||document.querySelector('#mb .spn2');const sc=[...document.querySelectorAll('#mb *')].filter(e=>e.scrollHeight>e.clientHeight+20&&getComputedStyle(e).overflowY!='visible');sc.forEach(e=>e.scrollTop=9999)},600)")
    await shot('gem',"tab='shop';menu('shop');const b=[...document.querySelectorAll('#mb [class*=tab] > *')].find(e=>/Gold/.test(e.textContent));b&&b.click();setTimeout(()=>{[...document.querySelectorAll('#mb *')].filter(e=>e.scrollHeight>e.clientHeight+20&&getComputedStyle(e).overflowY!='visible').forEach(e=>e.scrollTop=9999)},600)")
    await shot('skin',"tab='main';menu('main');window.__skinPop&&__skinPop()")
    await shot('heroP',"tab='main';menu('main');m3h('k')")
    await shot('pf',"__pfOpen()")
    await shot('mt',"tab='main';menu('main');m3h('v');m3b('fire');go('casual')",9000)
    await pg.evaluate("()=>{try{doRoll()}catch(e){}}");await pg.wait_for_timeout(12000)
    await pg.screenshot(path='/tmp/t2_mt2.png')
    await pg.evaluate("()=>{try{const b=document.getElementById('qb');b&&b.click()}catch(e){}}");await pg.wait_for_timeout(1200);await pg.screenshot(path='/tmp/t2_mhelp.png')
    await pg.evaluate("()=>{document.getElementById('help').style.display='none';try{fin(true)}catch(e){}}");await pg.wait_for_timeout(4000);await pg.screenshot(path='/tmp/t2_end.png')
    print(json.dumps(errs[:20]));await b.close()
asyncio.run(main())
