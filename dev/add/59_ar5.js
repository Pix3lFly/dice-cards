/* ===== v5 (4 Dec): Arabic for the V5 additions (the Settings → Language translator looks each text up in window.__ARD, numbers as #). ===== */
(function w(){if(!window.__ARD){setTimeout(w,200);return}try{const D=window.__ARD;
const add=(k,v)=>{if(!D[k])D[k]=v};
/* base tile tip (tap a base): title, then Pass / Land lines from bdesc() */
const B={forest:['🌲','الغابة','Forest'],mine:['⛏️','المنجم','Mine'],fire:['🔥','النار','Fire'],ice:['❄️','الجليد','Ice'],castle:['🏰','القلعة','Castle'],electric:['⚡','الكهرباء','Electric'],market:['🛍️','السوق','Market']};
Object.values(B).forEach(([e,a,n])=>{add(e+' Your '+n+' base',e+' قاعدتك ('+a+')');add(e+' Enemy '+n+' base',e+' قاعدة الخصم ('+a+')')});
[['Pass: heal # HP','المرور: علاج # صحة'],['Land: heal # HP','الوقوف: علاج # صحة'],['Pass: +# gold','المرور: +# ذهب'],['Land: +# gold','الوقوف: +# ذهب'],
 ['Pass: # burning tile ahead of the foe','المرور: # خانة مشتعلة أمام الخصم'],['Land: # burning tiles','الوقوف: # خانات مشتعلة'],
 ['Pass: foe loses # card','المرور: الخصم يخسر # بطاقة'],['Land: foe slowed # turns','الوقوف: الخصم مُبطَّأ # أدوار'],
 ['Pass: +# AP','المرور: +# هجوم'],['Land: +# AP','الوقوف: +# هجوم'],['Pass: foe stunned # turn','المرور: الخصم مصعوق # دور'],['Land: stunned # turns','الوقوف: مصعوق # أدوار'],
 ['Land: shop #% off','الوقوف: خصم #% في المتجر'],
 /* end windows, Settings, skill page */
 ['No rewards — you forfeited before turn #.','لا مكافآت — انسحبت قبل الدور #.'],['Test board','لوحة التجربة'],['⭐ A skill was upgraded for you','⭐ تمت ترقية مهارة نيابةً عنك'],
 ['Matchmaking','البحث عن خصم'],['Opponent found','تم العثور على خصم']].forEach(([k,v])=>add(k,v));
}catch(e){console.warn('v5 ar',e)}})();
