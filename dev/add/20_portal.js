/* 5 Dec 03:23: both boards use the new models; __B2 is set again later by 49_settings (which waits for the menu), so it is defined here first */window.__B2=window.__B2||(()=>true);
/* V4: Pix's new 3D portal (Meshy, 25 Nov) on both portal corners (tiles 6 and 18).
   The old portal (floor + arch built by V3's "fixed portal layout") is hidden; the new model is placed like the new bases:
   its round platform sits on the corner tile, facing the middle island, at the same height and size as the base platforms.
   The hero's portal landing spot (window.__portSpot) is moved onto the round platform. */
(function(){try{
const PI=[6,18];let BUILT={portal2:{},portal3:{},portal3b1:{},portal5:{}},built=BUILT.portal2,spotFn=null;
/* Board 2 portal (27 Nov): Pix's "Portal Tile Diorama". Same rules, same spots; only the model changes with Settings → Board style.
   Model data: platform top -.183 at (.01,.56), diamond tip facing +z like the old one; swirl painted on the arch at z -.73 (x .065, y .06). */
const KEY=()=>{try{const bs=window.__boardStyleNow&&window.__boardStyleNow();if(bs==='4'&&window.__SQF4!==0&&window.__B2&&window.__B2()&&window.__BG&&window.__BG.portal5)return 'portal5';return bs!=='1'&&window.__BG&&window.__BG.portal3?(bs==='2'?'portal3b1':'portal3'):'portal2'}catch(e){return 'portal2'}};
/* v5 (4 Dec), Board 1 only: the portal is 10% smaller and its arch is 30% taller (only the part above the hedge, behind the platform, is stretched),
   and the spinning swirl is moved/stretched the same way so it still fills the doorway */
const AY0=-.12,AF=()=>window.__p4arch||1.3;
function archGeo(B){const f=AF();if(B.__ag&&B.__agf===f)return B.__ag;const g=B.geo.clone(),p=g.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i),z=p.getZ(i);if(y<=AY0)continue;const w=Math.min(1,Math.max(0,(-.46-z)/.04));if(w>0)p.setY(i,y+(y-AY0)*(f-1)*w)}p.needsUpdate=true;g.computeVertexNormals();g.computeBoundingBox();g.computeBoundingSphere();B.__ag=g;B.__agf=f;return g}
let p3load=false;function p3(){if(p3load||!window.__BG||window.__BG.portal3)return;const L=window.THREE&&THREE.GLTFLoader;if(!L)return;p3load=true;
 const go=()=>{try{const s=atob(window.__PB2B64),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);window.__PB2B64=null;
  new L().parse(u.buffer,'',g=>{let m=null;g.scene.traverse(c=>{if(c.isMesh&&!m)m=c});if(!m)return;m.geometry.computeBoundingBox();const mp=m.material.map;if(mp){mp.encoding=THREE.LinearEncoding;mp.anisotropy=4;mp.needsUpdate=true}
   window.__BGM.portal3={plat:-.183,px:.01,pz:.56,ext:1.424,ry:-99,p1:[-.707,.707],p2:[.707,.707],sw:[.05,.075,-.68,.32,.43],front:1};window.__BG.portal3={geo:m.geometry,map:mp}},e=>console.warn('portal b2',e))}catch(e){console.warn('portal b2',e)}};
 if(window.__PB2B64){go();return}let sc=document.getElementById('pb2js');if(!sc){sc=document.createElement('script');sc.id='pb2js';sc.src='m/portalb2.js?v=2';document.head.appendChild(sc)}sc.addEventListener('load',go)}
