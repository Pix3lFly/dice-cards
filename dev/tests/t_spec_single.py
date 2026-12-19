import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    pg=await b.new_page(viewport={'width':390,'height':844},device_scale_factor=1)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:300]));pg.on('console',lambda m:print('LOG',m.text[:700]) if 'watch' in m.text else None)
    await pg.route('**/three.min.js',lambda r:r.fulfill(path='/home/claude/t/lib/three.min.js'))
    await pg.route('**/GLTFLoader.js',lambda r:r.fulfill(path='/home/claude/t/lib/GLTFLoader.js'))
    await pg.route('https://www.gstatic.com/**',lambda r:r.abort())
    await pg.goto('http://localhost:8799/index.html',timeout=120000);await pg.wait_for_timeout(6000)
    await pg.evaluate("()=>{window.__loadF=()=>1;document.getElementById('splash').style.display='none';SV.m1=1;SV.played=5;SV.mt=SV.mt||{};['main','comm','shop','coll','jour','bat','batl'].forEach(k=>SV.mt[k]=1);document.getElementById('menu').style.display='flex';tab='main';menu('main');m3h('v');m3b('fire');go('casual')}")
    await pg.wait_for_timeout(12000)
    await pg.evaluate("""()=>{const S={P:P.map(p=>{const o=JSON.parse(JSON.stringify(Object.assign({},p,{hand:[],deck:[],disc:[]})));o.hand=p.hand.map(c=>({n:c.n}));o.deck=[];o.disc=[];return o}),T:T.slice(),round:3,SD:0,over:0,cur:0,logs:['test log'],vt:[null,null],burn:[null,null]};
      S.P[0].hp=11;S.P[1].hp=7;S.P[0].pos=5;
      window.__FS=S;over=1;document.getElementById('ov').style.display='none';document.getElementById('menu').style.display='flex';menu('main');
      const cbs={};const fake={collection:n=>({doc:id=>({get:()=>Promise.resolve({exists:true,data:()=>({a:'AAAAAAAAAAAAAAAAAAAAAA',b:'BBBBBBBBBBBBBBBBBBBBBB'})}),collection:m=>({where:(f,o,v)=>({onSnapshot:(cb,er)=>{cbs[v]=cb;setTimeout(()=>cb({docChanges:()=>[{type:'added',doc:{data:()=>({n:0,s:v,j:JSON.stringify([{k:'s',t:Date.now(),d:S}])})}}]}),300);return ()=>{}}})})})})};
      window.__FCB=cbs;try{Object.defineProperty(window.__ON,'db',{get:()=>fake,configurable:true})}catch(e){window.__ON={db:fake}};window.__fk=window.__ON.db===fake;window.__frPr=id=>({name:'Friendy',lm:{mid:'mm1',t:Date.now(),vs:'Foe'}});window.__FRON=window.__FRON||{};}""")
    await pg.wait_for_timeout(1000)
    await pg.evaluate("()=>{const c=window.clearInterval,ct=window.clearTimeout;window.clearInterval=function(i){if(window.__W&&__W()&&__W().tick===i)console.log('watchCLR '+new Error().stack.split(String.fromCharCode(10)).join(' | ').slice(0,900));return c.apply(this,arguments)};window.clearTimeout=function(i){if(window.__W&&__W()&&__W().tick===i)console.log('watchCLRT '+new Error().stack.split(String.fromCharCode(10)).join(' | ').slice(0,900));return ct.apply(this,arguments)}}")
    await pg.evaluate('()=>{window.__3&&(__3.R.render=()=>{})}')
    print('watch start',await pg.evaluate('()=>window.__fk'));await pg.evaluate("()=>{__watch('AAAAAAAAAAAAAAAAAAAAAA')}")
    for k in range(6):
      await pg.wait_for_timeout(1500)
      print(k,await pg.evaluate("()=>Math.round(performance.memory.usedJSHeapSize/1e6)+'MB '+JSON.stringify({hp:P.map(p=>p.hp),pos:P.map(p=>p.pos),round,watching:window.__watching})"))
    await pg.evaluate("""()=>{const S=JSON.parse(JSON.stringify(__FS));S.P[0].pos=9;S.P[0].hp=10;__FCB['AAAAAAAAAAAAAAAAAAAAAA']({docChanges:()=>[{type:'added',doc:{data:()=>({n:1,s:'A',j:JSON.stringify([{k:'e',t:Date.now(),e:'fl',a:[1,'-3','#ff5a4f']},{k:'s',t:Date.now()+300,d:S}])})}}]})}""")
    await pg.evaluate('()=>{window.__cc=0;window.__ci=setInterval(()=>__cc++,40);window.__ct=0;(function f(){__ct++;setTimeout(f,40)})()}')
    for z in range(3):
      await pg.wait_for_timeout(800);print('tk',await pg.evaluate('()=>[window.__tickN,__cc,__ct,String(setInterval).slice(0,80)]'))
    print('after',await pg.evaluate("()=>JSON.stringify({hp:P.map(p=>p.hp),pos:P.map(p=>p.pos),q:__W()&&__W().q.length,tk:window.__tickN,tw:window.__tickW,tq:window.__tickQ,w:!!__W(),tid:__W()&&__W().tick,off:__W()&&__W().off,now:Date.now(),due:__W()&&__W().q.map(x=>x.due)})"))
    print('BOT',await pg.evaluate('''()=>{const o=[];document.querySelectorAll('button,div,span').forEach(e=>{const r=e.getBoundingClientRect();if(r.top>760&&r.left<120&&r.width<120&&r.width>20&&e.offsetParent!==null)o.push(e.tagName+'#'+e.id+'.'+e.className+' '+Math.round(r.left)+','+Math.round(r.top)+' p:'+(e.parentElement.id||e.parentElement.className))});return o.join(' || ')}'''))
    print('PT',await pg.evaluate('''()=>{let e=document.elementFromPoint(42,800),o=[];for(let i=0;e&&i<5;i++,e=e.parentElement)o.push(e.tagName+'#'+e.id+'.'+e.className);return o.join(' < ')}'''))
    print('EL',await pg.evaluate('''()=>{const o=[];document.querySelectorAll('body *').forEach(e=>{if(e.children.length<3&&/YOUR TURN|Resolving|^Menu$/i.test(e.textContent.trim())&&e.offsetParent!==null)o.push(e.tagName+'#'+e.id+'.'+e.className+' p:'+(e.parentElement.id||e.parentElement.className))});return o.join(' || ')}'''))
    await pg.screenshot(path='/tmp/wt.png')
    await pg.evaluate("()=>__watchLeave()");await pg.wait_for_timeout(1500);await pg.screenshot(path='/tmp/wt2.png')
    print('errs',errs[:5]);await b.close()
asyncio.run(main())
