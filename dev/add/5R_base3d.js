/* v5 (9 Dec 23:00, Pix): "can we try to use the current base models in the main play menu page. i want to see how they will look like"
   The Play page base window shows the same 3D base model as the board (m/nb5_<base>.js + .jpg, forest m/nb4sq_forest.js), unlit like
   the board (texture colours only), in its own small WebGL canvas over the 2D picture. It sways gently left/right and bobs.
   The 2D picture stays until the model and its texture are in (and is used if WebGL or the model is missing).
   window.__base3d=0 turns it off.
   10 Dec 00:22 (Pix): own base loaded at start, the other six downloaded in the background and kept (blobs) for a click.
   23:54 (Pix): old base pictures removed completely: __BT4[<base>] = the new picture, so the pages render it straight away (no old one first).
   23:33 (Pix): until the model is in, Pix's new base pictures (m/bp_<k>.webp) show instead of the old ones; Arsenal model always centred
   (horizontally centred; under the level pill, or full height and narrower — whichever gives the bigger base); landscape Arsenal base window wider (5M css).
   23:18 (Pix): Arsenal → Bases shows the same 3D model, fitted between the arrows, under the level pill and above the level dots.
   23:12 (Pix): no leaves/rock on the base window; the model is fitted by its real outline (vertices, over the whole sway) at 90% of the window.
   23:10 (Pix): while the model shows, the base window has the hero window's blue background, grid lines and turning light rays. */
/* 23:54 (Pix): the old base pictures are gone everywhere — the picture table itself (__BT4, used by the Play page and the Arsenal) holds the new ones, set as soon as it exists */
(function(){const K=['forest','mine','fire','ice','castle','electric','market'],BP=k=>'m/bp_'+k+'.webp?v=1';K.forEach(k=>{const i=new Image();i.src=BP(k)});
 (function bt(){const A=window.__BT4;if(!A){setTimeout(bt,100);return}K.forEach(k=>{A[k]=BP(k)})})()})();
