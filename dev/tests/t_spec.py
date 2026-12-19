# 19 Dec: spectate test — A and B play a live friend match, C (friend of A) watches it.
import asyncio,time,json
from playwright.async_api import async_playwright
MOCK=open('/home/claude/t/mockfb3.js').read()
async def mk(p,host,tag,small=False):
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    pg=await b.new_page(viewport={'width':260,'height':560} if small else {'width':390,'height':844})
    await pg.add_init_script("Object.defineProperty(navigator,'deviceMemory',{get:()=>2});try{localStorage.setItem('dc_perf','3')}catch(e){}")
    pg.on('pageerror',lambda e:print(tag,'PAGEERR',str(e)[:200]))
    async def route(r):await r.fulfill(status=200,content_type='text/javascript',body=MOCK if 'app-compat' in r.request.url else '')
    await pg.route('https://www.gstatic.com/**',route)
    await pg.route('**/three.min.js',lambda r:r.fulfill(path='/home/claude/t/lib/three.min.js'))
    await pg.route('**/GLTFLoader.js',lambda r:r.fulfill(path='/home/claude/t/lib/GLTFLoader.js'))
    await pg.goto(f'http://{host}:8766/index.html',timeout=120000);await pg.wait_for_timeout(5000)
    return b,pg
async def reg(pg,mail):
    await pg.click('#splash .xau button >> nth=1');await pg.wait_for_timeout(300)
    await pg.fill('#acp input[type=email]',mail);await pg.fill('#acp input[type=password]','secret1');await pg.click('#acp .acm');await pg.wait_for_timeout(3500)
async def enter(pg):
    await pg.evaluate("()=>{window.__loadF=()=>1;SV.played=1}");await pg.click('#bgn',force=True);await pg.wait_for_timeout(1000)
    await pg.evaluate("()=>{document.querySelectorAll('#menu .mpop').forEach(x=>x.remove());SV.mt=SV.mt||{};['main','comm','shop','coll','jour','bat','batl'].forEach(k=>SV.mt[k]=1);document.querySelectorAll('#tut3').forEach(x=>x.style.display='none');tab='comm';CMT='fr';menu()}")
async def befriend(X,Y):
    yn=await Y.evaluate("()=>__FRON.prof.num")
    await X.evaluate("()=>frAddPop()");await X.fill('#frn',yn);await X.evaluate("()=>frSend()");await X.wait_for_timeout(2000)
    await Y.evaluate("()=>{menu();const r=SV.frReq[0];frAcc(r.id,1)}");await Y.wait_for_timeout(2500)
ACT="""()=>{if(!P||over)return 'over:'+over;if(typeof RO!=='undefined'&&RO&&!RO.fin&&!RO.a&&!RO.spin){doRoll();return 'roll'}const tut=document.getElementById('tut3');if(tut)tut.style.display='none';
 const up=document.getElementById('upm');if(up&&up.style.display!=='none'){pk(Math.max(0,P[0].sk.findIndex(l=>l<3)));return 'pk'}
 if(FT){if(FT.shop)bl();else fp(-1);return 'ft'}
 if(cur===0&&!busy){const p=P[0];if(p.jail){escape(0);return 'esc'}const i=p.hand.findIndex(c=>!c.sp);if(i>=0){play(0,i);return 'play'}end();return 'end'}return 'wait'}"""
ST="()=>P?JSON.stringify({cur,round,hp:P.map(p=>p.hp),pos:P.map(p=>p.pos),h:P.map(p=>p.h)}):null"
async def main():
  async with async_playwright() as p:
    ba,A=await mk(p,'localhost','A',True);bb,B=await mk(p,'127.0.0.1','B',True);bc,C=await mk(p,'localhost','C',True)
    await reg(A,'a@x.com');await reg(B,'b@x.com');await reg(C,'c@x.com');await enter(A);await enter(B);await enter(C)
    await befriend(A,B);await befriend(C,A)
    print('A friends',await A.evaluate("()=>__friends().map(f=>f.n)"),'C friends',await C.evaluate("()=>__friends().map(f=>f.n)"))
    await A.evaluate("()=>menu()");bid=await A.evaluate("()=>__friends().find(f=>f.n===__FRON? true:true).id")
    bnum=await B.evaluate("()=>__FRON.uid");aid=await A.evaluate("()=>__FRON.uid")
    await A.evaluate("(id)=>fbat(id)",bnum);await A.wait_for_timeout(2000);await B.evaluate("()=>__ivAns(1)")
    await A.wait_for_timeout(9000)
    for k in range(12):
      await A.evaluate(ACT);await B.evaluate(ACT);await A.wait_for_timeout(300)
    for X in (A,B):await X.evaluate("()=>{try{__3.R.render=function(){};__3.R.setPixelRatio(.25)}catch(e){}}")
    print('A live',await A.evaluate("()=>{const l=__LIVE();return l&&{mid:l.mid,started:l.started}}"))
    for k in range(30):
      lm=await C.evaluate("(id)=>JSON.stringify(__frPr(id)&&__frPr(id).lm)",aid)
      if lm and lm!='null':break
      await C.wait_for_timeout(1000)
    print('C sees lm',await C.evaluate("(id)=>JSON.stringify(__frPr(id)&&__frPr(id).lm)",aid))
    await C.evaluate("()=>{tab='comm';CMT='fr';menu()}");await C.wait_for_timeout(1500)
    print('C watch buttons',await C.evaluate("()=>document.querySelectorAll('#menu .fbt.wch').length"))
    await C.evaluate("(id)=>__watch(id)",aid);await C.wait_for_timeout(4000)
    t0=time.time();n=0
    while time.time()-t0<240:
      await A.evaluate(ACT);await B.evaluate(ACT);await A.wait_for_timeout(400)
      if int(time.time()-t0)%5==0:
        try:print('C mem',int(time.time()-t0),await asyncio.wait_for(C.evaluate("()=>Math.round(performance.memory.usedJSHeapSize/1e6)+'MB logs '+(typeof logs!=='undefined'?logs.length:'-')+' hand '+(P?P.map(p=>p.hand.length):'')+' gl '+(__3.R.info.memory.textures)+' geo '+__3.R.info.memory.geometries"),10),flush=True)
        except Exception as e:print('mem err',e,flush=True)
      if int(time.time()-t0)//40>n:
        n+=1;sa=await A.evaluate(ST);sc=await C.evaluate(ST);print('t',int(time.time()-t0),'A',sa,'| C',sc)
        await C.screenshot(path=f'/tmp/spec_{n}.png')
      o=await A.evaluate("()=>over")
      if o:break
    await C.wait_for_timeout(3000);print('end A',await A.evaluate(ST),'C',await C.evaluate(ST),'C bar',await C.evaluate("()=>(document.getElementById('wbar')||{}).innerText"))
    await C.screenshot(path='/tmp/spec_end.png')
    for b in (ba,bb,bc):await b.close()
asyncio.run(main())