const G3=()=>window.__3;
function ref(){const g=G3();let r=null;[0,12].forEach(i=>{const o=g.tiles&&g.tiles[i];if(!o||!o.g||r)return;o.g.traverse(m=>{if(!r&&m.isMesh&&m.userData.__nb)r={m,bt:o.__nbk}})});return r}
function TP(i){const g=G3(),V=g.V,t=g.tiles[i],v=new V.Vector3();t.g.updateMatrixWorld(true);t.g.getWorldPosition(v);return v}
function make(i,R,K){K=K||'portal2';if(K==='portal5')return make5(i,R);const b1=K==='portal3b1';if(b1)K='portal3';const g=G3(),V=g.V,S=g.S,B=window.__BG[K],Mt=window.__BGM[K];
 let mat;if(K==='portal3'){/* Board 2: painted colours as-is, like the board model (the base shader washed it out) */mat=new V.MeshBasicMaterial({map:B.map,toneMapped:false});mat.userData.__pcel=1}
 else{mat=R.m.material.clone();if(mat.uniforms&&mat.uniforms.mp)mat.uniforms.mp.value=B.map;if(mat.uniforms&&mat.uniforms.ry)mat.uniforms.ry.value=-99}mat.userData.__ct=1;
 const GEO=b1?archGeo(B):B.geo;const m=new V.Mesh(GEO,mat);m.castShadow=false;m.receiveShadow=true;m.userData.__mine=1;m.userData.__np4=i;
 // same size as the bases (they get ×1.2 on the board)
 const bs=R.m.userData.__bs||1.2,s=2.15/Mt.ext*bs*(window.__p4k||1.1)*(b1?(window.__p4k1||.9):1);
 // platform height = the base platform height
 const RM=window.__BGM[R.bt];let py=null;if(RM){R.m.updateMatrixWorld(true);py=R.m.localToWorld(new V.Vector3(RM.px,RM.plat,RM.pz)).y}
 const w0=TP(i);if(py==null)py=w0.y+.06;{const l0=Math.hypot(w0.x,w0.z)||1,inn=window.__p4in!=null?window.__p4in:.38;w0.x-=w0.x/l0*inn;w0.z-=w0.z/l0*inn}
 const wa=TP((i+1)%24),wz=TP((i+23)%24),nl=v=>{const l=Math.hypot(v[0],v[1])||1;return[v[0]/l,v[1]/l]},A=nl([wa.x-w0.x,wa.z-w0.z]),Z=nl([wz.x-w0.x,wz.z-w0.z]);
 const rot=(v,r)=>[v[0]*Math.cos(r)+v[1]*Math.sin(r),-v[0]*Math.sin(r)+v[1]*Math.cos(r)];let best=null;
 for(const sx of[1,-1])for(const sw of[0,1]){const p1=sw?Mt.p2:Mt.p1,p2=sw?Mt.p1:Mt.p2,q2=[p2[0]*sx,p2[1]],q1=[p1[0]*sx,p1[1]];const r=Math.atan2(Z[0],Z[1])-Math.atan2(q2[0],q2[1]);const v1=rot(q1,r),sc=v1[0]*A[0]+v1[1]*A[1];if(!best||sc>best.sc+1e-6)best={sc,sx,r}}
 m.scale.set(s*best.sx,s,s);m.rotation.y=best.r;const l=rot([Mt.px*best.sx*s,Mt.pz*s],best.r);
 const wp=new V.Vector3(w0.x-l[0],py-Mt.plat*s,w0.z-l[1]);S.updateMatrixWorld(true);m.position.copy(S.worldToLocal(wp.clone()));
 // cartoon outline like the bases
 R.m.children.forEach(c=>{if(c.isMesh&&c.userData.__olc&&!m.userData.__ol){const ol=new V.Mesh(GEO,c.material);ol.userData.__olc=1;ol.raycast=()=>{};m.add(ol);m.userData.__ol=1}});
 // spinning swirl inside the arch, seen from the front AND from the back
 try{if(window.__mkSwirl){const W=Mt.sw||[0,.06,-.32,.34,.37],f1=b1?AF():1,cy=Mt.front?(b1?AY0+(W[1]-AY0)*f1:W[1]):.12,w=W[3]*.92,h=Mt.front?W[4]*f1:.34;
  (Mt.front?[[W[2],0]]:[[-.225,0],[-.385,Math.PI]]).forEach(([z,ry])=>{const sw=window.__mkSwirl();if(!sw)return;sw.position.set(W[0],cy,z);sw.rotation.y=ry;sw.scale.set(w,h,1);sw.traverse(o=>{if(o.material){o.material.side=V.DoubleSide;o.material.depthWrite=false}});m.add(sw)})}}catch(e){ERR='swirl: '+(e&&e.message||e)}
 /* Board 2: drawn just before the board model, so the board's tiles stay on top where the portal's hedge reaches them */
 if(K==='portal3'){m.renderOrder=-5.5;m.children.forEach(c=>{c.renderOrder=c.userData.__olc?-6:-5.4;c.traverse(o=>{if(o!==c)o.renderOrder=c.renderOrder})})}
 S.add(m);return {m,spot:new V.Vector3(w0.x,py,w0.z)}}
