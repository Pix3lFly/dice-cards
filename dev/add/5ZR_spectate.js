/* 19 Dec (Pix): Spectate. While you are in a live match your profile says so (profiles/{uid}.lm = {mid, t, vs}, refreshed every
   45 s, cleared when the match ends). Your friends then see a "👁 Watch" button in their friends list; tapping it opens the
   board and shows that match as it happens, seen from your friend's side: both panels, the board, heroes moving, attacks and
   effects, the log. Nothing can be played while watching; "Leave" goes back to the menu. Needs Firestore rules v15
   (friends of either player may read a match and its moves). */
(function w(){if(typeof init!=='function'||typeof render!=='function'||!window.__lvX||!window.__ON||typeof menu!=='function'){setTimeout(w,600);return}
 if(window.__spec5)return;window.__spec5=1;
 const db=()=>window.__ON&&window.__ON.db,UID=()=>window.__FRON&&window.__FRON.uid;
 const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const WIMG='data:image/webp;base64,UklGRl4TAABXRUJQVlA4WAoAAAAQAAAAewAAcwAAQUxQSEcDAAANGQJJG7a9f+mXiOh/FCv4Io2nZdseSbJtq2poLf7/39S6EYIU5kO06v6woYffvN4aYC+PtxIMg6HHsA9KBhETMAHv5Znv+6UIfMFXfM4v/MTPjchbbsbYqv8+ea6UkVeZaGv91A/sEVnCn0n1lzQIkUpVRV6J0rcv+6IecZ1rJ75lacYYkdldoRlj/6E98koT+Lz1q+7yYz+yj2hYwCTe50F1rJwve41UXoHGSo7ZY/ueP73spXnLLI7jMPeDArEqPSfnOCHPSyzk3MfhwW4nzdt/zGnVWTaB6vXvf+869yH4HE1DOLdrHbcPDyAs4TyOsZ0JgZrz739fzUhA8lRiocl57WMekrCMCttZiDjn7Wjj0cTgY5omkSAPbRa0wsOAoUavUwxPJhZamiJBoksRCU9b55V5TDsNeUSaRMtGTUxYShN9ilRB24Tq8gEEgymCGBZV8xwetTLCMREETGy0WN7wTEGEGnu5TsMZlCNFIksvFahzzzGnsu8e8+hGw+IH2nCGboTru5r3NRRyGQttyYns1/IeOuEiGnXOI+cLB1WFg8ilNM7V2l4y17ZznpKLEZiTsb+r+3rc1uxnNJfiYVnbO/6+1odfVy8JzeWMUNsLt7Gv3zSHFS5q4Ho69/34EAxelCYjcT9ZCwmXNQGsRLnELUmMXiICSooLLh/4/wP//xY8IJBHvCABWxKCD0y8ENEkEaEVaSK5CJoWakQgJFAQvACJiWQ7nTM1Rg6qj27J4mlSo5r96nrbxnaNw9u8rQ0uXMLYr+dYV69++C0n37cdjev9PjuQBQst1n7dynWOfPhd1X8776t99CEYXC5TBtkG6Y71ybFe57/WtsYYQCQLJZgjZK6GMXbyNceN+4f3rm3f9gQMLlOAAnre7479ZcD9duvbh2uyvWwjUSK1QEIKOZrjVuM8A6h2A5VUMMHg4gTOsTmP7rZ4piAQIFpKmgXu89xH36YcKIEAiQlg0MIgWR6LSqWPhiQaeWjiAyS0ZFQtjn0cLVWjlRB5WoCEgMl5blvKBUl7X9fbbbL/d09oXqUiOfeX/747i85iWPT88MM//P3Dc4RXnxBbEmNYTmPE8JoVXe9/v60SFyOSfbtu0ybkeQBWUDgg8A8AAPA9AJ0BKnwAdAA+KRKGQqGhCiUvOgwBQliAL3IDtHnz3m22P+2fg7nDjx9qX7/0Y+sn82+wf+lX/C/tvXf8w/7Pf7X/D+9H+t3ss/u/qAf1X/K9aB+2/sAfrT6a/7ffCD+537PeyHeIf5/6sfXHzFepvcH1/c0fUpqZdpf6/5bvmj/geNO1p/n/y5/Krmxss/5v8xucbtr/y06HWgH+Wv936dH97/kfyu91vz3/0v8p8BX8r/qP+b/vP7uf5D///VV7Cf3L9j/9fASq6jLALOFmkuKvzeN0q1IlEiT8z2wpPt8ybeDd76berklFfmwCSsVhCbgXeOaJK633Q2dLDsjzANERMN4qLokUlD7OaRBBH0lk64mUsc0WEDnkf//9Bm2MjbvEbXsTxhnZRHNCx3tKJ1u+PfvCariCvsJ9cWmgwzbYcKq8uuwsnbxq21ZT7jnX9w6K2TNu3P90Fn9P68Tpy6jc0Zf991UeRF4hl0ddywUSXh8fUqiJGZ+HEeNLKFQrFmj6wfZUP6ZR+g85m96rZiqeRIo3dfWHRrCfDJpg5YJayB8Wd3RLXcA3SeKAjw8Y0aekaiAG1NgfFbeu4IuqoLaz81XL3hwEuoOcho2o6PIO7Cn08LLh1r6Vb9kQsR6VR/JtwwibJMEK7DYEVxjxOzszM4UMgAD++hJisNbeRSNKNvjAga3mSmX9hS7/XonG3FNmCXuoOvOwqSzwb1Oiwi/xBtoR1RYQwivDg/uA9L64X8xjUciUm67dkZPHd6E+sBjtEt55n90HwUboMy3/mVaxfzcQnue3D/97dXB3ltvC0myHjNf9eBHrJ2iG3tgq5AW/vd1nJxBeJntnn/+TPLLwrYoiCjQJBEFOI52cCJE/7LnwdSSUm3HXISl/M/dWwzGn/UqpAolYbQwC3/YqMAgIFuCIOSfOij6TCYCqMO68zYsU4k5eRw8iM5V/qJCGkeZvYfgzGQwyI2bb0zTaa/BJRPejgc9PFUnz1FkRkmFBwAvmusVEtDlZCSanYAVPJqlU4BbhfhcFdcmJ8QbQCDyWFCuGSvsTzMKG/BKQy/krEUbC82zBkNxn+ELkojhGrA0ghDbEiDH4NEkb5GCcvhRvdcOL/4VyQXlyhypkeqQ7dl0y3yJ+pmb663fxSzFoo0sKqRbkH0N6aixazHk79ctzBym/2WpUOnhL1Uc6FnGwIRBd8hvTEyV572pw2z1+2MrvMd1fnuf/oup70iQuGNf5SNn5QPDClEj5Roi8uHhG2a0obUfnibgzs9rHOmf21alb7dbm/qrEjmR5LW/GgZZ7u8BFWNiXnsMfgMERgiZgTZ8cYamP40aVMKQz6abRI3kJ9oMIWs/AZfFHdK+wtOFfs4A7klmNoLtwW98lwam3CEmVbmbu7TPkXTl8tOPXqAdkgILO1r8gBA9fft9z7IFa8h5If5sj7w/kD6fSxY27kRnRzZhlAFzI+gX06VpLw+V0BwGOp+bn79CWa0yQwgLxxMlAM+imvfd8gdpvsNj6Ngt6AnshfyzHKRSu2uWYB7MHu04EB3RjMdRxEOtP/XKKrRQGv/i6hbMIIWcOrJAKNUOnlSdiT+5L2pHegmVCIlWDgrLzDhnLgmY2QscPE3vUx3ftSsJ/0R1kwwkK0jv3hc5f21lzKripjOJpr3z5LAlbaxHiWx6f4jfa4I9k7cpytgnRQ1JK07izTccX/YHeORc8xv2QrsNeyZRZYGdtCvenLMPb98sghNLIWIXfm/gwLDBVdRCpOwictnPM0II1eBgO0N1jtiaxB1EaBjX3l/W8RC7Qgb7aq32HPPz/egkldJFrOOKY5oE9I7ib4k+k/R+JuaSNebViIq3+foPty846/CcFKV7zJBqtk9FSIHXO0pnsGQRNb52LMZr9+jOR/3HcRq8S+5CMsBG64hcpxJIz7bvR4HyGWuBJgwSE191M8vc1nNpqzWnkFLQKIu2j+3OOF1C9wz8fIfejNyHWXLdbNKzL3z9gKsfdzNj1RXys5S84wm4+exHn70zJ+X8vrQ10Rwrh2BXJWpySfDIqioUGb8qAIq6VB/+cLqCiUJyZ/7u0UpbEZq7BuFXrJS7XtG6Rj6kDp46z2NtWkCXDOHgW6MuQoFI9jGPt8KCUIF6cdDjSUzUyVYceTKTV6t/YoV48YOt1Y5+PfI77+J7UfEFtQ4vteAwxTsy+3t3fT6RDeVU3JjlcElkNVHouabPnklWn05yuD9ustJRT1KAIa3E+xzatXpcguNFvNt4hts+56gJ69R9u9ZXNxMvTJSHxp43mbhs2L6xJvs5eUKKi5xWAn3oQEf40CyOztRox2xk+XAeVs0P6Q693AlLuS1YFhS+U81axfSkAUdN8glFkYYUxOBWHWnFGtKZn64KZcfiRNaVqwdiYQugjEoaaIPArY9r5q9TGrjcLFABWTAAANW83ReS1SbSYRV83EErin9IKeh9kgWHqgde8M29+yFAMhgH/bm5aOoRZiHEqwDHh2bkU8Dum25obiynC3QVgZFzUH+es3oIG9O8NNuelK4QvYNwxyzJICSi6QVpfRrWjgKWU8teYHAiVKtWOXfkJ12i//PGgQ4/+cqF6m/LObOEgrxLdzngZeGZRVkUD1sj3T8LC7PUmxfipxY1o/Km1jIX1Sf3OodCFdwG7ofkC+DycREjuGRfAlCSDKBnlhv3sqzarKxEcGX+DdTpSocj6L0hUANcMM6mcRDPR/OJlwu7pQaTlXdHdDWVeL8YmJL4SSq+dpThyLgbt1VC/0PZ+RAUhSEnkOg0/tp8d467Lcw5Lr9O1sQY9rj5mhnRtx8SBUtpDNRfCiIZR6YdeR0rybqMMPx+FcJTFAuvZMYbNxMRtM8I1yDrUyfPsCIgnxQVfDWCtKs0PzLeRnP/Flu756zy2+cpzWAXaNgG/+nJbMerj6oNJNenV02KVKlWW5f2DIzcLoTKz8w88GEQ9zgtM1oKkkn0YXwGP7auPbAkm/uTYcSWJOh4Ni2PefjmcLDWaZYuASi+btz36ugn28dChPPvhBiBMIo+KqyoriCs1YL5OnGwwkB9gLW5OTx9/2OR4QqAyO7ohAwRQp5Ixg+CNV/suWW2TDAY/cn6eSYicuCHctLXFDz1lOHzY0dVLmLxGAgeh2GN4LcaFMcLYyP91NzElyUvWtWSqN2ZAczN6i22oyFTcE+fY+36X7Ghk47XuhoT3zsKUJAxXWLbTIGpQ4yGEeO2ARiiuYG3CuV7nGcpPdQ+UZnKZPaL7BSuZE/U3RWGk3Q8ySnYQHGxTY/62ojRltnIluoJUSHTP0jOzLs8hbmaKMKo4KFSbeOnEQ5FmzGcQyb5t4y+LCeCA9cvXX2uRlxGfNpptMH6DM5mEnX5d6veofluYxG22+Kx905liFFGhuJBsUCNyxNaYXWDe8THdFVYOboo87nzXmqVtBWCDvcpsx5bYmgPY2YbOg7bekL1Sa15gA/F50aaNQKw86yX1xapXxER3I4jwtV2wq501HkAj99O+knmNFA6zKreY10Ax73lKJp3/5b+4Lc0GMrS78Oy1r1YveFqHZ+YVY5GUG7UoUEW5i73kKR2GHH+5sShabYCGZNkZiMo/sd7hslHMSHRG0Fe6n6I23j84qWfwZmh6fLLuaRd87KWmlmQw+74Q/ECZ45bVbt4+77H0ntqGz/a2OEN30f8guFRWNNqewb/ZonNL5PdfDnQYpD2c4rTg3nmuv5PuGtIQbaLcIxqWnEJFgMqWTU3lKurehxh/ta/8l8at4YHOPSesvRa0A6L4YrbuOqoMl4zbwvBSiSbQsYgxPB3w2FkP+arrE1kSBTNajkwAwN7yROlUDT8MftqMr6qadZS8d5dgv/OT8ehJDSPOhMeZ6YYJ7ONxbS/AXsUdu/V6sfVjZJYbxYPpzr0Ei84Ka4XcaBQlXseAO9pAG/lhLa/9pAuu83b438Q+FEjb38+ToW77Lq/0K6COxwYF++qtRVFrKjbzwfIWg0RyBaaWBFv9WjyPQIITKLYwOzYdCgVtEhEIqGIjfzwFqiNCY5mQIRRn9O65RuR9Clqvzz/pvQdtKl6esLiQfe/nTRjDMf1qAF8/+pJVnzXaBPXLBlWacGVER6csEF6nLIRxGD8VUW25DfMTvjruvg6PjsukFk+gH+P2HQDM2qL0vaoV2NeSqF2AOBaqz1fjTDIrKVm6JHxeMH6TQCt6/hGUjBWSGI44ZBbbZF4WrHm60Vr/7iKv2DCqv7WOymJRObqAA3gJ8N8m71Hc8PJIF8JXqkJjrStjJj2vWkrP+3wy1pJE/TORfcK/c+0AjFVe/VyKaOXScGEwneVH09D5oUkPFO5pEyxCeDcrtw5fN9yNipa9meAIjL3bDkG9Yl9r/RSd14d3ASZ7O35Am3M3hwkrE+0bzCaNIk91czkJHA6QgGc1RlJXqc3vWJW+6R/OTrTvKP9SOywqxOnpaxUxyljCAo+iMuIYF8UtWWEsCmkjP1Y/SCFBuVg/kxG0cv3cZ4GOZgzXYqAxCmzRpjgHmqfxDbUqu47JkQj48UZ3WUM8pnD7CII/IPw2b90A1epauZFsBErQ12yu4p/vOo/SKIYxmkg2lauSr7OrTGjkzmV6KwJDscbszKj9N+4gt+zJ/jYvRZV5+rJyKYlw4W3U+xHgCTp6c9plyOShW8oW6Go98Cm6v7Lke+k8TZpH6oaU/oTQ/f3vFaWJBkJm0sq3dimAt4nbqso1WYwK9IM2U8cS8zIC8bmmUO2RcmNj/GWQpVEvR1AMuM6uLQEpqX9aoyDITvxPannuXu0QB2QelhiHXjpuQhHVVjWpJMIbaSbE7hodh6xmAiMdWMmLkxt9epovhUtsfXQMhJjdMjSDzqBvkdNz8saHl8L5inX1IzuXOUxrA6K8nTr69Hp4NDY7pxsYSowPhx9xeY4pXUd7fb9Hmf3qfbKNiUSbH+b8+0FuSsJ7iWgk2sB6rEW2yrZMrk07nzJBRBsMnebXVu2JW5sKJ/dzxjHzY0/oc8HOstsMFO9GaoRLIpunUt4v5cQ4/GbmOrg4X9Er5l9CrAXAyy6BdaYKYuUFvOmo8YgdlkkpXGBWGXYvPHcLzTXzCc2AC7+gMof4n8TPwPCD77I/PlgwGeQasypUUz5apT3V/gabtHY8HKDMYYWtuEjLP+qMkQgf1+HtTof/gGJorfwv3j5hPSv46S2jDJqHXALL4IH0RL0qWGdoadISu7CsqaSH+p59ayrdf55zZyI55E3Cw3xSaXXH6DrjqZ0RgpgowHSihBMf6oPpgnWzHFSWCDm45kH2QvBhGlF5VSxOw7r5WoFofdl44cP+0sbagAb+qD6CSFqhEVKUMS+z6/4KIf/xttArNN9kMr/ETuy6p9mOULFUKEHLZiz5qWw6M6/zJjpqlGGf1S+h/AIBOnfJfjvX/A7uehGmf/7sc9dNUAAAAA==';
 const tr=s=>{try{return SV.lang==='ar'&&window.__ARD&&__ARD[s]?__ARD[s]:s}catch(e){return s}};
 /* ---------- 1) tell friends I'm in a live match ---------- */
 let lmMid=null,lmT=0;
 setInterval(()=>{try{const D=db(),u=UID();if(!D||!u)return;let L=null;try{L=__LIVE()}catch(e){}
   const on=L&&L.started&&!L.done&&L.mid&&!over;
   if(on&&(lmMid!==L.mid||Date.now()-lmT>45000)){lmMid=L.mid;lmT=Date.now();D.collection('profiles').doc(u).set({lm:{mid:L.mid,t:Date.now(),vs:String(L.themName||'').slice(0,20)}},{merge:true}).catch(()=>{})}
   else if(!on&&lmMid){lmMid=null;D.collection('profiles').doc(u).set({lm:null},{merge:true}).catch(()=>{})}}catch(e){}},2000);
 const liveOf=id=>{try{const p=window.__frPr&&__frPr(id);const lm=p&&p.lm;return lm&&lm.mid&&Date.now()-lm.t<120000?lm:null}catch(e){return null}};
 /* ---------- 2) Watch button in the friends list ---------- */
 const st=document.createElement('style');st.textContent=`

#wbar{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(env(safe-area-inset-bottom,0px) + 14px);z-index:9500;display:none;align-items:center;gap:10px;
 padding:8px 10px 8px 16px;border-radius:999px;background:linear-gradient(180deg,#2a3b78,#141d45);border:2.5px solid #ffd35a;box-shadow:0 6px 16px rgba(0,0,0,.55);
 font:400 15px/1.1 'Lilita One',system-ui,sans-serif;color:#fff;white-space:nowrap;max-width:94vw}
#wbar .ey{font-size:20px}#wbar .tx{overflow:hidden;text-overflow:ellipsis}#wbar small{display:block;font:700 11px system-ui;color:#bcd3ff}
#wbar .wsp{padding:0 10px 2px!important;background:linear-gradient(180deg,#5fb4ff,#1f5fc8)!important;-webkit-text-stroke:2px #0a2a5a!important;min-width:46px}
#wbar button{height:34px;padding:0 16px 2px;border-radius:17px;border:2px solid #fff3c0;background:linear-gradient(180deg,#ff6b5a,#c01f1f);color:#fff;
 font:400 16px 'Lilita One',system-ui;-webkit-text-stroke:2px #5a0a0a;paint-order:stroke fill;cursor:pointer}
html.wtch #hand,html.wtch #bot .act,html.wtch #qb,html.wtch #tipc,html.wtch #st,html.wtch .bfr,html.wtch #intro,html.wtch #fgt,html.wtch #upm,html.wtch .cmx .wd,html.wtch #app>.act,html.wtch #tb{display:none!important}`;document.head.appendChild(st);
 setInterval(()=>{try{document.querySelectorAll('#menu .fbt').forEach(b=>{const m=(b.getAttribute('onclick')||'').match(/fbat\('([^']+)'\)/);if(!m)return;const id=m[1],lm=liveOf(id);
   let x=b.parentElement.querySelector('.fbt.wch');if(lm&&!x){x=document.createElement('button');x.className='fbt wch';x.innerHTML='<img alt="" src="'+WIMG+'"><small>'+tr('Watch')+'</small>';x.onclick=e=>{e.stopPropagation();askWatch(id)};b.before(x)}
   else if(!lm&&x)x.remove();b.style.display=lm?'none':''})}catch(e){}},700);
 function askWatch(id){const f=window.__frPr(id)||{},fl=(window.__friends&&window.__friends()||[]).find(x=>x.id===id)||{},nm=String(fl.n||f.name||'?').replace(/[<>&"']/g,''),lm=liveOf(id),vs=lm&&lm.vs?String(lm.vs).replace(/[<>&"']/g,''):'';
  window.__wNo=()=>{const q=document.querySelector('#menu .mpop');if(q)q.remove()};window.__wGo=()=>{const q=document.querySelector('#menu .mpop');if(q)q.remove();watch(id)};
  const h='<b class="st">'+tr('Watch match?')+'</b><p>'+tr('Watch')+' <b>'+nm+'</b>'+(vs?' vs <b>'+vs+'</b>':'')+' '+tr('live?')+'</p><div class="us2"><button class="opr" onclick="__wGo()">'+tr('Yes, watch')+'</button><button class="opr rm" onclick="__wNo()">'+tr('No')+'</button></div>';
  const M=document.getElementById('menu');let p=M.querySelector('.mpop');if(p)p.remove();p=document.createElement('div');p.className='mpop spop';p.innerHTML='<div class="uc pfe p9o">'+h+'</div>';p.onclick=e=>{if(e.target===p)p.remove()};M.appendChild(p)}
 /* ---------- 3) watching ---------- */
 let W=null;
 const bar=()=>{let b=document.getElementById('wbar');if(!b){b=document.createElement('div');b.id='wbar';b.innerHTML='<span class="ey">👁</span><span class="tx"></span><button>'+tr('Leave')+'</button>';document.body.appendChild(b);b.querySelector('button').onclick=leave}return b};
 const NOOP=['__turnPop','ai','next','play','end','escape','move','attack','shopv','draw','autoUp','ask','fp','bl','bs','pk','doRoll'];
 function freeze(on){NOOP.forEach(n=>{const f=window[n];if(typeof f!=='function')return;if(on){if(f.__wo)return;const g=function(){if(window.__watching)return;return f.apply(this,arguments)};g.__wo=f;window[n]=g}})}
 async function watch(fid){const D=db();if(!D)return;const lm=liveOf(fid);if(!lm)return;
  let m;try{const s=await D.collection('matches').doc(lm.mid).get();m=s.exists?s.data():null}catch(e){m=null}
  if(!m||m.done){try{window.toast?toast(0,tr('That match has ended'),'#ffd166'):alert(tr('That match has ended'))}catch(e){}return}
  const a=fid,b=m.a===fid?m.b:m.a;
  window.__watching=1;freeze(true);document.documentElement.classList.add('wtch');
  /* a quiet local board: start a normal match without the intro, then keep its rules asleep */
  try{window.__mmOK=1;mode='casual';document.getElementById('menu').style.display='none';init()}catch(e){console.warn('watch init',e)}finally{window.__mmOK=0}
  try{busy=1;cur=0;over=0;FT=null}catch(e){}
  ['intro','fgt','upm','ov'].forEach(k=>{const e=document.getElementById(k);if(e)e.style.display='none'});
  W={mid:lm.mid,a,b,un:[],last:{},q:[],off:{},lastDue:{},names:[(window.__frPr(fid)||{}).name||'',lm.vs||''],h0:null,h1:null,over:0};
  const B=bar();B.style.display='flex';B.querySelector('.ey').textContent='👁';B.querySelector('.tx').innerHTML=esc(W.names[0])+' <span style="color:#ffd35a">vs</span> '+esc(W.names[1])+'<small>'+tr('Watching live')+'</small>';
  const col=D.collection('matches').doc(lm.mid).collection('m');
  [a,b].forEach(sd=>{let first=true;W.un.push(col.where('s','==',sd).onSnapshot(q=>{if(!W)return;const its=[];
     q.docChanges().forEach(ch=>{if(ch.type!=='added')return;const d=ch.doc.data()||{};let L=[];try{L=d.it||JSON.parse(d.j||'[]')}catch(e){}L.forEach(x=>its.push({n:d.n||0,x}))});
     its.sort((p,q)=>p.n-q.n);
     if(first){first=false;/* catch up: only the newest state of this side */const sn=its.map(i=>i.x).filter(x=>x&&(x.k==='s'||x.k==='pass')).sort((p,q)=>(p.t||0)-(q.t||0)).pop();if(sn)stateFrom(sd,sn,true);return}
     its.forEach(i=>queue(sd,i.x))},e=>console.log('watch',e&&e.code)))});
  W.tick=setInterval(()=>{if(!W)return;const now=Date.now();W.q.sort((p,q)=>p.due-q.due);while(W.q.length&&W.q[0].due<=now){const {sd,x}=W.q.shift();try{runX(sd,x)}catch(e){console.log('watch run',e)}}},40);
  try{render()}catch(e){}}
 function queue(sd,x){if(!W||!x)return;const now=Date.now();if(W.off[sd]==null)W.off[sd]=now-(x.t||now)+200;let due=(x.t||now)+W.off[sd];if(due<(W.lastDue[sd]||0))due=W.lastDue[sd];W.lastDue[sd]=due;W.q.push({due,sd,x})}
 const X=()=>window.__lvX;
 const FLIPT=[[/^Attack player!$/,'Enemy attacks you!'],[/^Enemy attacks you!$/,'Attack player!'],[/^You use (.+)$/,'Enemy uses $1'],[/^Enemy uses (.+)$/,'You use $1']];
 const flipT=t=>{t=String(t);for(const [r,s2] of FLIPT)if(r.test(t))return t.replace(r,s2);return t};
 function stateFrom(sd,x,full){const S=sd===W.a?x.d:X().mir(x.d);if(!S||!P)return;
  for(let k=0;k<2;k++){const s=S.P[k],d=P[k];if(!s||!d)continue;const h0=d.h,bt0=d.bt,sk0=d.skn;
   for(const key in s){const v=s[key];d[key]=(key==='hand'||key==='deck'||key==='disc')?(v||[]).map(o=>X().deC(o)):(v==null?v:JSON.parse(JSON.stringify(v)))}
   if(d.h!==h0||d.skn!==sk0)try{window.setModel&&setModel(k,d.h)}catch(e){}
   if(d.bt!==bt0)try{window.__3&&__3.setTile&&__3.setTile(d.base)}catch(e){}}
  for(let i=0;i<24;i++)if(T[i]!==S.T[i])T[i]=S.T[i];
  round=S.round;SD=S.SD;if(S.logs)logs=S.logs.slice();cur=S.cur;busy=1;
  if(window.__vt&&S.vt){window.__vt[0]=S.vt[0];window.__vt[1]=S.vt[1]}
  if(window.__burn&&S.burn)[0,1].forEach(k=>{const b=S.burn[k];window.__burn[k]=b?{tiles:b.tiles.slice(),last:b.last,gid:typeof gid!=='undefined'?gid:0}:null});
  try{render()}catch(e){}
  if(S.over&&!W.over){W.over=1;const win=P[0].hp>0&&P[1].hp<=0,lose=P[0].hp<=0;const B=bar();B.querySelector('small').textContent=win?W.names[0]+' '+tr('wins!'):lose?W.names[1]+' '+tr('wins!'):tr('Match over')}}
 function runX(sd,x){if(!W)return;
  if(x.k==='s'||x.k==='pass'){stateFrom(sd,x,true);return}
  if(x.k==='e'){const o=sd===W.a?(i=>i):(i=>typeof i==='number'?1-i:i),a=x.a||[],I=n=>X().inner(n),call=(n,args)=>{const f=I(n);if(typeof f==='function')try{f.apply(null,args)}catch(e){}};const e=x.e;
   if(e==='fl')call('fl',[o(a[0]),a[1],a[2]]);else if(e==='to')call('toast',[o(a[0]),sd===W.a?a[1]:flipT(a[1]),a[2],a[3]]);else if(e==='lv')call('lvl',[o(a[0])]);else if(e==='ro')call('roll',[a[0]]);else if(e==='la')call('lab',[o(a[0]),a[1]]);
   else if(e==='ca')call('cast',[a[0],o(a[1]),o(a[2]),a[3]]);else if(e==='ak')call('atkFx',[o(a[0]),o(a[1]),a[2],(a[3]||[]).map(l=>[o(l[0]),l[1],l[2]])]);
   else if(e==='mf')call('__monFx',[o(a[0]),a[1],a[2]]);else if(e==='x2')call('__x2',[]);else if(e==='mo')call('mfight',[o(a[0])]);return}
  if(x.k==='emo'){try{window.__emoShow&&__emoShow(sd===W.a?0:1,x.i)}catch(e){}return}
  if(x.k==='ff'||x.k==='left'){const B=bar();B.querySelector('small').textContent=(sd===W.a?W.names[0]:W.names[1])+' '+(x.k==='ff'?tr('gave up'):tr('left'))}}
 function leave(){if(!W)return;const back=W.back,tb=W.tab;W.un.forEach(f=>{try{f()}catch(e){}});clearInterval(W.tick);W=null;window.__watching=0;document.documentElement.classList.remove('wtch');
  const B=document.getElementById('wbar');if(B)B.style.display='none';
  try{over=1;busy=1}catch(e){}try{if(typeof gid!=='undefined')gid++}catch(e){}
  try{document.getElementById('menu').style.display='flex';tab=back?(tb||'main'):'comm';menu()}catch(e){}
  const sb=document.querySelector('#wbar .wsp');if(sb)sb.remove();
  if(back)setTimeout(()=>{try{back()}catch(e){}},50)}
 /* ---------- 4) replays (the same quiet board, fed from a recording instead of the server) ---------- */
 function replayRun(rec,back){if(!rec||!rec.items||!rec.items.length)return;if(W)leave();const tb=typeof tab!=='undefined'?tab:'main';
  window.__watching=1;freeze(true);document.documentElement.classList.add('wtch');
  try{const q=document.querySelector('#menu .mpop');if(q)q.remove()}catch(e){}
  try{window.__mmOK=1;mode='casual';document.getElementById('menu').style.display='none';init()}catch(e){console.warn('replay init',e)}finally{window.__mmOK=0}
  try{busy=1;cur=0;over=0;FT=null}catch(e){}
  ['intro','fgt','upm','ov'].forEach(k=>{const e=document.getElementById(k);if(e)e.style.display='none'});
  const it=rec.items;W={mid:null,a:'A',b:'B',un:[],q:[],off:{},lastDue:{},names:rec.names||['',''],over:0,back,tab:tb,rp:{i:0,vt:0,last:Date.now(),sp:1,t0:it[0].t}};
  const B=bar();B.style.display='flex';B.querySelector('.ey').textContent='🎬';B.querySelector('.tx').innerHTML=esc(W.names[0])+' <span style="color:#ffd35a">vs</span> '+esc(W.names[1])+'<small>'+tr('Replay')+'</small>';
  let sp=B.querySelector('.wsp');if(!sp){sp=document.createElement('button');sp.className='wsp';B.insertBefore(sp,B.querySelector('button:not(.wsp)'))}sp.textContent='1×';
  sp.onclick=()=>{if(!W||!W.rp)return;W.rp.sp=W.rp.sp>=4?1:W.rp.sp*2;sp.textContent=W.rp.sp+'×'};
  /* first state straight away */
  const f=it.findIndex(x=>x.k==='s');if(f>=0){try{stateFrom('A',it[f],true)}catch(e){}}
  W.tick=setInterval(()=>{if(!W||!W.rp)return;const R=W.rp,now=Date.now();R.vt+=(now-R.last)*R.sp;R.last=now;
   while(R.i<it.length&&it[R.i].t-R.t0<=R.vt){const x=it[R.i++];try{runX(x.o?'B':'A',x)}catch(e){console.log('replay run',e)}}
   if(R.i<it.length){const gap=it[R.i].t-R.t0-R.vt;if(gap>2500)R.vt+=gap-400}
   else if(!R.done){R.done=1;const sm=bar().querySelector('small');if(sm&&!W.over)sm.textContent=tr('Replay over')}},40);
  try{render()}catch(e){}}
 window.__replayRun=replayRun;
 window.__watch=watch;window.__watchLeave=leave;
 try{const A=window.__ARD;if(A){const add=(k,v)=>{if(!A[k])A[k]=v};[['Watch','شاهد'],['Watch match?','مشاهدة المباراة؟'],['live?','مباشرة؟'],['Yes, watch','نعم، شاهد'],['Leave','مغادرة'],['Watching live','مشاهدة مباشرة'],['That match has ended','انتهت هذه المباراة'],['wins!','يفوز!'],['Match over','انتهت المباراة'],['gave up','استسلم'],['left','غادر'],['Replay','إعادة'],['Replay over','انتهت الإعادة']].forEach(([k,v])=>add(k,v))}}catch(e){}
})();
