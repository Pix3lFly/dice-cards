/* ===== v4 (2 Dec): "Bold fantasy cartoon ink + warm cel edge" look (both boards)
   Bases / portals / tiles / board models:
     - dark chocolate-brown outer outline (not black); bases and portals bolder, normal tiles softer and thinner;
     - a thin bright edge just inside the outline, coloured from the model's own paint (grass → lime, rock/wood → warm gold, portal → bright purple).
   Heroes only:
     - 2-layer outline: dark navy outer + the hero's own colour inside (gold knight, icy blue ice mage, …);
     - a bit brighter and more saturated; a darker soft shadow under the feet; a gentle pulsing glow under the hero whose turn it is. ===== */
(function w(){const G=window.__3;if(!G||!G.S||!G.V||!G.tiles||!G.tiles.length){setTimeout(w,700);return}try{
const V=G.V;
const K=window.__ink4=Object.assign({ink:0x2e170b,tileInk:0x4a2a15,base:.0052,portal:.0058,tile:.0046,board:.006,isl1:.0076,rock1:1.5,portal1:.0044,edge:.0021,edgeTile:.0019,heroOut:.0031,heroIn:.0015,rim:.024,glowW:.011,glowA:.21,heroNavy:0x0b1024},window.__ink4||{});
const VS='uniform float uW;varying vec2 vU;void main(){vU=uv;vec4 c=projectionMatrix*modelViewMatrix*vec4(position,1.0);vec3 n=normalize(normalMatrix*normal);vec2 o=(projectionMatrix*vec4(n,0.0)).xy;float l=length(o);if(l>1e-5)c.xy+=o/l*uW*c.w;gl_Position=c;}';
/* 2 Dec: hero outline + glow shells are pushed a little further from the camera, so on phones (less depth precision) they never show through
   thin parts of a hero (the huntress's cloak turned into a see-through green ghost) */
const VSH=VS.replace('gl_Position=c;','c.z+=0.00025*c.w;gl_Position=c;');
const heroSh=m=>{m.vertexShader=VSH;m.needsUpdate=true;return m};
const inkMat=(w,col)=>{const m=new V.ShaderMaterial({side:V.BackSide,uniforms:{uW:{value:w},uC:{value:new V.Color(col)}},vertexShader:VS,fragmentShader:'uniform vec3 uC;void main(){gl_FragColor=vec4(uC,1.0);}'});m.userData.__ct=1;return m};
/* 2 Dec: board 1 — thicker line on the rock underneath the board (below the water level of the island model) */
const VSY='uniform float uW;uniform float uK;varying vec2 vU;void main(){vU=uv;vec4 c=projectionMatrix*modelViewMatrix*vec4(position,1.0);vec3 n=normalize(normalMatrix*normal);vec2 o=(projectionMatrix*vec4(n,0.0)).xy;float l=length(o);float w=uW*mix(uK,1.0,smoothstep(0.0,0.18,position.y));if(l>1e-5)c.xy+=o/l*w*c.w;gl_Position=c;}';
const inkMatY=(w,col,k)=>{const m=new V.ShaderMaterial({side:V.BackSide,uniforms:{uW:{value:w},uK:{value:k},uC:{value:new V.Color(col)}},vertexShader:VSY,fragmentShader:'uniform vec3 uC;void main(){gl_FragColor=vec4(uC,1.0);}'});m.userData.__ct=1;return m};
const EC={};const edgeMat=(map,w)=>{const k=(map&&map.uuid)+'_'+w;if(EC[k])return EC[k];
 const m=new V.ShaderMaterial({side:V.BackSide,uniforms:{uW:{value:w},mp:{value:map},uT:{value:new V.Color(1.0,.80,.42)}},vertexShader:VS,
  fragmentShader:'uniform sampler2D mp;uniform vec3 uT;varying vec2 vU;void main(){vec3 c=texture2D(mp,vU).rgb;float L=dot(c,vec3(.3,.59,.11));vec3 s=mix(vec3(L),c,1.45);vec3 b=s*1.75+vec3(.05,.035,0.0);b=mix(b,uT,.28);gl_FragColor=vec4(min(b,vec3(1.0)),1.0);}'});
 m.userData.__ct=1;EC[k]=m;return m};
const mapOf=m=>m&&(m.map||(m.uniforms&&m.uniforms.mp&&m.uniforms.mp.value))||null;
function hull(mesh,mat,ro,hero){const h=new V.Mesh(mesh.geometry,mat);if(!hero)h.userData.__olc=1;/* hero hulls: no __olc flag — the old cel pass swaps every __olc material for its own ink */h.userData.__ink4=1;h.userData.__mine=1;h.raycast=()=>{};h.castShadow=h.receiveShadow=false;h.frustumCulled=mesh.frustumCulled;h.renderOrder=ro;mesh.add(h);return h}
/* 2 Dec (smoothness): the two outline shells are drawn from a lighter copy of the model (vertex clustering on a fine grid, ~8 cm cells
   in world size) — the model itself stays full detail; the shells only show as a thin line around it */
const LGC=new Map();
function lightGeo(mesh){const geo=mesh.geometry;if(window.__inkFull)return geo;const cell=window.__inkCell||.08;const key=geo.uuid+'|'+cell;if(LGC.has(key))return LGC.get(key);let out=geo;
 try{mesh.updateWorldMatrix(true,false);const sc=new V.Vector3();mesh.matrixWorld.decompose(new V.Vector3(),new V.Quaternion(),sc);
  const cx=cell/Math.abs(sc.x||1),cy=cell/Math.abs(sc.y||1),cz=cell/Math.abs(sc.z||1);
  const P=geo.attributes.position,N=geo.attributes.normal,U=geo.attributes.uv,n=P.count,ix=geo.index?geo.index.array:null,tc=ix?ix.length:n;
  const map=new Map(),rep=new Int32Array(n),acc=[];
  for(let i=0;i<n;i++){const k=Math.floor(P.getX(i)/cx)+','+Math.floor(P.getY(i)/cy)+','+Math.floor(P.getZ(i)/cz);let j=map.get(k);if(j===undefined){j=acc.length/9;map.set(k,j);acc.push(0,0,0,0,0,0,0,0,0)}rep[i]=j;const o=j*9;
   acc[o]+=P.getX(i);acc[o+1]+=P.getY(i);acc[o+2]+=P.getZ(i);acc[o+3]+=N.getX(i);acc[o+4]+=N.getY(i);acc[o+5]+=N.getZ(i);if(U){acc[o+6]+=U.getX(i);acc[o+7]+=U.getY(i)}acc[o+8]++}
  const m=acc.length/9;if(m<n*.85){const pos=new Float32Array(m*3),nor=new Float32Array(m*3),uv=new Float32Array(m*2);
   for(let j=0;j<m;j++){const o=j*9,c=acc[o+8];pos[j*3]=acc[o]/c;pos[j*3+1]=acc[o+1]/c;pos[j*3+2]=acc[o+2]/c;let x=acc[o+3],y=acc[o+4],z=acc[o+5];const l=Math.hypot(x,y,z)||1;nor[j*3]=x/l;nor[j*3+1]=y/l;nor[j*3+2]=z/l;uv[j*2]=acc[o+6]/c;uv[j*2+1]=acc[o+7]/c}
   const tri=[];for(let t=0;t<tc;t+=3){const a=rep[ix?ix[t]:t],b=rep[ix?ix[t+1]:t+1],c=rep[ix?ix[t+2]:t+2];if(a!==b&&b!==c&&a!==c)tri.push(a,b,c)}
   const g=new V.BufferGeometry();g.setAttribute('position',new V.BufferAttribute(pos,3));g.setAttribute('normal',new V.BufferAttribute(nor,3));if(U)g.setAttribute('uv',new V.BufferAttribute(uv,2));
   g.setIndex(m>65535?new V.BufferAttribute(new Uint32Array(tri),1):new V.BufferAttribute(new Uint16Array(tri),1));g.boundingBox=geo.boundingBox;g.boundingSphere=geo.boundingSphere;if(!g.boundingSphere)g.computeBoundingSphere();out=g}}catch(e){out=geo}
 LGC.set(key,out);return out}
window.__lightGeo=lightGeo;
/* one model: outline colour/width + inner bright edge */
function deco(mesh,kind){if(!mesh||!mesh.isMesh||mesh.userData.__ed4||!mesh.geometry||!mesh.geometry.attributes.normal||!mesh.geometry.attributes.uv)return;const map=mapOf(mesh.material);if(!map)return;mesh.userData.__ed4=1;
 const ro=mesh.renderOrder||0,f5=mesh.userData.__p5?(window.__p5ol!=null?window.__p5ol:.55):1/* 5 Dec (Pix): thinner outline on the Test board's new portal bases */,W=({base:K.base,portal:K.portal,tile:K.tile,board:K.board,isl1:K.isl1,portal1:K.portal1}[kind]||K.base)*f5,col=kind==='tile'||kind==='board'||kind==='isl1'?K.tileInk:K.ink;
 let ink=mesh.children.find(c=>c.userData.__olc&&!c.userData.__ink4);
 if(ink&&ink.material){if(ink.material.uniforms&&ink.material.uniforms.uC){/* shared outline materials: own copy so only this kind changes */ink.material=kind==='isl1'?inkMatY(W,col,K.rock1):inkMat(W,col)}}
 else ink=hull(mesh,kind==='isl1'?inkMatY(W,col,K.rock1):inkMat(W,col),ro-.2);
 if(ink.renderOrder>=ro)ink.renderOrder=ro-.2;const lg=lightGeo(mesh);ink.geometry=lg;
 const eh=hull(mesh,edgeMat(map,(kind==='tile'||kind==='board'||kind==='isl1'?K.edgeTile:K.edge)*f5),ink.renderOrder+.1);eh.geometry=lg}
function scanBoard(){const B2=(window.__boardStyleNow?window.__boardStyleNow()!=='1':false)||!!(window.__isl3&&(window.__isl3.getObjectByName('board2')||window.__isl3.getObjectByName('board3')||window.__isl3.getObjectByName('board4'))),PK=B2?'portal':'portal1';/* 2 Dec: board 1 portals thinner */
 /* bases (corner tiles 0 / 12) and the board-1 portals (6 / 18) */
 [0,6,12,18].forEach(i=>{const t=G.tiles[i];if(!t||!t.g)return;t.g.traverse(c=>{if(c.isMesh&&!c.userData.__olc&&c.geometry&&c.geometry.attributes.position.count>3000)deco(c,i%12===0?'base':PK)})});
 /* the new portal models + board 2 + the island */
 G.S.children.forEach(c=>{if(c.userData&&c.userData.__np4!=null&&c.isMesh)deco(c,PK)});
 const R=window.__isl3;if(R){const b1=!R.getObjectByName('board2')&&!R.getObjectByName('board3')&&!R.getObjectByName('board4');/* 2 Dec: board 1 middle island + floating rocks get a thicker line */R.traverse(c=>{if(c.isMesh&&!c.userData.__olc&&c.geometry&&c.geometry.attributes.position.count>20000)deco(c,b1?'isl1':'board')})}
 /* the 20 island tiles (board 1) */
 G.tiles.forEach((t,i)=>{if(i%6&&t&&t.cBlk){deco(t.cBlk,'tile');rim(t.cBlk)}})}
/* 2 Dec: a dark line along the top edge of each normal tile (follows the tile's real rim) */
const RIM=new Map();
function rimGeo(geo){if(RIM.has(geo))return RIM.get(geo);let g=null;try{const p=geo.attributes.position,N=96;let my=-1e9;for(let k=0;k<p.count;k++)my=Math.max(my,p.getY(k));
 const bb=new V.Box3().setFromBufferAttribute(p),cx=(bb.min.x+bb.max.x)/2,cz=(bb.min.z+bb.max.z)/2,band=(bb.max.y-bb.min.y)*.06;
 const best=new Array(N).fill(null);for(let k=0;k<p.count;k++){const y=p.getY(k);if(y<my-band)continue;const x=p.getX(k)-cx,z=p.getZ(k)-cz,r=Math.hypot(x,z),a=Math.floor((Math.atan2(z,x)+Math.PI)/(2*Math.PI)*N)%N;if(!best[a]||r>best[a].r)best[a]={r,y,x,z}}
 const pts=[];for(let a=0;a<N;a++){let b=best[a];if(!b){for(let d=1;d<N&&!b;d++)b=best[(a+d)%N]||best[(a-d+N)%N]}const t=(a+.5)/N*2*Math.PI-Math.PI;pts.push(new V.Vector3(cx+Math.cos(t)*b.r*1.015,b.y+band*.15,cz+Math.sin(t)*b.r*1.015))}
 /* smooth the loop */
 const sm=pts.map((q,i)=>{const s0=new V.Vector3();for(let d=-2;d<=2;d++)s0.add(pts[(i+d+N)%N]);return s0.multiplyScalar(.2)});
 g={curve:new V.CatmullRomCurve3(sm,true),h:bb.max.y-bb.min.y}}catch(e){console.warn('rim',e)}RIM.set(geo,g);return g}
const RIMM=new V.MeshBasicMaterial({color:K.ink,fog:false});RIMM.userData.__ct=1;
function rim(m){if(m.userData.__rim4||!m.geometry)return;const r=rimGeo(m.geometry);if(!r)return;m.userData.__rim4=1;
 m.updateMatrixWorld(true);const ws=new V.Vector3();m.getWorldScale(ws);const sc=(ws.x+ws.z)/2||1;
 const t=new V.Mesh(new V.TubeGeometry(r.curve,192,K.rim/sc,5,true),RIMM);t.userData.__olc=1;t.userData.__ink4=1;t.userData.__mine=1;t.raycast=()=>{};t.renderOrder=m.renderOrder+.05;m.add(t)}

/* ---------- heroes ---------- */
const HC={k:0xffc93a,v:0xff3d52,s:0x55f2ff,f:0xff8a26,i:0x9fdcff,h:0x8ff060};
const radT=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.55,'rgba(255,255,255,.55)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,128,128);const t=new V.CanvasTexture(c);return t})();
const ringT=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),g=x.createRadialGradient(64,64,22,64,64,64);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.45,'rgba(255,255,255,.9)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,128,128);return new V.CanvasTexture(c)})();
const FX=[{},{}];
function heroKind(i){try{return String(P[i].h||'k')[0]}catch(e){return 'k'}}
function boost(mat){if(!mat||mat.userData.__hb4)return mat;const m=mat.clone();m.userData=Object.assign({},mat.userData,{__hb4:1});const ob=mat.onBeforeCompile;
 m.onBeforeCompile=function(s,r){if(ob)ob.call(this,s,r);s.fragmentShader=s.fragmentShader.replace('#include <dithering_fragment>','#include <dithering_fragment>\n{float L4=dot(gl_FragColor.rgb,vec3(.299,.587,.114));gl_FragColor.rgb=min(mix(vec3(L4),gl_FragColor.rgb,1.2)*1.08,vec3(1.0));}')};
 const ck=mat.customProgramCacheKey?mat.customProgramCacheKey.bind(mat):null;m.customProgramCacheKey=()=>(ck?ck():'')+'hb4';return m}
function scanHeroes(){(G.H||[]).forEach((h,i)=>{if(!h)return;const k=heroKind(i);
 h.traverse(c=>{if(!c.isMesh||c.userData.__olc||c.userData.ol||c.userData.__ink4)return;const mt=c.material;if(!mt||Array.isArray(mt)||!mt.map||mt.transparent)return;if(!c.geometry.attributes.normal)return;
  if(c.userData.__hk4===k)return;c.userData.__hk4=k;
  if(!mt.userData.__hb4)c.material=boost(mt);
  /* outer navy: reuse the old outline mesh (switch it to the screen-space ink), inner hero colour on top of it */
  c.children.filter(x=>x.userData.ol||x.userData.__ink4).forEach(x=>{if(x.userData.__ink4){c.remove(x)}else x.visible=false});
  hull(c,heroSh(inkMat(K.heroOut,K.heroNavy)),-1.2,1);const inn=hull(c,heroSh(inkMat(K.heroIn,HC[k]||0xffd060)),-1.1,1);inn.userData.__in4=1;
  /* soft glow around the hero (2 Dec): two see-through bands in the hero's colour outside the outline */
  [[K.glowW,K.glowA*.45],[K.glowW*.62,K.glowA*.7]].forEach(([gw,ga],n)=>{const gm=new V.ShaderMaterial({side:V.BackSide,transparent:true,depthWrite:false,uniforms:{uW:{value:gw},uC:{value:new V.Color(HC[k]||0xffd060)},uA:{value:ga}},vertexShader:VSH,fragmentShader:'uniform vec3 uC;uniform float uA;void main(){gl_FragColor=vec4(mix(uC,vec3(1.0),.25),uA);}'});gm.userData.__ct=1;
   const gl=hull(c,gm,-1.4+n*.05,1);gl.userData.__gl4=1})});
 /* soft dark shadow + turn glow on the ground */
 const f=FX[i];if(!f.sh){const sm=new V.MeshBasicMaterial({map:radT,color:0x000000,transparent:true,opacity:.5,depthWrite:false,fog:false});sm.userData.__ct=1;
  const geo=new V.PlaneGeometry(1,1);geo.rotateX(-Math.PI/2);f.sh=new V.Mesh(geo,sm);f.sh.renderOrder=3;f.sh.userData.__mine=1;f.sh.raycast=()=>{};G.S.add(f.sh);
  const gm=new V.MeshBasicMaterial({map:ringT,color:HC[k]||0xffd060,transparent:true,opacity:0,blending:V.AdditiveBlending,depthWrite:false,fog:false});gm.userData.__ct=1;
  f.gl=new V.Mesh(geo,gm);f.gl.renderOrder=4;f.gl.userData.__mine=1;f.gl.raycast=()=>{};G.S.add(f.gl)}
 f.gl.material.color.setHex(HC[k]||0xffd060)})}
function feet(i){const h=G.H&&G.H[i];if(!h)return null;const p=new V.Vector3();h.getWorldPosition(p);return p}
let T0=performance.now();
(function loop(){requestAnimationFrame(loop);try{/* 2 Dec: near plane .1 -> .6 = 6x finer depth on phones (thin parts of models were showing their outline shells through) */if(G.cam&&G.cam.near<.6){G.cam.near=.6;G.cam.updateProjectionMatrix()}}catch(e){}try{if(window.__covered&&window.__covered())return;const t=(performance.now()-T0)/1000;
 [0,1].forEach(i=>{const f=FX[i];if(!f.sh)return;const h=G.H&&G.H[i],p=feet(i),on=!!(h&&p&&h.visible!==false&&typeof P!=='undefined'&&P&&P[i]&&!P[i].dead);
  f.sh.visible=on;f.gl.visible=on;if(!on)return;const y=p.y+.035;f.sh.position.set(p.x,y,p.z);f.sh.scale.setScalar(1.25);f.gl.position.set(p.x,y+.004,p.z);
  const act=typeof cur!=='undefined'&&cur===i&&!(typeof over!=='undefined'&&over);const a=act?.30+.12*Math.sin(t*3.2):0;f.gl.material.opacity+= (a-f.gl.material.opacity)*.12;f.gl.scale.setScalar(1.7+.08*Math.sin(t*3.2))})}catch(e){}})();
setInterval(()=>{try{if(window.__covered&&window.__covered())return;scanBoard();scanHeroes()}catch(e){console.warn('ink4',e)}},1200);
}catch(e){console.warn('v4 ink',e)}})();
/* 3 Dec: skins on the board — Champion heroes 10% bigger with 10% more glow, Legendary 20% bigger with 20% more glow (all boards) */
window.__skF=i=>{try{const n=typeof P!=='undefined'&&P&&P[i]&&P[i].skn;return n===2?1.2:n===1?1.1:1}catch(e){return 1}};
setInterval(()=>{try{const G=window.__3;if(!G||!G.H)return;G.H.forEach((h,i)=>{if(!h)return;const f=window.__skF(i);h.traverse(c=>{if(!c.userData.__gl4||!c.material||!c.material.uniforms)return;const u=c.material.uniforms,d=c.userData;
 if(d.__gw0==null){d.__gw0=u.uW.value;d.__ga0=u.uA.value}u.uW.value=d.__gw0*f;u.uA.value=Math.min(1,d.__ga0*f)})})}catch(e){}},400);