/* v5 (4 Dec), Default board: Pix's new 2×2 portal base (m/nb5_portal.js, built like the new bases: platform = one grid step at (.5,.5)).
   Its platform sits on the portal corner tile like a base platform (same lift and outward nudge), the island facing away from the board.
   The landing spot is the platform centre. No swirl: the model has its own gate. */
let p5load=false;function p5(){if(p5load||!window.__BG||window.__BG.portal5)return;const L=window.THREE&&THREE.GLTFLoader;if(!L)return;p5load=true;
 const go=()=>{try{const d=window.__NB5G&&window.__NB5G.portal;if(!d||!d.g)return;const s=atob(d.g),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);d.g=null;
  new L().parse(u.buffer,'',g=>{let m=null;g.scene.traverse(c=>{if(c.isMesh&&!m)m=c});if(!m)return;m.geometry.computeVertexNormals();m.geometry.computeBoundingBox();window.__texJ('m/nb5_portal.jpg?v=2',mp=>{
   window.__BGM.portal5=d.m;window.__BG.portal5={geo:m.geometry,map:mp}})},e=>console.warn('portal5',e))}catch(e){console.warn('portal5',e)}};
 const sc=document.createElement('script');sc.src='m/nb5_portal.js?v=4';sc.onload=go;sc.onerror=()=>{p5load=false};document.head.appendChild(sc)}
/* 4 Dec 21:49 (Pix): the portal islands are mirrored across their diagonal (x and z swapped; the platform stays on the same tile, the island
   still faces away from the board) so the stone door — and its swirl — faces the camera instead of being seen edge-on. window.__p5mir=0 undoes it. */
function mirGeo(geo){if(geo.userData.__mir)return geo.userData.__mir;const G=geo.clone();['position','normal'].forEach(n=>{const a=G.getAttribute(n);if(!a)return;for(let j=0;j<a.count;j++){const x=a.getX(j);a.setX(j,a.getZ(j));a.setZ(j,x)}a.needsUpdate=true});
 if(G.index){const ix=G.index;for(let j=0;j<ix.count;j+=3){const t=ix.getX(j+1);ix.setX(j+1,ix.getX(j+2));ix.setX(j+2,t)}ix.needsUpdate=true}G.computeBoundingBox();G.computeBoundingSphere();geo.userData.__mir=G;return G}
