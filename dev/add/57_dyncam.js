/* ===== v5 (4 Dec): Board 2 only — a light dynamic camera (Pix: "sometimes slightly move in or zoom on an action when it will look cool,
   without zooming too much or making it distracting… don't overuse it").
   The normal camera angle is untouched. For a moment the camera eases in (zoom × .88–.9) and leans towards the action, then eases back:
   - a hero attacks the other hero (towards the two of them);
   - a hero teleports through a portal (towards where they come out).
   At most once every 7 s, never while another camera move holds the camera (monster duel, tutorial), and window.__dynCam=0 turns it off. ===== */
(function(){try{const G3=window.__3;if(!G3)return;const V=G3.V;let last=0,mine=null,tm=0;
const ok=()=>window.__dynCam!==0&&window.__B2&&window.__B2()&&typeof P!=='undefined'&&P&&!over&&!window.__camHold&&!window.__lookT&&performance.now()-last>7000&&!(document.getElementById('tut3')&&document.getElementById('tut3').style.display==='block');
function push(x,z,zoom,ms){last=performance.now();const t=new V.Vector3(x,0,z);mine=t;window.__camHold=1;window.__lookT=t;window.__zmT=zoom;clearTimeout(tm);
 tm=setTimeout(()=>{if(window.__lookT===mine){window.__lookT=null;window.__zmT=1;window.__camHold=0}mine=null},ms)}
window.__dynCamPush=push;
/* hero attacks hero */
const _a=window.attack;if(typeof _a==='function'){window.attack=function(i,o){try{const H=G3.H;if(ok()&&H&&H[i]&&H[o]){const a=H[i].position,b=H[o].position;push((a.x+b.x)/2*.7,(a.z+b.z)/2*.7,.88,1700)}}catch(e){}return _a.apply(this,arguments)}}
/* teleport: G3.TP[k] turns on while hero k goes through a portal */
const was=[0,0];setInterval(()=>{try{if(typeof P==='undefined'||!P)return;[0,1].forEach(k=>{const tp=!!(G3.TP&&G3.TP[k]);if(tp&&!was[k]&&ok()){const w=G3.TP[k].b;if(w)push(w.x*.55,w.z*.55,.9,1500)}was[k]=tp})}catch(e){}},120);
}catch(e){console.warn('v5 dyncam',e)}})();