(function w(){const V=window.THREE;if(!V||!V.GLTFLoader||!window.__texJ){setTimeout(w,700);return}try{
 const N5=['mine','fire','ice','castle','electric','market'],D={},ask={},PRE={};/* PRE: files downloaded ahead (url → blob) */
 let R=null,cv=null,S=null,cam=null,holder=null,key='',raf=0,failed=false;const dpr=Math.min(devicePixelRatio||1,2);
 const css=document.createElement('style');css.textContent='.b4st canvas.b3x,.bsh canvas.b3x{position:absolute;left:0;top:0;width:100%;height:100%;z-index:2;pointer-events:none;filter:drop-shadow(0 0 7px #8fd0ff) drop-shadow(0 6px 6px #000a)}.b4st.b3on .b4base{visibility:hidden}#mb .b4 .b4st.bst .pla{display:none!important}#mb .bv3 .bsh canvas.b3x{z-index:1;filter:drop-shadow(0 6px 6px #000a)}#mb .b4 .b4st.bst img.b4base.bp5{height:90%!important;max-width:90%!important;object-fit:contain!important}#mb .bv3 .bsh.bp5s>img.b2d.bp5{position:absolute!important;transform:none!important;margin:0!important;max-width:none!important;max-height:none!important;object-fit:contain!important;z-index:1}#mb .bv3 .bsh>img.isl,#mb .bv3 .bsh>img.bbig{visibility:hidden!important}#mb .bv3 .bsh.b3m>img.b2d,#mb .bv3 .bsh.b3m>img.isl,#mb .bv3 .bsh.b3m>img.bbig{visibility:hidden!important}#mb .b4 .b4st.bst.b3on{background:radial-gradient(ellipse 70% 60% at 50% 52%,#d8f0ff 0%,#7cc4ff 16%,#3a80e8 34%,#2238a0 56%,#161c52 80%,#0e1230 100%)!important;box-shadow:inset 0 0 0 2px #d8a840,inset 0 0 18px #000a}#mb .b4 .b4st.bst.b3on::before{background:repeating-linear-gradient(0deg,#ffffff08 0 14px,transparent 14px 28px),repeating-linear-gradient(90deg,#00000014 0 1px,transparent 1px 34px)}#mb .b4 .b4st.bst.b3on::after{content:"";position:absolute;left:50%;top:46%;width:150%;height:150%;transform:translate(-50%,-50%);background:repeating-conic-gradient(from 0deg,#bfe4ff22 0 4deg,transparent 4deg 16deg);-webkit-mask:radial-gradient(circle,#000 8%,transparent 46%);mask:radial-gradient(circle,#000 8%,transparent 46%);animation:pla_rot 22s linear infinite;pointer-events:none}';document.head.appendChild(css);
 const b64=s=>{const t=atob(s),u=new Uint8Array(t.length);for(let i=0;i<t.length;i++)u[i]=t.charCodeAt(i);return u.buffer};
 function parse(k,buf,tex){new V.GLTFLoader().parse(buf,'',g=>{let m=null;g.scene.traverse(c=>{if(c.isMesh&&!m)m=c});if(!m)return;const geo=m.geometry;geo.computeBoundingBox();
   const fin=mp=>{if(mp){mp.encoding=V.LinearEncoding;mp.anisotropy=8;mp.needsUpdate=true}D[k]={geo,mat:new V.MeshBasicMaterial({map:mp||null,color:mp?0xffffff:0x888888})};key='';sync()};
   if(tex)window.__texJ(tex,fin);else fin(m.material&&m.material.map)},e=>console.warn('base3d',k,e))}
 function load(k){if(D[k]||ask[k])return;ask[k]=1;
  const n5=N5.includes(k),src=()=>n5?(window.__NB5G&&window.__NB5G[k]&&window.__NB5G[k].g):(window.__NB4SQ&&window.__NB4SQ.forest&&window.__NB4SQ.forest.b);
  const tu='m/nb5_'+k+'.jpg?v=1',go2=()=>{const s=src();if(!s){ask[k]=0;return}parse(k,b64(s),n5?(PRE[tu]?URL.createObjectURL(PRE[tu]):tu):null)};
  if(src()){go2();return}
  const ju=n5?'m/nb5_'+k+'.js?v=3':'m/nb4sq_forest.js?v=6',s=document.createElement('script');s.src=PRE[ju]?URL.createObjectURL(PRE[ju]):ju;s.onload=go2;s.onerror=()=>{ask[k]=0};document.head.appendChild(s)}
 function mkR(){if(R||failed)return R;try{cv=document.createElement('canvas');cv.className='b3x';R=new V.WebGLRenderer({canvas:cv,alpha:true,antialias:true,powerPreference:'low-power'});R.setPixelRatio(dpr);R.outputEncoding=V.LinearEncoding;
  S=new V.Scene();cam=new V.OrthographicCamera(-1,1,1,-1,1,4000);
  cv.addEventListener('webglcontextlost',e=>{e.preventDefault();failed=true;off()})}catch(e){failed=true;R=null}return R}
 /* view like the player's base on the board: from the front-right, looking down */
 const EL=()=>window.__b3El!=null?window.__b3El:.62,AZ=()=>window.__b3Az!=null?window.__b3Az:.24,SW=()=>window.__b3Sw!=null?window.__b3Sw:.32,FILL=()=>window.__b3Fill||.9;
 function setModel(st,k,A){const d=D[k];if(!d)return false;const W=st.clientWidth,H=st.clientHeight;if(!W||!H||!A||A.w<10||A.h<10)return false;
  const kk=k+'|'+W+'x'+H+'|'+[A.x,A.y,A.w,A.h,A.f].map(v=>Math.round(v)).join(',');if(kk===key&&holder)return true;key=kk;
  if(holder)S.remove(holder);holder=new V.Group();const m=new V.Mesh(d.geo,d.mat);m.frustumCulled=false;const b=d.geo.boundingBox,c=b.getCenter(new V.Vector3());m.position.copy(c).multiplyScalar(-1);holder.add(m);S.add(holder);
  const el=EL(),dir=new V.Vector3(Math.sin(AZ())*Math.cos(el),Math.sin(el),Math.cos(AZ())*Math.cos(el));cam.position.copy(dir).multiplyScalar(1000);cam.up.set(0,1,0);cam.lookAt(0,0,0);cam.updateMatrixWorld();
  /* fit: the model's outline (vertices) seen from the camera at every sway angle */
  let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;const p=new V.Vector3(),inv=cam.matrixWorldInverse,pa=d.geo.attributes.position,st2=Math.max(1,Math.floor(pa.count/4000)),Y=new V.Vector3(0,1,0);
  for(let a=-1;a<=1;a+=.25){const ry=a*SW();for(let i=0;i<pa.count;i+=st2){p.fromBufferAttribute(pa,i).sub(c).applyAxisAngle(Y,ry).applyMatrix4(inv);if(p.x<x0)x0=p.x;if(p.x>x1)x1=p.x;if(p.y<y0)y0=p.y;if(p.y>y1)y1=p.y}}
  const s=Math.min(A.w*A.f/(x1-x0),A.h*A.f/(y1-y0));holder.scale.setScalar(s);const cx=(x0+x1)/2*s,cy=(y0+y1)/2*s,ax=A.x+A.w/2,ay=A.y+A.h/2;
  /* the model's centre lands on the centre of the area */
  cam.left=cx-ax;cam.right=cam.left+W;cam.top=cy+ay;cam.bottom=cam.top-H;cam.updateProjectionMatrix();
  R.setSize(W,H,false);return true}
 /* where the model may go: Play page = the whole base window; Arsenal → Bases = between the arrows, under the level pill, above the level dots */
 const rel=(st,e)=>{if(!e)return null;const r=st.getBoundingClientRect(),q=e.getBoundingClientRect(),z=r.width/(st.clientWidth||1)||1;return {l:(q.left-r.left)/z,t:(q.top-r.top)/z,r:(q.right-r.left)/z,b:(q.bottom-r.top)/z}};
 /* Arsenal: the model sits centred in the picture area (between the arrows, between the name row and the level dots);
    the area is the largest centred box that keeps clear of the level pill (shrunk in height or in width, whichever leaves more room) */
 function arsArea(st){const W=st.clientWidth,H=st.clientHeight,al=rel(st,st.querySelector('.stg3a.l')),ar=rel(st,st.querySelector('.stg3a.r')),nm=rel(st,st.querySelector('.bnm3')),bp=rel(st,st.querySelector('.bbp3')),lc=rel(st,st.querySelector('.blc3')),dv=rel(st,st.querySelector('.blv'));
  const g=4,top=Math.max(nm?nm.b:0,bp?bp.b:0)+g,bot=dv?dv.t-g:H*.9,cx=W/2,cy=(top+bot)/2;let hw=Math.min(cx-(al?al.r+g:W*.12),(ar?ar.l-g:W*.88)-cx),hh=(bot-top)/2;
  let y0=top,y1=bot;
  if(lc&&lc.r>cx-hw&&lc.l<cx+hw&&lc.b>top){const r=1.25;/* model ≈ 1.25 wide per 1 tall: either start under the pill (full width) or keep the full height and narrow the box (centred) to clear the pill */
   const hA=bot-(lc.b+g),wB=2*(cx-(lc.r+g)),sA=Math.min(hw*2,hA*r),sB=Math.min(wB,(bot-top)*r);if(sA>=sB)y0=lc.b+g;else hw=Math.max(10,wB/2)}
  const cy2=(y0+y1)/2;hh=(y1-y0)/2;
  return {x:cx-hw,y:cy2-hh,w:hw*2,h:hh*2,f:window.__b3FillA||.98}}
 window.__b3area=()=>{const st=document.querySelector("#mb .bv3 .bsh");return st&&arsArea(st)};
 const BNAME=st=>{const n=((st.querySelector('.bnm3')||{}).textContent||'').toLowerCase();return typeof BASES!=='undefined'&&Object.keys(BASES).find(k=>n.startsWith(String(BASES[k].n).toLowerCase()))};
 function target(){let st=document.querySelector('#mb .b4st.bst');/* 16 Dec (Pix): Play page shows the base photo again (window.__b3play=1 brings the model back) */if(st&&st.querySelector('.b4base')&&window.__b3play!==1)st=null;if(st&&st.querySelector('.b4base'))return {st,k:typeof SV!=='undefined'&&SV.base,c:'b3on',A:{x:0,y:0,w:st.clientWidth,h:st.clientHeight,f:FILL()}};
  st=document.querySelector('#mb .bv3 .bsh');if(st)return {st,k:BNAME(st),c:'b3m',A:arsArea(st)};return null}
 function off(){document.querySelectorAll('.b4st.b3on,.bsh.b3m').forEach(e=>e.classList.remove('b3on','b3m'));if(cv&&cv.parentNode)cv.remove()}
 const BP=k=>'m/bp_'+k+'.webp?v=1',ALL=N5.concat('forest');
 function pics(){try{const a=document.querySelector('#mb .b4st.bst img.b4base'),k=typeof SV!=='undefined'&&SV.base;if(a&&ALL.includes(k)&&a.getAttribute('src')!==BP(k)){a.src=BP(k);a.classList.add('bp5')}
  const st=document.querySelector('#mb .bv3 .bsh'),im=st&&st.querySelector('img.b2d'),k2=st&&BNAME(st);if(im&&ALL.includes(k2)){if(im.getAttribute('src')!==BP(k2))im.src=BP(k2);im.classList.add('bp5');st.classList.add('bp5s');
   const A=arsArea(st),f=A.f,w=A.w*f,h=A.h*f;[['left',(A.x+(A.w-w)/2)+'px'],['top',(A.y+(A.h-h)/2)+'px'],['width',w+'px'],['height',h+'px'],['right','auto'],['bottom','auto']].forEach(([a,v])=>im.style.setProperty(a,v,'important'))}}catch(e){}}
 function sync(){pics();if(window.__base3d===0||failed){off();return}
  const T=target();if(!T){if(cv&&cv.parentNode)cv.remove();return}const k=T.k;if(!k||!(N5.includes(k)||k==='forest')){off();return}
  load(k);if(!D[k]){off();return}if(!mkR())return;if(!setModel(T.st,k,T.A)){off();return}
  if(cv.parentNode!==T.st){off();T.st.appendChild(cv)}T.st.classList.add(T.c);go()}
 function frame(t){raf=0;if(!cv||!cv.isConnected||document.hidden||!holder)return;const s=t/1000;
  holder.rotation.y=Math.sin(s*.55)*SW();holder.position.y=Math.sin(s*1.7)*2;R.render(S,cam);raf=requestAnimationFrame(frame)}
 function go(){if(!raf&&cv&&cv.isConnected)raf=requestAnimationFrame(frame)}
 let q=0;const mo=new MutationObserver(()=>{if(q)return;q=1;setTimeout(()=>{q=0;sync()},60)});
 (function hook(){/* #mb is rebuilt on every pick: watch the whole page so nothing waits for the 1 s timer */mo.observe(document.body,{childList:true,subtree:true});sync()})();
 addEventListener('resize',()=>{key='';setTimeout(sync,150)});document.addEventListener('visibilitychange',()=>{if(!document.hidden)go()});
 setInterval(()=>{if(!cv||!cv.isConnected)sync();else{const T=target();if(T&&T.st===cv.parentNode){const k2=T.k+'|'+T.st.clientWidth+'x'+T.st.clientHeight+'|'+[T.A.x,T.A.y,T.A.w,T.A.h,T.A.f].map(v=>Math.round(v)).join(',');if(k2!==key)sync()}else sync()}},700);
 window.__b3sync=()=>{key='';sync()};
 /* 10 Dec 00:22 (Pix): load the base models before they are clicked. Your own base is loaded fully at once; the other six are
    downloaded quietly one after another and kept as files in memory (compressed, not decoded), so a click only has to
    unpack them and the picture rarely shows. Skipped when the phone asks to save data. window.__b3pre=0 turns it off. */
 (function pre(){if(window.__b3pre===0)return;if(typeof SV==='undefined'||!SV){setTimeout(pre,1000);return}
  const own=ALL.includes(SV.base)?SV.base:'forest';load(own);
  const c=navigator.connection;if(c&&c.saveData)return;/* 18 Dec: phones with little memory (4 GB or less) don't keep the other six bases in memory */if(navigator.deviceMemory&&navigator.deviceMemory<=4)return;
  const urls=[];ALL.filter(k=>k!==own).forEach(k=>{if(N5.includes(k))urls.push('m/nb5_'+k+'.js?v=3','m/nb5_'+k+'.jpg?v=1');else urls.push('m/nb4sq_forest.js?v=6')});
  let i=0;const next=()=>{if(i>=urls.length)return;const u=urls[i++];fetch(u,{cache:'force-cache'}).then(r=>r.ok?r.blob():null).then(b=>{if(b)PRE[u]=b}).catch(()=>{}).then(()=>setTimeout(next,150))};
  setTimeout(next,2500)})();
}catch(e){console.warn('v5 base3d',e)}})();
/* 16 Dec (Pix): Arsenal → Bases shows ONLY the 3D model — no photo first, even while the model loads
   (the photo stays only if this device has no WebGL or window.__base3d=0). */
(function(){try{const c=document.createElement('canvas');if(!(c.getContext('webgl2')||c.getContext('webgl')))return;
 const st=document.createElement('style');st.textContent='html.b3only #mb .bv3 .bsh>img.isl,html.b3only #mb .bv3 .bsh>img.bbig,html.b3only #mb .bv3 .bsh>img.b2d,html.b3only #mb .bv3 .bsh>img.bp5{visibility:hidden!important}';document.head.appendChild(st);
 const t=()=>document.documentElement.classList.toggle('b3only',window.__base3d!==0);t();setInterval(t,2000)}catch(e){}})();
