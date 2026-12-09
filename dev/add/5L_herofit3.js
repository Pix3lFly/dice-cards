/* v5 (9 Dec, Pix): "adjust hero model sizes in the arsenal hero tab as well. keep legendary heroes as they are and adjust each
   previous skin size accordingly". Arsenal → Heroes shows the skin picture (img.chh, 26_collhero) at a fixed 132 px tall, so a skin
   whose picture has more empty space looks smaller and one with less looks bigger. Legendary stays exactly as before; the other skins
   are sized from the legendary's visible figure: Champion 90%, Basic 80% of its height (same steps as the Play page, 5I).
   window.__hf3Off=1 goes back to the old sizes. */
(function(){
 const K=[.8,.9,1],BOX={},LEG=132;
 function box(src,cb){if(BOX[src])return cb(BOX[src]);const im=new Image();im.onload=()=>{try{
   const c=document.createElement('canvas'),w=c.width=Math.min(im.naturalWidth,256),h=c.height=Math.max(1,Math.round(im.naturalHeight*w/im.naturalWidth)),x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0,w,h);
   const d=x.getImageData(0,0,w,h).data;let t=h,b=-1,l=w,r=-1;for(let y=0;y<h;y++)for(let i=0;i<w;i++)if(d[(y*w+i)*4+3]>60){if(y<t)t=y;if(y>b)b=y;if(i<l)l=i;if(i>r)r=i}
   if(b<0)return;BOX[src]={vh:(b+1-t)/h,vw:(r+1-l)/w,ar:im.naturalWidth/im.naturalHeight};cb(BOX[src])}catch(e){}};im.src=src}
 function run(){try{
  const im=document.querySelector('#mb .hst img.chh');if(!im)return;const src=im.getAttribute('src');
  if(window.__hf3Off){im.style.removeProperty('height');return}
  const h=typeof SV!=='undefined'&&SV.mine,S=window.__SKI||{};if(!h||!src)return;
  let v=-1;for(let k=0;k<3;k++)if(S['b'+k+h]===src)v=k;
  if(v===2||v<0){if(im.style.getPropertyValue('height'))im.style.removeProperty('height');im.dataset.hf3=src;return}
  if(im.dataset.hf3===src)return;const ls=S['b2'+h];if(!ls)return;
  box(ls,L=>box(src,B=>{if(im.getAttribute('src')!==src)return;
   let H=LEG*L.vh*K[v]/B.vh;const st=im.parentNode,maxW=(st&&st.clientWidth||300)*.9;if(H*B.ar*B.vw>maxW)H=maxW/(B.ar*B.vw);
   im.style.setProperty('height',H.toFixed(1)+'px','important');im.dataset.hf3=src}))}catch(e){}}
 new MutationObserver(run).observe(document.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:['src']});
 setInterval(run,1000);
})();
