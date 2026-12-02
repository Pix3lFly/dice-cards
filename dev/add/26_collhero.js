/* ===== v4 (26 Nov): Collection → Heroes restyled to match the Battle page (Pix's mockup):
   navy panels with gold frames, castle-landscape hero window, the equipped skin's art standing on the stone pedestal. ===== */
(function w(){if(typeof menu!=='function'||typeof SV==='undefined'||!window.__BT4){setTimeout(w,400);return}try{
const A=window.__BT4;let BG='';const VS={h:null,v:0};
function bg(){if(BG)return BG;const m=getComputedStyle(document.getElementById('menu')).backgroundImage.match(/url\([^)]*\)/g);if(m)BG=m[m.length-1];return BG}
function fit(im){try{if(!im.naturalWidth)return;const c=document.createElement('canvas'),W=c.width=Math.min(im.naturalWidth,200),H=c.height=Math.round(im.naturalHeight*W/im.naturalWidth),x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0,W,H);
 const d=x.getImageData(0,0,W,H).data;let y=H-1;for(;y>0;y--){let h=0;for(let i=0;i<W;i++)if(d[(y*W+i)*4+3]>60){h=1;break}if(h)break}
 im.style.setProperty('--fy',((H-1-y)/H*100).toFixed(1)+'%');im.style.visibility='visible'}catch(e){im.style.visibility='visible'}}
const CO='<i class="cco tl"></i><i class="cco tr"></i><i class="cco bl"></i><i class="cco br"></i>';
function corners(el){if(el&&!el.querySelector(':scope>.cco'))el.insertAdjacentHTML('beforeend',CO)}
function deco(){const pn=document.querySelector('#mb .spn2.hv3');if(!pn){const m=document.getElementById('mb');if(m)m.classList.remove('ch4');return}const st=pn.querySelector('.hst');if(!st)return;
 document.getElementById('mb').classList.add('ch4');
 const b=bg();if(b&&!st.dataset.bg){st.style.setProperty('background-image',b,'important');st.dataset.bg=1}
 if(!st.querySelector('.chped')&&A.ped){const p=document.createElement('img');p.className='chped';p.alt='';p.src=A.ped;st.insertBefore(p,st.firstChild)}
 /* skin viewer (2 Dec): small arrows next to the model flip through the hero's skins (even locked ones, just to look);
    a locked skin shows a lock button that opens the skin popup */
 const h=SV.mine;if(VS.h!==h){VS.h=h;VS.v=(SV.skin&&SV.skin[h])||0}
 const S=window.__SKI||{},src=(S['b'+VS.v+h])||(window.__hImg&&__hImg(h));if(!src)return;let im=st.querySelector('img.chh');
 if(!st.querySelector('.chsk')){st.insertAdjacentHTML('beforeend','<button class="chsk l" aria-label="Previous skin">‹</button><button class="chsk r" aria-label="Next skin">›</button><button class="chlk" aria-label="Unlock skin">🔒</button><span class="chsn"></span>');
  st.querySelector('.chsk.l').onclick=e=>{e.stopPropagation();VS.v=(VS.v+2)%3;try{snd(600,.04,'triangle')}catch(_){}deco()};
  st.querySelector('.chsk.r').onclick=e=>{e.stopPropagation();VS.v=(VS.v+1)%3;try{snd(600,.04,'triangle')}catch(_){}deco()};
  st.querySelector('.chlk').onclick=e=>{e.stopPropagation();try{window.__skinPop&&__skinPop()}catch(_){}}}
 {const own=!window.__skOwned||__skOwned(h,VS.v);st.querySelector('.chlk').style.display=own?'none':'';st.classList.toggle('chlkd',!own);
  const sn=st.querySelector('.chsn');sn.textContent=['Basic','Champion','Legendary'][VS.v]||''}
 if(!im){im=document.createElement('img');im.className='chh';im.alt='';im.style.visibility='hidden';im.onload=()=>fit(im);im.onclick=()=>{try{m3pop('h')}catch(e){}};st.insertBefore(im,st.querySelector('.hcl'))}
 if(im.getAttribute('src')!==src){im.style.visibility='hidden';im.src=src}st.classList.add('ch4on');corners(st);corners(pn.querySelector('.sk3'))}
function decoB(){const m=document.getElementById('mb');if(!m)return;m.classList.toggle('ct4',m.classList.contains('c3')&&!!m.querySelector('.stabs'));
 const pn=m.querySelector('.spn2.bv3');m.classList.toggle('cb4',!!pn);if(!pn)return;const st=pn.querySelector('.bsh');if(!st)return;
 const b=bg();if(b&&!st.dataset.bg){st.style.setProperty('background-image',b,'important');st.dataset.bg=1}corners(st);
 const nm=st.querySelector('.bnm3');if(nm&&!nm.querySelector('img')){const k=Object.keys(BASES).find(k=>nm.textContent.toLowerCase().startsWith(String(BASES[k].n).toLowerCase())),L=window.__BEM&&__BEM[k];
  nm.innerHTML=(L?'<img alt="" src="'+L+'">':'')+'<span>'+nm.textContent.replace(/ base$/i,' Base')+'</span>'}
 const bp=st.querySelector('.bbp3 small');if(bp)bp.textContent='Blueprints';
 if(!pn.querySelector('.bef4')){const w=document.createElement('div');w.className='bef4';const its=[...pn.querySelectorAll(':scope>.bfh3,:scope>.bfx3,:scope>.bupb,:scope>.bmax')];if(its.length){pn.insertBefore(w,its[0]);its.forEach(e=>w.appendChild(e));corners(w)}
  const lv=+(((st.querySelector('.blc3')||{}).textContent||'').match(/\d+/)||[1])[0],sm=pn.querySelectorAll('.bfx3 small');if(sm[0])sm[0].textContent='Current (Lv '+lv+')';if(sm[1])sm[1].textContent='Next (Lv '+(lv+1)+')';
  const h=pn.querySelector('.bfh3');if(h)h.innerHTML='<span>Base Effect</span>'}}
const _m=menu;menu=function(){const r=_m.apply(this,arguments);try{deco();decoB()}catch(e){}setTimeout(()=>{try{deco();decoB()}catch(e){}},60);return r};
setInterval(()=>{try{const m=document.getElementById('mb');if(m&&!m.querySelector('.spn2.hv3'))m.classList.remove('ch4');else deco();decoB()}catch(e){}},700);
const cs=document.createElement('style');cs.textContent=`
#mb .hst .chsk{position:absolute;top:47%;z-index:6;width:30px;height:30px;border-radius:50%;border:2px solid #f3c95a;background:radial-gradient(#3a4d8f,#1d2752);color:#ffe08a;font:900 20px/24px system-ui;padding:0 0 2px;box-shadow:0 2px 0 #0008,inset 0 1px 0 #fff3;cursor:pointer}
#mb .hst .chsk.l{left:18%}#mb .hst .chsk.r{right:18%}
#mb .hst .chlk{position:absolute;top:19%;right:22%;z-index:6;width:36px;height:36px;border-radius:50%;border:2px solid #f3c95a;background:radial-gradient(#7a3b1f,#3d1a0c);font-size:17px;line-height:30px;padding:0;box-shadow:0 2px 0 #0008,0 0 10px #ffcf5a88;cursor:pointer;animation:chlkp 1.6s ease-in-out infinite}
@keyframes chlkp{50%{transform:scale(1.1)}}
#mb .hst .chsn{position:absolute;left:50%;bottom:58px;transform:translateX(-50%);z-index:5;font:12px 'Lilita One',system-ui;color:#ffe9b0;background:#0009;border:1px solid #f3c95a88;border-radius:9px;padding:1px 8px;pointer-events:none}
#mb .hst.chlkd img.chh{filter:brightness(.8) saturate(.85)}`;document.head.appendChild(cs);
}catch(e){console.warn('v4 coll hero',e)}})();
