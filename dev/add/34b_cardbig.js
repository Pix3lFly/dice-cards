/* 2 Dec: overlap hand cards only when the row is wider than the screen */
(function(){const fit=()=>{try{const h=document.getElementById('hand');if(!h)return;const cs=[...h.children].filter(c=>c.classList&&c.classList.contains('c'));const n=cs.length;
 const box=h.parentElement||h,av=Math.min(box.clientWidth||innerWidth,innerWidth)-12;if(n<2||!cs[0].offsetWidth){h.classList.remove('ovl');return}
 const z=parseFloat(getComputedStyle(cs[0]).zoom)||1,w=cs[0].getBoundingClientRect().width||70*z,g=4,need=n*w+(n-1)*g;
 if(need>av){const m=(av-n*w)/(n-1);h.style.setProperty('--ovl',(m/z).toFixed(1)+'px');h.classList.add('ovl')}else h.classList.remove('ovl')}catch(e){}};
 setInterval(fit,200);addEventListener('resize',fit)})();
