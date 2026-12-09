/* v5 (9 Dec, Pix): landscape / PC layout for the menus, from Pix's 15 mock-ups. Portrait is untouched: every rule here needs
   html.ls5, which is only set while the window is wider than tall. The menu is laid out on a virtual screen 540 px tall
   (at least 960 wide) and zoomed to fit, so a phone held sideways and a PC monitor look the same.
   window.__LS5=0 turns it off. */
(function(){
 const CSS=`/*CSS*/`;
 const VH=540,VW=960,R=document.documentElement;
 window.__ls5on=()=>R.classList.contains('ls5');
 function fit(){try{
  const W=innerWidth,H=innerHeight,on=window.__LS5!==0&&W>H*1.05;
  R.classList.toggle('ls5',on);const M=document.getElementById('menu');if(!M)return;
  if(!on){if(M.dataset.ls5){delete M.dataset.ls5;M.style.zoom='';M.style.width='';M.style.height='';M.style.right='';M.style.bottom='';delete M.dataset.fz}return}
  const z=Math.min(H/VH,W/VW),k=z.toFixed(4)+'|'+W+'x'+H;if(M.dataset.ls5===k)return;
  /* ignore tiny size wobbles (bars sliding in/out) so the menu doesn't rescale and flicker */
  const pz=parseFloat(M.style.zoom)||0;if(M.dataset.ls5&&pz&&Math.abs(z-pz)/pz<.015&&Math.abs(W/pz-parseFloat(M.style.width))<12)return;M.dataset.ls5=k;M.dataset.fz='ls5';
  M.style.zoom=z.toFixed(4);M.style.right='auto';M.style.bottom='auto';M.style.width=(W/z).toFixed(1)+'px';M.style.height=(H/z).toFixed(1)+'px';
  R.style.setProperty('--lsz',z.toFixed(4))}catch(e){}}
 addEventListener('resize',fit);setInterval(fit,700);fit();

 /* Social → Friends / Mail: side columns. The page code keeps checking its own list for some items (gift counter, add-friend…),
    so nothing is moved: the side items are hidden in the list and shown as copies (inline onclick handlers come along). */
 function col(sp,cls,before){let c=sp.querySelector(':scope>.'+cls);if(!c){c=document.createElement('div');c.className=cls;before?sp.insertBefore(c,before):sp.appendChild(c)}return c}
 function sync(c,nodes){const cl=nodes.map(n=>{const k=n.cloneNode(true);k.classList.remove('ls5x');k.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id'));return k.outerHTML}).join('');
  if(c.__h!==cl){c.__h=cl;c.innerHTML=cl}nodes.forEach(n=>n.classList.add('ls5x'))}
 function split(){try{
  if(!R.classList.contains('ls5'))return;const mb=document.getElementById('mb');if(!mb||typeof tab==='undefined'||tab!=='comm'||typeof CMT==='undefined')return;
  const sp=mb.querySelector(':scope>.spn2'),l=sp&&sp.querySelector(':scope>.flst');if(!l)return;
  if(CMT==='fr'&&!l.classList.contains('top')){sp.classList.add('ls5fr');
   const left=[],side=[];let s=false;[...l.children].forEach(n=>{if(n.classList.contains('frsec')){side.push(n);return}if(n.classList.contains('frh'))s=n.classList.contains('sgh');
    if(n.classList.contains('gf3')||n.classList.contains('frtop'))left.push(n);else if(s)side.push(n)});
   sync(col(sp,'ls5l',l),left);sync(col(sp,'ls5r',l.nextSibling),side)}
  else if(CMT==='ml'){sp.classList.add('ls5ml');const left=[...l.querySelectorAll(':scope>.frtop,:scope>.frh')];sync(col(sp,'ls5l',l),left)}
 }catch(e){}}
 let sq=0;new MutationObserver(()=>{if(sq)return;sq=1;requestAnimationFrame(()=>{sq=0;split()})}).observe(document.documentElement,{childList:true,subtree:true});
 /* the page help "?" (#mtq) lives outside the menu: park it just right of the tabs */
 setInterval(()=>{try{if(!R.classList.contains('ls5'))return;const t=document.querySelector('#mb>.stabs');if(!t)return;const r=t.getBoundingClientRect();if(!r.width)return;
  const z=parseFloat(getComputedStyle(R).getPropertyValue('--lsz'))||1;R.style.setProperty('--mtqx',(r.right+8*z).toFixed(1)+'px');R.style.setProperty('--mtqy',(r.top+(r.height-34*z)/2).toFixed(1)+'px')}catch(e){}},300);
 /* shrink a window's contents (CSS var --fz on the window) until they fit, whatever the screen, text length or chest count */
 const FIT=['#mb .bv3>.bef4','#mb:has(>.dq3)>.csh'];
 setInterval(()=>{try{if(!R.classList.contains('ls5'))return;FIT.forEach(q=>{const b=document.querySelector(q);if(!b||!b.clientHeight)return;
  const old=b.style.getPropertyValue('--fz');b.style.setProperty('--fz','1');let z=1;
  for(let i=0;i<10&&b.scrollHeight>b.clientHeight+1;i++){z=+(z-.05).toFixed(2);b.style.setProperty('--fz',String(z))}
  if(z===1)b.style.removeProperty('--fz');else if(old===String(z))b.style.setProperty('--fz',old)})}catch(e){}},400);
 const css=document.createElement('style');css.id='ls5css';css.textContent=CSS;document.head.appendChild(css);
 /* add-ons that inject their styles later must not win: keep this sheet last in <head> */
 setInterval(()=>{if(document.head.lastElementChild!==css)document.head.appendChild(css)},1500);
})();
