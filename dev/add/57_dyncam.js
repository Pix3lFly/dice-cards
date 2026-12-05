/* ===== v5 (4 Dec): all boards (Board 2 only until 18:41, then Pix: "use the same dynamic camera in all boards") — a light dynamic camera (Pix: "sometimes slightly move in or zoom on an action when it will look cool,
   without zooming too much or making it distracting… don't overuse it"; 18:31: "use it just a bit more… keep zoomed till the attack
   animation is over… follow the bullet from the attacker till it hits").
   The normal camera angle is untouched. For a moment the camera eases in and leans towards the action, then eases back:
   - hero attacks hero: zoom .86, look first between the two heroes nearer the attacker, then, when the shot lands (window.__lastHit
     changes), swing to the target; it stays until the attack animation is over (window.__stageBusy) — at least 1.2 s, at most 6 s;
   - a hero teleports through a portal (towards where they come out);
   - a hero is jailed, or levels up (towards that hero);
   - the match ends: a slow push in on the winner (zoom .82, 3.5 s).
   At most once every 5 s, never while another camera move holds the camera (monster duel, tutorial). window.__dynCam=0 turns it off. ===== */
(function(){try{const G3=window.__3;if(!G3)return;const V=G3.V;let last=-1e9,mine=null,loop=0;const CD=()=>window.__dynCamCD||(window.__TB&&window.__TB()?3000:5000)/* 5 Dec: Test board more often */;
const now=()=>performance.now();
const ok=()=>window.__dynCam!==0&&typeof P!=='undefined'&&P&&!over&&(!window.__camHold||(window.__lookT&&window.__lookT.__soft))&&(!window.__lookT||window.__lookT.__soft)/* 5 Dec: the Test board's light follow moves (5B) give way */&&now()-last>CD()&&!(document.getElementById('tut3')&&document.getElementById('tut3').style.display==='block');
function release(){clearInterval(loop);if(mine&&window.__lookT===mine){window.__lookT=null;window.__zmT=1;window.__camHold=0}mine=null}
/* start a move; step(t,ms) is called every 60 ms and may move the look point; it returns true when the move is over */
function run(x,z,zoom,step){last=now();release();const t=new V.Vector3(x,0,z);mine=t;window.__camHold=1;window.__lookT=t;window.__zmT=zoom;const t0=now();
 loop=setInterval(()=>{try{if(window.__lookT!==mine){release();return}if(step(t,now()-t0))release()}catch(e){release()}},60)}
function push(x,z,zoom,ms){run(x,z,zoom,(t,el)=>el>=ms)}
window.__dynCamPush=push;
const busy=()=>{try{return !!(window.__stageBusy&&window.__stageBusy())}catch(e){return false}};
const K=.72;/* how far towards the action the look point moves (1 = all the way) */
/* hero attacks hero: follow the shot */
const _a=window.attack;if(typeof _a==='function'){window.attack=function(i,o){try{const H=G3.H;if(ok()&&H&&H[i]&&H[o]){
 const A=H[i].position,B=H[o].position,h0=window.__lastHit;let hitAt=0;
 run((A.x+(B.x-A.x)*.3)*K,(A.z+(B.z-A.z)*.3)*K,.86,(t,el)=>{
  if(!hitAt&&window.__lastHit!==h0)hitAt=el;
  /* until the hit, slide from the attacker's side towards the target as the shot flies; after it, sit on the target */
  const u=hitAt?.85:Math.min(.75,.3+el/1600);t.set((A.x+(B.x-A.x)*u)*K,0,(A.z+(B.z-A.z)*u)*K);
  return el>6000||(el>1200&&!busy()&&(!hitAt||el-hitAt>500))})}}catch(e){}return _a.apply(this,arguments)}}
/* 4 Dec 21:27: the match ends — a slow push in on the winner while the result comes up (no cooldown; skipped if another move holds the camera) */
(function hf(){if(typeof fin!=='function'){setTimeout(hf,300);return}const _f=fin;fin=function(win){try{const H=G3.H,k=win?0:1;
 if(window.__dynCam!==0&&(!window.__lookT||window.__lookT.__soft)&&(!window.__camHold||(window.__lookT&&window.__lookT.__soft))&&H&&H[k]){const q=H[k].position;last=now();release();const t=new V.Vector3(q.x*.6,0,q.z*.6);mine=t;window.__camHold=1;window.__lookT=t;window.__zmT=.82;
  const t0=now();loop=setInterval(()=>{if(window.__lookT!==mine||now()-t0>3500)release()},100)}}catch(e){}return _f.apply(this,arguments)}})();
/* teleport, jail, level up */
const was=[{},{}];setInterval(()=>{try{if(typeof P==='undefined'||!P)return;[0,1].forEach(k=>{const p=P[k],w=was[k],tp=!!(G3.TP&&G3.TP[k]),H=G3.H;
 if(w.p===p&&ok()){
  if(tp&&!w.tp){const e=G3.TP[k].b;if(e)push(e.x*.55,e.z*.55,.9,1500)}
  else if(p.jail&&!w.j&&H&&H[k]){const q=H[k].position;push(q.x*.6,q.z*.6,.9,1500)}
  else if((p.lv||1)>(w.lv||1)&&H&&H[k]){const q=H[k].position;push(q.x*.6,q.z*.6,.91,1300)}}
 w.p=p;w.tp=tp;w.j=!!p.jail;w.lv=p.lv||1})}catch(e){}},120);
}catch(e){console.warn('v5 dyncam',e)}})();
