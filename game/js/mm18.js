// THE BALLOT BOX: districts that elect several members. One contest for the whole district, a full slate from every party, and as many winners as there are seats.
const mmNm=s=>{const t=typ(s),i=(t=='cc'||stOf(s)==G.st)?mmOf(t,+s.split('-').pop()):-1;return i>=0?'District '+ABC(i):'Shared District'};
const mmSt=ks=>{const t=typ(ks[0]),n=ks.map(s=>t=='cc'||t=='h'?s.split('-').pop():dNum(s).replace(/^\D+/,''));return(t=='cc'?'Wards ':'Seats ')+(n.length>1?n.slice(0,-1).join(', ')+' and '+n[n.length-1]:n[0])};
/* ---------- election day ---------- */
let MMX=null;
// Works out every shared district before the rest of the count: who is on the ballot, how they did, and who takes which seat
function mmPlan(y){const O_={},E0=G.E;for(const t of['cc','sh','ss','h']){const all=Object.keys(G.seats).filter(s=>typ(s)==t&&up(s,y)&&!(G.gone||[]).includes(s)&&!((G.newS||[]).includes(s)&&seatEnd(s)>y));if(!all.length||sysOf(all[0]).ch!='mmd')continue;const by={},l=OFF[t].l,rule=((G.law[l]||{}).mms||[])[1];all.sort((a,b)=>a.localeCompare(b,'en',{numeric:true})).forEach(s=>(by[stOf(s)]??=[]).push(s));
  for(const S in by)for(const g of mmGr(t,S,by[S])){if(g.length<2)continue;const n=g.length,pool=[],hold={},v={};G.E={k:'general',y,w:G.w,r:{}};
   for(const s of g){const r=G.races[raceId(s,y)];hold[s]=(P(G.seats[s])||{}).p;if(r&&r.stage=='general'&&r.gw==G.w){const cs=r.c.filter(c=>!c.out),sh=shares(r,.35);cs.forEach(c=>{const p=P(c.id);if(p)pool.push({id:c.id,n:p.n,p:c.p,v:sh[r.c.indexOf(c)],inc:c.inc?1:0,s,r})})}
    else{const k0=G.elect[s];quick(s);const R=G.E.r[s];for(const c of R?R.c:[])pool.push({id:typeof c[0]=='number'?c[0]:null,n:c[1],p:c[2],v:c[3],inc:c[4]?1:0,g:c[5],a:c[6],s});if(k0===undefined)delete G.elect[s];else G.elect[s]=k0}}
   for(const c of pool)v[c.p]=(v[c.p]||0)+c.v/n;
   for(const k in G.pty)if(isM(k)&&k!='I'&&!G.pty[k].dead){const z=pstd(k,l)*.9*((G.law[l]||{}).acc?1.3:1);if(z>4&&(v[k]||0)<z)v[k]=z}
   // Every party that can win seats fills its slate, so no seat goes without a contest
   const mk_=p=>{const g_=rnd()<.6?'m':'f',a=ancOf(S),nn=mkName(g_,a),a_=pool.filter(c=>c.p==p);return{id:null,n:nn,p,v:(a_.length?sum(a_.map(c=>c.v))/a_.length:v[p])*R(.72,.96),inc:0,g:g_,a,s:g.find(s=>!a_.some(c=>c.s==s))||g[0]}};
   for(const p in v){if(p=='I')continue;let k=pool.filter(c=>c.p==p).length;const w=isM(p)?Math.min(n,Math.max(1,Math.ceil(v[p]/100*n))):v[p]>3?n:1;while(k++<w)pool.push(mk_(p))}
   const T=sum(Object.values(v))||1;for(const p in v){const l_=pool.filter(c=>c.p==p),a=sum(l_.map(c=>c.v))/(l_.length||1)||1;for(const c of l_)c.w=Math.pow(Math.max(.12,c.v/a),1.5)*(c.inc?1.12:1)*Math.exp(gs(0,.07));const W=sum(l_.map(c=>c.w))||1;for(const c of l_)c.sh=v[p]/T*100*c.w/W}
   pool.sort((a,b)=>b.sh-a.sh);let win=[];if(rule==1)win=pool.slice(0,n);else{const al={},ct={};for(const c of pool)ct[c.p]=(ct[c.p]||0)+1;for(let i=0;i<n;i++){const k=Object.keys(v).filter(k=>(al[k]||0)<(ct[k]||0)).sort((a,b)=>v[b]/((al[b]||0)+1)-v[a]/((al[a]||0)+1))[0];if(k)al[k]=(al[k]||0)+1}for(const p in al)win.push(...pool.filter(c=>c.p==p).slice(0,al[p]));win.sort((a,b)=>b.sh-a.sh)}
   // You, your protégés and sitting members keep the seat they ran for. Everyone else takes what is open
   const free=new Set(g),at=new Map,put=f=>{for(const c of win)if(!at.has(c)&&free.has(c.s)&&f(c)){at.set(c,c.s);free.delete(c.s)}};put(c=>c.id===0);put(c=>G.prot.some(q=>q.id===c.id));put(c=>c.inc);put(c=>c.r);put(()=>1);for(const c of win)if(!at.has(c)){const s=[...free][0];at.set(c,s);free.delete(s)}
   const w=win.map(c=>c.id??c.n),i=(t=='cc'||S==G.st)?mmOf(t,+g[0].split('-').pop()):-1,rows=pool.map(c=>[c.id??c.n,c.n,c.p,Math.round(c.sh*100)/100,c.inc,c.g||'',c.a||'']);
   for(const[c,s]of at)O_[s]={c,S,hold:hold[s],rows,mm:{i,n,ks:g,w},v:Object.fromEntries(Object.entries(v).map(([k,z])=>[k,z/T*100]))};
   for(const c of pool)if(c.r&&c.r.s!=null){const x_=c.r.mmx??={sh:{}};x_.sh[c.id]=c.sh}
   for(const s of g){const r=G.races[raceId(s,y)];if(!r||!r.mmx||!O_[s])continue;const c=O_[s].c;if(c.id==null){const p=newPol(c.p,t,S,{n:c.n,g:c.g,anc:c.a});c.id=p.id;for(const q of rows)if(q[0]===c.n)q[0]=p.id;const j=w.indexOf(c.n);if(j>=0)w[j]=p.id}if(!r.c.some(q=>q.id===c.id))r.c.push(cand(P(c.id),s));r.mmx.sh[c.id]=c.sh;r.mmx.w=c.id}}}
 G.E=E0;return Object.keys(O_).length?O_:null}
