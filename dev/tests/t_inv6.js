(()=>{const re=/\p{Extended_Pictographic}/u,out=new Map();
const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;
while(n=w.nextNode()){const t=n.nodeValue;if(!re.test(t))continue;const e=n.parentElement;if(!e||!e.getClientRects().length)continue;
 const cs=getComputedStyle(e);if(cs.visibility=='hidden')continue;
 let ch=[],p=e;for(let i=0;i<5&&p&&p!=document.body;i++,p=p.parentElement)ch.push(p.tagName.toLowerCase()+(p.id?'#'+p.id:'')+(p.className&&typeof p.className=='string'?'.'+p.className.trim().split(/\s+/).slice(0,2).join('.'):''));
 const k=ch.join('<');const em=[...t.matchAll(/\p{Extended_Pictographic}\uFE0F?/gu)].map(x=>x[0]).join('');
 const o=out.get(k)||{em:new Set(),n:0,s:t.trim().slice(0,40)};em&&[...em].forEach(c=>o.em.add(c));o.n++;out.set(k,o);}
return [...out].map(([k,o])=>o.n+'x '+[...o.em].join('')+' | '+o.s+' | '+k).join('\n')})()
