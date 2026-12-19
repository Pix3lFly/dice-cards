/* 19 Dec (Pix, quick win): Match history. Every finished match (not the tutorial / training) is saved: result, both heroes and
   bases, opponent, mode (Casual / Ranked / Friend), turns, RP change, time. The last 20 live in SV.hist and are copied to your
   online profile (profiles/{uid}.hist) so friends can see them. A "📜 Match history" button sits in every profile window
   (yours and other players'); it opens the list in the same blue-gold window style. */
(function w(){if(typeof fin!=='function'||typeof go!=='function'||typeof SV==='undefined'||!window.__pfOpen||!window.__pfShow){setTimeout(w,500);return}
 if(window.__hist5)return;window.__hist5=1;
 const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const D=()=>window.__ON&&window.__ON.db,U=()=>window.__FRON&&window.__FRON.uid;
 let rp0=0;
 const _go=go;go=function(){try{rp0=SV.rp||0}catch(e){}return _go.apply(this,arguments)};
 const publish=()=>{try{const db=D(),u=U();if(!db||!u)return;db.collection('profiles').doc(u).set({hist:(SV.hist||[]).slice(0,20)},{merge:true}).catch(e=>console.log('hist',e&&e.code))}catch(e){}};
 const _fin=fin;fin=function(win){const r=_fin.apply(this,arguments);try{
   if(typeof mode!=='undefined'&&mode==='train')return r;if(window.__tutM)return r;if(!P||!P[0]||!P[1])return r;
   let L=null;try{L=window.__LIVE&&__LIVE()}catch(e){}const live=!!(L&&L.started);
   const e={t:Date.now(),w:win?1:0,m:live?'f':(mode==='rank'?'r':'c'),h:P[0].h,oh:P[1].h,b:P[0].bt||SV.base||'',ob:P[1].bt||'',on:String((live&&L.themName)||P[1].name||'').slice(0,20),r:typeof round!=='undefined'?round:0,rp:0};
   SV.hist=SV.hist||[];SV.hist.unshift(e);SV.hist=SV.hist.slice(0,20);try{sv()}catch(x){}
   /* RP is settled a moment after the match ends */
   setTimeout(()=>{try{if(e.m==='r'){e.rp=(SV.rp||0)-rp0;try{sv()}catch(x){}}publish()}catch(x){}},3000)}catch(x){console.warn('hist',x)}return r};

 /* ---------- window ---------- */
 const st=document.createElement('style');st.textContent=`
#menu .mpop .p9hb{display:block;margin:8px auto 2px;height:30px;padding:0 16px 2px;border:0;background:none;cursor:pointer;position:relative;z-index:2;
 border-image:var(--p9gold) 30 30 30 30 fill / 12px 12px 12px 12px stretch;font:400 15px/1 'Lilita One',system-ui,sans-serif;color:#4a2706;text-shadow:0 1px 0 rgba(255,240,180,.6)}
#menu .mpop .mhl{display:flex;flex-direction:column;gap:5px;max-height:min(52vh,420px);overflow:auto;padding:2px 2px 6px;margin:4px 0 6px;-webkit-overflow-scrolling:touch}
#menu .mpop .mhr{display:grid;grid-template-columns:30px 30px 12px 30px 1fr auto;align-items:center;gap:5px;padding:5px 8px;border-radius:12px;
 background:linear-gradient(180deg,#5a3418,#3e220e);border:1.5px solid #d79a3a;box-shadow:inset 0 0 8px rgba(0,0,0,.45);text-align:left}
#menu .mpop .mhr .rs{width:28px;height:28px;border-radius:8px;display:grid;place-items:center;font:400 15px 'Lilita One',system-ui;color:#fff;-webkit-text-stroke:2px #2a1406;paint-order:stroke fill}
#menu .mpop .mhr .rs.w{background:linear-gradient(#5fd36a,#2c8f3a);border:1.5px solid #c9ffb0}#menu .mpop .mhr .rs.l{background:linear-gradient(#e2574c,#9a1f1a);border:1.5px solid #ffc2b8}
#menu .mpop .mhr .hpc{position:relative;width:30px;height:30px}#menu .mpop .mhr .hpc i{position:absolute;right:-5px;bottom:-4px;font:normal 12px/1 system-ui;filter:drop-shadow(0 1px 1px #000)}
#menu .mpop .mhr img{width:30px;height:30px;border-radius:50%;border:2px solid #f2b736;background:#1e140b;display:block}
#menu .mpop .mhr .vs{font:400 11px 'Lilita One',system-ui;color:#ffe9a8;text-align:center}
#menu .mpop .mhr .in{min-width:0;line-height:1.15}#menu .mpop .mhr .in b{display:block;font:400 14px 'Lilita One',system-ui;color:#fff3dc;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#menu .mpop .mhr .in small{display:block;font:700 10.5px system-ui;color:#e8cfa0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#menu .mpop .mhr .ex{text-align:right;font:700 10.5px system-ui;color:#e8cfa0;white-space:nowrap}#menu .mpop .mhr .ex b{display:block;font:400 14px 'Lilita One',system-ui}
#menu .mpop .mhr .ex b.up{color:#7dff8a}#menu .mpop .mhr .ex b.dn{color:#ff8a7a}#menu .mpop .mhr .ex b.nn{color:#ffe08a}
#menu .mpop .mhe{color:#5a3612;font:700 13px system-ui;padding:24px 6px}`;document.head.appendChild(st);
 const POR=()=>window.__POR||{};const HN=h=>(typeof HD!=='undefined'&&HD[h]&&HD[h].n)||'';const BE=b=>(typeof BASES!=='undefined'&&BASES[b]&&BASES[b].e)||'';
 const ago=t=>{const s=(Date.now()-t)/1000;if(s<90)return 'just now';const m=s/60;if(m<60)return Math.round(m)+' min ago';const h=m/60;if(h<24)return Math.round(h)+' h ago';const d=h/24;return Math.round(d)+(Math.round(d)===1?' day ago':' days ago')};
 const MN={c:'Casual',r:'Ranked',f:'Friend'};
 const pic=(h,b)=>'<span class="hpc"><img alt="" src="'+(POR()[h]||'')+'">'+(BE(b)?'<i>'+BE(b)+'</i>':'')+'</span>';
 const row=e=>'<div class="mhr"><span class="rs '+(e.w?'w':'l')+'">'+(e.w?'W':'L')+'</span>'+pic(e.h,e.b)+'<span class="vs">vs</span>'+pic(e.oh,e.ob)+
  '<span class="in"><b>'+esc(e.on||HN(e.oh))+'</b><small>'+(MN[e.m]||'')+' · '+(e.r||0)+' turns</small></span>'+
  '<span class="ex">'+(e.m==='r'?'<b class="'+(e.rp>0?'up':e.rp<0?'dn':'nn')+'">'+(e.rp>0?'+':'')+(e.rp||0)+' RP</b>':'<b class="nn">'+(e.w?'Win':'Loss')+'</b>')+ago(e.t)+'</span></div>';
 const show=(list,back,who)=>{const M=document.getElementById('menu');let p=M.querySelector('.mpop');if(p)p.remove();p=document.createElement('div');p.className='mpop spop';
  p.innerHTML='<div class="uc pfe p9hw"><b class="st">Match history</b>'+(who?'<div class="psel" style="margin:2px 0 0">'+esc(who)+'</div>':'')+
   (list===null?'<div class="mhe">Loading…</div>':list.length?'<div class="mhl">'+list.map(row).join('')+'</div>':'<div class="mhe">No matches yet.</div>')+
   '<div class="us2"><button class="opr rm">Back</button></div></div>';
  p.onclick=e=>{if(e.target===p)p.remove()};p.querySelector('.opr.rm').onclick=()=>{p.remove();back()};M.appendChild(p);return p};
 window.__histMine=()=>show(SV.hist||[],()=>window.__pfOpen());
 window.__histOf=o=>{const back=()=>window.__pfShow(o);const id=o&&(o.uid||o.id);const real=id&&/^[A-Za-z0-9]{20,}$/.test(id)&&D();
  if(!real){show([],back,o&&o.n);return}show(null,back,o.n);
  D().collection('profiles').doc(id).get().then(s=>{const d=s.exists?s.data():{};const p=document.querySelector('#menu .mpop .p9hw');if(p)show((d.hist||[]).slice(0,20),back,o.n)}).catch(()=>{const p=document.querySelector('#menu .mpop .p9hw');if(p)show([],back,o.n)})};
 /* button in the profile windows */
 let cur=null;const _ps=window.__pfShow;window.__pfShow=function(o){cur=o;return _ps.apply(this,arguments)};
 const _po=window.__pfOpen;window.__pfOpen=function(){cur=null;return _po.apply(this,arguments)};
 setInterval(()=>{try{const f=document.querySelector('#menu .mpop .pfp');if(!f||f.querySelector('.p9hb'))return;const u=f.querySelector('.us2');const b=document.createElement('button');b.className='p9hb';b.textContent='📜 Match history';
   const o=cur;b.onclick=e=>{e.stopPropagation();if(o)window.__histOf(o);else window.__histMine()};f.insertBefore(b,u||null)}catch(e){}},300);
 /* Arabic */
 try{const A=window.__ARD;if(A){const add=(k,v)=>{if(!A[k])A[k]=v};add('📜 Match history','📜 سجل المباريات');add('Match history','سجل المباريات');add('No matches yet.','لا توجد مباريات بعد.');add('Loading…','جارٍ التحميل…');
   add('just now','الآن');add('# min ago','قبل # دقيقة');add('# h ago','قبل # ساعة');add('# day ago','قبل # يوم');add('# days ago','قبل # أيام');add('Win','فوز');add('Loss','خسارة');add('# RP','# نقطة');add('+# RP','+# نقطة');add('Casual · # turns','عادية · # أدوار');add('Ranked · # turns','مصنفة · # أدوار');add('Friend · # turns','صديق · # أدوار')}}catch(e){}
})();
