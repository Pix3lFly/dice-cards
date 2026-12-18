/* 5Y_crisp — sharper board graphics (Test board 16 Dec; both boards since 16 Dec 10:39).
   - renders at the full screen resolution (up to 3x) instead of max 2x; PCs with 1x screens render at 2x and scale down (smoother edges)
   - all textures (heroes, sprites, tiles, bases) get the GPU's best anisotropic filtering, so they stay sharp at an angle
   - sharper shadows (4096 shadow map)
   window.__crisp=0 turns it off. Graphics "low" keeps 1x. */
(function w(){const G=window.__3;if(!G||!G.R||!G.S||!G.V||typeof window.__TB!=='function'){setTimeout(w,500);return}
 const R=G.R,V=G.V,S=G.S;if(R.__crisp)return;R.__crisp=1;
 const osp=R.setPixelRatio.bind(R);let want=R.getPixelRatio(),cur=-1;
 /* 16 Dec (Pix): Default board = Test board — on for both boards */const on=()=>window.__crisp!==0;
 const hi=v=>{const d=window.devicePixelRatio||1;if(v<=1&&d>1)return v;return Math.min(window.__prCap||3,3,Math.max(d,2))};/* 18 Dec: __prCap set by 5ZL_perf on slow phones */
 const apply=()=>{const r=on()?hi(want):want;if(r!==cur){cur=r;osp(r)}};
 R.setPixelRatio=function(v){want=v;cur=-1;apply()};
 let mx=4;try{mx=R.capabilities.getMaxAnisotropy()||4}catch(e){}
 const seen=new WeakMap();
 const fixT=t=>{if(!t||!t.isTexture||t.isDataTexture||!t.image)return;if(t.minFilter===V.NearestFilter||t.magFilter===V.NearestFilter)return;
  const o=seen.get(t);const a=on()?mx:(o!==undefined?o:t.anisotropy);if(o===undefined)seen.set(t,t.anisotropy);if(t.anisotropy!==a){t.anisotropy=a;t.needsUpdate=true}};
 const KEYS=['map','emissiveMap','normalMap','alphaMap'];
 let sh=null;
 const scan=()=>{apply();const o=on();
  S.traverse(n=>{const m=n.material;if(m){(Array.isArray(m)?m:[m]).forEach(mm=>KEYS.forEach(k=>fixT(mm[k])))}
   if(n.isDirectionalLight&&n.castShadow&&n.shadow){if(n.shadow.__crO===undefined)n.shadow.__crO=n.shadow.mapSize.x;const sz=o?(window.__shCap||4096):n.shadow.__crO;
    if(n.shadow.mapSize.x!==sz){n.shadow.mapSize.set(sz,sz);if(n.shadow.map){n.shadow.map.dispose();n.shadow.map=null}}}})};
 setInterval(scan,1500);scan();
})();
