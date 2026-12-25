// THE BALLOT BOX: the week's itinerary. Stops on the map, and the local candidates who join you there. No DOM access.
const EVT={
 storm:{n:'Barnstorm',h:6,a:'rally',m:1,jt:1,sn:'evstorm',ic:'bus',t:'Tour the area with every candidate your party has on the ballot there. You all gain.'},
 rally:{n:'Rally',h:12,a:'rally',m:1.1,jt:1,sn:'evrally',ic:'flag',t:'The largest crowd you can draw. Best for momentum with one group.'},
 town:{n:'Town Hall',h:5,a:'town',m:1.15,sn:'evtown',ic:'mic',t:'Take questions for two hours. Steady gains with one group.'},
 doors:{n:'Doors',h:6,a:'doors',m:1,jt:1,sn:'evdoors',ic:'door',t:'Name recognition, one porch at a time. Best in small races.'},
 greet:{n:'Meet & Greet',h:2,a:'town',m:.95,sn:'evgreet',ic:'hand',t:'A diner, a shift change or a church lunch. Quick and cheap.'},
 speech:{n:'Speech',h:4,a:'speech',m:1.2,sn:'evspeech',ic:'mic',t:'Works best on an issue voters rank high and agree with you on.'},
 vol:{n:'Volunteers',h:5,a:'vol',m:1.1,jt:1,sn:'evvol',ic:'star',t:'Signs people up for doors and phones. Builds turnout.'},
 tv:{n:'TV Interview',h:3,a:null,m:1,sn:'evtv',ic:'tv',t:'Reaches people who never come to events. A bad answer travels too.'},
 fund:{n:'Fundraiser',h:6,a:'dinner',m:1,sn:'evfund',ic:'cash',t:'Dinner with donors who live nearby.'}};
const EVK=Object.keys(EVT),evH=q=>q.h||EVT[q.k].h;
/* ---------- who else is on the ballot there? ---------- */
// Share of each county's vote inside every legislative district, from precincts when they are loaded
const CDK={};function ctyD(t){const s=G.st,k=s+t+(G.mv||0)+(PRE[s]?'p':'');if(CDK[k])return CDK[k];const o={},M=sdMap(s)[t]||[];if(PRE[s]&&typeof sdAs=='function'&&PRE[s][sdK[t]]){const D=PRE[s],a=sdAs(s,t),T={};for(let i=0;i<D.n_;i++){const f=D.f[D.c[i]],v=D.d[i]+D.r[i];(o[f]??={})[a[i]-1]=(o[f][a[i]-1]||0)+v;T[f]=(T[f]||0)+v}for(const f in o)for(const d in o[f])o[f][d]/=T[f]||1}else M.forEach((q,i)=>{const n=dInfo(t+'-'+(i+1)).f;(o[n]??={})[q[0]]=.2});return CDK[k]=o}
const spKey=z=>z.r?'r|'+z.r+'|'+z.id:'s|'+z.s;
// Party mates on the ballot at a place, most useful first. In a contested primary only someone you back counts.
function partners(f){const mr=myRace();if(!mr)return[];const y=mr.y,mp=(mine(mr)||me()).p||me().p,pr=typ(mr.s)=='p',o=[],seen=new Set;
 const add=(s,w,z)=>{if(seen.has(s)||s==mr.s)return;const L=Math.abs(G.lean[s]||0);seen.add(s);o.push({s,w,...z,z:(z.end?3:0)+(L<4?1.6:L<10?1.1:L<18?.5:.1)+Math.sqrt(w)*1.3+ORDER.indexOf(typ(s))*.12})};
 const one=(s,w)=>{if(s==mr.s||seen.has(s))return;const r=G.races[raceId(s,y)];if(r&&r.stage!='done'){const l=r.c.filter(c=>!c.out&&c.p==mp&&c.id&&P(c.id)),c=l.find(c=>c.id===r.en||c.id===r.end_||G.prot.some(q=>q.id===c.id))||(l.length==1?l[0]:null);if(c)add(s,w,{r:r.id,id:c.id,p:P(c.id),n:P(c.id).n,end:c.id===r.en||G.prot.some(q=>q.id===c.id)});return}
  const q=G.sh[s];if(q&&q.y==y&&'DR'.includes(mp)&&!(q.f&&q.f[mp]&&q.f[mp].length>1&&q.en!=mp)){const c=q.o[mp];add(s,w,{sh:1,id:c[0],p:typeof c[0]=='number'?P(c[0]):null,n:c[1],end:q.en==mp})}};
 if(pr){for(const s of Object.keys(G.seats))if(['s','g','h'].includes(typ(s))&&stOf(s)==f)one(s,typ(s)=='h'?.3:1);return o.sort((a,b)=>b.z-a.z)}
 const S=stOf(mr.s)||G.st,C=f[0]=='z'?G.county:f;if(fst(C)!=S)return[];
 for(const s of Object.keys(G.seats))if(['s','g'].includes(typ(s))&&stOf(s)==S)one(s,1);if(S!=G.st)return o;
 for(const s of['ag','sos','tr'])one(s,.8);
 {const H=distC(S),T=(cty(S,C)||[])[4]||1;for(const d in H)if(H[d][C])one('h-'+S+'-'+d,Math.min(1,H[d][C]/T))}
 for(const t of['ss','sh']){if(t=='sh'&&!ST[S].sh)continue;const c=ctyD(t)[C];if(!c)continue;(sdMap(S)[t]||[]).forEach((q,i)=>{if(c[q[0]]>.02)one(t+'-'+(i+1),c[q[0]])})}
 if(C==G.county){one('my',.7);for(const s of Object.keys(G.seats))if(typ(s)=='cc')one(s,.15)}
 return o.sort((a,b)=>b.z-a.z)}
