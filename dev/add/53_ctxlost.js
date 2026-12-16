/* 3 Dec: if the phone drops the 3D view while the game is in the background (WebGL context lost) and it doesn't come back
   by itself a few seconds after returning, offer a one-tap reload instead of a white board */
(function(){let lost=false;const bar=on=>{let b=document.getElementById('ctx4');if(!on){if(b)b.remove();return}if(b)return;b=document.createElement('div');b.id='ctx4';
 b.style.cssText='position:fixed;left:50%;top:45%;transform:translate(-50%,-50%);z-index:99999;background:#2a1a0e;border:2px solid #e9ac2e;border-radius:14px;padding:14px 18px;color:#ffe9b0;font:600 15px system-ui,sans-serif;text-align:center;max-width:80vw;box-shadow:0 6px 24px rgba(0,0,0,.5)';
 b.innerHTML='Your phone cleared the game graphics while it was in the background.<br><button style="margin-top:10px;padding:8px 18px;border-radius:10px;border:0;background:linear-gradient(#ffe38e,#e9ac2e);color:#3a2508;font:700 15px system-ui">Reload game</button>';
 b.querySelector('button').onclick=()=>location.reload();document.body.appendChild(b)};
 const chk=()=>{if(!lost||document.hidden)return;setTimeout(()=>{try{const c=document.getElementById('cv');const gl=window.__3&&window.__3.R&&window.__3.R.getContext();if(lost&&!document.hidden&&(!gl||gl.isContextLost()))bar(1)}catch(e){}},4000)};
 const hook=()=>{const c=document.getElementById('cv');if(!c){setTimeout(hook,500);return}c.addEventListener('webglcontextlost',()=>{lost=true;chk()});c.addEventListener('webglcontextrestored',()=>{lost=false;bar(0);
  /* 16 Dec: upload every picture again (and re-decode any the phone threw away) */
  setTimeout(()=>{try{const G=window.__3;if(!G||!G.S)return;const seen=new Set();G.S.traverse(o=>{const ms=o.material?(Array.isArray(o.material)?o.material:[o.material]):[];ms.forEach(m=>{if(!m)return;['map','emissiveMap','alphaMap','normalMap','gradientMap'].forEach(k=>{const t=m[k];if(t&&!seen.has(t)){seen.add(t);fix(t)}});if(m.uniforms)Object.values(m.uniforms).forEach(u=>{const t=u&&u.value;if(t&&t.isTexture&&!seen.has(t)){seen.add(t);fix(t)}})})})}catch(e){}},300)})};
 function fix(t){const im=t.image;if(im&&im.tagName==='IMG'&&(!im.complete||!im.naturalWidth)&&im.src){const s=im.src;im.onload=()=>{t.needsUpdate=true};im.src='';im.src=s}else t.needsUpdate=true}
 const _noop=()=>{};hook();
 document.addEventListener('visibilitychange',chk)})();
