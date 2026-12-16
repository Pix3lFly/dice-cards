/* v5 (16 Dec 11:30, Pix): "Claim all" (Mail gifts, Achievements) shows the usual rewards window (__rwShow, same as chests)
   listing everything received: gold, gems, hero shards (per hero), base blueprints (per base). */
(function w(){if(typeof SV==='undefined'||typeof U==='undefined'||typeof window.__rwShow!=='function'||typeof window.mclaim!=='function'||typeof window.__achAll!=='function'){setTimeout(w,600);return}try{
 const snap=()=>({g:SV.gold||0,m:SV.gems||0,sh:Object.assign({},SV.sh||{}),bs:Object.assign({},SV.bs||{})});
 const HN=h=>{try{return HD[h].n}catch(e){return h}};
 const BN=b=>String(b).charAt(0).toUpperCase()+String(b).slice(1);
 function items(a){const b=snap(),it=[];
  if(b.g>a.g)it.push([U.coin,'+'+(b.g-a.g),'Gold']);
  if(b.m>a.m)it.push([U.gem,'+'+(b.m-a.m),'Gems']);
  Object.keys(b.sh).forEach(h=>{const d=(b.sh[h]||0)-(a.sh[h]||0);if(d>0)it.push([(window.__POR&&window.__POR[h])||U.s_shard,'×'+d,HN(h)+' shards'])});
  Object.keys(b.bs).forEach(k=>{const d=(b.bs[k]||0)-(a.bs[k]||0);if(d>0)it.push([U['b_'+k]||U.s_bp,'×'+d,BN(k)+' blueprints'])});
  return it}
 const pop=(img,title,it)=>{if(!it.length)return;setTimeout(()=>{try{document.querySelectorAll('.m3note').forEach(n=>{if(/^Claimed \d+ rewards/.test(n.textContent))n.remove()});window.__rwShow(img,title,it)}catch(e){}},60)};
 /* Mail: mclaim() with no id = Claim all (other add-ons wrap mclaim too; keep their marks) */
 (function wm(){const o=window.mclaim;if(o.__cp){return}const f=function(id){const all=!id,a=all?snap():null;const r=o.apply(this,arguments);if(all)pop(U.j_gift||U.m_mail,'Gifts claimed!',items(a));return r};
  Object.keys(o).forEach(k=>{f[k]=o[k]});f.__cp=1;window.mclaim=f;
  /* if another add-on wraps mclaim later, wrap again on top */setInterval(()=>{if(!window.mclaim.__cp)wm()},1500)})();
 /* Achievements: Claim all */
 (function wa(){const o=window.__achAll;if(o.__cp)return;const f=function(){const a=snap();const r=o.apply(this,arguments);pop(U.j_medal,'Achievements claimed!',items(a));return r};f.__cp=1;window.__achAll=f})();
}catch(e){console.warn('v5 claimpop',e)}})();
