import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    pg=await b.new_page(viewport={'width':390,'height':844})
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:300]))
    pg.on('console',lambda m:print('C',m.text[:200]) if 'replay' in m.text.lower() else None)
    await pg.route('**/three.min.js',lambda r:r.fulfill(path='/home/claude/t/lib/three.min.js'))
    await pg.route('**/GLTFLoader.js',lambda r:r.fulfill(path='/home/claude/t/lib/GLTFLoader.js'))
    await pg.route('https://www.gstatic.com/**',lambda r:r.abort())
    await pg.goto('http://localhost:8799/index.html',timeout=120000);await pg.wait_for_timeout(7000)
    await pg.evaluate("()=>{document.getElementById('splash').style.display='none';SV.m1=1;SV.played=5;SV.mt=SV.mt||{};['main','comm','shop','coll','jour','bat','batl'].forEach(k=>SV.mt[k]=1);document.getElementById('menu').style.display='flex';tab='main';menu('main');m3h('v');m3b('fire');go('casual')}")
    await pg.wait_for_timeout(9000)
    await pg.evaluate("()=>{try{doRoll()}catch(e){}}")
    await pg.wait_for_timeout(15000)
    print('state',await pg.evaluate("()=>JSON.stringify({cur,round,over,busy,hand:P[0].hand.length})"))
    for k in range(5):
      await pg.evaluate("()=>{P[0].pos=(P[0].pos+2)%24;P[1].hp-=2;fl(1,'-2','#e8453c');fl(0,'+1','#2fbf71');roll(3);render()}");await pg.wait_for_timeout(2500)
    print('rec',await pg.evaluate("()=>JSON.stringify({pos:P[0].pos,hp:P[1].hp})"))
    await pg.evaluate("()=>{fin(true)}");await pg.wait_for_timeout(3000)
    print('hist',await pg.evaluate("()=>SV.hist.length"))
    await pg.evaluate("()=>{['ov','ovr'].forEach(k=>{const e=document.getElementById(k);if(e)e.style.display='none'});document.getElementById('menu').style.display='flex';menu('main');__histMine()}");await pg.wait_for_timeout(2000)
    await pg.screenshot(path='/tmp/r1.png')
    print('btn',await pg.evaluate("()=>document.querySelectorAll('.rpb').length"))
    await pg.evaluate("()=>{window.__3&&(__3.R.render=()=>{});document.querySelector('.rpb').click()}");await pg.wait_for_timeout(3000)
    for k in range(6):
      print('rp',await pg.evaluate("()=>JSON.stringify({round,pos:P.map(p=>p.pos),hp:P.map(p=>p.hp),w:window.__watching})"));await pg.wait_for_timeout(2500)
    await pg.evaluate("()=>{delete __3.R.render}");await pg.wait_for_timeout(1500)
    await pg.screenshot(path='/tmp/r2.png')
    await pg.evaluate("()=>__watchLeave()");await pg.wait_for_timeout(2000)
    await pg.screenshot(path='/tmp/r3.png')
    print('errs',errs);await b.close()
asyncio.run(main())