electionDay=(o=>function(y){try{MMX=mmPlan(y)}catch(e){console.error(e);MMX=null}try{return o(y)}finally{MMX=null;for(const r of Object.values(G.races))delete r.mmx}})(electionDay);
quick=(o=>function(s){const q=MMX&&G.E&&MMX[s];if(!q)return o(s);G.E.r[s]={st:q.S,w:0,hold:q.hold,win:{x:q.c.id??q.c.n},c:q.rows.map(z=>z.slice()),mm:q.mm};G.elect[s]=q.c.id!=null?q.c.id:'new:'+q.c.p+':'+q.c.n+':'+(q.c.g||'m')+':'+(q.c.a||'euro')})(quick);
// Seats that belong to a shared district report the district’s result
propSeats=(o=>function(){const E=G.E;if(MMX){for(const s in MMX){const q=MMX[s],R_=E.r[s];if(R_)Object.assign(R_,{win:{x:q.c.id??q.c.n},c:q.rows.map(z=>z.slice()),mm:q.mm,hold:q.hold});delete (R_||{}).rd}
  E.mmd=1;const T=E.pr=E.pr||{},seen=new Set;for(const s in MMX){const q=MMX[s],t=typ(s),k=t+(t=='h'?'-'+q.S:''),L=Object.keys(MMX).filter(z=>typ(z)==t&&(t!='h'||MMX[z].S==q.S)).length,z=T[k]??={v:{},s:{},ch:'mmd'};z.s[q.c.p]=(z.s[q.c.p]||0)+1;for(const p in q.v)z.v[p]=(z.v[p]||0)+q.v[p]/L}}
 return o()})(propSeats);
