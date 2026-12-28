// THE BALLOT BOX 2.1.1: ads that never slow the game down, and a limit on how many a race can have
/* ---------- the limits ---------- */
// On the air at once, kept for one race, and kept from races gone by
const ADCAP={on:8,lib:20,old:12};
const adAir=(r=myRace())=>{const st=r&&r.stage=='general'?'g':'p';return adsOf(r).filter(a=>a.on&&(a.st=='b'||!a.st||a.st==st))};
const adFull=(r,a)=>!!r&&!(a&&a.on)&&adAir(r).length>=ADCAP.on;
const ADFM='Eight ads are on the air, the most a race can have at once. Pause one first.';
// Takes the oldest paused ads out of the library once it is full. Returns what went
function adFit(keep){const L=G.ads||[],r=myRace(),out=[],cut=(f,n)=>{let l=L.filter(f);while(l.length>n){const i=L.findLastIndex(a=>f(a)&&!a.on&&a.id!==keep);if(i<0)break;out.push(L.splice(i,1)[0]);l=L.filter(f)}};
 if(r){const on=adAir(r).sort((a,b)=>(a.wear||0)-(b.wear||0));for(const a of on.slice(ADCAP.on)){a.on=0;out.paused=(out.paused||0)+1}}
 cut(a=>r&&a.r===r.id,ADCAP.lib);cut(a=>!r||a.r!==r.id,ADCAP.old);return out}
adSave=(o=>function(a){const k=!(G.ads||[]).some(q=>q.id==a.id),e=o(a);if(e.e)return e;const z=k?adFit(a.id).filter(q=>q.r===a.r):[];if(z.length)e.m+=` “${z[0].n}”, your oldest paused ad, was taken out to make room.`;return e})(adSave);
WEEKLY.push(()=>{if(!(G.ads||[]).length)return;const z=adFit();if(z.paused)toast(`${z.paused==1?'One ad was':z.paused+' ads were'} paused. ${ADCAP.on} can be on the air at once.`)});
{const o=A.adon;A.adon=function(id){const a=adGet(id),r=myRace();if(a&&!a.on&&adFull(r,a))return toast(ADFM);return o(id)}}
{const o=A.adsv;A.adsv=function(on){const a=V.ad;if(!a)return shut();if(on&&!a.on&&adFull(myRace(),a))return toast(ADFM);return o(on)}}
A.addel=id=>{const i=(G.ads||[]).findIndex(a=>a.id==id);if(i<0)return;const a=G.ads.splice(i,1)[0];if(adMini.a===a)A.adx();save();draw();toast(`“${a.n}” was removed.`)};
/* ---------- small pictures ---------- */
// Each ad in a list used to be drawn again, in full, after every click. Now each is drawn once, when it comes into view, and the finished picture is used again
const ADTC=new Map;let ADTQ=[],ADTR=0;
const adTk=a=>JSON.stringify([a.id,a.ch,a.ty,a.i,a.tg,a.sc,a.pl,a.vo,a.n,a.lay,a.lk,a.pod,a.lg,a.fn,a.dz&&a.dz.id,a.dz&&a.dz.d&&a.dz.d.t0,Math.floor(G.w/12)]);
const adTo=z=>{const d=document.createElement('span');d.className='adth';try{d.innerHTML=adShots(z.a)[z.a.ty=='attack'?0:1]}catch(e){console.warn(e)}z.el=d;return d};
const adTr=()=>{ADTR=0;const E=ADTQ.shift();if(E&&E.isConnected&&!E.firstChild){const z=ADTC.get(E.dataset.k);if(z)E.append(z.el||adTo(z))}if(ADTQ.length)ADTR=requestAnimationFrame(adTr)};
const ADTO=new IntersectionObserver(l=>{for(const e of l){const E=e.target,z=ADTC.get(E.dataset.k);if(!z)continue;z.v=e.isIntersecting;if(!z.v||E.firstChild)continue;if(z.el)E.append(z.el);else if(!ADTQ.includes(E))ADTQ.push(E)}if(ADTQ.length&&!ADTR)ADTR=requestAnimationFrame(adTr)});
customElements.define('ad-pic',class extends HTMLElement{connectedCallback(){const z=ADTC.get(this.dataset.k);if(z&&z.el&&z.v&&!this.firstChild)this.append(z.el);ADTO.observe(this)}disconnectedCallback(){ADTO.unobserve(this)}});
let ADTN=0;const ADTI=new Map;
adTh=a=>{const s=adTk(a);let k=ADTI.get(s);if(!k){if(ADTC.size>120){ADTC.clear();ADTI.clear()}k='a'+(++ADTN);ADTI.set(s,k);ADTC.set(k,{a:{...a}})}return`<ad-pic class="adth" data-k="${k}"></ad-pic>`};
// New party colors, a new sign or another career: draw them again
const adTx=()=>{ADTC.clear();ADTI.clear()};
setG=(o=>function(){adTx();return o.apply(this,arguments)})(setG);keepSign=(o=>function(){adTx();return o.apply(this,arguments)})(keepSign);
/* ---------- the corner ad in a nation of your own ---------- */
adMini=Object.assign((o=>function(){const v=o.apply(this,arguments),d=document.getElementById('adtv');if(d){if(typeof bgIs=='function'&&bgIs())d.dataset.bg='1';else delete d.dataset.bg}return v})(adMini),{});
