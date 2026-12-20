/* 20 Dec (Pix): TEST — hero win clips (Higgsfield, 5 s), one per hero and skin. Test board only (__TB()), the player's own hero,
   on a win, when a clip exists for that hero + skin: m/win_<hero><skin>.mp4 (skin 0 Basic, 1 Champion, 2 Legendary), listed in HAS.
   Knight Basic = Kling 4.0 720p; the rest Kling 4.5 (free trial, 480p). Plays in a gold frame over the Victory window, then fades away; tap to skip.
   Each clip (480², ~0.5 MB) loads only at match end. Sound follows SV.vol × the SFX setting. window.__winClip=0 turns it off. */
(function(){
const st=document.createElement('style');st.textContent=`
#wclip{position:fixed;inset:0;z-index:2147483000;display:flex;flex-direction:column;align-items:center;justify-content:center;background:#000c;opacity:0;transition:opacity .3s}
#wclip.on{opacity:1}
#wclip .fr{width:min(86vw,62vh,420px);aspect-ratio:1;border-radius:18px;padding:6px;background:linear-gradient(#ffe27a,#d89a1e 45%,#a5620c);box-shadow:0 0 0 3px #5a2e08,0 10px 40px #000a,0 0 60px #ffc84a55;transform:scale(.85);transition:transform .35s cubic-bezier(.3,1.4,.5,1)}
#wclip.on .fr{transform:none}
#wclip video{display:block;width:100%;height:100%;object-fit:cover;border-radius:13px;background:#1b1430}
#wclip .sk{margin-top:14px;color:#fff3d8;font:15px 'Lilita One',system-ui,sans-serif;opacity:.75;text-shadow:0 2px 3px #000}`;
document.head.appendChild(st);
const HAS=['k0','k1','k2','v0','v1','v2','s0','s1','s2','f0','f1','f2','i0','i1','i2','h0','h1','h2'];
function key(){try{return P[0].h+(+P[0].skn||0)}catch(e){return ''}}
function want(win){try{return win&&window.__winClip!==0&&typeof window.__TB==='function'&&window.__TB()&&typeof P!=='undefined'&&P&&P[0]&&HAS.includes(key())}catch(e){return false}}
function play(k){if(document.getElementById('wclip'))return;k=k||key()||'k0';
 const d=document.createElement('div');d.id='wclip';d.innerHTML='<div class="fr"><video playsinline preload="auto" src="m/win_'+k+'.mp4?v=1"></video></div><div class="sk">Tap to skip</div>';
 const v=d.querySelector('video');let gone=0,shown=0;
 const end=()=>{if(gone)return;gone=1;d.classList.remove('on');try{v.pause()}catch(e){}setTimeout(()=>d.remove(),320)};
 try{const s=window.SV||{};v.volume=Math.max(0,Math.min(1,(s.vol!=null?s.vol:1)*(s.set&&s.set.sfx!=null?s.set.sfx:1)));if(v.volume===0)v.muted=true}catch(e){}
 d.addEventListener('click',end);v.addEventListener('ended',()=>setTimeout(end,250));v.addEventListener('error',end);
 const go=()=>{if(shown||gone)return;shown=1;document.body.appendChild(d);requestAnimationFrame(()=>d.classList.add('on'));
  const p=v.play();if(p&&p.catch)p.catch(()=>{v.muted=true;v.play().catch(end)})};
 v.addEventListener('canplay',go,{once:true});
 setTimeout(()=>{if(!shown){gone=1;v.removeAttribute('src');try{v.load()}catch(e){}}},4000); /* too slow: skip it, the Victory window stays */
 v.load()}
(function hook(){if(typeof fin!=='function'){setTimeout(hook,400);return}
 const _f=fin;fin=function(win){const r=_f.apply(this,arguments);try{if(want(win))setTimeout(play,350)}catch(e){}return r}})();
window.__winClipTest=play;window.__winClipHas=HAS;
})();
