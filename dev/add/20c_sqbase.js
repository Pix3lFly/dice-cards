/* ===== v5 (3 Dec): Board 1 (and since 4 Dec the Default board's new bases) — 2×2-tile bases (m/nb4sq_<base>.js, built by dev/tools/padgrow.py: model kept whole, stretched to 2×2, round platform grown to 1 tile).
   The round platform (exactly one Board 1 tile) sits in the corner facing the board, centred on the corner spot.
   Other boards keep the old bases. window.__SQB=0 turns it off. ===== */
(function(){try{
const KEYS=['forest','mine','fire','ice','castle','electric','market'],ask={},SQ={},SQ5={},OLD={};
const TILE=1.24*1.38;/* Board 1 tile: 1.24 grid steps across (gold ring to gold ring), ×1.38 world units per step */
const on=()=>window.__SQB!==0&&window.__boardStyleNow&&window.__boardStyleNow()==='2';
window.__sqOn=on;
/* 4 Dec: Default board uses Pix's new square-platform bases (m/nb5_<base>.js; the forest is m/nb4sq_forest.js). window.__SQF4=0 turns them off. */
/* 4 Dec 13:05: Pix moved these to a new Board 2 (Settings value '5', drawn as the Default board) and the Default board went back to its old bases */
const onF4=()=>window.__SQF4!==0&&window.__boardStyleNow&&window.__boardStyleNow()==='4'&&!!(window.__B2&&window.__B2());
/* the new models (forest, and every nb5 base) have a platform of exactly one grid step, and are nudged out/up so the board's tiles don't hide its edge */
const nudged=t=>!!(t&&t.__nbB&&t.__nbB.sq&&(t.__nbk==='forest'||t.__nbB.n5));
const OUT=()=>window.__sqOut!=null?window.__sqOut:.17,LIFT=()=>window.__sqLift!=null?window.__sqLift:.07,LIFT0=()=>window.__sqLift0!=null?window.__sqLift0:.04;
/* hero spot on a nudged base follows the platform (WB offset .12 per axis = k .277) */
window.__sqHk=t=>nudged(t)?OUT()*.7071*.277/.12:0;
/* hero height on a lifted base (the base sits in a holder scaled 1.05) */
window.__hyB=i=>{try{if((i===6||i===18)&&onF4())return (window.__p5lift!=null?window.__p5lift:.25)+(i===18?(window.__p5lift18!=null?window.__p5lift18:.03):0);/* heroes on Board 2's raised portal bases rise with them */if(i!==0&&i!==12)return 0;const G=window.__3,t=G&&G.tiles&&G.tiles[i];if(!nudged(t)||!(on()||onF4()))return 0;return (LIFT()+(onF4()&&i===0?LIFT0():0))*1.05}catch(e){return 0}};
/* the nb5 models are split: geometry m/nb5_<base>.js (data in it), colour texture m/nb5_<base>.jpg (loaded as an image, window.__texJ from 20b) */
function load(k,n5){const id=(n5?'nb5_':'nb4sq_')+k;if(ask[id])return;ask[id]=1;const s=document.createElement('script');s.src='m/'+id+'.js?v='+(n5?3:k==='forest'?6:1);
 s.onload=()=>{if(n5){const d=window.__NB5G&&window.__NB5G[k];if(!d)return;window.__NB5=window.__NB5||{};window.__NB5[k]={m:d.m,b:d.g,tex:'m/'+id+'.jpg?v=1'}}parse(k,n5)};s.onerror=()=>{ask[id]=0};document.head.appendChild(s)}
function want(k,d4){if(!k||KEYS.indexOf(k)<0)return;load(k,d4&&k!=='forest')}
function parse(k,n5){const L=window.THREE&&THREE.GLTFLoader,src=n5?window.__NB5:window.__NB4SQ,d=src&&src[k],DST=n5?SQ5:SQ;if(!d||DST[k])return;if(!L){setTimeout(()=>parse(k,n5),400);return}
 try{const s=atob(d.b),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);const tex=d.tex;d.b=null;
  new L().parse(u.buffer,'',g=>{let m=null;g.scene.traverse(c=>{if(c.isMesh&&!m)m=c});if(!m)return;m.geometry.computeVertexNormals();m.geometry.computeBoundingBox();const fin=mp=>{DST[k]={B:{geo:m.geometry,map:mp,v4:1,sq:1,n5:n5?1:0},M:d.m}};
   if(tex)window.__texJ(tex,fin);else{const mp=m.material.map;if(mp){mp.encoding=THREE.LinearEncoding;mp.anisotropy=8;mp.needsUpdate=true}fin(mp)}},e=>console.warn('sqb',k,e))}catch(e){console.warn('sqb',k,e)}}
let was=null;
/* v5 (3 Dec): base outlines (all boards) use the full model, not the lighter outline copy: the lighter copy poked through low floors
   as dark patches (ice floor, castle courtyard) */
setInterval(()=>{try{const G=window.__3;if(!G||!G.tiles)return;[0,12].forEach(i=>{const t=G.tiles[i];if(!t||!t.g)return;t.g.traverse(m=>{if(!m.userData.__nb||!m.geometry)return;m.children.forEach(h=>{if(h.userData.__ink4&&h.geometry!==m.geometry)h.geometry=m.geometry})})})}catch(e){}},400);
/* 4 Dec: Board 2's camera is further out so the whole board with its big islands fits (window.__b2Zoom; the fit code multiplies by __fitK) */let fk=0;
setInterval(()=>{try{const o=on(),d4=onF4();{/* 4 Dec: the Default board is a little further out too (window.__defZoom), much less than Board 2; Board 1 keeps 1.1 */const bs=window.__boardStyleNow&&window.__boardStyleNow(),z=1.1*(d4?(window.__b2Zoom||1.22):bs==='4'?(window.__defZoom||1.06):1);if(window.__fitK!==z){window.__fitK=z;fk=1}}const want2=k=>o?SQ[k]:d4?(k==='forest'?SQ.forest:SQ5[k]):null;
 if((o||d4)&&typeof P!=='undefined'&&P&&P[0])[0,1].forEach(i=>{try{want(P[i].bt,d4)}catch(e){}});
 if(!window.__BG)return;window.__BGM=window.__BGM||{};
 /* swap the base models in or out (the board rebuilds a base tile when its model changes) */
 KEYS.forEach(k=>{const D=want2(k),cur=window.__BG[k];
  if(D){if(cur!==D.B){if(cur&&!cur.sq)OLD[k]={B:cur,M:window.__BGM[k]};window.__BG[k]=D.B;window.__BGM[k]=D.M}}
  else if(cur&&cur.sq){if(OLD[k]){window.__BG[k]=OLD[k].B;window.__BGM[k]=OLD[k].M}else{delete window.__BG[k]}}});
 /* the hero stands on the platform centre */
 const G=window.__3;
 if(o){window.__WBk0=window.__sqHk(G&&G.tiles&&G.tiles[0]);window.__WBk12=window.__sqHk(G&&G.tiles&&G.tiles[12])}
 else if(d4&&G&&G.tiles){const t0=G.tiles[0];window.__WBk0=t0&&t0.__nbB&&t0.__nbB.sq?window.__sqHk(t0):.277}/* 20b sets __WBk12 on the Default board */
 else if(was){window.__WBk0=.277;window.__WBk12=null}was=o||d4;
 if(!(o||d4))return;if(!G||!G.tiles)return;
 [0,12].forEach(i=>{const t=G.tiles[i];if(!t||!t.g)return;let m=null;t.g.traverse(c=>{if(c.userData.__nb)m=c});if(!m)return;const B=t.__nbB,Mt=window.__BGM[t.__nbk];if(!B||!B.sq||!Mt)return;
  const nd=nudged(t),k=nd?1.38*(window.__sqF||1):TILE,r=i===0?0:Math.PI;
  /* 4 Dec: lifted (window.__sqLift) and moved out along the diagonal (window.__sqOut); on the Default board the player's base (tile 0) is lifted a little more (window.__sqLift0) */
  const up=nd?LIFT()+(d4&&i===0?LIFT0():0):0,ou=nd?OUT():0,od=i===0?-1:1,key=k+'|'+r+'|'+up+'|'+ou;if(m.userData.__sqKey===key)return;
  /* platform centre (local .5, plat, .5) lands at the tile spot, platform top at .06 like the other bases */
  const c=Math.cos(r),s=Math.sin(r),lx=.5*k,lz=.5*k;
  m.scale.set(k,k,k);m.rotation.set(0,r,0);m.position.set(-(lx*c+lz*s)+od*ou*.7071,.06+up-Mt.plat*k,-(-lx*s+lz*c)+od*ou*.7071);m.userData.__sqKey=key;m.userData.__big4=1})}catch(e){}},300);
}catch(e){console.warn('v5 sqb',e)}})();