/* ---------- the plan ---------- */
const itL=()=>G.it??=[],itOpen=()=>itL().filter(q=>!q.dn),itOK=(r,f)=>typ(r.s)=='p'?!!EVS[f]:scope(r.s)[f]!=null;
function itAdd(f,k,o={}){const r=myRace();if(!r)return{e:'You are not in a race.'};if(!itOK(r,f))return{e:'That place is outside your race.'};if(itL().length>=14)return{e:'Fourteen stops is a full week.'};const q={id:(G.iti=(G.iti||0)+1),f,k,b:o.b??1,i:o.i||topIss(),w:EVT[k].jt?(o.w||partners(f).slice(0,5).map(spKey)):[]};G.it.push(q);return q}
// Hours the plan takes, driving included, in the order written
function itSum(l=itOpen(),from=G.loc){const r=myRace();let at=from,h=0,t=0,c=0;const legs=[];if(!r)return{h,t,c,legs};const K=OFF[typ(r.s)].K*(has('frugal')?.85:1);for(const q of l){const v=travelH(at,q.f,r),e=EVT[q.k],a=e.a&&ACT[e.a];legs.push(v);t+=v;h+=evH(q);c+=evCost(q);at=q.f}return{h,t,c,legs}}
const evCost=q=>{const r=myRace(),e=EVT[q.k],a=e.a&&ACT[e.a];return r&&a?a.k*OFF[typ(r.s)].K*evH(q)/(a.d*8)*(has('frugal')?.85:1):0};
const itXY=f=>f&&f[0]=='z'?ZN[f]&&[ZN[f].x,ZN[f].y]:MAPC[f]?MAPC[f]:f&&fst(f)?[GEO[fst(f)].c[f][5],GEO[fst(f)].c[f][6]]:null,itD=(a,b)=>{const p=itXY(a),q=itXY(b);return p&&q?Math.hypot(p[0]-q[0],p[1]-q[1]):0};
function itOrder(){const r=myRace(),l=itOpen(),dn=itL().filter(q=>q.dn),o=[];let at=G.loc;while(l.length){let b=0;l.forEach((q,i)=>{const d=travelH(at,q.f,r)-travelH(at,l[b].f,r);if(d<0||!d&&itD(at,q.f)<itD(at,l[b].f))b=i});const q=l.splice(b,1)[0];o.push(q);at=q.f}G.it=[...dn,...o]}
function itFill(cap=40){const r=myRace();if(!r)return 0;const c=mine(r),pr=typ(r.s)=='p',w=pr?null:scope(r.s),left=()=>{const s=itSum();return Math.min(cap,Math.round(G.energy*8))-s.h-s.t},sm=OFF[typ(r.s)].z>.6;let n=0,g=0;const used=new Set(itOpen().map(q=>q.f)),nz={},jt=k=>nz[k]??=.65+rnd()*.7;const pool=pr?Object.keys(EVS).filter(k=>ST[k]).sort((a,b)=>(r.stage=='general'?(Math.abs(stateD(r,a)-50)+.6)/Math.sqrt(EVS[a])*jt(a)-(Math.abs(stateD(r,b)-50)+.6)/Math.sqrt(EVS[b])*jt(b):0)).slice(0,10):Object.keys(w).sort((a,b)=>Math.sqrt(w[b])*(8-((c.co||{})[b]||0))*jt(b)-Math.sqrt(w[a])*(8-((c.co||{})[a]||0))*jt(a)).slice(0,12);if(pr&&r.stage!='general'){const L=r.cal.filter(e=>e.w>=G.w).slice(0,5),s=new Set;L.forEach((e,i)=>e.st.slice().sort((a,b)=>EVS[b]*jt(b)-EVS[a]*jt(a)).slice(0,i?3:8).forEach(k=>s.add(k)));if(s.size)pool.splice(0,pool.length,...[...s].slice(0,10))}const rt_=(G.route||[]).filter(f=>pr?EVS[f]:w[f]!=null);if(rt_.length)pool.splice(0,pool.length,...new Set([...rt_,...pool]));
 const mix=typeof ITMX!='undefined'&&ITMX&&c.cash>=OFF[typ(r.s)].K*2?ITMX:c.cash<OFF[typ(r.s)].K*4?['fund','doors','storm','greet','town']:sm?['storm','doors','town','doors','greet','vol']:['storm','rally','town','storm','tv','vol','greet'];while(left()>=2&&g++<20&&itL().length<14){const f=pool.find(f=>!used.has(f))||pool[g%pool.length],k=mix[n%mix.length],q=itAdd(f,k,{b:RI(0,5)});if(q.e)break;used.add(f);if(left()<0){G.it.pop();const g2=itAdd(f,'greet',{b:RI(0,5)});if(left()<0){G.it.pop();break}}n++}itOrder();return n}
