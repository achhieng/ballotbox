// THE BALLOT BOX 1.9, round 40: party colors for every name in a nation of your own
let PC40='';
const pcs40=()=>{if(!NX||!NX.pt)return;const s=NX.pt.map(p=>{const c=css(ptTxt(solid(p.k),isDark()));return`.${p.k}{color:${c}}.lk.${p.k}{color:${c}}.b${p.k}{background:${nCol(p.k)}!important}`}).join('');if(s===PC40)return;PC40=s;let e=document.getElementById('ptc40');if(!e){e=document.createElement('style');e.id='ptc40';document.head.append(e)}e.textContent=s};
nDrawAll=(o=>function(){try{pcs40()}catch(e){}return o.apply(this,arguments)})(nDrawAll);
bgOn=(o=>function(){const r=o.apply(this,arguments);try{pcs40()}catch(e){}return r})(bgOn);
