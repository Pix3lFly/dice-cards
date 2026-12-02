/* ===== v4 (2 Dec): Pix's 7 new base models (both boards). One file per base (m/nb4_<base>.js), loaded only for the bases in play
   (the two players' bases) plus your own base a few seconds after start. Shown with their painted texture as-is.
   Replaces window.__BG[base] / __BGM[base]; the board rebuilds the base tile when the new model is in. ===== */
(function(){try{
window.__WBk=.115;/* 2 Dec: base pad sits just outside the two neighbour tiles (pad edge meets the tile edge) */
const KEYS=['forest','mine','fire','ice','castle','electric','market'],ask={},done={};
function want(k){if(!k||KEYS.indexOf(k)<0||ask[k])return;ask[k]=1;const s=document.createElement('script');s.src='m/nb4_'+k+'.js?v=2';s.onload=()=>parse(k);s.onerror=()=>{ask[k]=0};document.head.appendChild(s)}
function parse(k){const L=window.THREE&&THREE.GLTFLoader,d=window.__NB4&&window.__NB4[k];if(!d||done[k])return;if(!L||!window.__BG){setTimeout(()=>parse(k),400);return}
 try{const s=atob(d.b),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);d.b=null;
  new L().parse(u.buffer,'',g=>{let m=null;g.scene.traverse(c=>{if(c.isMesh&&!m)m=c});if(!m)return;m.geometry.computeVertexNormals();m.geometry.computeBoundingBox();const mp=m.material.map;
   if(mp){mp.encoding=THREE.LinearEncoding;mp.anisotropy=8;mp.needsUpdate=true}
   window.__BGM=window.__BGM||{};window.__BGM[k]=d.m;window.__BG[k]={geo:m.geometry,map:mp,v4:1};done[k]=1},e=>console.warn('nb4',k,e))}catch(e){console.warn('nb4',k,e)}}
window.__nb4=()=>Object.keys(done);
setInterval(()=>{try{if(typeof P!=='undefined'&&P&&P[0])[0,1].forEach(i=>{try{want(P[i].bt)}catch(e){}})}catch(e){}},500);
setTimeout(()=>{try{want(SV.base)}catch(e){}},5000);
}catch(e){console.warn('v4 nb4',e)}})();
