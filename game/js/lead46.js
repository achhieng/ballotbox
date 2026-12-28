// THE BALLOT BOX, round 46: the races of the people who lead. Speakers, majority and minority leaders, whips and caucus leaders, and in a parliament the prime minister, the premiers, the opposition and the ministers. When one of them is on the ballot the call can fill the screen, with the title they carry
const LD46D={sp:1,ml:1,nl:1,pl:1,wh:0,ca:0,mi:0},ld46S=()=>({...LD46D,...(SET.fsl||{})}),ld46P=()=>bgHv()&&V.v=='scn'&&NX.gov!='pres',
ld46G=()=>[['sp','Speakers'],['ml',ld46P()?'Heads of Government':'Majority Leaders'],['nl',ld46P()?'Opposition Leaders':'Minority Leaders'],...(V.v=='scn'&&NX&&NX.W?[['pl','Party Leaders']]:[]),['wh','Whips'],['ca',ld46P()?'Deputies and Factions':'Caucus Leaders'],...(ld46P()?[['mi','Ministers']]:[])];
// Who holds a title now: person -> [[kind, title]], the highest title first
function ld46M(){const m=new Map,add=(id,g,t)=>{if(id==null)return;const l=m.get(id)||m.set(id,[]).get(id);if(!l.some(z=>z[1]==t))l.push([g,t])},K={sp:'sp',ml:'ml',nl:'nl',mw:'wh',nw:'wh',mc:'ca',nc:'ca',vp:'wh'},C={h:'House',s:'Senate',sh:'State House',ss:'State Senate',cc:'City Council'};
 for(const t of['h','s','sh','ss','cc']){const L=(G.ldr||{})[t];if(!L)continue;const px=bgIs()&&pxT(t),nm=bgIs()?(k=>k?nCNm(k):C[t])(pxK(t)||t):C[t];for(const[r,n]of LROLE(t)){if(L[r]==null)continue;const T=px?n:t=='cc'?n:r=='sp'&&(t=='h'||t=='sh')?t=='h'?`Speaker of the ${nm=='House'?'House':nm}`:`${nm} Speaker`:`${nm} ${n}`;add(L[r],K[r]||'ca',T)}
  const F=(G.cld||{})[t]||{};for(const k in F){const p=P(F[k].l);if(!p||t=='cc')continue;let c=null;try{c=cauI(k)}catch(e){}if(c&&c.n)add(F[k].l,'ca',`${nm} ${c.n} Leader`)}}
 if(bgIs()){const W=NX.W;for(const p of NX.pt){const l=nLd(p.k);if(l)add(l.id,'pl','Leader of '+n3The(p.k))}const g=W.gov||{};if(NX.gov!='pres'){if(g.dpm!=null)add(g.dpm,'ml','Deputy Prime Minister');for(const k in g.mi||{}){const z=NMIN.find(z=>z[0]==k);if(z)add(g.mi[k],'mi','Minister for '+z[1])}}}
 const O=['ml','pl','nl','sp','wh','mi','ca'];for(const l of m.values())l.sort((a,b)=>O.indexOf(a[0])-O.indexOf(b[0]));return m}
