/* 19 Dec (Pix, quick win): phone vibration in matches — your dice card / roll, taking a hit, being stunned or frozen,
   winning and losing. Settings (menu and in-game) get a "Vibration" On / Off row (SV.set.vib, default On).
   Phones / browsers without vibration simply do nothing (iPhones don't support it in the browser). */
(function w(){if(typeof hurt!=='function'||typeof play!=='function'||typeof log!=='function'||typeof SV==='undefined'){setTimeout(w,500);return}
 if(window.__vib5)return;window.__vib5=1;
 const on=()=>!(SV.set&&SV.set.vib===false)&&navigator.vibrate;
 let last=0;const vb=(p,force)=>{try{const t=Date.now();if(!on()||(!force&&t-last<120))return;last=t;navigator.vibrate(p)}catch(e){}};
 window.__vib=vb;
 const _pl=play;play=function(i){if(i===0)vb(18);return _pl.apply(this,arguments)};
 if(typeof doRoll==='function'){const _dr=doRoll;doRoll=function(){vb([12,40,12]);return _dr.apply(this,arguments)}}
 const _h=hurt;hurt=function(i,d,src){const b=(P&&P[i])?P[i].hp:0;const r=_h.apply(this,arguments);try{if(i===0&&P[0].hp<b){const big=b-P[0].hp>=8;vb(big?[60,30,90]:45)}}catch(e){}return r};
 const _lg=log;log=function(t){try{if(t==='You are stunned!'||t==='You are frozen!')vb([70,50,70,50,70],1)}catch(e){}return _lg.apply(this,arguments)};
 if(typeof fin==='function'){const _f=fin;fin=function(win){try{vb(win?[40,40,40,40,140]:[300],1)}catch(e){}return _f.apply(this,arguments)}}
 /* Settings row (menu Settings and the in-game settings bubble) */
 setInterval(()=>{try{document.querySelectorAll('.sbub').forEach(b=>{if(b.querySelector('.vibset'))return;const r=document.createElement('label');r.className='fr3 st vibset';
   r.innerHTML='<b>Vibration</b><select><option value="1">On</option><option value="0">Off</option></select>';const s=r.querySelector('select');s.value=(SV.set&&SV.set.vib===false)?'0':'1';
   s.onchange=()=>{SV.set=SV.set||{};SV.set.vib=s.value==='1';try{sv()}catch(e){}if(SV.set.vib)vb(40,1)};
   const g=[...b.children].find(x=>/Graphics|الرسومات/.test(x.textContent));g?g.after(r):b.appendChild(r)})}catch(e){}},500);
 try{const D=window.__ARD;if(D){if(!D['Vibration'])D['Vibration']='الاهتزاز';if(!D['On'])D['On']='تشغيل';if(!D['Off'])D['Off']='إيقاف'}}catch(e){}
})();
