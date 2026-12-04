/* ===== v5 (3 Dec): Board 1 only — 2×2-tile bases (m/nb4sq_<base>.js, built by dev/tools/padgrow.py: model kept whole, stretched to 2×2, round platform grown to 1 tile).
   The round platform (exactly one Board 1 tile) sits in the corner facing the board, centred on the corner spot.
   Other boards keep the old bases. window.__SQB=0 turns it off. ===== */
(function(){try{
const KEYS=['forest','mine','fire','ice','castle','electric','market'],ask={},SQ={},OLD={};
const TILE=1.24*1.38;/* Board 1 tile: 1.24 grid steps across (gold ring to gold ring), ×1.38 world units per step */
const on=()=>window.__SQB!==0&&window.__boardStyleNow&&window.__boardStyleNow()==='2';
window.__sqOn=on;
/* 4 Dec: hero spot on a square base: the forest is moved out from the board by __sqOut, so its hero follows (WB offset .12 per axis = k .277) */
window.__sqHk=t=>t&&t.__nbk==='forest'?(window.__sqOut!=null?window.__sqOut:.17)*.7071*.277/.12:0;
const onF4=()=>window.__SQF4!==0&&window.__boardStyleNow&&window.__boardStyleNow()==='4';
function want(k){if(!k||KEYS.indexOf(k)<0||ask[k])return;ask[k]=1;const s=document.createElement('script');s.src='m/nb4sq_'+k+'.js?v='+(k==='forest'?4:1);s.onload=()=>parse(k);s.onerror=()=>{ask[k]=0};document.head.appendChild(s)}
function parse(k){const L=window.THREE&&THREE.GLTFLoader,d=window.__NB4SQ&&window.__NB4SQ[k];if(!d||SQ[k])return;if(!L){setTimeout(()=>parse(k),400);return}
 try{const s=atob(d.b),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);d.b=null;
  new L().parse(u.buffer,'',g=>{let m=null;g.scene.traverse(c=>{if(c.isMesh&&!m)m=c});if(!m)return;m.geometry.computeVertexNormals();m.geometry.computeBoundingBox();const mp=m.material.map;
   if(mp){mp.encoding=THREE.LinearEncoding;mp.anisotropy=8;mp.needsUpdate=true}SQ[k]={B:{geo:m.geometry,map:mp,v4:1,sq:1},M:d.m}},e=>console.warn('sqb',k,e))}catch(e){console.warn('sqb',k,e)}}
let was=null;
/* v5 (3 Dec): base outlines (all boards) use the full model, not the lighter outline copy: the lighter copy poked through low floors
   as dark patches (ice floor, castle courtyard) */
setInterval(()=>{try{const G=window.__3;if(!G||!G.tiles)return;[0,12].forEach(i=>{const t=G.tiles[i];if(!t||!t.g)return;t.g.traverse(m=>{if(!m.userData.__nb||!m.geometry)return;m.children.forEach(h=>{if(h.userData.__ink4&&h.geometry!==m.geometry)h.geometry=m.geometry})})})}catch(e){}},400);
setInterval(()=>{try{const o=on(),d4=onF4();const use=k=>o||(d4&&k==='forest');
 if((o||d4)&&typeof P!=='undefined'&&P&&P[0])[0,1].forEach(i=>{try{const k=P[i].bt;if(use(k))want(k)}catch(e){}});
 if(!window.__BG)return;window.__BGM=window.__BGM||{};
 /* swap the base models in or out (the board rebuilds a base tile when its model changes) */
 KEYS.forEach(k=>{const S=SQ[k];if(!S)return;const cur=window.__BG[k];
  if(use(k)){if(cur!==S.B){if(cur&&!cur.sq)OLD[k]={B:cur,M:window.__BGM[k]};window.__BG[k]=S.B;window.__BGM[k]=S.M}}
  else if(cur===S.B){if(OLD[k]){window.__BG[k]=OLD[k].B;window.__BGM[k]=OLD[k].M}else{delete window.__BG[k]}}});
 /* the hero stands on the platform centre = the corner spot itself */
 const G=window.__3;
 if(o){window.__WBk0=window.__sqHk(G&&G.tiles&&G.tiles[0]);window.__WBk12=window.__sqHk(G&&G.tiles&&G.tiles[12])}else if(d4&&G&&G.tiles){/* 4 Dec: Default board, Pix's new forest only (window.__SQF4=0 turns it off); 20b leaves square bases alone */
  const sq0=G.tiles[0]&&G.tiles[0].__nbB&&G.tiles[0].__nbB.sq;window.__WBk0=sq0?window.__sqHk(G.tiles[0]):.277}else if(was){window.__WBk0=.277;window.__WBk12=null}was=o||d4;
 if(!(o||d4))return;if(!G||!G.tiles)return;
 [0,12].forEach(i=>{const t=G.tiles[i];if(!t||!t.g)return;let m=null;t.g.traverse(c=>{if(c.userData.__nb)m=c});if(!m)return;const B=t.__nbB,Mt=window.__BGM[t.__nbk];if(!B||!B.sq||!Mt)return;
  /* 4 Dec: Pix's new forest has a square platform: it is one tile step across (1 grid × 1.38), so it sits in the corner like a normal tile */const k=t.__nbk==='forest'?1.38*(window.__sqF||1):TILE,r=i===0?0:Math.PI;if(m.userData.__sqk===k&&m.rotation.y===r&&m.userData.__sqUp===(t.__nbk==='forest'?(window.__sqLift!=null?window.__sqLift:.07)+(window.__sqOut!=null?window.__sqOut:.17)*7:0))return;
  /* platform centre (local .5, plat, .5) lands at the tile spot, platform top at .06 like the other bases */
  const c=Math.cos(r),s=Math.sin(r),lx=.5*k,lz=.5*k;
  m.scale.set(k,k,k);m.rotation.set(0,r,0);/* 4 Dec: Pix's forest is lifted a little so the board's tiles next to it don't hide the edge of its platform (window.__sqLift) */const up=t.__nbk==='forest'?(window.__sqLift!=null?window.__sqLift:.07):0;const ou=t.__nbk==='forest'?(window.__sqOut!=null?window.__sqOut:.17):0,od=i===0?-1:1;/* and moved out from the board along the diagonal (window.__sqOut) */m.position.set(-(lx*c+lz*s)+od*ou*.7071,.06+up-Mt.plat*k,-(-lx*s+lz*c)+od*ou*.7071);m.userData.__sqk=k;m.userData.__sqUp=up+ou*7;m.userData.__big4=1})}catch(e){}},300);
}catch(e){console.warn('v5 sqb',e)}})();
