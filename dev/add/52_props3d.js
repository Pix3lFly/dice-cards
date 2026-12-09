/* ===== v4 (2 Dec): Pix's 3D tile props (both boards) — replace the flat sprites on the tiles:
   sword (atk), potion (heal), gold, chest (free), trap, shop, spell book (book), slime / boar / dragon (monster levels 1-3).
   m/pr4_<key>.js each hold one model (≈40k triangles, 2048 texture, painted colours). The sprites stay until a model is in,
   and come back if a model is missing (easy to revert: window.__pr4off=1 or remove this file).
   Shops turn to face the middle island; everything else faces the camera. The monster duel on the island uses the same model. ===== */
(function(){try{
const KEYS=[]/* 9 Dec 17:44 (Pix): "use the old shop and sword sprite models" — sword and shop back to sprites on both boards (was ['atk','shop']) */,/* 2 Dec: potion, trap, chest, gold, monsters, spell book reverted to sprites */ask={},MD={};
const H={atk:1.38,heal:.78,gold:.78,free:.8,trap:.5,shop:1.09,book:.66,mon1:.82,mon2:1.0,mon3:1.18},WMAX={atk:1.25,heal:.95,gold:1.0,free:1.0,trap:1.05,shop:1.44,book:1.05,mon1:1.0,mon2:1.15,mon3:1.3};
function want(k){if(ask[k])return;ask[k]=1;const s=document.createElement('script');s.src='m/pr4_'+k+'.js?v='+(k==='shop'?2:1);s.onload=()=>parse(k);s.onerror=()=>{ask[k]=0};document.head.appendChild(s)}
function parse(k){const L=window.THREE&&THREE.GLTFLoader,G=window.__3,d=window.__PR4&&window.__PR4[k];if(!d)return;if(!L||!G||!G.V){setTimeout(()=>parse(k),500);return}
 try{const s=atob(d),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);window.__PR4[k]=null;
  new L().parse(u.buffer,'',g=>{const V=G.V;let m=null;g.scene.traverse(c=>{if(c.isMesh&&!m)m=c});if(!m)return;const geo=m.geometry;geo.computeVertexNormals();geo.computeBoundingBox();
   const bb=geo.boundingBox,sz=new V.Vector3();bb.getSize(sz);const cx=(bb.min.x+bb.max.x)/2,cz=(bb.min.z+bb.max.z)/2;geo.translate(-cx,-bb.min.y,-cz);
   const mp=m.material.map;if(mp){mp.encoding=V.LinearEncoding;mp.anisotropy=8;mp.needsUpdate=true}
   const mat=new V.MeshBasicMaterial({map:mp,toneMapped:false});mat.userData.__ct=1;mat.userData.__pcel=1;
   const ink=new V.ShaderMaterial({side:V.BackSide,uniforms:{uW:{value:k==='shop'?(window.__pr4Ws||.0078):(window.__pr4W||.0052)}/* 3 Dec v5: shop outline ×1.5 *//* 3 Dec: thicker outline (was .0034) */,uC:{value:new V.Color(k==='shop'?(window.__inkCs||0x1c0d05):(window.__inkC||0x2e170b))}},
    vertexShader:'uniform float uW;void main(){vec4 c=projectionMatrix*modelViewMatrix*vec4(position,1.0);vec3 n=normalize(normalMatrix*normal);vec2 o=(projectionMatrix*vec4(n,0.0)).xy;float l=length(o);if(l>1e-5)c.xy+=o/l*uW*c.w;c.z+=0.00025*c.w;gl_Position=c;}',
    fragmentShader:'uniform vec3 uC;void main(){gl_FragColor=vec4(uC,1.0);}'});ink.userData.__ct=1;
   const s=Math.min(H[k]/sz.y,WMAX[k]/Math.max(sz.x,sz.z));MD[k]={geo,mat,ink,s}},e=>console.warn('pr4',k,e))}catch(e){console.warn('pr4',k,e)}}
function make(k){const G=window.__3,V=G.V,D=MD[k];const g=new V.Group(),m=new V.Mesh(D.geo,D.mat);m.scale.setScalar(D.s);m.userData.__mine=1;m.userData.__wd=1;m.userData.__pr4=1;
 const h=new V.Mesh((()=>{if(!D.lg){try{const f={geometry:D.geo,updateWorldMatrix(){},matrixWorld:new V.Matrix4().makeScale(D.s,D.s,D.s)};D.lg=window.__lightGeo?window.__lightGeo(f):D.geo}catch(e){D.lg=D.geo}}return D.lg})(),D.ink);/* 2 Dec: lighter outline shell */h.userData.__mine=1;h.userData.__olc4=1;h.raycast=()=>{};m.add(h);g.add(m);g.userData.__mine=1;g.userData.__wd=1;g.userData.__pr4=1;return g}
window.__pr4=()=>Object.keys(MD);
setInterval(()=>{try{if(window.__pr4off)return;const G=window.__3;if(!G||!G.tiles||!G.V)return;if(window.__covered&&window.__covered())return;const V=G.V;
 KEYS.forEach(want);
 G.tiles.forEach((o,i)=>{if(!o||!o.g)return;const sp=o.__spr,K=sp&&sp.parent===o.g?o.__sprK:null,k=K?(String(K).indexOf('shop')===0?'shop':K):null;
  if(o.__p4&&(o.__p4K!==k||o.__p4.parent!==o.g||!k)){if(o.__p4.parent)o.__p4.parent.remove(o.__p4);o.__p4=null;o.__p4K=null}
  if(!k||!MD[k]){if(sp&&!sp.visible&&sp.userData.__p4h){sp.visible=true;sp.userData.__p4h=0}return}
  if(!o.__p4){const g=make(k);g.position.set(0,.62,0);o.g.add(g);o.__p4=g;o.__p4K=k}
  if(sp.visible){sp.visible=false;sp.userData.__p4h=1}
  /* direction: shops face the middle island; the rest face the camera — undo the tile's own spin */
  const g=o.__p4;o.g.updateMatrixWorld(true);const pq=new V.Quaternion();o.g.getWorldQuaternion(pq);let yaw=0;
  if(k==='shop'&&!(window.__shopCam&&G.cam)){const w=G.W(i);yaw=Math.atan2(-w.x,-w.z)}else if(k==='shop'){const w=G.W(i),c=G.cam.position;yaw=Math.atan2(c.x-w.x,c.z-w.z)}/* v5: __shopCam=1 → shops face the camera (test option) */else if(G.cam){const w=G.W(i),c=G.cam.position;yaw=Math.atan2(c.x-w.x,c.z-w.z)*.35}
  const want4=new V.Quaternion().setFromAxisAngle(new V.Vector3(0,1,0),yaw);g.quaternion.copy(pq.invert().multiply(want4))});
 /* monster duel on the island: the same 3D monster */
 if(MD.mon1&&MD.mon2&&MD.mon3&&window.__rigMon!==rig)window.__rigMon=rig}catch(e){}},300);
function rig(L){const k='mon'+L;if(!MD[k])return null;const G=window.__3,V=G.V,g=new V.Group(),m=make(k);m.scale.setScalar(1.18);g.add(m);return g}
}catch(e){console.warn('v4 props3d',e)}})();
