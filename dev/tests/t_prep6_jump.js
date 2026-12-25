(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms));await W(300);
const sizes=new Set();const hs=new Set();const watch=(ms)=>new Promise(res=>{const t0=performance.now();(function f(){document.querySelectorAll('#mb .b4>.b4in').forEach(i=>{const r=i.getBoundingClientRect();if(r.width){sizes.add(Math.round(r.width)+'x'+Math.round(r.left));hs.add(Math.round(i.offsetHeight))}});if(performance.now()-t0<ms)requestAnimationFrame(f);else res()})()});
m3h('k');await W(900);m3b('forest');await W(900);sizes.clear();hs.clear();
for(const [f,a] of [['m3h','k'],['m3b','forest'],['m3h','v'],['m3b','ice'],['m3h','s'],['m3h','f'],['m3h','i'],['m3h','h'],['m3b','electric'],['m3b','mine'],['m3b','fire'],['m3b','castle'],['m3b','market']]){window[f](a);await watch(700)}
return 'sizes: '+[...sizes].join(' , ')+' | page heights: '+[...hs].join(',')+' '+JSON.stringify(window.__bpD)})()
