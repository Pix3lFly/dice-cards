/* v5 (9 Dec, Pix): "Aren't we using 3D models for our heroes in game board? Why can't we use the same models to make the play screen hero
   rotatable by swiping left and right?" — the board heroes ARE 3D models (window.__GM: knight, vampire, spectre, firemage, icemage,
   huntress; skins as GM['k1'], GM['k2']… loaded by __loadSkin). The Play page now shows the same model in the hero window, in its own
   small WebGL canvas: swipe left/right to turn it (any amount), let go and it slowly turns back to face you. A tap still opens the hero
   info. Sizes follow the 2D rule (legendary fills the window, epic 90%, basic 80%). The 2D picture stays underneath until the model is
   ready (and is used if WebGL or the model is missing). window.__hero3d=0 turns it off. */
(function w(){const V=window.THREE;if(!V||!window.__GM){setTimeout(w,600);return}try{
 const HM={k:'knight',v:'vampire',s:'spectre',f:'firemage',i:'icemage',h:'huntress'},K=[.8,.9,1];
 let R=null,cv=null,S=null,cam=null,holder=null,key='',ang=0,drag=null,lastT=0,rel=0,raf=0,dpr=Math.min(devicePixelRatio||1,2),failed=false;
 const css=document.createElement('style');css.textContent='.b4st canvas.h3d{position:absolute;left:0;top:0;width:100%;height:100%;z-index:2;touch-action:pan-y;cursor:grab}.b4st.h3on .b4hero{visibility:hidden}';document.head.appendChild(css);
 function mkR(){if(R||failed)return R;try{cv=document.createElement('canvas');cv.className='h3d';R=new V.WebGLRenderer({canvas:cv,alpha:true,antialias:true,powerPreference:'low-power'});R.setPixelRatio(dpr);R.outputEncoding=V.sRGBEncoding;
  S=new V.Scene();S.add(new V.HemisphereLight(0xfff4e0,0x5a4a8a,.95));const d=new V.DirectionalLight(0xffffff,.75);d.position.set(2,4,5);S.add(d);const d2=new V.DirectionalLight(0x9fc4ff,.35);d2.position.set(-4,2,-3);S.add(d2);
  cam=new V.OrthographicCamera(-1,1,1,-1,.1,100);
  cv.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY,a:ang,moved:false,id:e.pointerId};try{cv.setPointerCapture(e.pointerId)}catch(x){}go()});
  cv.addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-drag.x;if(Math.abs(dx)>6)drag.moved=true;if(drag.moved){ang=drag.a+dx*.013;lastT=performance.now();go()}});
  const up=e=>{if(!drag)return;const d0=drag;drag=null;rel=performance.now();if(!d0.moved){const im=cv.parentNode&&cv.parentNode.querySelector('.b4hero');if(im&&im.onclick)im.onclick()}go()};
  cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
  cv.addEventListener('webglcontextlost',e=>{e.preventDefault();failed=true;off()});
  }catch(e){failed=true;R=null}return R}
 function off(){const st=document.querySelector('.b4st.h3on');if(st)st.classList.remove('h3on');if(cv&&cv.parentNode)cv.remove()}
 function modelFor(h){const n=((SV.skin||{})[h])|0;const sk=n?h+n:null;
  if(sk&&!window.__GM[sk]){if(window.__loadSkin)window.__loadSkin(sk,()=>{key='';sync()});return null}
  const src=(sk&&window.__GM[sk])||window.__GM[HM[h]];return src?{src,k:(sk||HM[h])+'|'+n,n}:null}
 function setModel(st,h){const M=modelFor(h);if(!M)return false;const W=st.clientWidth,H=st.clientHeight;if(!W||!H)return false;
  const k=M.k+'|'+W+'x'+H;if(k===key&&holder)return true;key=k;
  if(holder){S.remove(holder)}holder=new V.Group();const m=M.src.clone(true);m.traverse(o=>{if(o.isMesh){o.castShadow=false;o.frustumCulled=false}});
  const b=new V.Box3().setFromObject(M.src),sz=b.getSize(new V.Vector3());
  /* world unit = 1 px of the window; feet on the pedestal, height like the 2D rule */
  const ped=st.querySelector('.b4ped'),ph=ped&&ped.offsetHeight||24,feet=2+ph*.5,ah=H*.95-feet-3,aw=W*.92;
  const s=Math.min(ah/sz.y,aw/Math.max(sz.x,sz.z))*(K[M.n]||1);
  m.scale.setScalar(s);m.position.set(-(b.min.x+b.max.x)/2*s,-b.min.y*s,-(b.min.z+b.max.z)/2*s);holder.add(m);holder.position.set(0,feet-H/2,0);S.add(holder);
  cam.left=-W/2;cam.right=W/2;cam.top=H/2;cam.bottom=-H/2;/* a slight look from above (8°), straight on otherwise; the model is placed for this view */cam.position.set(0,Math.sin(.14)*1000,Math.cos(.14)*1000);cam.lookAt(0,0,0);cam.near=1;cam.far=4000;cam.updateProjectionMatrix();
  R.setSize(W,H,false);return true}
 function sync(){if(window.__hero3d===0||failed){off();return}
  const st=document.querySelector('#mb .b4st'),im=st&&st.querySelector('.b4hero');if(!st||!im){if(cv&&cv.parentNode)cv.remove();return}
  const h=(typeof SV!=='undefined'&&(SV.mine||SV.hero))||'k';const hk=(im.getAttribute('src')||'');
  if(!mkR())return;let hh=h;try{if(window.__b4H)hh=window.__b4H()}catch(e){}
  if(!setModel(st,hh)){off();return}
  if(cv.parentNode!==st)st.appendChild(cv);st.classList.add('h3on');go()}
 function frame(t){raf=0;if(!cv||!cv.isConnected||document.hidden)return;
  const dt=Math.min(.05,(t-(frame.t||t))/1000);frame.t=t;
  if(!drag&&performance.now()-lastT>300){ang*=Math.exp(-dt/.55);if(Math.abs(ang)<.002)ang=0}
  if(holder){holder.rotation.y=ang;holder.position.y=holder.position.y-(holder.userData.bob||0);const b=Math.sin(t/1000*2.1)*2;holder.userData.bob=b;holder.position.y+=b}
  R.render(S,cam);raf=requestAnimationFrame(frame)}
 function go(){if(!raf&&cv&&cv.isConnected)raf=requestAnimationFrame(frame)}
 /* which hero the Play page shows */
 window.__b4H=window.__b4H||(()=>{try{const im=document.querySelector('#mb .b4hero');const u=im&&im.getAttribute('src')||'';return (typeof SV!=='undefined'&&SV.mine)||'k'}catch(e){return 'k'}});
 let q=0;const mo=new MutationObserver(()=>{if(q)return;q=1;setTimeout(()=>{q=0;key='';sync()},60)});
 (function hook(){const mb=document.getElementById('mb');if(!mb){setTimeout(hook,500);return}mo.observe(mb,{childList:true,subtree:true});sync()})();
 addEventListener('resize',()=>{key='';setTimeout(sync,150)});document.addEventListener('visibilitychange',()=>{if(!document.hidden)go()});
 setInterval(()=>{if(!cv||!cv.isConnected)sync()},1500);
}catch(e){console.warn('v5 hero3d',e)}})();
