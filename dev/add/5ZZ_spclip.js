/* 20 Dec (Pix): SP attack clips — one per hero class (all 3 skins together, Higgsfield Kling 4.5, 3 s, 480²), shown in a gold frame like
   the win clips, with the "SP ATTACK + attack name" banner cut from his SP art (m/spb_<h>.webp) under the frame, outside it.
   Works on 5W's splash: when a .spsp splash appears for a hero listed in HAS and that hero's clip is ready (preloaded for both match
   heroes), its picture is swapped for the clip + banner; speed lines and the red ENEMY tag stay. Otherwise the picture splash shows as
   before. Clip is muted (the game's own SP sounds play). window.__spClip=0 turns it off. */
(function(){
const HAS=['k','v','s','f','i','h'];
const st=document.createElement('style');st.textContent=`
.spsp.spvid .spa,.spsp.spvid>img,.spsp.spvid>.tx{display:none!important}
.spsp .spv{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%) scale(.7);opacity:0;display:flex;flex-direction:column;align-items:center;z-index:3;
 width:min(86vw,64vh,440px);animation:spvIn .32s cubic-bezier(.3,1.5,.5,1) forwards;pointer-events:none}
@keyframes spvIn{to{transform:translate(-50%,-50%) scale(1);opacity:1}}
.spsp.out .spv{transition:opacity .45s,transform .45s;opacity:0!important;transform:translate(-50%,-50%) scale(1.06)!important}
.spsp .spv .fr{width:100%;aspect-ratio:1;border-radius:18px;padding:6px;box-sizing:border-box;background:linear-gradient(#ffe27a,#d89a1e 45%,#a5620c);
 box-shadow:0 0 0 3px #5a2e08,0 10px 40px #000a,0 0 60px var(--sc,#ffc84a)}
.spsp .spv video{display:block;width:100%;height:100%;object-fit:cover;border-radius:13px;background:#1b1430}
.spsp .spv .spb{position:relative;width:112%;flex:none;aspect-ratio:var(--ba,2.5);margin-top:-10%;background:center/contain no-repeat;filter:drop-shadow(0 6px 10px #000b)}
.spsp.en .spv .fr{background:linear-gradient(#ff9a8a,#d8331e 45%,#7a1008)}`;
document.head.appendChild(st);
const V={},B={};let HID=null;
function hid(){if(!HID){HID=document.createElement('div');HID.style.cssText='position:fixed;left:-9px;top:-9px;width:4px;height:4px;overflow:hidden;opacity:0;pointer-events:none';document.body.appendChild(HID)}return HID}
function prep(h){if(!HAS.includes(h))return;if(!V[h]){const v=document.createElement('video');v.muted=true;v.playsInline=true;v.setAttribute('playsinline','');v.preload='auto';
  v.src='m/spc_'+h+'.mp4?v=1';v.__ok=false;v.addEventListener('canplaythrough',()=>{v.__ok=true});v.addEventListener('loadeddata',()=>{v.__ok=true});hid().appendChild(v);v.load();V[h]=v;
  /* Chrome may not buffer an idle preload video: a muted play-pause warms it up */
  const warm=()=>{const q=v.play();if(q&&q.then)q.then(()=>{setTimeout(()=>{if(v.parentNode===HID){v.pause();try{v.currentTime=0}catch(e){}}},120)}).catch(()=>{})};warm()}
 if(V[h]&&!V[h].isConnected){hid().appendChild(V[h]);try{V[h].pause();V[h].currentTime=0}catch(e){}}
 if(!B[h]){const i=new Image();i.src='m/spb_'+h+'.webp?v=1';B[h]=i}}
/* keep at most the two current heroes' clips: an idle preloading <video> holds a connection open, and too many stall each other */
setInterval(()=>{try{if(window.__spClip===0)return;if(typeof P!=='undefined'&&P&&P[0]&&P[1]){const want=[P[0].h,P[1].h];
 for(const h in V)if(!want.includes(h)){const v=V[h];if(v.parentNode&&v.parentNode!==HID)continue;v.remove();try{v.removeAttribute('src');v.load()}catch(e){}delete V[h]}
 prep(P[0].h);prep(P[1].h)}}catch(e){}},1500);
function swap(el){try{if(window.__spClip===0||el.__spv)return;el.__spv=1;
 const en=el.classList.contains('en'),k=en?1:0,h=P&&P[k]&&P[k].h,v=V[h],b=B[h];
 if(!h||!v||!b||!b.complete||!b.naturalWidth)return;
 const w=document.createElement('div');w.className='spv';w.innerHTML='<div class="fr"></div><div class="spb"></div>';const bb=w.querySelector('.spb');bb.style.backgroundImage='url('+b.src+')';bb.style.setProperty('--ba',b.naturalWidth/b.naturalHeight);
 w.querySelector('.fr').appendChild(v);el.appendChild(w);el.classList.add('spvid');
 try{v.currentTime=0}catch(e){}const p=v.play();if(p&&p.catch)p.catch(()=>{});
 /* not playing within 0.9 s (slow load): fall back to the picture splash */
 setTimeout(()=>{if(v.readyState<2||v.paused){w.remove();el.classList.remove('spvid');try{v.pause()}catch(e){}}},900);
}catch(e){}}
new MutationObserver(ms=>{for(const m of ms)for(const n of m.addedNodes)if(n.nodeType===1&&n.classList&&n.classList.contains('spsp'))swap(n)}).observe(document.body,{childList:true});
window.__spClipHas=HAS;window.__spV=V;window.__spB=B;
})();