function make5(i,R){const g=G3(),V=g.V,S=g.S,B0=window.__BG.portal5,Mt=window.__BGM.portal5,mir=window.__p5mir!==0,B={geo:mir?mirGeo(B0.geo):B0.geo,map:B0.map};
 const mat=R.m.material.clone();if(mat.uniforms&&mat.uniforms.mp)mat.uniforms.mp.value=B.map;if(mat.uniforms&&mat.uniforms.ry)mat.uniforms.ry.value=-99;mat.userData.__ct=1;
 const m=new V.Mesh(B.geo,mat);m.castShadow=false;m.receiveShadow=true;m.userData.__mine=1;m.userData.__np4=i;m.userData.__p5=1;
 const k=1.38,w0=TP(i),ox=Math.sign(w0.x)||1,oz=Math.sign(w0.z)||1,r=ox<0?(oz<0?0:Math.PI/2):(oz<0?-Math.PI/2:Math.PI);
 /* 4 Dec 17:49: both portal bases raised a little more (window.__p5lift) */const up=(window.__sqLift!=null?window.__sqLift:.07)+(window.__p5lift!=null?window.__p5lift:.7)/* 18:31 raised again; 5 Dec 02:30 (Pix: raise both again) .1 → .25; 02:43 same again → .4; 02:48 double the step again → .7 */+(i===18?(window.__p5lift18!=null?window.__p5lift18:.03):0)/* 4 Dec 18:13: lower-left portal a touch higher still */,ou=window.__sqOut!=null?window.__sqOut:.17;
 /* 4 Dec: the upper-right portal base (tile 6) is moved a little up the screen (window.__p5up, along world (-.24,-1)) and the board's tiles are drawn over it where they overlap */const tr=i===6||i===18/* 4 Dec 17:53: the lower-left portal base (tile 18) is drawn behind the board too */,pu=i===6?(window.__p5up!=null?window.__p5up:.15):0;
 /* 5 Dec 09:53 (Pix): both portals slid a little towards the enemy base so they sit in their corners better: lower-left (18) to the right (world +x, window.__p5rt), upper-right (6) down the screen (world +z, window.__p5dn) */const pdx=i===18?(window.__p5rt!=null?window.__p5rt:.22):0,pdz=i===6?(window.__p5dn!=null?window.__p5dn:.22):0;
 const cx=w0.x+ox*ou*.7071-pu*.233+pdx,cz=w0.z+oz*ou*.7071-pu*.972+pdz,py=w0.y+.06+up,c=Math.cos(r),s=Math.sin(r),lx=.5*k,lz=.5*k;
 m.scale.set(k,k,k);m.rotation.y=r;const wp=new V.Vector3(cx-(lx*c+lz*s),py-Mt.plat*k,cz-(-lx*s+lz*c));S.updateMatrixWorld(true);m.position.copy(S.worldToLocal(wp.clone()));
 R.m.children.forEach(c=>{if(c.isMesh&&c.userData.__olc&&!m.userData.__ol){const om=tr?c.material.clone():c.material;/* 5 Dec: the outline width is set by 50_ink (thinner for __p5 meshes, window.__p5ol) */const ol=new V.Mesh(B.geo,om);ol.userData.__olc=1;ol.raycast=()=>{};m.add(ol);m.userData.__ol=1}});
 /* 4 Dec 21:27 (Pix): the purple swirl of the old portals is back, on the face of the new gate's stone door (the face turned towards the
    platform and the back face; measured from the model: centre (-.467,.771,-.561), facing (.42,0,.91), about .9 wide and .66 tall) */
 try{if(window.__mkSwirl){/* 5 Dec 02:13 (Pix): new portal model (fantasy portal, Meshy remesh 10k); the swirl sits in its arch opening (front face of the panes at (-.528,.08,-.634), facing (.479,.878), opening about 1.25 × 1.45, panes .254 thick) */const G5=window.__p5sw||[-.528,.08,-.634,.479,.878,.5,.58,.02,.254];
  /* one swirl on each face of the door (it is .24 thick), so it shows whichever way the island is turned */
  [G5[7],-(G5[8]+G5[7])].forEach(d=>{const sw=window.__mkSwirl();if(!sw)return;
  let px=G5[0]+G5[3]*d,pz=G5[2]+G5[4]*d,nx=G5[3],nz=G5[4];if(mir){[px,pz]=[pz,px];[nx,nz]=[nz,nx]}sw.position.set(px,G5[1],pz);sw.rotation.y=Math.atan2(nx,nz);sw.scale.set(G5[5],G5[6],1);
  sw.traverse(o=>{if(o.material){o.material.side=V.DoubleSide;o.material.depthWrite=false}});m.add(sw)})}}catch(e){}
 if(tr){/* pushed back in depth and drawn before the board, so overlapping tiles win */[m].concat(m.children).forEach(o=>{if(o.material){o.material.polygonOffset=true;o.material.polygonOffsetFactor=2;o.material.polygonOffsetUnits=12;o.material.needsUpdate=true}});m.renderOrder=-5.5;m.children.forEach(c=>{c.renderOrder=c.userData.__olc?-6:-5.4})}
 S.add(m);return {m,spot:new V.Vector3(cx,py,cz)}}
