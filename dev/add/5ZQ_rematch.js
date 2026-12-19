/* 19 Dec (Pix, quick win): Rematch. After a live match with a friend (friend battles and guild challenges with someone on your
   friends list) the end window gets a "🔁 Rematch" button under it. Tapping it goes back to the menu and sends that friend a new
   battle request straight away (the usual "Asking … to battle" window); they accept it like any battle request. */
(function w(){if(typeof fin!=='function'||!document.getElementById('ov')||typeof window.fbat!=='function'){setTimeout(w,500);return}
 if(window.__rm5)return;window.__rm5=1;
 let R=null;
 const _f=fin;fin=function(win){try{const L=window.__LIVE&&__LIVE();if(L&&L.started&&L.them){const fr=(window.__friends?window.__friends():[]).some(f=>f.id===L.them);R=fr?{id:L.them,n:L.themName||'',t:Date.now()}:null}else R=null}catch(e){R=null}return _f.apply(this,arguments)};
 const st=document.createElement('style');st.textContent=`
#ov .rmx{position:fixed;left:50%;transform:translateX(-50%);z-index:60;pointer-events:auto;cursor:pointer;height:44px;padding:0 26px 3px;border-radius:22px;
 background:linear-gradient(180deg,#5cc2ff,#1f6fd6 55%,#1650a8);border:3px solid #ffd35a;box-shadow:0 0 0 2px #5a3408,0 5px 0 #0d3270,0 8px 14px rgba(0,0,0,.45);
 font:400 21px/1 'Lilita One',system-ui,sans-serif;color:#fff;-webkit-text-stroke:2.5px #0b2a6a;paint-order:stroke fill;white-space:nowrap;animation:rmIn .45s ease-out both}
#ov .rmx:active{transform:translateX(-50%) translateY(3px);box-shadow:0 0 0 2px #5a3408,0 2px 0 #0d3270}
#ov .rmx[disabled]{filter:grayscale(.5) brightness(.85)}
@keyframes rmIn{from{opacity:0;transform:translateX(-50%) translateY(12px)}to{opacity:1;transform:translateX(-50%)}}`;document.head.appendChild(st);
 const tr=t=>{try{return window.__tr?__tr(t):t}catch(e){return t}};
 setInterval(()=>{try{const ov=document.getElementById('ov');const w6=ov&&ov.classList.contains('w6on')&&ov.querySelector('.w6');let b=ov&&ov.querySelector('.rmx');
   if(!w6||!R||Date.now()-R.t>120000){if(b)b.remove();return}
   const r=w6.getBoundingClientRect();const top=Math.min(innerHeight-54,r.bottom+10);
   if(!b){b=document.createElement('button');b.className='rmx';b.textContent='🔁 Rematch';const id=R.id;
    b.onclick=e=>{e.stopPropagation();b.disabled=true;R=null;const c=w6.querySelector('.bh6');if(c)c.click();setTimeout(()=>{try{window.fbat(id)}catch(x){console.warn('rematch',x)}},900)};ov.appendChild(b)}
   b.style.top=top+'px'}catch(e){}},300);
 try{const A=window.__ARD;if(A&&!A['🔁 Rematch'])A['🔁 Rematch']='🔁 مباراة أخرى'}catch(e){}
})();
