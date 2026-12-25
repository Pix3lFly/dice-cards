(async()=>{const W=t=>new Promise(r=>setTimeout(r,t));menu('shop');stab('gg');await W(3000);
 const S=()=>[document.scrollingElement,...document.querySelectorAll('body *')].filter(e=>e.scrollHeight>e.clientHeight+20&&e.clientHeight>50&&/(auto|scroll)/.test(getComputedStyle(e).overflowY));
 const sc=S();const o=['scrollers: '+sc.map(e=>(e.id||e.className||e.tagName)+' '+e.scrollHeight+'/'+e.clientHeight).join(', ')+' adb '+document.querySelectorAll('.adb').length];
 sc.forEach(e=>e.scrollTop=e.scrollHeight);await W(300);o.push('before '+S().map(e=>(e.id||e.className)+':'+e.scrollTop).join(','));
 const b=document.querySelector('.adb.fr')||document.querySelector('.adb');b&&b.click();await W(1500);
 o.push('after '+S().map(e=>(e.id||e.className)+':'+e.scrollTop).join(','));return o.join(' | ')})()