// The titles as they stood when the polls opened: a leader who loses is still the leader for the night
const ld46=()=>{const s=V.v=='scn',E=s?V.nn:NT;if(!E)return new Map;if(E.ld46)return E.ld46;let m=new Map;try{m=s?bgDo(()=>ld46M())||m:ld46M()}catch(e){console.error(e)}return E.ld46=m},
ld46T=id=>{const S=ld46S(),l=ld46().get(id);return l?l.find(z=>S[z[0]]):null};
/* ---------- the main game ---------- */
const ld46B=(E,k)=>{const R=E.r[k];if(!R||!R.c||k[0]=='p'&&/^p\b|^p\|/.test(k))return null;for(const c of R.c){const t=typeof c[0]=='number'&&ld46T(c[0]);if(t)return{id:c[0],n:c[1],t:t[1]}}return null};
fsWant=(o=>function(E,k,fl){return o.apply(this,arguments)||!!(E.k=='general'&&ld46B(E,k))})(fsWant);
// The line under the office: the title, and what becomes of the seat
const ld46H=(z,won)=>`<p class="ld46 ${won?'':'x'}"><b>${esc(z.t)}</b><span>${won?'Keeps the Seat':esc(nm1(z.n)||z.n)+' Loses the Seat'}</span></p>`,ld46W=(q,z,won)=>{if(!q||!q.f||q.l46)return q;q.l46=1;const f=q.f;q.f=function(){const h=f.apply(this,arguments);return typeof h=='string'?h.replace(/(<p class="fso">[\s\S]*?<\/p>)/,`$1${ld46H(z,won)}`):h};q.ms=(q.ms||5000)+900;return q};
fsRace=(o=>function(E,k,p,g){const q=o.apply(this,arguments);let z=null;try{z=E.k=='general'&&ld46B(E,k)}catch(e){}return z&&g&&g.called?ld46W(q,z,g.called.id===z.id||g.called.n==z.n):q})(fsRace);
/* ---------- your own nation ---------- */
const ld46N=(E,u)=>{const r=E&&E.u&&E.u.find(r=>r.u==u);if(!r)return null;const l=[...(r.w||[]),...Object.values(r.cn||{})];for(const c of l){const t=typeof c[0]=='number'&&ld46T(c[0]);if(t)return{id:c[0],n:c[1],t:t[1]}}return null};
n4Rc=(o=>function(E,S_,u){const q=o.apply(this,arguments);let z=null;try{z=ld46N(E,u)}catch(e){}const r=z&&E.u.find(r=>r.u==u);return z&&q?ld46W(q,z,r.w.some(w=>w[0]===z.id)):q})(n4Rc);
/* ---------- the choice ---------- */
// How many of them are on the ballot tonight
const ld46C=()=>{const s=V.v=='scn',T=s?V.nn:NT;if(!T)return null;const n={};const see=c=>{for(const z of ld46().get(c)||[])n[z[0]]=(n[z[0]]||0)+1};try{if(s){for(const id of T.all||T.ids){const E=id=='st'?null:n42F(id);if(E&&E.u){const S=new Set;for(const r of E.u)for(const c of[...(r.w||[]),...Object.values(r.cn||{})])if(typeof c[0]=='number')S.add(c[0]);S.forEach(see)}}}else{const E=nE();for(const k in E.r)if(k!='p')for(const c of E.r[k].c||[])if(typeof c[0]=='number')see(c[0])}}catch(e){}return n},
ld46Rw=()=>{const S=ld46S(),n=ld46C(),g=ld46G(),on=g.filter(z=>S[z[0]]);return`<div class="ld46r"><i class="fpi" aria-hidden="true"><svg viewBox="0 0 48 34"><path d="M8 32V21h32v11M12 21v-4h24v4M24 17V9M20.500 9h7M17 26h14" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"/><circle cx="24" cy="5" r="3" fill="currentColor"/></svg></i><span><b>Leaders’ Contests</b><small>${on.length?'Their own races always fill the screen':'Shown like any other race'}</small></span><div class="ld46c" role="group" aria-label="Leaders’ contests">${g.map(([k,t])=>`<button class="q sm" ${x('ld46',k)} aria-pressed="${!!S[k]}">${esc(t)}${n&&n[k]?` <b class="num">${n[k]}</b>`:''}</button>`).join('')}</div></div>`};
A.ld46=k=>{const S=ld46S();SET.fsl={...S,[k]:S[k]?0:1};setSave();Snd.fx('tab');if(V.v=='scn'&&N4O)n4Dlg();else if(FSA)fsDlg(FSA.E,FSA.ask)};
const ld46In=h=>{const i=h.indexOf('<div class="fpg');return i<0?h:h.slice(0,i).replace(/<\/div>\s*$/,'')+ld46Rw()+'</div>'+h.slice(i)};
fsPanel=(o=>function(E){const h=o.apply(this,arguments);return E&&E.k=='primary'?h:ld46In(h)})(fsPanel);
n4Pn=(o=>()=>ld46In(o()))(n4Pn);
