import asyncio,base64,sys
from playwright.async_api import async_playwright
M=sys.argv[1];OUT=sys.argv[2]
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    pg=await b.new_page(viewport={'width':1024,'height':1024});await pg.goto('http://localhost:8799/k2r/statue.html?m='+M);await pg.evaluate('()=>ready')
    print('anchor',await pg.evaluate('()=>anchor()'))
    for y in [0,45,90,135,180]:
      d=await pg.evaluate(f'()=>shot({y})');open(f'{OUT}_{y}.png','wb').write(base64.b64decode(d.split(',')[1]))
    await b.close()
asyncio.run(main())
