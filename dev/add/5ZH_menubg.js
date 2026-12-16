/* v5 (16 Dec 19:27, Pix): the game board (and its HP bars, turn banner, hand cards, tips) showed behind / through the main menu's
   Play page. While the menu is open: the whole game layer is hidden, and the Play page picture covers the full screen behind the
   menu (also where the menu itself does not reach, e.g. when it is scaled). */
(function w(){const mn=document.getElementById('menu');if(!mn||!document.body){setTimeout(w,400);return}
 const st=document.createElement('style');st.textContent=`
html.mnOn #app,html.mnOn #hud,html.mnOn #tb,html.mnOn #tipc,html.mnOn #qb,html.mnOn #gl,html.mnOn #st,html.mnOn #bctb,html.mnOn #bot,html.mnOn #rs,
html.mnOn body>.act,html.mnOn body>.bfr,html.mnOn body>.sttip,html.mnOn #hand:not(.hghost){visibility:hidden!important}
#mnbg{position:fixed;inset:0;z-index:7;pointer-events:none;display:none;background:#1b2a4a url(m/pbg_P.webp?v=1) center bottom/cover no-repeat}
html.ls5 #mnbg{background:#1b2a4a url(m/pbg_L.webp?v=1) center/cover no-repeat}
html.mnOn #mnbg{display:block}
html.mnOn:not(.mnPlay) #mnbg{background:linear-gradient(#24365e,#141c33)}`;document.head.appendChild(st);
 const bg=document.createElement('div');bg.id='mnbg';document.body.appendChild(bg);
 const H=document.documentElement;
 const chk=()=>{const on=getComputedStyle(mn).display!=='none'&&mn.style.display!=='none';H.classList.toggle('mnOn',on);H.classList.toggle('mnPlay',on&&mn.classList.contains('bt4'))};
 new MutationObserver(chk).observe(mn,{attributes:true,attributeFilter:['style','class']});setInterval(chk,300);chk();
})();
