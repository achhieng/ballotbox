// THE BALLOT BOX 2.1: an ad that cannot be drawn never holds up the game.
{const say=(e,k)=>{console.error(e);try{adStop()}catch(z){}const d=document.getElementById('adtv');if(d)d.classList.remove('on');if(k){try{V.ad=null;if(dlg.open)shut()}catch(z){try{dlg.close()}catch(y){}}try{toast('That ad could not be opened. Pick another one.')}catch(z){}}};
 const wrap=(f,k)=>function(...a){try{return f.apply(this,a)}catch(e){say(e,k)}};
 adStudio=wrap(adStudio,1);adPlay=wrap(adPlay,0);adMini=Object.assign(wrap(adMini,0),{});}
/* ---------- the campaign map stays where it is ---------- */
// What happened this week goes to the top of the left panel, so nothing above the map can push it down
let RC5='';
recap=(o=>function(){RC5='';const h=o.apply(this,arguments);if(h&&V.v=='camp'&&(myRace()||hlOn())){RC5=h;return''}return h})(recap);
VIEW.camp=(o=>function(){const q=RC5;RC5='';const h=o.apply(this,arguments);return q&&typeof h=='string'?h.replace(/<div class="dp" data-sk="[LH]-[^"]*">/,m=>m+q.replace('class="rcs','class="rcs in_')):h})(VIEW.camp);
