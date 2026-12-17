import asyncio,sys,json,base64
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    pg=await b.new_page(viewport={'width':900,'height':700})
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.route('**/three.min.js',lambda r:r.fulfill(path='/home/claude/t/lib/three.min.js'))
    await pg.route('**/GLTFLoader.js',lambda r:r.fulfill(path='/home/claude/t/lib/GLTFLoader.js'))
    await pg.route('https://www.gstatic.com/**',lambda r:r.abort())
    await pg.add_init_script("try{localStorage.setItem('dc_board','4')}catch(e){}")
    await pg.goto('http://localhost:8799/index.html',timeout=90000); await pg.wait_for_timeout(5000)
    await pg.evaluate("()=>{window.__loadF=()=>1;document.getElementById('splash').style.display='none';SV.m1=1;SV.played=5;SV.mt=SV.mt||{};['main','comm','shop','coll','jour','bat','batl'].forEach(k=>SV.mt[k]=1);document.getElementById('menu').style.display='flex';tab='main';menu('main');m3h('k');m3b('forest');go('casual')}")
    await pg.wait_for_timeout(25000)
    await pg.add_script_tag(path='/home/claude/ue/package/examples/js/exporters/GLTFExporter.js')
    r=await pg.evaluate(open('/home/claude/ue/export.js').read())
    open('/home/claude/ue/out/DiceCards_Board.glb','wb').write(base64.b64decode(r['scene']))
    for k,v in r['heroes'].items():
      if isinstance(v,dict): open(f'/home/claude/ue/out/DiceCards_{k}.glb','wb').write(base64.b64decode(v['b64']));print(k,v['anims'])
      else: print(k,v)
    print('\n'.join(r['inf']));print('meshes',r['n'],'skipped',r['skipped'],'cam',r['cam'],'fov',r.get('fov'),'hb',r['hb']);print('errors',errs[:3])
    await pg.screenshot(path='/home/claude/ue/out/game_view.png');await b.close()
asyncio.run(main())
