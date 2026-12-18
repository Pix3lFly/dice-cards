import asyncio,sys,json,time,random
from playwright.async_api import async_playwright
K=float(sys.argv[2]) if len(sys.argv)>2 else 8
N=int(sys.argv[1]) if len(sys.argv)>1 else 1
OUT=sys.argv[3] if len(sys.argv)>3 else '/home/claude/bal/res.jsonl'
WARP="""(()=>{const K=%s;const pn=performance.now.bind(performance),dn=Date.now,t0p=pn(),t0d=dn();
 performance.now=()=>t0p+(pn()-t0p)*K;Date.now=()=>t0d+(dn()-t0d)*K;
 const st=window.setTimeout,si=window.setInterval;window.setTimeout=(f,d,...a)=>st(f,(d||0)/K,...a);window.setInterval=(f,d,...a)=>si(f,Math.max(4,(d||0)/K),...a);})()""" % K
ACT="""()=>{if(!P||over)return 'over';if(typeof RO!=='undefined'&&RO&&!RO.fin&&!RO.a&&!RO.spin){doRoll();return 'roll'}
 const tut=document.getElementById('tut3');if(tut)tut.style.display='none';
 const it=document.getElementById('intro');if(it&&it.style.display==='flex')return 'intro';
 const up=document.getElementById('upm');if(up&&up.style.display!=='none'){const s=P[0].sk;const c=[0,1,2].filter(j=>s[j]<3);pk(c.length?c[Math.floor(Math.random()*c.length)]:0);return 'pk'}
 if(FT){if(FT.shop)bl();else fp(-1);return 'ft'}
 if(cur===0&&!busy){const p=P[0];if(p.jail){escape(0);return 'esc'}
  if(p.gold>=10&&p.hand.length<4&&typeof draw==='function'){p.gold-=10;draw(0)}
  let best=-1;const N=24;p.hand.forEach((c,i)=>{if(/^\\d$/.test(c.n)){const q=(p.pos+ +c.n)%N;if(T[q]==='atk'||q===p.base)best=i}});
  if(!p.hand.length){end();return 'end'}play(0,best>=0?best:Math.floor(Math.random()*p.hand.length));return 'play'}return 'wait'}"""
HOOK="""()=>{if(window.__bh)return;window.__bh=1;window.__BL={plays:[[],[]]};const _p=play;play=function(i,k){try{const c=P[i].hand[k];if(c)__BL.plays[i].push(c.n+(c.sp?'*':''))}catch(e){}return _p.apply(this,arguments)}}"""
DBG=1;LIM=int(sys.argv[4]) if len(sys.argv)>4 else 900
HER=['k','v','s','f','i','h'];BAS=['forest','mine','fire','ice','castle','electric','market']
async def one(p,idx):
  b=await p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
  pg=await b.new_page(viewport={'width':390,'height':844})
  errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:200]))
  await pg.route('**/three.min.js',lambda r:r.fulfill(path='/home/claude/t/lib/three.min.js'))
  await pg.route('**/GLTFLoader.js',lambda r:r.fulfill(path='/home/claude/t/lib/GLTFLoader.js'))
  await pg.route('https://www.gstatic.com/**',lambda r:r.abort())
  await pg.goto('http://localhost:8799/index.html',timeout=120000);await pg.wait_for_timeout(6000)
  h=HER[idx%6];bs=BAS[(idx//6)%7]
  await pg.evaluate("([h,bs])=>{window.__loadF=()=>1;document.getElementById('splash').style.display='none';SV.m1=1;SV.played=5;SV.mt=SV.mt||{};['main','comm','shop','coll','jour','bat','batl'].forEach(k=>SV.mt[k]=1);document.getElementById('menu').style.display='flex';tab='main';menu('main');m3h(h);m3b(bs);go('casual')}",[h,bs])
  await pg.add_script_tag(content=WARP)
  await pg.wait_for_timeout(3000)
  await pg.evaluate("()=>{try{THREE.WebGLRenderer.prototype.render=function(){};if(window.__3&&__3.R)__3.R.render=function(){}}catch(e){}}")
  await pg.wait_for_timeout(4000)
  print('fps',await pg.evaluate("()=>new Promise(r=>{let n=0;const t=performance.now();const f=()=>{n++;if(performance.now()-t<3000)requestAnimationFrame(f);else r(n/3)};requestAnimationFrame(f)})"),flush=True)
  try:await pg.evaluate(HOOK)
  except Exception as e:print('hook',e)
  t0=time.time();res=None
  while time.time()-t0<LIM:
    try:r=await asyncio.wait_for(pg.evaluate(ACT),20)
    except Exception as e:r='err '+str(e)[:80]
    if r=='over':
      res=await pg.evaluate("()=>({win:P[0].hp>0&&P[1].hp<=0?0:(P[1].hp>0&&P[0].hp<=0?1:(window.winner!=null?winner:-1)),round,h:[P[0].h,P[1].h],b:[P[0].bt,P[1].bt],hp:[P[0].hp,P[1].hp],lv:[P[0].lv,P[1].lv],plays:window.__BL&&__BL.plays,first:window.__first})");break
    await pg.wait_for_timeout(250)
    if DBG and int(time.time()-t0)%10==0:
      try:print(r,await asyncio.wait_for(pg.evaluate("()=>JSON.stringify({cur,busy,over,round:typeof round!=='undefined'?round:'-',FT:FT&&Object.keys(FT),hp:P&&P.map(p=>p.hp),hand:P&&P.map(p=>p.hand.length),st:(document.getElementById('st')||{}).textContent,intro:(document.getElementById('intro')||{style:{}}).style.display,ov:(document.getElementById('ov')||{style:{}}).style.display,upm:(document.getElementById('upm')||{style:{}}).style.display})"),10),flush=True)
      except Exception as e:print('dbg',e,flush=True)
      await pg.wait_for_timeout(1000)
  if not res:
    await pg.screenshot(path='/home/claude/bal/stuck.png')
    print(await pg.evaluate("()=>logs.slice(-12).join(' | ')"))
    print(await pg.evaluate("()=>JSON.stringify({RO:typeof RO!=='undefined'&&RO&&Object.fromEntries(Object.entries(RO).filter(([k,v])=>typeof v!=='object'&&typeof v!=='function')),fgt:(document.getElementById('fgt')||{style:{}}).style.display,vis:[...document.querySelectorAll('button')].filter(b=>b.offsetParent&&!b.disabled).map(b=>(b.id||b.className)+':'+b.textContent.trim().slice(0,15)).slice(0,25),pops:[...document.querySelectorAll('[id]')].filter(e=>getComputedStyle(e).position==='fixed'&&e.offsetParent!==null||getComputedStyle(e).display==='flex'&&getComputedStyle(e).position==='fixed').map(e=>e.id).slice(0,20)})"))
  res=res or {'timeout':1}
  res['sec']=round(time.time()-t0);res['err']=errs[:3]
  await b.close();return res
async def main():
  async with async_playwright() as p:
    for i in range(N):
      idx=random.randrange(42)
      r=await one(p,idx);print(json.dumps(r)[:400],flush=True)
      open(OUT,'a').write(json.dumps(r)+'\n')
asyncio.run(main())