const EVR=[['The rain holds off and people stay for an hour.',.8],['A clip of your answer spreads online.',2.1],['The local paper runs it on the front page.',1.3],['A heckler steals the first ten minutes.',-1],['The microphone fails twice.',-.6],['Someone’s grandmother steals the show.',1.1],['A reporter catches you misstating a number.',-1.6],['Your opponent’s staff films every word.',-.3]];
// Run one stop. Returns what happened, for the map, the log and the report
function itRun(q){const r=myRace();if(!r)return{e:'You are not in a race.'};const c=mine(r),E=EVT[q.k],tv=travelH(G.loc,q.f,r),h=evH(q),$c=evCost(q);if(G.energy*8+.1<h+tv)return{e:'Not enough hours left for '+E.n+' in '+(SNAME[q.f]||cname(q.f))+'.'};if(c.cash<$c)return{e:'Not enough campaign money for that stop.'};
 const pr=typ(r.s)=='p',pl=pr?{s:q.f}:{c:q.f},T=r.tly||(r.tly=newSt()),b4=[T.crowd,T.doors,T.vol,T.talk,c.cash,c.mom,c.nr],o0=c.org;if(tv){moveTo(r,q.f,tv);G.energy=Math.max(0,G.energy-tv/8);G.stress=clamp(G.stress+tv*.3,0,100)}G.loc=q.f;
 const all_=partners(q.f),W=(q.w||[]).map(k=>all_.find(z=>spKey(z)==k)).filter(Boolean),n=W.length,x={b:q.b??1,i:q.i,...pl};let msg='';
 if(E.a){hourAct(E.a,h,x);if(E.m!=1){const n_=h/(ACT[E.a].d*8);c.mom+=(E.m-1)*2*n_}}
 else{const m=me(),v=(m.cha*.5+m.int*.5-46)*.05+gs(0,1)-(G.stress>60?.7:0);c.nr+=(100-c.nr)/100*(3.2+v*.5);c.mom+=v*1.05;G.energy=Math.max(0,G.energy-h/8);G.stress=clamp(G.stress+2,0,100);if(pr)c.st[q.f]=clamp((c.st[q.f]||0)+1.2+v*.5,-20,40);else localWork(c,q.f,'speech',1.4+v*.3);tallyC(r,'speech',h,0,0,q.f,x);msg=v>.6?'The interview goes well and they run it twice.':v>-.6?'A steady four minutes on the evening news.':'You stumble on the last question, and that is the clip they use.'}
 if(n){const k=h/8*(.7+me().fame/(me().fame+OFF[typ(r.s)].f)*.9);c.mom+=.42*Math.pow(n,.7)*h/6;c.org+=.35*n*h/6;if(!pr)localWork(c,q.f,'vol',.22*n*h/6);G.party=clamp(G.party+.12*n,0,100);G.pc=clamp(G.pc+.1*n,0,150);for(const z of W){if(z.r){const rr=G.races[z.r],d=rr.c.find(a=>a.id===z.id);d.mom+=1.5*k;d.nr+=1.3*k;d.org+=1.2*k;trim(d)}else{const s=G.sh[z.s];s.en??=null;s.hp=clamp((s.hp||0)+(me().p=='D'?1:-1)*.42*k,-3,3)}if(z.p&&z.p.id){z.p.r=clamp(z.p.r+3.2*h/6,-100,100);const pt=G.prot.find(a=>a.id===z.p.id);if(pt)pt.loy=clamp(pt.loy+2,0,100)}}}
 let ev='';if(rnd()<.16){const e=pick(EVR);c.mom+=e[1]*(has('cool')&&e[1]<0?.4:1);ev=e[0]}const fc=.78/(1+.17*itL().filter(a=>a.dn&&a.w0==G.w).length);c.mom=b4[5]+(c.mom-b4[5])*fc;c.nr=b4[6]+(c.nr-b4[6])*Math.min(1,fc*1.15);c.org=o0+(c.org-o0)*Math.min(1,fc*1.15);trim(c);
 const _=0,d=[T.crowd-b4[0],T.doors-b4[1],T.vol-b4[2],T.talk-b4[3],c.cash-b4[4]].map(v=>Math.round(v)),f_=v=>v.toLocaleString('en-US');if(!msg)msg=q.k=='doors'?`${f_(d[1])} doors, ${f_(d[3])} conversations.`:q.k=='vol'?`${f_(d[2])} new volunteers.`:q.k=='fund'?`Raised ${money(Math.max(0,d[4]))}.`:q.k=='speech'?`You speak on ${ISS[q.i].toLowerCase()}.`:d[0]>0?`${f_(d[0])} people turn out.`:'A good stop.';
 q.dn=1;q.w0=G.w;return{f:q.f,k:q.k,h,tv,n,w:W.map(z=>z.n),ps:W.filter(z=>z.p).map(z=>z.p),t:msg+(ev?' '+ev:''),mom:c.mom-b4[5],nr:c.nr-b4[6]}}
{const o=shD_;shD_=(q,s)=>o(q,s)+(q.hp||0)}
// Planned stops run on their own when the week ends
autoWeek=(o=>function(){const r=myRace(),a=[];if(r&&(G.it||[]).length){for(const q of itOpen()){if(!itOK(r,q.f)){q.dn=1;continue}const z=itRun(q);if(z.e)break;a.push(['!'+q.k,z.h,SNAME[q.f]||cname(q.f),q.f,{n:z.nr,m:z.mom}])}if(G.itd)a.unshift(...G.itd)}else if(G.itd)a.push(...G.itd);G.itd=null;const R_=o();if(a.length){R_.a=[...a,...R_.a];if(r&&mine(r)&&R_.nr)R_.nr[1]=mine(r).nr}if(G.it)G.it=r&&G.itr?G.it.map(q=>({...q,dn:0})):[];return R_})(autoWeek);
