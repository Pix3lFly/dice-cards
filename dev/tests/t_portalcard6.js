(()=>{try{const C=(typeof CAT!=='undefined'?CAT:null);if(!C)return 'no CAT';const tele=C.find(c=>c.id==='tele');const o=[];
 const mk=(pp,op)=>{P=[{h:'k',name:'A',pos:pp,base:0,jail:0,hand:[],deck:[],disc:[],sk:[1,1,1]},{h:'v',name:'B',pos:op,base:12,jail:0,hand:[],deck:[],disc:[],sk:[1,1,1]}];T=T||[];T[6]='portal';T[18]='portal';tele.fx(0);return `A ${pp}->${P[0].pos} | B on ${op}: jail=${P[1].jail} pos=${P[1].pos}`};
 [[0,6],[0,18],[3,6],[3,18],[9,18],[0,5]].forEach(([a,b])=>o.push(mk(a,b)));return o.join('\n')}catch(e){return 'ERR '+e}})()
