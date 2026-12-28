// THE BALLOT BOX: every U.S. House seat goes by its state and number, as GA | District 10. Stories saved under the older name are brought into line once
const nmRx=O1('nmrx',()=>new RegExp('\\b('+Object.keys(ST).join('|')+') (?=(?:District \\d|At-Large District\\b))','g')),nmTx=t=>t.replace(nmRx,'$1 | ');
function nmWalk(o,d=0){if(!o||typeof o!='object'||d>14||ArrayBuffer.isView(o)||o instanceof Map||o instanceof Set)return;for(const k in o){const v=o[k];if(typeof v=='string'){if(v.length>9&&v.includes('District')){const t=nmTx(v);if(t!==v)o[k]=t}}else if(v&&typeof v=='object')nmWalk(v,d+1)}}
draw=(o=>function(){if(G&&!G.nm43&&!NG_&&!bgIs()){G.nm43=1;try{nmWalk(G)}catch(e){console.error(e)}}return o.apply(this,arguments)})(draw);