function hideOld(){const S=G3().S;S.children.forEach(c=>{if(c.userData&&c.userData.__port!=null&&c.visible)c.visible=false})}
let ST='start',ERR='',t0=Date.now(),warned=false,oldSpot=null;window.__p4=()=>ST+(ERR?' | '+ERR:'');
function tick(){const g=G3();
 if(!g||!g.S||!g.tiles){ST='no board';return}
 if(!window.__BG||!window.__BG.portal2){ST='portal model not loaded';return}
 if(!window.__BGM||!window.__BGM.portal2){ST='portal data missing';return}
 let tt=null;try{tt=T}catch(e){}if(!tt){ST='no tile list';return}if(tt[6]!=='portal'||tt[18]!=='portal'){ST='tiles 6/18 not portals: '+tt[6]+'/'+tt[18];return}
 if(window.__loadF&&window.__loadF()<1){ST='board loading';return}
 if(!g.tiles[6]||!g.tiles[6].g||!g.tiles[18]||!g.tiles[18].g){ST='portal tiles not built';return}
 const R=ref();if(!R){ST='no base model found';return}
 try{if(window.__boardStyleNow&&window.__boardStyleNow()!=='1'&&!(window.__B2&&window.__B2()&&window.__SQF4!==0))p3()/* 5 Dec 03:23: the old portal (m/portalb2.js) belonged to the deleted old Test board; its file is removed */}catch(e){}try{if(window.__boardStyleNow&&window.__boardStyleNow()==='4'&&window.__SQF4!==0&&window.__B2&&window.__B2())p5()}catch(e){}
 const K=KEY();built=BUILT[K];Object.keys(BUILT).forEach(k=>{const on=k===K;PI.forEach(i=>{const b=BUILT[k][i];if(b&&b.m.visible!==on)b.m.visible=on})});
 let ok=0;PI.forEach(i=>{const b=built[i];if(b&&b.m.parent===g.S){ok++;return}try{built[i]=make(i,R,K);ok++}catch(e){ERR='make '+i+': '+(e&&e.message||e)}});
 try{hideOld()}catch(e){ERR='hide: '+(e&&e.message||e)}
 ST='built '+ok+'/2';
 if(ok===2){if(!spotFn){oldSpot=window.__portSpot;spotFn=v=>{const b=BUILT[KEY()][v]||built[v];return b?b.spot.clone():(oldSpot?oldSpot(v):null)}}if(window.__portSpot!==spotFn){if(window.__portSpot!==spotFn&&!oldSpot)oldSpot=window.__portSpot;window.__portSpot=spotFn}}}
setInterval(()=>{try{tick()}catch(e){ERR='tick: '+(e&&e.message||e)}
 try{if(!warned&&Date.now()-t0>20000&&G3()&&G3().S&&typeof P!=='undefined'&&P&&P[0]&&!/^built 2/.test(ST)){warned=true;console.log('Portal4: '+window.__p4())}}catch(e){}},400);
}catch(e){console.log('v4 portal',e)}})();
/* 2 Dec: Board 3 — the top-right portal (tile 6) sits a little higher, so its platform meets the board */
setInterval(()=>{try{const g=window.__3;if(!g||!g.S)return;const bs=window.__boardStyleNow&&window.__boardStyleNow(),up=bs==='4'?(window.__p6up4!=null?window.__p6up4:.08):bs==='3'?(window.__p6up3!=null?window.__p6up3:.16):bs==='2'?(window.__p6up1!=null?window.__p6up1:.12):0;/* 3 Dec: higher on Board 3 and Board 1 */
 g.S.traverse(o=>{if(o.isMesh&&o.userData.__np4===6){if(o.userData.__y0==null||o.userData.__yp!==o.position.y)o.userData.__y0=o.position.y-(o.userData.__yu||0);o.position.y=o.userData.__y0+up;o.userData.__yu=up;o.userData.__yp=o.position.y}})}catch(e){}},400);
