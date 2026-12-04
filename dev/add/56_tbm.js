/* ===== v5 (4 Dec): the "⚠️ Missed turns" line hangs under the turn banner (#tb .tbm) and was drawn on top of the status line (#st).
   While it shows, the status line moves down by its height. ===== */
(function(){try{
const st=document.createElement('style');st.textContent='body.tbmOn #st{margin-top:var(--tbmH,18px)!important}';document.head.appendChild(st);
function chk(){const tb=document.getElementById('tb'),m=tb&&tb.style.display!=='none'&&tb.querySelector('.tbm');document.body.classList.toggle('tbmOn',!!m);
 if(m){const h=Math.ceil(m.getBoundingClientRect().height)+4;document.body.style.setProperty('--tbmH',h+'px')}}
function hook(){const tb=document.getElementById('tb');if(!tb){setTimeout(hook,500);return}new MutationObserver(chk).observe(tb,{childList:true,subtree:true,attributes:true,attributeFilter:['style']});chk()}
hook();setInterval(chk,500);
}catch(e){console.warn('v5 tbm',e)}})();
