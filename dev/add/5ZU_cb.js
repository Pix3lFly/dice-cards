/* 19 Dec (Pix): Colorblind mode (Settings → "Colorblind mode", default Off). When on, the red / green pairs players must tell
   apart become blue / orange: the HP bars (you blue, the foe orange), the floating damage / heal numbers and the coloured
   toasts. Heal numbers also get a ♥ so they don't rely on colour at all. SV.set.cb = true when on. */
(function w(){if(typeof SV==='undefined'){setTimeout(w,500);return}
 if(window.__cb5)return;window.__cb5=1;
 const on=()=>!!(SV.set&&SV.set.cb);
 const cls=()=>{try{document.documentElement.classList.toggle('cbm',on())}catch(e){}};cls();setInterval(cls,1000);
 const st=document.createElement('style');st.textContent=`
html.cbm #hud .hc .bar i{background:linear-gradient(180deg,#5fb4ff,#1f6fe0)!important}
html.cbm #hud .hc.e .bar i{background:linear-gradient(180deg,#ffb54a,#e07a10)!important}
html.cbm #menu .mpop .mhr .rs.w{background:linear-gradient(#5fb4ff,#1f6fe0)!important;border-color:#cfe6ff!important}
html.cbm #menu .mpop .mhr .rs.l{background:linear-gradient(#ffb54a,#e07a10)!important;border-color:#ffe2b8!important}
html.cbm #menu .mpop .mhr .ex b.up{color:#7cc4ff!important}html.cbm #menu .mpop .mhr .ex b.dn{color:#ffb054!important}`;document.head.appendChild(st);
 /* red-ish → orange, green-ish → blue (only when the mode is on) */
 const hex=c=>{const m=/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(String(c||'').trim());if(!m)return null;let h=m[1];if(h.length===3)h=h.split('').map(x=>x+x).join('');return [0,2,4].map(i=>parseInt(h.substr(i,2),16))};
 const map=c=>{if(!on())return c;const v=hex(c);if(!v)return c;const [r,g,b]=v;
  if(g>r*1.25&&g>b*1.1&&g>90)return '#4aa8ff';
  if(r>g*1.6&&r>b*1.6&&r>120)return '#ff9d1f';return c};
 window.__cbC=(t,c)=>{if(!on())return [t,c];if(typeof t==='string'&&/^\+\d/.test(t))t='♥'+t;return [t,map(c)]};
 /* Settings row (menu Settings and the in-game settings bubble), right after Vibration */
 const tr=s=>{try{return SV.lang==='ar'&&window.__ARD&&__ARD[s]?__ARD[s]:s}catch(e){return s}};
 setInterval(()=>{try{document.querySelectorAll('.sbub').forEach(b=>{if(b.querySelector('.cbset'))return;const r=document.createElement('label');r.className='fr3 st cbset';
   r.innerHTML='<b>'+tr('Colorblind mode')+'</b><select><option value="0">'+tr('Off')+'</option><option value="1">'+tr('On')+'</option></select>';const s=r.querySelector('select');s.value=on()?'1':'0';
   s.onchange=()=>{SV.set=SV.set||{};SV.set.cb=s.value==='1';try{sv()}catch(e){}cls();try{typeof render==='function'&&P&&render()}catch(e){}};
   const v=b.querySelector('.vibset')||[...b.children].find(x=>/Graphics|الرسومات/.test(x.textContent));v?v.after(r):b.appendChild(r)})}catch(e){}},500);
 try{const D=window.__ARD;if(D){if(!D['Colorblind mode'])D['Colorblind mode']='وضع عمى الألوان';if(!D['On'])D['On']='تشغيل';if(!D['Off'])D['Off']='إيقاف'}}catch(e){}
})();