archive=(o=>function(E){o(E);if(E.k!='primary')for(const s in E.r)if(E.r[s].mm)(G.arch[E.y].mm??={})[s]=E.r[s].mm.w})(archive);
const mmW=(y,s)=>((G.arch[y]||{}).mm||{})[s]||[];
/* ---------- the count ---------- */
tally=(o=>function(E,key,t,sO){const R_=E.r[key];if(!R_||!R_.mm)return o(E,key,t,sO);const m=R_.mm,q=o(E,E.r[m.ks[0]]?m.ks[0]:key,t,sO),g=q&&q.g[0];if(!g)return q;q.R=R_;q.key=key;q.all*=m.n;for(const c of q.c)c.v*=m.n;g.T*=m.n;g.vm*=m.n;const l=g.l.slice().sort((a,b)=>b.fin-a.fin),cut=(l.find(c=>!m.w.includes(c.id))||{fin:0}).fin;for(const c of g.l)if(m.w.includes(c.id)&&(q.f>=.999||q.f>clamp(1.04-(c.fin-cut)/16,.2,.999))&&t>=(CLOSEH[q.st]||20))c.adv=1;g.av=m.n;g.el=1;g.called=g.l.filter(c=>c.adv).length>=m.n?g.l.find(c=>c.id===R_.win.x)||null:null;g.ro=false;return q})(tally);
// Only one entry for each shared district in lists
const mm1=(E,k)=>{const R=E.r[k.split('|')[0]];return!R||!R.mm||R.mm.ks[0]==k||!E.r[R.mm.ks[0]]};
const mmPs=o=>[...new Set(advL(o.g[0]).map(c=>c.p))],mmFill=o=>{const p=mmPs(o),g=o.g[0],W=advL(g),n=k=>W.filter(c=>c.p==k).length,d=n('D'),r=n('R'),m=d+r&&d&&r?mixc(PUR,solid(d>r?'D':'R'),Math.abs(d-r)/(d+r)*.75):PUR;return!g||!g.T?none():!g.called?mix(none(),p.length>1?m:solid((g.l[0]||{}).p),.42):p.length>1?m:solid(p[0])};
// Every candidate in a shared district, winners first
const mmTab=(l,o={})=>`<div class="mmt">${l.slice(0,o.n||30).map(c=>`<div class="${c.adv?'w':''}"><i style="background:${css(solid(c.p))}"></i><b>${c.adv?'✓ ':''}${esc(c.n)}${c.inc?'*':''}${c.id===0?' <span class="chip me_">You</span>':''}</b><small>${esc(pty(c.p).ab)}</small><span class="num">${c.pct.toFixed(1)}%</span></div>`).join('')}</div>`;
const mmHov=(E,o,s)=>{const g=o.g[0];return`<h4>${esc(mmNm(s))}</h4><small>${mmSt(o.R.mm.ks)}, ${o.R.mm.n} members. ${g.called?'Every seat called':o.f?Math.round(o.f*100)+'% in':'Polls open'}</small>${g.T?mmTab(g.l,{n:o.R.mm.n+2}):''}`};
// Outline of every shared district in one chamber
const mmEdge=t=>{const D=PRE[G.st],g=mmGroups(t);if(!D||!g)return null;return O1('mme'+t+G.st+G.county+(G.mv||0)+'|'+(G.wv||0)+'|'+nW()+'|'+mmSize(mmKey(t))+(D.n_||0),()=>{const m={};g.forEach((q,i)=>q.forEach(d=>m[d]=i+1));const a=new Array(D.n_).fill(0);if(t=='cc'){const W=wards();if(!W)return null;for(const i in W)a[i]=m[W[i]]||0}else{const L=layAs(G.st,t);for(let i=0;i<D.n_;i++)a[i]=m[L[i]]||0}const z={};for(let i=0;i<D.n_;i++)if(a[i]){const q=z[a[i]]??=[0,0,0];q[0]+=D.x[i]/10*D.ar[i];q[1]+=D.y[i]/10*D.ar[i];q[2]+=D.ar[i]}return{e:edges(D,a),a,c:Object.keys(z).map(i=>[ABC(i-1),z[i][0]/z[i][2],z[i][1]/z[i][2],300])}})};
/* ---------- three ways to win support for a map ---------- */
const MLB=[['Explain the Map','8 hours, 2 capital','Walk every member through the lines. A fair, compact map gains the most.',1,2],['Win Over Three Members','4 hours, 3 capital','Sit down with the three members closest to a yes and ask for a firm promise.',.5,3],['Trade Favors','2 hours, 5 capital','Three members promise their votes for help with something of theirs. Some voters will call it a deal.',.25,5]];
const mlT=b=>b.st=='committee'||b.st=='floor'||b.st=='override'?order(b)[b.ch]:null,mlN=b=>{const t=mlT(b);return t?chm(t).filter(p=>p&&p.id&&!isProt(p.id)&&!(b.pw||{})[p.id]).map(p=>[p,voteP(p,b)]).filter(z=>z[1]<.9).sort((a,c)=>Math.abs(a[1]-.5)-Math.abs(c[1]-.5)).slice(0,3).map(z=>z[0]):[]};
function mapLob(b,k){const t=b&&mlT(b),q=MLB[k];if(!b||!b.map||b.done||!t)return{e:'There is no vote to lobby for right now.'};if(G.energy<q[3])return{e:'Not enough hours left this week.'};if(G.pc<q[4])return{e:'You need '+q[4]+' political capital.'};const L=mlN(b);if(k&&!L.length)return{e:'Everyone who could be moved has already decided.'};
 G.energy-=q[3];G.pc-=q[4];const m=me(),n=(b.ml??=[0,0,0])[k]++,l=(G.lead.ldr?1.4:G.lead.wh?1.2:1)*(has('dealmaker')?1.3:1),a=expect(b,t).y;b.pw??={};let x_='';
 if(k==0){b.whip+=(8+m.cha*.05)*l*Math.pow(.6,n)*(Math.abs(b.tilt||0)<2?1.4:.8);x_='You take the whole chamber through the map.'}
 else if(k==1){const w=[];for(const p of L)if(rnd()<clamp(.42+p.r*.006+m.cha*.003+(has('dealmaker')?.15:0)+(p.p==me().p?.12:-.06),.12,.92)){b.pw[p.id]=1;p.r=clamp(p.r+2,-100,100);w.push(last(p))}x_=w.length?names2(w)+(w.length==1?' promises':' promise')+' to vote for it.':'All three listen, but nobody commits.'}
 else{for(const p of L){b.pw[p.id]=1;p.r=clamp(p.r+5,-100,100)}m.integ=clamp(m.integ-2.5,0,100);m.ap=clamp(m.ap-.6,5,95);x_=names2(L.map(last))+(L.length==1?' is':' are')+' with you now.'}
 const e=expect(b,t);return{m:`${x_} About ${e.y} of ${e.n} would vote yes, ${e.y>=a?'up':'down'} from ${a}.`}}
