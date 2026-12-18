/* 18 Dec (Pix: "weak phone pass") — keeps the board smooth on slow phones without changing anything on good ones.
   During a match the frame rate is measured every 4 s. If it stays under 40 fps, the board drops one step:
     step 0  full sharpness (screen resolution up to 3x, 4096 shadows)  ← every phone starts here
     step 1  2x resolution
     step 2  2x resolution, 2048 shadows
     step 3  1.5x resolution, 2048 shadows
   The step is remembered on this phone (localStorage dc_perf); each new session first tries one step sharper again.
   Phones with 4 GB memory or less also get the big base/portal textures at 2048 instead of 4096 (a quarter of the memory —
   the board going blank after reopening the game is usually a phone running out of graphics memory).
   window.__perf=0 turns it all off. window.__perfStep(n) forces a step (testing). */
(function w(){if(window.__perf===0)return;
 const CAPS=[[3,4096],[2,4096],[2,2048],[1.5,2048]];
 let step=0;try{const s=+localStorage.getItem('dc_perf');if(s>0)step=Math.max(0,Math.min(3,s)-1)}catch(e){}
 const set=n=>{step=Math.max(0,Math.min(3,n));window.__prCap=CAPS[step][0];window.__shCap=CAPS[step][1];window.__perfNow=step;try{localStorage.setItem('dc_perf',String(step))}catch(e){}};
 set(step);window.__perfStep=set;
 /* frame-rate watch, only while a match is on screen */
 const live=()=>{try{return typeof P!=='undefined'&&P&&!over&&document.visibilityState==='visible'&&!document.documentElement.classList.contains('mnOn')}catch(e){return false}};
 let n=0,t0=0,low=0,last=0;
 const loop=t=>{requestAnimationFrame(loop);if(!live()){t0=0;return}
  if(!t0){t0=t;n=0;return}n++;const dt=t-t0;if(dt<4000)return;const fps=n*1000/dt;t0=t;n=0;
  if(fps<40&&step<3&&t-last>6000){low++;if(low>=2){low=0;last=t;set(step+1)}}else low=0};
 requestAnimationFrame(loop);
 /* smaller textures on low-memory phones */
 const weak=()=>(navigator.deviceMemory&&navigator.deviceMemory<=4)||step>=2;
 (function wrap(){const o=window.__texJ;if(!o){setTimeout(wrap,300);return}if(o.__pf)return;
  const nw=(u,cb,k)=>{const t=o(u,tt=>{try{const im=tt.image;if(weak()&&im&&im.width>2048){const s=2048/Math.max(im.width,im.height),c=document.createElement('canvas');
      c.width=Math.round(im.width*s);c.height=Math.round(im.height*s);c.getContext('2d').drawImage(im,0,0,c.width,c.height);tt.image=c;tt.needsUpdate=true}}catch(e){}if(cb)cb(tt)},k);return t};
  nw.__pf=1;window.__texJ=nw})();
})();
