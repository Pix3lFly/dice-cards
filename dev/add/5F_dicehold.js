/* v5 (9 Dec, Pix): "When a dice is rolled on the middle island it should remain on the middle platform on the rolled number until the
   character moves that amount of tiles forward." The die's visibility (V3 render: dr || __dOn()) now also holds while window.__dHold()
   is true: from the roll until the hero whose turn it is has arrived where the roll sends them (+.5 s), then it shrinks away as before.
   Safety: ends on a turn change, a new roll, or after 15 s. window.__dHoldOff=1 turns it off. */
(function w(){if(typeof roll!=='function'||!window.__3||!window.__3.H){setTimeout(w,500);return}try{
 const now=()=>performance.now();let t0=0,who=-1,moved=false,on=false,arrT=0;
 const _r=roll;roll=function(){try{on=true;t0=now();who=typeof cur!=='undefined'?cur:-1;moved=false;arrT=0}catch(e){}return _r.apply(this,arguments)};
 window.__dHold=()=>{if(!on||window.__dHoldOff)return false;const t=now();
  if((typeof over!=='undefined'&&over)||(typeof cur!=='undefined'&&cur!==who)||t-t0>15000){on=false;return false}
  /* the roll itself takes ~1.7 s (V3 __dOn); after it the die stays until the hero has walked to where the roll sends them (__arr = arrived),
     plus .5 s; if they never move (e.g. still jailed) it goes after ~1.5 s */
  if(t-t0<1800){arrT=0;return true}
  let arr=true;try{arr=window.__arr?window.__arr(who):true}catch(e){}
  if(!arr){arrT=0;moved=true;return true}
  if(!arrT)arrT=t;if(t-arrT<(moved?500:1500))return true;on=false;return false};
}catch(e){console.warn('v5 dicehold',e)}})();