const names2=l=>l.length>1?l.slice(0,-1).join(', ')+' and '+l[l.length-1]:l[0]||'';
function mlCard(b){const t=b&&b.map&&!b.done&&mlT(b);if(!t)return'';const e=expect(b,t),L=mlN(b);return`<div class="mlb"><h3>Three Ways to Win Support</h3><small>About ${e.y} of ${e.n} in the ${esc(chName(b.l,t))} would vote yes today. ${e.need} needed.</small><div class="col3">${MLB.map(([n,c,d],k)=>`<button class="raw opt" ${x('mlb',b.id,k)} ${G.energy<MLB[k][3]||G.pc<MLB[k][4]||k&&!L.length?'disabled':''}><b>${n}</b><small>${c}</small><span>${d}${k&&L.length?` Next: ${esc(names2(L.map(last)))}.`:''}</span></button>`).join('')}</div></div>`}
A.mlb=(id,k)=>{const r=mapLob(bill(id),k);toast(r.e||r.m);Snd.fx(r.e?'err':'note');save();if(RD&&$('#rdr_')&&V.v=='maps')rdRight();else draw()};
// The same three choices sit in the redistricting tool while your map waits for its vote
rdRight=(o=>function(){o();const B=$('#rdr_');if(!B||!RD||RD.rt!='file'||RD.s!=G.st)return;const l=G.bills.filter(b=>b.map&&!b.done&&(b.sp===0||b.mine)&&mlT(b));for(const b of l){const d=document.createElement('div');d.innerHTML=`<h3>${esc(TC(bn(b)))}</h3>`+mlCard(b);B.prepend(d);polish(d)}})(rdRight);
