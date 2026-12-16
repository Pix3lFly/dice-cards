import asyncio,base64,io,json,sys
from playwright.async_api import async_playwright
JOBS=json.loads(open('/home/claude/k2rig/jobs.json').read())
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    pg=await b.new_page(viewport={'width':768,'height':768})
    await pg.goto('http://localhost:8799/k2r/render.html');print(await pg.evaluate('()=>ready'));print(await pg.evaluate('()=>durs'));print('anchor',await pg.evaluate('()=>anchor()'))
    for j in JOBS:
      d=await pg.evaluate(f"()=>frame({json.dumps(j['a'])},{j['t']},{j['y']})")
      open(j['o'],'wb').write(base64.b64decode(d.split(',')[1]))
    await b.close()
asyncio.run(main())
