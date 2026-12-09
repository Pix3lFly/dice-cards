/* v5 (9 Dec, Pix): "Make sure all hero models in play menu all fit in their little window. The legendary skin should take the whole window
   without sticking out and adjust each previous skin to be smaller than that." Replaces 19_battle's __b4fit: the picture's visible
   (non-transparent) area is measured once, then the hero is scaled so that area fits inside the window (5% margin at the top, 4% each
   side) with the feet on the pedestal: legendary (skin 2) at 100% of that fit, epic (1) 90%, basic (0) 80%; centred on the visible part.
   window.__hf2Off=1 goes back to the old sizes. */
(function(){
 const BB={},K=[.8,.9,1];
 const box=im=>{const k=im.src.length+':'+im.src.slice(-48);if(BB[k])return BB[k];
  const c=document.createElement('canvas'),w=c.width=Math.min(im.naturalWidth,256),h=c.height=Math.max(1,Math.round(im.naturalHeight*w/im.naturalWidth)),x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0,w,h);
  const d=x.getImageData(0,0,w,h).data;let t=h,b=-1,l=w,r=-1;for(let y=0;y<h;y++)for(let i=0;i<w;i++)if(d[(y*w+i)*4+3]>60){if(y<t)t=y;if(y>b)b=y;if(i<l)l=i;if(i>r)r=i}
  if(b<0)return null;return BB[k]={t:t/h,b:(b+1)/h,l:l/w,r:(r+1)/w}};
 /* 9 Dec 19:07 fix: 19_battle defines its own __b4fit only once its art (__BT4) has downloaded — on a slow/fresh start that came
    AFTER this file and replaced the per-skin fit (legendary pictures stuck out of the window again). Now this fit is installed
    over whatever __b4fit is current, and re-installed if anything replaces it later. */
 let old=null;const mine=function(im){try{if(window.__hf2Off||!im.naturalWidth){return old&&old(im)}
  const st=im.parentNode;if(!st)return;const W=st.clientWidth,H=st.clientHeight;if(!W||!H)return;const f=box(im);if(!f)return old&&old(im);
  const ped=st.querySelector('.b4ped'),ph=ped&&ped.offsetHeight||24,feet=2+ph*.5;
  const sk=+((im.className.match(/\bsk(\d)/)||[])[1]||0),nw=im.naturalWidth,nh=im.naturalHeight;
  const aw=W*.92,ah=H*.95-feet-3;/* 3 px for the idle bob */
  const s=Math.min(ah/((f.b-f.t)*nh),aw/((f.r-f.l)*nw))*(K[sk]||1);
  const ww=nw*s,hh=nh*s,S=(p,v)=>im.style.setProperty(p,v,'important');
  S('width',ww.toFixed(1)+'px');S('height',hh.toFixed(1)+'px');S('max-width','none');S('max-height','none');
  S('left',(W/2+(.5-(f.l+f.r)/2)*ww).toFixed(1)+'px');S('bottom',(feet-(1-f.b)*hh).toFixed(1)+'px');S('object-fit','fill')}catch(e){try{old&&old(im)}catch(e2){}}};
 const install=()=>{if(window.__b4fit===mine)return;old=window.__b4fit||null;window.__b4fit=mine;
  document.querySelectorAll('.b4hero').forEach(im=>{if(im.complete)mine(im)})};
 install();setInterval(install,500);
 /* pictures already on screen */
 setTimeout(()=>document.querySelectorAll('.b4hero').forEach(im=>{if(im.complete)window.__b4fit(im)}),300);
 addEventListener('resize',()=>setTimeout(()=>document.querySelectorAll('.b4hero').forEach(im=>{if(im.complete)window.__b4fit(im)}),150));
})();
