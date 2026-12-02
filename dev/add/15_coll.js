/* V4 Collection on PC (landscape): the Heroes page is laid out as if the browser were zoomed to 80% (bigger hero, smaller upgrade boxes).
   3 Dec: done with CSS on the page content (was a script that changed the page zoom a moment after every rebuild → the page
   jumped in size on every hero / base click) */
(function(){const st=document.createElement('style');st.textContent='@media (orientation:landscape){#mb.c3:has(.hv3)>*,#mb.c3:has(.dgd)>*{zoom:.8;width:80%;margin-left:auto!important;margin-right:auto!important;box-sizing:border-box}}';document.head.appendChild(st);
 /* Arsenal pages: (1) fit again in the same step as a rebuild, before the screen is drawn; (2) the shrink-to-fit size only ever
    gets smaller while you stay on the same page, so picking another hero/base with a longer text doesn't make it grow/shrink back */
 let lk={k:'',z:1};window.__lk=()=>lk;const keyOf=mb=>(mb.querySelector('.bv3')?'b':mb.querySelector('.hv3')?'h':mb.querySelector('.dgd')?'d':'x')+innerWidth+'x'+innerHeight;
 const lock=()=>{try{const mb=document.getElementById('mb');if(mb&&mb.classList.contains('c3')&&matchMedia('(orientation:landscape)').matches){const k=keyOf(mb),z=parseFloat(mb.style.zoom)||1;if(k[0]==='x')return;
   if(lk.k===k&&lk.z<z-.001){mb.style.zoom=lk.z.toFixed(3)}else lk={k,z}}}catch(e){}};
 const wrap=()=>{try{if(typeof window.fit3==='function'&&!window.fit3.__c4){const g=window.fit3;window.fit3=function(){const r=g.apply(this,arguments);lock();return r};window.fit3.__c4=1}
  if(typeof fitMenu==='function'&&!fitMenu.__c4){const f=fitMenu;fitMenu=function(){const r=f.apply(this,arguments);lock();return r};fitMenu.__c4=1}}catch(e){}};wrap();setInterval(wrap,1000);
 let q=false;const mo=new MutationObserver(ms=>{if(q)return;if(ms.some(m=>m.target.id==='mb'||(m.target.closest&&m.target.closest('#mb')))){q=true;queueMicrotask(()=>{q=false;try{const mb=document.getElementById('mb');if(mb&&mb.classList.contains('c3')&&typeof fitMenu==='function')fitMenu()}catch(e){}})}});
 (function hook(){const M=document.getElementById('menu');if(!M){setTimeout(hook,500);return}mo.observe(M,{childList:true,subtree:true})})();
 setInterval(()=>{try{const mb=document.getElementById('mb');if(mb&&mb.dataset.z0!=null){mb.style.zoom=mb.dataset.z0;mb.style.height=mb.dataset.h0;delete mb.dataset.z0;delete mb.dataset.h0;delete mb.dataset.zv}}catch(e){}},1000)})();

/* V4 Collection → Bases: the real 3D base model turns slowly in the window (instead of the emoji badge) */
(function w(){if(typeof menu!=='function'||typeof BASES==='undefined'){setTimeout(w,400);return}
 let R=null,S,C,M=null,key=null,cv=null,raf=0,G=null;
 const keyOf=()=>{const n=(document.querySelector('#mb .bv3 .bnm3')||{}).textContent||'';return Object.keys(BASES).find(k=>n.toLowerCase().startsWith(String(BASES[k].n).toLowerCase()))};
 function init(){const T=window.THREE;if(!T)return false;if(R)return true;
  try{cv=document.createElement('canvas');cv.className='b3d';R=new T.WebGLRenderer({canvas:cv,alpha:true,antialias:true});R.setPixelRatio(Math.min(2,devicePixelRatio||1));
   S=new T.Scene();C=new T.PerspectiveCamera(30,1,.01,100);S.add(new T.AmbientLight(0xffffff,.9));const d=new T.DirectionalLight(0xffffff,.55);d.position.set(2,4,3);S.add(d);G=new T.Group();S.add(G);return true}catch(e){R=null;return false}}
 function setModel(k){const T=window.THREE,b=window.__BG&&window.__BG[k];if(!b)return false;if(key===k&&M)return true;
  if(M){G.remove(M);M=null}const g=b.geo;if(!g.attributes.normal)g.computeVertexNormals();g.computeBoundingBox();
  const mat=new T.MeshLambertMaterial({map:b.map||null,color:0xffffff});mat.emissive=new T.Color(0x555555);if(b.map)mat.emissiveMap=b.map;
  M=new T.Mesh(g,mat);const bb=g.boundingBox,c=bb.getCenter(new T.Vector3()),sz=bb.getSize(new T.Vector3());M.position.set(-c.x,-c.y,-c.z);
  G.add(M);const r=Math.max(sz.x,sz.z)*.62+sz.y*.2;C.position.set(0,r*1.05,r*2.1);C.lookAt(0,-sz.y*.05,0);key=k;return true}
 function loop(){raf=0;if(!cv||!cv.isConnected)return;const r=cv.getBoundingClientRect();if(r.width<2){raf=requestAnimationFrame(loop);return}
  const W=Math.round(r.width),H=Math.round(r.height);if(cv.width!==Math.round(W*R.getPixelRatio())||cv.height!==Math.round(H*R.getPixelRatio())){R.setSize(W,H,false);C.aspect=W/H;C.updateProjectionMatrix()}
  G.rotation.y=performance.now()/4000;try{R.render(S,C)}catch(e){}raf=requestAnimationFrame(loop)}
 function deco(){const st=document.querySelector('#mb .bv3 .bsh');if(!st)return;const k=keyOf(),A=window.__BT4||{};if(!k||!A[k]){st.classList.remove('b3on');return}
  let im=st.querySelector('img.b2d');if(!im){im=document.createElement('img');im.className='b2d';im.alt='';st.insertBefore(im,st.firstChild)}if(im.getAttribute('src')!==A[k])im.src=A[k];st.classList.add('b3on')}
 const _m=menu;menu=function(){const r=_m.apply(this,arguments);try{deco()}catch(e){console.log('b3d',e)}return r};setInterval(()=>{try{if(document.querySelector('#mb .bv3 .bsh:not(.b3on)'))deco()}catch(e){}},1000)})();
