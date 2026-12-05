/* 5 Dec 03:23: both boards use the new models; __B2 is set again later by 49_settings (which waits for the menu), so it is defined here first */window.__B2=window.__B2||(()=>true);
/* ===== v4 (2 Dec): Pix's 7 new base models (both boards). One file per base (m/nb4_<base>.js), loaded only for the bases in play
   (the two players' bases) plus your own base a few seconds after start. Shown with their painted texture as-is.
   Replaces window.__BG[base] / __BGM[base]; the board rebuilds the base tile when the new model is in. ===== */
(function(){try{
window.__WBk=.115;/* 2 Dec: base pad sits just outside the two neighbour tiles (pad edge meets the tile edge) */
const KEYS=['forest','mine','fire','ice','castle','electric','market'],ask={},done={};
/* v5 (4 Dec): to fit the artifact, each model is split into its geometry (m/nb4_<base>.js, small) and its colour texture (m/nb4_<base>.jpg, loaded as an image).
   window.__texJ(url) makes a texture set up like the glTF loader's (flipY false, repeat, mipmaps, anisotropy 8). */
/* 4 Dec: cb(t) runs only once the picture is in, so a model is never shown black while its texture downloads (Pix saw black islands on Board 2); a failed download is retried */
window.__texJ=(u,cb,n)=>{n=n||0;const t=new THREE.TextureLoader().load(u,()=>{if(cb)cb(t)},undefined,()=>{if(n<8)setTimeout(()=>window.__texJ(u,cb,n+1),1500*(n+1))});t.flipY=false;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.encoding=THREE.LinearEncoding;t.anisotropy=8;return t};
function want(k){if(!k||KEYS.indexOf(k)<0||ask[k])return;/* Board 2 uses the new square-platform bases (20c) */if(window.__B2&&window.__B2()&&window.__SQF4!==0)return;ask[k]=1;const s=document.createElement('script');s.src='m/nb4_'+k+'.js?v=3';s.onload=()=>{const d=window.__NB4G&&window.__NB4G[k];if(!d)return;window.__NB4=window.__NB4||{};window.__NB4[k]={m:d.m,b:d.g,tex:'m/nb4_'+k+'.jpg?v=1'};parse(k)};s.onerror=()=>{ask[k]=0};document.head.appendChild(s)}
function parse(k){const L=window.THREE&&THREE.GLTFLoader,d=window.__NB4&&window.__NB4[k];if(!d||done[k])return;if(!L||!window.__BG){setTimeout(()=>parse(k),400);return}
 try{const s=atob(d.b),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);d.b=null;
  new L().parse(u.buffer,'',g=>{let m=null;g.scene.traverse(c=>{if(c.isMesh&&!m)m=c});if(!m)return;m.geometry.computeVertexNormals();m.geometry.computeBoundingBox();window.__texJ(d.tex,mp=>{
   window.__BGM=window.__BGM||{};window.__BGM[k]=d.m;window.__BG[k]={geo:m.geometry,map:mp,v4:1};done[k]=1})},e=>console.warn('nb4',k,e))}catch(e){console.warn('nb4',k,e)}}
window.__nb4=()=>Object.keys(done);
/* 2 Dec: the player's own base (top-left corner, tile 0) is 20% bigger; its pad moves out a little so it still just meets the neighbour tiles */
window.__WBk0=.277;
/* 3 Dec: on Board 3 the enemy base (bottom-right corner, tile 12) is also 20% bigger */
setInterval(()=>{try{if(window.__sqOn&&window.__sqOn())return;/* v5: Board 1 bases place themselves (20c) */const G=window.__3;if(!G||!G.tiles)return;const V=G.V,b3=window.__boardStyleNow&&window.__boardStyleNow()==='3';
 /* 3 Dec: the castle model is bigger than the other bases: as the enemy base (tile 12) it is 20% smaller */
 const t12=G.tiles[12],f12=(b3?1.2:1)*(t12&&t12.__nbk==='castle'?.8:1);window.__WBk12=t12&&t12.__nbB&&t12.__nbB.sq?(window.__sqHk?window.__sqHk(t12):0):f12===1?null:.115+(f12-1)*(.277-.115)/.2;
 [0,12].forEach(i=>{const o=G.tiles[i];if(!o||!o.g)return;let m=null;o.g.traverse(c=>{if(c.userData.__nb)m=c});if(!m)return;const Mt=window.__BGM&&window.__BGM[o.__nbk];const B=window.__BG&&window.__BG[o.__nbk];if(!Mt||!B||!B.v4||B.sq)return;/* 4 Dec: square bases (20c) place themselves */
  const f=i===0?1.2:f12;if(m.userData.__big4===f)return;
  if(m.userData.__p0){m.position.copy(m.userData.__p0);m.scale.copy(m.userData.__s0)}else{m.userData.__p0=m.position.clone();m.userData.__s0=m.scale.clone()}m.userData.__big4=f;if(f===1)return;
  m.updateMatrix();const pl=new V.Vector3(Mt.px,Mt.plat,Mt.pz).applyMatrix4(m.matrix),w0=G.W(i),wb=G.WB(i),tl=new V.Vector3(wb.x-w0.x,pl.y,wb.z-w0.z);
  m.scale.multiplyScalar(f);m.position.sub(pl).multiplyScalar(f).add(pl);m.position.add(tl.sub(pl))})}catch(e){}},300);
setInterval(()=>{try{if(typeof P!=='undefined'&&P&&P[0])[0,1].forEach(i=>{try{want(P[i].bt)}catch(e){}})}catch(e){}},500);
setTimeout(()=>{try{want(SV.base)}catch(e){}},5000);
}catch(e){console.warn('v4 nb4',e)}})();
/* 2 Dec: Board 2 (the whole-board model) — the bases never draw over the normal tiles next to them: inside those tiles' circles the base is left out */
(function(){setInterval(()=>{try{const G=window.__3;if(!G||!G.W||!window.__BG)return;const on=window.__boardStyleNow&&window.__boardStyleNow()!=='1'?1:0;
 const ids=[1,23,11,13],a=G.W(1),b=G.W(2),r=Math.hypot(a.x-b.x,a.z-b.z)*.48;
 Object.values(window.__BG).forEach(B=>{const m=B&&B.mat;if(!m||!m.uniforms||!m.uniforms.uT)return;m.uniforms.uOn.value=on;ids.forEach((i,k)=>{const w=G.W(i);m.uniforms.uT.value[k].set(w.x,w.z,r)})})}catch(e){}},300)})();
/* 2 Dec: whole-board models (Board 1 / Board 3) — the board wins where it overlaps a base: the bases are drawn just before the board
   (the board then clears depth like before), so the board's own depth hides the parts of the base that are behind it */
(function(){setInterval(()=>{try{const G=window.__3;if(!G||!G.tiles)return;const on=window.__boardStyleNow&&window.__boardStyleNow()!=='1';
 [0,12].forEach(i=>{const o=G.tiles[i]&&G.tiles[i].g;if(!o||!o.traverse)return;o.traverse(m=>{if(!m.isMesh)return;const u=m.userData;if(u.__ro0==null)u.__ro0=m.renderOrder;
  const isBase=u.__ed4||(m.parent&&m.parent.userData&&m.parent.userData.__ed4);if(!isBase)return;m.renderOrder=on?-4.6+(u.__ro0-(m.parent&&m.parent.userData.__ed4?(m.parent.userData.__ro0||0):u.__ro0))*.5:u.__ro0})})}catch(e){}},500)})();
