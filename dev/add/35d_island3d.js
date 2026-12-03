/* ===== v4 (27 Nov): Pix's 3D floating island (Meshy "Floating Island Diorama") as the centre island under the board.
   File m/island3.js (the .glb as base64) (texture seams kept, extra-fine triangles merged: 2.25M → 273k triangles, looks the same).
   The tiles sit on its grass rim, the dice lands on its orange ring in the middle.
   Settings → Centre island: 3D model (default) / Picture / 3D (old). Tuning: window.__ip ===== */
(function(){const P=window.__ip=Object.assign({sx:4.3,sy:3.4,sz:4.3,y:-1.33,ry:0,lit:0,k:4,wl:.45,sq:.95,D:2.1},window.__ip||{});
 /* Board 1 always uses the 3D island (the picture / old 3D choices are gone from Settings) */
 const MODE=()=>'model';
 window.__islMode=MODE;
 let G3=null,loading=false,failed=false;
 function load(G){if(loading||G3||failed)return;const L=G.V.GLTFLoader||window.THREE&&THREE.GLTFLoader;if(!L)return;loading=true;
  const go=()=>{try{const s=atob(window.__ISL3B64),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);window.__ISL3B64=null;
   new L().parse(u.buffer,'',g=>{const V=G.V;g.scene.traverse(o=>{if(!o.isMesh)return;const m=o.material,map=m&&m.map;
    if(map){map.encoding=V.LinearEncoding;map.anisotropy=4;map.needsUpdate=true}o.material=P.lit?new V.MeshLambertMaterial({map}):new V.MeshBasicMaterial({map,fog:false,toneMapped:false});{const C=o.material.color;['set','setRGB','setHex','setHSL','copy','multiplyScalar','lerp','offsetHSL','multiply','lerpColors'].forEach(f=>{C[f]=function(){return C}})}o.material.userData.__ct=1;o.material.userData.__pcel=1;o.userData.__nt=1;o.userData.__mine=1;o.frustumCulled=false;o.renderOrder=-4;
    /* drawn first like a backdrop: after it the depth is cleared, so tiles, bases and heroes always draw over it where they meet */
    o.onAfterRender=r=>{try{r.clearDepth()}catch(e){}};
    /* reference look: rocks a warmer brown (orange, saturated parts only; water, grass and the dais stay) */
    o.material.onBeforeCompile=sh=>{const wy=(P.y+P.wl*P.sy-.05).toFixed(3);
     sh.vertexShader='varying float vWy4;\n'+sh.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nvWy4=(modelMatrix*vec4(transformed,1.)).y;');
     sh.fragmentShader='varying float vWy4;\n'+sh.fragmentShader.replace('gl_FragColor = vec4( outgoingLight, diffuseColor.a );','{vec3 c=outgoingLight;float mx=max(c.r,max(c.g,c.b)),mn=min(c.r,min(c.g,c.b)),st=(mx-mn)/max(mx,.001);if(vWy4<'+wy+'&&c.r>c.g*1.12&&c.g>c.b*.9&&st>.3)outgoingLight=c*vec3(.84,.64,.5);}gl_FragColor = vec4( outgoingLight, diffuseColor.a );')};o.material.customProgramCacheKey=()=>'isl3grade2';o.material.needsUpdate=true});
   /* the underside below the water line: cliffs pulled down (×k near the top), easing into a broad bottom about D deep instead of a long spike */
   /* square board: the round island is pulled out to a square (outer part only, the middle dais stays round), so the pond fills the
      square inside the tiles and the rim runs under the tiles; size 1 = ±1 in x and z (scale = half width of the island) */
   g.scene.traverse(o=>{if(!o.isMesh)return;const p=o.geometry.attributes.position;for(let i=0;i<p.count;i++){let u=p.getX(i)/.95,v=p.getZ(i)/.84;const r=Math.hypot(u,v),m=Math.max(Math.abs(u),Math.abs(v));
     if(r>1e-4){const t=Math.min(1,Math.max(0,(r-.45)/.35)),b=t*t*(3-2*t)*P.sq,f=1+(r/m-1)*b;u*=f;v*=f}p.setX(i,u);p.setZ(i,v)}});
   g.scene.traverse(o=>{if(!o.isMesh)return;const p=o.geometry.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i);if(y<P.wl)p.setY(i,P.wl-P.D*(1-Math.exp(-(P.wl-y)*P.k/P.D)))}p.needsUpdate=true;o.geometry.computeBoundingBox();o.geometry.computeBoundingSphere()});
   /* dark ink outline around the island (same kind as the tiles': a back-face shell pushed out a few pixels on screen) */
   g.scene.traverse(o=>{if(!o.isMesh||o.userData.__olc)return;const om=new V.ShaderMaterial({side:V.BackSide,uniforms:{uW:{value:P.ow||.0045},uC:{value:new V.Color(window.__inkC||0x24140a)}},
     vertexShader:'uniform float uW;void main(){vec4 c=projectionMatrix*modelViewMatrix*vec4(position,1.0);vec3 n=normalize(normalMatrix*normal);vec2 q=(projectionMatrix*vec4(n,0.0)).xy;float l=length(q);if(l>1e-5)c.xy+=q/l*uW*c.w;gl_Position=c;}',
     fragmentShader:'uniform vec3 uC;void main(){gl_FragColor=vec4(uC,1.0);}'});om.userData.__ct=1;
    o.geometry.computeVertexNormals();const h=new V.Mesh(o.geometry,om);h.userData.__olc=1;h.userData.__mine=1;h.renderOrder=-5;h.frustumCulled=false;h.raycast=()=>{};o.add(h)});
   G3=g.scene;G3.userData.__mine=1;G3.name='island3';loading=false;ROOT().add(G3)},e=>{console.warn('island3 parse',e);failed=true;loading=false})}catch(e){console.warn('island3',e);failed=true;loading=false}};
  if(window.__ISL3B64){go();return}
  const sc=pre();sc.addEventListener('load',go);sc.addEventListener('error',()=>{failed=true;loading=false})}
 /* start downloading early, while the player is still in the menus */
 function pre(){let sc=document.getElementById('isl3js');if(!sc){sc=document.createElement('script');sc.id='isl3js';sc.src='m/island3.js?v=1';document.head.appendChild(sc)}return sc}
 /* 2 Dec: the board file (13-18 MB) only starts downloading once the start screen is done, so it never slows the start screen down */
 const afterSplash=f=>{const t=setInterval(()=>{const sp=document.getElementById('splash');if(sp&&sp.offsetParent!==null&&getComputedStyle(sp).display!=='none')return;clearInterval(t);setTimeout(f,800)},500)};
 afterSplash(()=>{if(BS()!=='2')pre()});
 /* ===== Board style. 1 = 3D island + 20 island tiles. 2 = Pix's whole-board model (m/board2.js): the 20 normal tiles and the pond are
    one model; the game's own tile meshes are hidden, everything on them (icons, markers, rings, heroes) and the bases / portals stay.
    The model was warped offline so each tile top sits exactly on the game's tile spot (1 grid step = 1 model unit). ===== */
 window.__board2=1;
 /* 2 Dec: only owner accounts can pick the board; everyone else always plays Board 1 (the whole-board model) */
 /* 2 Dec fix: at start-up the login isn't known yet, so the last known answer (saved on this phone) is used — before, owners got
    a broken mix of both boards until they picked a board again */
 window.__ownAcct=()=>{try{const F=window.__FRON;if(F&&F.uid&&window.__isOwnerUid){const o=!!window.__isOwnerUid(F.uid);try{localStorage.setItem('dc_own',o?'1':'0')}catch(e){}return o}return localStorage.getItem('dc_own')==='1'}catch(e){return false}};
 const BS=()=>{try{const v=localStorage.getItem('dc_board');return window.__ownAcct()&&(v==='1'||v==='2'||v==='3')?v:'4'}catch(e){return '4'}};/* 3 Dec: the Floating Island Board ('4') is now the Default for everyone; the previous default ('3') is "Board 3" (owner only) *//* 3 Dec: Board 3 is now the default board for everyone (called "Default" in Settings) *//* '3' = Board 3 (owner only, test) *//* 2 Dec: board 2 model is the default */window.__boardStyleNow=BS;
 const B=window.__b2p=Object.assign({s:1.38,y:.135,top:.311,mid:.4037,ow:.0045},window.__b2p||{});
 let R0=null;function ROOT(){if(!R0){const G=window.__3,V=G.V;R0=new V.Group();R0.name='board3d';R0.userData.__mine=1;window.__isl3=R0}return R0}
 /* 2 Dec: Board 3 (Pix's FloatingIslandDiorama) works exactly like the whole-board model: same loader, its own file and object */
 const WB={'2':{f:'m/board2.js?v=1',v:'__B2B64',id:'b2js',o:null,ld:false,fl:false},'3':{f:'m/board3.js?v=1',v:'__B3B64',id:'b3js',o:null,ld:false,fl:false,mid:.6489},'4':{f:'m/board4.js?v=1',v:'__B4B64',id:'b4js',o:null,ld:false,fl:false,mid:.645}};/* 3 Dec: '4' = Pix's Floating Island Board, "Board 3" in Settings (owner only) */
 let B2=null,b2load=false,b2fail=false,CUR='2';
 function b2pre(k){const w=WB[k||CUR];let sc=document.getElementById(w.id);if(!sc){sc=document.createElement('script');sc.id=w.id;sc.src=w.f;document.head.appendChild(sc)}return sc}
 function b2(G){const W_=WB[CUR];B2=W_.o;b2load=W_.ld;b2fail=W_.fl;if(b2load||B2||b2fail)return;const K_=CUR;const L=G.V.GLTFLoader||window.THREE&&THREE.GLTFLoader;if(!L)return;b2load=true;
  W_.ld=true;const go=()=>{try{const s=atob(window[W_.v]),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);window[W_.v]=null;
   new L().parse(u.buffer,'',g=>{const V=G.V,ms=[];g.scene.traverse(o=>{if(o.isMesh)ms.push(o)});ms.forEach(o=>{const map=o.material&&o.material.map;
    if(map){map.encoding=V.LinearEncoding;map.anisotropy=8;map.needsUpdate=true}o.material=new V.MeshBasicMaterial({map,fog:false,toneMapped:false});{const C=o.material.color;['set','setRGB','setHex','setHSL','copy','multiplyScalar','lerp','offsetHSL','multiply','lerpColors'].forEach(f=>{C[f]=function(){return C}})}
    o.material.userData.__ct=1;o.material.userData.__pcel=1;o.userData.__nt=1;o.userData.__mine=1;o.frustumCulled=false;o.renderOrder=-4;o.onAfterRender=r=>{try{r.clearDepth()}catch(e){}};
    o.geometry.computeVertexNormals();const om=new V.ShaderMaterial({side:V.BackSide,uniforms:{uW:{value:B.ow},uC:{value:new V.Color(window.__inkC||0x24140a)}},
     vertexShader:'uniform float uW;void main(){vec4 c=projectionMatrix*modelViewMatrix*vec4(position,1.0);vec3 n=normalize(normalMatrix*normal);vec2 q=(projectionMatrix*vec4(n,0.0)).xy;float l=length(q);if(l>1e-5)c.xy+=q/l*uW*c.w;gl_Position=c;}',
     fragmentShader:'uniform vec3 uC;void main(){gl_FragColor=vec4(uC,1.0);}'});om.userData.__ct=1;
    const h=new V.Mesh(o.geometry,om);h.userData.__olc=1;h.userData.__mine=1;h.renderOrder=-5;h.frustumCulled=false;h.raycast=()=>{};o.add(h)});
    const sc_=g.scene;if(K_==='3')b3fx(sc_,V);sc_.name='board'+K_;sc_.userData.__mine=1;W_.o=sc_;W_.ld=false;if(CUR===K_){B2=sc_;b2load=false}ROOT().add(sc_)},e=>{console.warn('board parse',e);W_.fl=true;W_.ld=false})}catch(e){console.warn('board',e);W_.fl=true;W_.ld=false}};
  if(window[W_.v]){go();return}const sc=b2pre(K_);sc.addEventListener('load',go);sc.addEventListener('error',()=>{W_.fl=true;W_.ld=false})}
 afterSplash(()=>{const k=BS();if(k!=='1')b2pre(k)});
 /* 3 Dec: Board 3 look (can be switched off with window.__b3fx=0 to see the model as painted):
    - colours pulled apart: a bit more saturation + contrast, greens greener, water bluer, rock/earth warmer
    - one shared light for the whole board, so every tile is shaded the same way (tops lit, cliff sides darker)
    - a dark band where each tile top turns into its cliff, so all tile rims get the same outline */
 function b3fx(scn,V){scn.traverse(o=>{if(!o.isMesh||o.userData.__olc||!o.material||!o.material.map)return;const m0=o.material;
  const m1=new V.ShaderMaterial({uniforms:{mp:{value:m0.map},uL:{value:new V.Vector3(-.45,1,.55).normalize()}},
   vertexShader:'varying vec2 vU;varying vec3 vN;void main(){vU=uv;vN=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',
   fragmentShader:'uniform sampler2D mp;uniform vec3 uL;varying vec2 vU;varying vec3 vN;'+
    'vec3 hsv(vec3 c){vec4 K=vec4(0.,-1./3.,2./3.,-1.);vec4 p=mix(vec4(c.bg,K.wz),vec4(c.gb,K.xy),step(c.b,c.g));vec4 q=mix(vec4(p.xyw,c.r),vec4(c.r,p.yzx),step(p.x,c.r));float d=q.x-min(q.w,q.y);return vec3(abs(q.z+(q.w-q.y)/(6.*d+1e-10)),d/(q.x+1e-10),q.x);}'+
    'vec3 rgb(vec3 c){vec3 p=abs(fract(c.xxx+vec3(1.,2./3.,1./3.))*6.-3.);return c.z*mix(vec3(1.),clamp(p-1.,0.,1.),c.y);}'+
    'void main(){vec3 c=texture2D(mp,vU).rgb;vec3 h=hsv(c);float H=h.x*360.;'+
     'float gr=smoothstep(60.,80.,H)*(1.-smoothstep(150.,170.,H));float wa=smoothstep(165.,185.,H)*(1.-smoothstep(225.,245.,H));float ea=smoothstep(8.,18.,H)*(1.-smoothstep(42.,55.,H));'+
     'h.y=clamp(h.y*mix(1.,1.2+.15*gr+.2*wa+.04*ea,smoothstep(.3,.55,h.y)),0.,1.);h.z=h.z*(1.+.03*gr-.08*wa);'+
     'c=rgb(h);c=clamp((c-.45)*1.2+.45,0.,1.);'+
     'vec3 n=normalize(vN);float up=smoothstep(.25,.8,n.y);float nl=dot(n,uL);float sh=mix(.72,1.0,up)*(.9+.1*smoothstep(0.,.45,nl));'+
     'float rim=smoothstep(.3,.5,n.y)*(1.-smoothstep(.6,.8,n.y));sh*=1.-.42*rim;'+
     'gl_FragColor=vec4(c*sh,1.);}'});
  m1.userData.__ct=1;m1.userData.__pcel=1;o.userData.__b3m=[m0,m1];o.material=window.__b3fx===0?m0:m1})}
 /* 3 Dec: only the board in use stays in graphics memory; the other whole-board model is freed (owners switching boards had both
    loaded, ~200 MB, and phones then drop the whole 3D view when the game is in the background) */
 setInterval(()=>{try{const bs=BS();['2','3','4'].forEach(k=>{const w=WB[k];if(!w.o||k===bs)return;const o=w.o;w.o=null;w.ld=false;w.fl=false;if(B2===o)B2=null;
  if(o.parent)o.parent.remove(o);o.traverse(m=>{if(m.isMesh){try{m.geometry&&m.geometry.dispose()}catch(e){}[].concat(m.material||[]).forEach(t=>{try{t.map&&t.map.dispose();t.uniforms&&t.uniforms.mp&&t.uniforms.mp.value&&t.uniforms.mp.value.dispose();t.dispose()}catch(e){}});const L=m.userData.__b3m;if(L)L.forEach(t=>{try{t.dispose()}catch(e){}})}});
  const sc=document.getElementById(w.id);if(sc)sc.remove()})}catch(e){}},2000);
 setInterval(()=>{try{const o=WB['3'].o;if(!o)return;const on=window.__b3fx!==0;o.traverse(m=>{const L=m.userData.__b3m;if(L)m.material=on?L[1]:L[0]})}catch(e){}},500);
 let lastHide=null;
 function tick(){try{if(window.__covered&&window.__covered())return;const G=window.__3;if(!G||!G.S||!G.V)return;
  window.__pondImg=1;const R=ROOT();if(R.parent!==G.S)G.S.add(R);
  const bs=BS(),want2=bs!=='1';if(want2){CUR=bs;B2=WB[CUR].o;b2fail=WB[CUR].fl;if(!B2)b2(G)}const two=!!(want2&&B2);
  if(!G3&&(!want2||b2fail))load(G);/* 2 Dec: while Board 1 is still downloading, don't also download/show the island board */window.__isl3on=!!(two||G3);
  /* the game's own tile meshes: hidden on Board 2 (only the 20 normal tiles; bases and portals are separate) */
  if(lastHide!==two||(two&&(tick.n=(tick.n||0)+1)%60==0)){lastHide=two;(G.tiles||[]).forEach((o,i)=>{if(o&&o.cBlk&&i%6!==0)o.cBlk.visible=!two})}
  ['2','3','4'].forEach(k=>{const o=WB[k].o;if(o){o.visible=two&&k===CUR;o.position.set(0,B.y,0);o.scale.setScalar(B.s)}});
  if(G3){G3.visible=!two;G3.position.set(0,P.y,0);G3.scale.set(P.sx,P.sy,P.sz);G3.rotation.y=P.ry}
  /* the dice never sinks into the middle (top of the dais + half the dice) */
  /* 3 Dec: bigger dice on the Floating Island Board */if(window.__dB0==null)window.__dB0=window.__dB||1;window.__dB=window.__dB0*(two&&CUR==='4'?(window.__dK4||1.12):1);/* 3 Dec: 20% smaller than the first 1.4 */
  /* the Floating Island Board's middle platform is a little behind the board centre: the dice lands on its middle */window.__dieZ=two&&CUR==='4'?(window.__dZ4!=null?window.__dZ4:-.108)*B.s:0;
  window.__dieFloor=two?B.y+(WB[CUR]&&WB[CUR].mid?WB[CUR].mid:B.mid)*B.s+.52:P.y+.671*P.sy+.52}catch(e){if(!tick.e){tick.e=1;console.warn("b2tick",e&&e.stack)}}}
 const loop=()=>{tick();requestAnimationFrame(loop)};requestAnimationFrame(loop);
})();
