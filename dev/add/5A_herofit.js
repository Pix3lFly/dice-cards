/* v5 (5 Dec 02:55, Pix): on a PC (landscape) screen the Arsenal → Heroes page stopped halfway down, with empty space above the
   bottom buttons (Bases and Deck already fill the page). 15_coll lays the Heroes page out at zoom .8 / width 80% on landscape; this
   grows that zoom (and the width with it, up to 98%) until the hero card and the gear boxes reach the bottom of the page.
   Landscape only, so phones are unchanged. window.__heroFit=0 turns it off. */
(function(){
 let busy=false;
 const grow=()=>{if(busy)return;busy=true;try{
  const mb=document.getElementById('mb');if(!mb)return;const kids=[...mb.children];
  const clear=()=>kids.forEach(c=>{if(c.dataset.hf){c.style.zoom='';c.style.width='';delete c.dataset.hf}});
  if(window.__heroFit===0||(window.__ls5on&&__ls5on())||!mb.querySelector('.hv3')||!matchMedia('(orientation:landscape)').matches||(parseFloat(mb.style.zoom)||1)<.999){clear();return}
  clear();const sp=mb.querySelector('.spn2');if(!sp)return;
  const T=mb.getBoundingClientRect().top,S=sp.getBoundingClientRect().bottom;let b=0;
  kids.forEach(c=>{(c===sp?[...c.children]:[c]).forEach(k=>{const q=k.getBoundingClientRect();if(q.height>0)b=Math.max(b,q.bottom)})});
  if(!b||b<=T+20)return;const g=Math.min(1.6,(S-8-T)/(b-T));if(!(g>1.03))return;
  kids.forEach(c=>{c.style.zoom=(.8*g).toFixed(3);c.style.width=Math.min(80*g,98).toFixed(1)+'%';c.dataset.hf=1});
  /* if the wider boxes wrap and the page now runs past the bottom, step back */
  for(let n=0,z=g;n<6;n++){let bb=0;kids.forEach(c=>{(c===sp?[...c.children]:[c]).forEach(k=>{const q=k.getBoundingClientRect();if(q.height>0)bb=Math.max(bb,q.bottom)})});if(bb<=S-4)break;z=z*.96;if(z<1.03){clear();break}kids.forEach(c=>{c.style.zoom=(.8*z).toFixed(3);c.style.width=Math.min(80*z,98).toFixed(1)+'%'})}
 }catch(e){}finally{busy=false}};
 window.__heroGrow=grow;
 let q=false;const mo=new MutationObserver(()=>{if(q)return;q=true;queueMicrotask(()=>{q=false;grow()})});
 (function hook(){const M=document.getElementById('menu');if(!M){setTimeout(hook,500);return}mo.observe(M,{childList:true,subtree:true})})();
 addEventListener('resize',()=>setTimeout(grow,80));setInterval(()=>{if(document.getElementById('menu')&&document.getElementById('menu').style.display==='flex')grow()},1500);
})();
