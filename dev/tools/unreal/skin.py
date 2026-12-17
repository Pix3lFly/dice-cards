import asyncio,base64
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    pg=await b.new_page(viewport={'width':900,'height':600})
    await pg.goto('http://localhost:8799/ue/skin.html')
    for i in range(60):
      await pg.wait_for_timeout(1000)
      if await pg.evaluate("()=>window.done"):break
    o=await pg.evaluate("()=>window.out")
    for k,v in o.items(): open(f'/home/claude/ue/skins/DiceCards_{ {"k2":"Knight_Legendary","h2":"Huntress_Legendary"}[k] }.glb','wb').write(base64.b64decode(v))
    await pg.screenshot(path='/home/claude/ue/skins/check.png');await b.close()
asyncio.run(main())
