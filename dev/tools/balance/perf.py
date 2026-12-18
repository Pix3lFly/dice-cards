import asyncio,json
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    ctx=await b.new_context(viewport={'width':390,'height':844},device_scale_factor=3)
    pg=await ctx.new_page()
    reqs=[];pg.on('requestfinished',lambda r:reqs.append(r))
    await pg.route('**/three.min.js',lambda r:r.fulfill(path='/home/claude/t/lib/three.min.js'))
    await pg.route('**/GLTFLoader.js',lambda r:r.fulfill(path='/home/claude/t/lib/GLTFLoader.js'))
    await pg.route('https://www.gstatic.com/**',lambda r:r.abort())
    await pg.goto('http://localhost:8799/index.html',timeout=120000);await pg.wait_for_timeout(6000)
    await pg.evaluate("()=>{window.__loadF=()=>1;document.getElementById('splash').style.display='none';SV.m1=1;SV.played=5;SV.mt=SV.mt||{};['main','comm','shop','coll','jour','bat','batl'].forEach(k=>SV.mt[k]=1);document.getElementById('menu').style.display='flex';tab='main';menu('main');m3h('k');m3b('forest');go('casual')}")
    await pg.wait_for_timeout(30000)
    r=await pg.evaluate("""()=>{const G=__3,R=G.R,i=R.info;let tex=new Set(),texPx=0,mesh=0,tri=0,lights=0,shadowC=0,mats=new Set(),skinned=0,vis=0;
      G.S.traverse(o=>{if(o.isLight){lights++;if(o.castShadow)shadowC++}if(o.isMesh){mesh++;let v=true;for(let x=o;x;x=x.parent)if(!x.visible)v=false;if(v)vis++;if(o.isSkinnedMesh)skinned++;
        const ms=Array.isArray(o.material)?o.material:[o.material];ms.forEach(m=>{if(!m)return;mats.add(m.uuid);for(const k in m){const t=m[k];if(t&&t.isTexture&&t.image&&!tex.has(t.uuid)){tex.add(t.uuid);texPx+=(t.image.width||0)*(t.image.height||0)}}
          if(m.uniforms)for(const k in m.uniforms){const t=m.uniforms[k].value;if(t&&t.isTexture&&t.image&&!tex.has(t.uuid)){tex.add(t.uuid);texPx+=(t.image.width||0)*(t.image.height||0)}}})}});
      const big=[];G.S.traverse(o=>{if(o.isMesh){const n=o.geometry.index?o.geometry.index.count/3:(o.geometry.attributes.position?o.geometry.attributes.position.count/3:0);big.push([n|0,o.name||(o.parent&&o.parent.name)||'?'])}});big.sort((a,b)=>b[0]-a[0]);
      const tx=[];G.S.traverse(o=>{if(o.isMesh){const m=Array.isArray(o.material)?o.material[0]:o.material;const t=m&&(m.map||(m.uniforms&&Object.values(m.uniforms).map(u=>u.value).find(v=>v&&v.isTexture)));if(t&&t.image)tx.push([t.image.width+'x'+t.image.height,o.name||(o.parent&&o.parent.name)])}});
      return {calls:i.render.calls,tris:i.render.triangles,geoms:i.memory.geometries,textures:i.memory.textures,programs:(i.programs||[]).length,pr:R.getPixelRatio(),size:[R.domElement.width,R.domElement.height],shadow:R.shadowMap.enabled,shadowType:R.shadowMap.type,lights,shadowC,mesh,vis,skinned,mats:mats.size,texN:tex.size,texMP:(texPx/1e6).toFixed(1),big:big.slice(0,12),tx:[...new Set(tx.map(t=>t.join(' ')))].slice(0,30),heap:performance.memory&&Math.round(performance.memory.usedJSHeapSize/1e6),canv:[...document.querySelectorAll('canvas')].map(c=>c.width+'x'+c.height+(c.id?'#'+c.id:''))}}""")
    print(json.dumps(r,indent=0))
    tot=0;big=[]
    for q in reqs:
      try:
        s=(await q.sizes())['responseBodySize'];tot+=s;big.append((s,q.url.split('/')[-1][:40]))
      except: pass
    big.sort(reverse=True);print('downloaded MB',round(tot/1e6,1),big[:15])
    await b.close()
asyncio.run(main())
