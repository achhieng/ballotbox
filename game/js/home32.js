// THE BALLOT BOX: the logo goes to the title screen and offers to save first, and the redistricting desk knows about new seats
const saveNow=()=>{try{localStorage.setItem(SAVE,JSON.stringify(G));return 1}catch(e){return 0}};
Object.assign(A,{hq(){if(!G)return A.home();const m=me();open(hd('Go to the Title Screen?','Your career stays on this device')+`<div class="hqm">${WORDM||LOGO}<div class="hqc">${head(m,'party','sm')}<span><b>${esc(m.n)}</b><small>${esc(title(m)||'Private Citizen')}</small><small>${fdate(G.w)}</small></span></div></div><div class="hqb">${btn('Save and Go to the Title Screen','hqs',[],'go')}${btn('Save a Copy to My Computer','hqd',[],'q')}${btn('Keep Playing','shut',[],'q')}</div>`,'nar')},
 hqs(){if(!saveNow()){toast('This browser is out of room. Save a copy to your computer first.');return}shut();A.home();toast('Career saved.')},hqd(){A.exp();const b=document.querySelector('.hqb button');if(b)b.focus()}});
if(!A.shut)A.shut=()=>shut();
// Seats that are no longer there come off the map
rdBase=(o=>function(s,k,S){const a=o(s,k,S);if(k=='h'){const n=nDist(s,'h');for(let i=0;i<a.length;i++)if(a[i]>n)a[i]=0}return a})(rdBase);
A.rclr=(o=>function(){RD.nm={};RD.d=1;RD.un=[];o();const n=rdN();toast(`Cleared. ${n} ${RD.k=='cc'?'wards':'districts'} to draw.`)})(A.rclr);
A.rnew=()=>{A.rclr();A.rgo(1)};
vDist=(o=>function(){const h=o(),c=G.cen&&G.cen.nw;if(!c||!RD||RD.k!='h'||RD.s!=G.st||!h.includes('<div class="rdh">'))return h;const used=RD.src=='Current Map'||RD.src=='2022 Map';return h.replace('<div class="rdh">',`<div class="rdb"><b>${SNAME[G.st]} Now Has ${c[1]} House Seats, ${c[1]>c[0]?'Up':'Down'} From ${c[0]}</b><span>${used?`The map in use was drawn for ${c[0]}. Clear it to start with ${c[1]}.`:'The seat count is up to date. File the new map whenever it is ready.'}</span>${used?btn('Clear All','rclr',[],'go')+btn(`Draw ${c[1]} for Me`,'rnew',[],'q'):''}</div><div class="rdh">`)})(vDist);
