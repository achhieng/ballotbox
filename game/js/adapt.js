// THE BALLOT BOX: parties that move to compete, issues that rise and fall, and voters who join, leave and switch parties. No DOM access.
/* ---------- where the voters are ---------- */
// Positions run from -95 (far left) to 95 (far right). A place that votes 10 points more Democratic has a middle voter about 15 points further left
const lvlT=t=>OFF[t]?OFF[t].l:'f',plcD=(l,S)=>50+(l=='f'?0:l=='c'?((G.lean||{}).my||0):(LEAN[S]||0))+(G.env||0)*(l=='f'?1:.35),
 medV=(l,S)=>Math.round(clamp(-(plcD(l,S)-50)*1.5+thmO(l,S),-50,50)*10)/10,
 // Voters lean against whoever has run the place for a long time and pushed hard
 thmO=(l,S)=>l=='s'&&S==G.st||l!='s'?((G.thm||{})[l]||0):0;
const PBASE={D:-46,R:46},plk=(l,S)=>l=='s'?'s-'+S:l,sdP=p=>p=='D'?-1:1;
function pltIn(l,S){const m=clamp(-(plcD(l,S)-50)*1.5,-45,45);return l=='f'?{D:-46,R:46}:{D:Math.round(clamp(-46+m*.42,-70,-12)*10)/10,R:Math.round(clamp(46+m*.42,12,70)*10)/10}}
// Party positions at one level: G.plt[key] = {D, R}; G.pl0 keeps where they started; G.dry counts the years since each party last won the top job
function plt(l,S){if(!G)return{D:-46,R:46};const P_=G.plt??={},k=plk(l,S);if(!P_[k]){P_[k]=pltIn(l,S);(G.pl0??={})[k]={...P_[k]}}return P_[k]}
const topS=(l,S)=>l=='f'?'p':l=='c'?'my':'g-'+S;
function dryOf(l,S){const D_=G.dry??={},k=plk(l,S);if(!D_[k]){const h=(P(G.seats[topS(l,S)])||{}).p,d=Math.abs(plcD(l,S)-50),n=Math.round(clamp(d*.75+hsh(k+'dry')*4,1,18));D_[k]={D:h=='D'?0:n,R:h=='R'?0:n,h:h||null,y:Math.round(clamp(d*.7+hsh(k+'run')*5,1,18))}}return D_[k]}
// What pulls a party: losing pushes it toward the middle voter, safety and its own primary voters pull it back to the base
function pltWhy(l,S,p){const m=plcD(l,S),own=(p=='D'?m:100-m)-50,Q=dryOf(l,S),s=sdP(p),med=medV(l,S),pol=l=='f'?[0,.28,.55,.8,.95][Math.min(4,Math.floor(Q[p]/4))]:0,
 lose=l=='f'?pol:clamp((-own-1.5)/10,0,1)*(.3+.7*Math.min(1,Q[p]/8)),safe=l=='f'?(Q[p]==0?.25:0):clamp((own-3.5)/12,0,1)*Math.min(1,(Q.h==p?Q.y:0)/9),
 k=l=='f'?'p':l=='s'&&typeof rules=='function'?rules('g-'+S).k:'c',pr=k=='c'?.86:'tfj'.includes(k)?1.15:k=='o'?1.05:1,push=l!='c'&&G.stp_&&G.stp_[plk(l,S)+p]||0,
 press=clamp(lose*pr,0,.95),tgt=(s*50)*(1-press)+(med+s*9)*press+s*13*safe+push;return{own,lose,safe,k,pr,press,med,dry:Q[p],push,tgt:p=='D'?clamp(tgt,-80,16):clamp(tgt,-16,80)}}
function pltTick(){const L=[['f'],['c'],...Object.keys(ST).map(s=>['s',s])];for(const[l,S]of L){const q=plt(l,S);for(const p of'DR'){const w=pltWhy(l,S,p),f=(G.plt.f||{})[p];q[p]=Math.round(clamp(q[p]+(w.tgt-q[p])*(l=='f'?.042:.042)+(l=='f'?0:(f-q[p])*.004)+gs(0,.3),p=='D'?-82:-18,p=='D'?18:82)*100)/100}}
 for(const k in G.stp_||{}){G.stp_[k]*=.93;if(Math.abs(G.stp_[k])<.4)delete G.stp_[k]}
 // the public drifts away from long one-party rule, a little at a time
 const T=G.thm??={};for(const l of'csf'){const S=G.st,h=(P(G.seats[topS(l,S)])||{}).p,Q=dryOf(l,S),e='DR'.includes(h||'x')?-sdP(h)*Math.min(7,Q.y*.55)*(Math.abs(plt(l,S)[h])>50?1.2:.8):0;T[l]=Math.round(((T[l]||0)+(e-(T[l]||0))*.08)*100)/100}}
function dryYear(){const L=[['f'],['c'],...Object.keys(ST).map(s=>['s',s])];for(const[l,S]of L){const Q=dryOf(l,S),h=(P(G.seats[topS(l,S)])||{}).p;for(const p of'DR')Q[p]=h==p?0:Q[p]+1;Q.y=h==Q.h?Q.y+1:1;Q.h=h||null}
 const H=G.plh??={};for(const[l,S]of[['f'],['s',G.st],['c']]){const q=plt(l,S);(H[l]??=[]).push([year(),Math.round(q.D),Math.round(q.R),Math.round(medV(l,S))]);if(H[l].length>30)H[l].shift()}
 // sitting politicians follow their party part of the way. The stubborn ones barely move
 for(const s in G.seats){const p=P(G.seats[s]);if(!p||!p.id||isM(p.p)||s=='vp')continue;const t=typ(s),q=plt(lvlT(t)=='f'&&t!='p'?'s':lvlT(t),stOf(s)||G.st),k=.05+.05*(1-(p.integ||55)/100);p.ideo=Math.round(clamp(p.ideo+(q[p.p]-p.ideo)*k,-95,95))}}
/* ---------- candidates come from the party they find ---------- */
newPol=(o=>function(party,type,st,x={}){const n=o(party,type,st,x);if(!G||!G.seats||!'DR'.includes(party)||x.ideo!=null||x.me)return n;const t=OFF[type]?type:'cc',l=lvlT(t),S=st||G.st;if(!ST[S])return n;let q=plt(l=='c'?'c':'s',S)[party];if(l=='f')q=t=='p'||t=='vp'?plt('f')[party]*.75+q*.25:q*.72+plt('f')[party]*.28;n.ideo=Math.round(clamp(n.ideo+(q-PBASE[party]),party=='D'?-92:-10,party=='D'?10:92));return n})(newPol);
/* ---------- voters reward whoever stands closer ---------- */
const SPK={my:.075,g:.085,s:.07,ag:.055,tr:.055,sos:.055,cc:.045,sh:.05,ss:.05,h:.05,p:.045};
// Points of the two-party vote that the Democrat gains from where the two candidates stand, against where their parties stood when the game began
function spat(di,ri,t,S){const l=lvlT(t),l2=t=='p'?(S?'s':'f'):l=='f'?'s':l,S2=S||G.st,m=medV(l2,S2);plt(l2,S2);const z=G.pl0[plk(l2,S2)],g=(a,b)=>Math.abs(a-m)-Math.abs(b-m);return clamp((SPK[t]||.05)*(g(z.D,di)-g(z.R,ri)),-6.5,6.5)}
const spatW=y=>hisOK(y)?.25:1;
twoWay=(o=>function(a,b,r,lean,stt){const q=o(a,b,r,lean,stt),d=a.p=='D'?a:b,z=a.p=='D'?b:a,pd=P(d.id),pr=P(z.id);if(d.p!='D'||z.p!='R'||!pd||!pr)return q;const t=typ(r.s),v=(spat(pd.ideo,pr.ideo,t,stt||stOf(r.s))+agE(lvlT(t))*(t=='p'?.6:1))*spatW(r.y)-(t=='p'&&!hisOK(r.y)?G.env*.3:0);if(Math.abs(v)<.01)return q;const s=d===a?1:-1;q.D=clamp(q.D+v,4,96);q.bl=q.bl.map(x=>clamp(x+v*s,3,97));q.a=d===a?q.D:100-q.D;return q})(twoWay);
shD_=(o=>(q,s)=>{const S=stOf(s),v=o(q,s);if(!S||hisOK(q.y))return v;const z=plt('s',S);return v+spat(z.D,z.R,typ(s),S)})(shD_);
// Slow pull on a state's lean each year: a party that fits the state wins some of it back
const pltPull=S=>{const z=plt('s',S),v=spat(z.D,z.R,'g',S),Q=dryOf('s',S),h=Q.h;return clamp(v*.17,-.75,.75)+('DR'.includes(h||'x')?sdP(h)*Math.min(.2,Math.max(0,Q.y-6)*.014):0)};
/* ---------- the White House changes hands ---------- */
// The longer one party holds the presidency, the more the country wants a change, and the more a party in the wilderness gains by moving to the middle
const natFit=()=>{const z=plt('f'),m=medV('f');return clamp(.05*((Math.abs(-46-m)-Math.abs(z.D-m))-(Math.abs(46-m)-Math.abs(z.R-m))),-3,3)},natTire=()=>{const Q=dryOf('f'),s=Q.h=='D'?-1:Q.h=='R'?1:0;return s*clamp((Q.y-3)*.85,0,7)};
moodTick=(o=>function(pr,y){o(pr,y);if(!hisLive())G.env=clamp(G.env+(natFit()+natTire())*.02,-8,8)})(moodTick);
/* ---------- the agenda ---------- */
// Which party voters trust on each issue: plus for Democrats
const OWN={econ:-1.2,tax:-3,health:6,edu:5,crime:-5,env:5,imm:-5,hous:2,gun:-1.5,vote:1.5,infra:1,labor:3.5},WEDGE=['gun','imm','vote','env'];
const agO=l=>(G.agd??={})[l]??={},agP=(l,who)=>{const h=(P(G.seats[topS(l,G.st)])||{}).p,g='DR'.includes(h||'x')?h:'D';return who=='g'?g:opp(g)};
const agM=(l,i)=>{const m=IMET[i];return m?sum(m.map(x=>G.M[l][x]))/m.length:50};
function agTick(l){const A_=agO(l),y=year();for(const who of['g','o']){const p=agP(l,who),z=A_[who];if(z&&z.p==p&&G.w-z.w<z.n)continue;const w=pltWhy(l,G.st,p),mod=who=='o'&&w.press>.35,me_=who=='g'&&G.seats[topS(l,G.st)]===0;if(me_&&z&&z.me)continue;
 const L=Object.keys(ISS).map(i=>{const b=50-agM(l,i),own=OWN[i]*(p=='D'?1:-1);return[i,(who=='o'?b*.11:-Math.abs(b)*.02+(b>4?b*.05:0))+own*(mod?.12:.3)-(mod&&WEDGE.includes(i)?2.2:0)+(l=='c'&&['imm','gun','vote'].includes(i)?-3:0)+rnd()*1.6-(z&&z.i==i?1.2:0)]}).sort((a,b)=>b[1]-a[1]);
 A_[who]={i:L[0][0],p,w:G.w,n:RI(20,34),k:R(.35,.6),mod:mod?1:0}}if(A_.y&&G.w-A_.y.w>16)delete A_.y}
sal=(o=>{let C={};return function(l='f'){const v=o(l),A_=(G.agd||{})[l];if(!A_)return v;const k=l+G.w+['g','o','y'].map(z=>A_[z]?A_[z].i+A_[z].w:'').join();if(C.k==k&&C.g===G)return C.v;const q={...v};for(const z of['g','o','y'])if(A_[z])q[A_[z].i]*=1+A_[z].k*(z=='y'?Math.max(0,1-(G.w-A_[z].w)/16):1);const T=sum(Object.values(q));for(const i in q)q[i]=q[i]/T*100;C={k,g:G,v:q};return q}})(sal);
const IB_=(()=>{const T=sum(Object.values(IBASE)),o={};for(const i in IBASE)o[i]=IBASE[i]/T*100;return o})();
// When the talk is about a party's best issues, it gains up to a point and a half
const agE=l=>{if(!G.agd)return 0;const s=sal(l);return clamp(sum(Object.keys(OWN).map(i=>(s[i]-IB_[i])*OWN[i]))*.024,-1.5,1.5)};
const agCan=l=>{const t=myOff(),L=t&&OFF[t].l;return L==l||l=='s'&&L=='f'&&['s','g'].includes(t)||!!(r=>r&&OFF[typ(r.s)].l==l)(myRace())};
function agPush(l,i){if(!agCan(l))return{e:'You need an office or a campaign at this level.'};if(G.energy<.5)return{e:'Not enough hours left this week.'};if(G.pc<3)return{e:'You need 3 political capital.'};G.energy-=.5;G.pc-=3;const top=G.seats[topS(l,G.st)]===0;const A_=agO(l);if(top)A_.g={i,p:me().p,w:G.w,n:26,k:.75,me:1};else A_.y={i,w:G.w,k:.32+me().cha*.004};say('You put '+isW_(i)+' at the center of the debate in '+plcN(l)+'.','you');return{m:`${ISS[i]} is now ${Math.round(sal(l)[i])}% of what voters in ${plcN(l)} talk about.`}}
const isW_=i=>typeof CAUSE!='undefined'&&CAUSE[i]||ISS[i].toLowerCase(),plcN=l=>l=='c'?G.city:l=='s'?SNAME[G.st]:'the country';
// Leaders can steer their party. Moving toward the middle costs goodwill with the base
const stCan=l=>{const t=myOff(),nm=(r=>r&&r.stage=='general'&&OFF[typ(r.s)].l==l&&['g','my','p'].includes(typ(r.s)))(myRace());return!'DR'.includes(me().p)?'Major parties only':G.seats[topS(l,G.st)]===0||nm||t&&OFF[t].l==l&&(G.lead.ldr||G.lead.wh)?'':'Leaders, chief executives and nominees can steer the party'};
function steer(l,d){const e=stCan(l);if(e)return{e};if(G.pc<6)return{e:'You need 6 political capital.'};const p=me().p,k=plk(l,G.st)+p,S_=G.stp_??={},last=(G.stw||{})[l];if(last&&G.w-last<12)return{e:'You moved the party recently. Try again in '+(12-(G.w-last))+' weeks.'};G.pc-=6;(G.stw??={})[l]=G.w;S_[k]=clamp((S_[k]||0)+d*15,-34,34);const q=plt(l,G.st);q[p]=clamp(q[p]+d*2.6,-82,82);const mid=Math.sign(d)!=sdP(p);G.party=clamp(G.party+(mid?-3:2),-50,100);say('You push the '+plcN(l)+' '+(p=='D'?'Democrats':'Republicans')+' '+(d<0?'to the left':'to the right')+'.','party');return{m:'The party starts to move. '+(mid?'Its base is not happy.':'Its base cheers.')}}
/* ---------- registration ---------- */
// Registered Democrats and Republicans, percent of all voters, where states report them (Ballotpedia, June 2025). Everyone else counts as independent here
const REGD={AK:[12.2,24.4],AZ:[28.6,35.9],CA:[45.3,25.2],CO:[25.4,23],CT:[35.7,21.2],DE:[42.5,25.5],DC:[75.7,5.1],FL:[30.9,40.6],ID:[11.8,61.8],IA:[28.5,39.4],KS:[25,45.1],KY:[41.7,47.5],LA:[36.8,35.2],ME:[34.3,29.9],MD:[51.8,24],MA:[25.8,8.4],NE:[26.3,49.6],NV:[28.8,28.8],NH:[28.1,33.1],NJ:[37.3,24.7],NM:[42.4,32.4],NY:[47.5,22.9],NC:[30.7,30.4],OK:[25.8,53.5],OR:[32.7,24.1],PA:[43,41],RI:[37.5,14.2],SD:[23,50.9],UT:[13.7,52.8],WV:[28.3,42.1],WY:[11.6,77.2]};
const enS=S=>.84+.06*hsh(S+'rg')+((G.law||{}).s&&G.law.s.reg&&S==G.st?.04:0),inS=S=>clamp(.2+.16*hsh(S+'ind')+(hsh(S+'x')>.5?.03:0),.18,.4),stB=S=>50+(LEAN[S]||0)+(G.env||0)*.35,pr2=B=>50+(B-50)*.94;
// G.rgs[state] = [registered Democratic share of the two parties, independents, extra enrollment, how far registration stood from the vote at the start, independents at the start]
function rgS(S){const Q=G.rgs??={};if(Q[S])return Q[S];const z=REGD[S],b=z?100*z[0]/(z[0]+z[1]):clamp(pr2(stB(S)),4,96),i=z?100-z[0]-z[1]:inS(S)*100;return Q[S]=[b,i,0,Math.round((b-pr2(stB(S)))*10)/10,Math.round(i*10)/10,Math.round(b*10)/10]}
const rgOff=S=>rgS(S)[0]-pr2(stB(S));
regOf=function(pop,d,s,f){const q=rgS(s),c=f&&G.rgc&&G.rgc[f]||null,b=clamp(50+(d-50)*.94+rgOff(s)+(c?c[0]:0),3,97),i=clamp(q[1]+(3-Math.abs(d-50)*.16)*Math.min(1,q[1]/28)+(c?c[1]:0),4,74)/100,n=pop*.77*(enS(s)+q[2]+(c?c[3]:0));return{n,D:(1-i)*b,R:(1-i)*(100-b),I:i*100}};
// Everything that makes people join or leave a party in a state this month: [label, effect on Democrats, effect on independents]
function rgWhy(S){const g=P(G.seats['g-'+S]),pr=P(G.seats.p),z=plt('s',S),B=stB(S),q=rgS(S),o=[],home=S==G.st,add=(t,a,i)=>{if(Math.abs(a)>.0015||Math.abs(i)>.0015)o.push([t,a,i])},m=medV('s',S);
 add('Catching up with how people vote',(pr2(B)+q[3]*.4-q[0])*.0085,0);
 if(g&&'DR'.includes(g.p)){const a=((g.ap??50)-49)*.0042;add(`Governor ${last(g)}’s approval`,(g.p=='D'?1:-1)*a,-Math.max(0,a)*.6+Math.max(0,-a)*1.1)}
 if(pr&&'DR'.includes(pr.p)){const a=((pr.ap??44)-46)*.0032;add(`President ${last(pr)}’s approval`,(pr.p=='D'?1:-1)*a,-Math.max(0,a)*.5+Math.max(0,-a)*.9)}
 const fD=Math.abs(z.D-m),fR=Math.abs(z.R-m);add('How close each party is to the middle voter',clamp((fR-fD)*.0011,-.05,.05),clamp((Math.min(fD,fR)-34)*.0016,-.04,.05));
 const k=rules('g-'+S).k;add(k=='c'?'Closed primaries reward joining a party':'Open primaries make parties matter less',0,k=='c'?-.012:'otfj'.includes(k)?.012:.003);
 add('The long rise of independents',0,.01);const y=year(),el=elecW(y+y%2)-G.w;if(el>0&&el<26)add('An election is coming',0,y%4==0||(y+1)%4==0?-.03:-.012);
 if(home){const a=clamp((avgM('s')-50)*.0026,-.03,.03);if(g)add('Life in '+SNAME[S],(g.p=='D'?1:-1)*a,-a*.6);const e=agE('s');add('What people are talking about',e*.012,0)}
 add('Settling back',0,-(q[1]-q[4]-(y-2023)*.12)*.006);return o}
const rgCnt=(l)=>{if(l=='f'){let n=0,D=0,R=0,I=0;for(const S in ST){const q=regOf(popS(S),stB(S),S);n+=q.n;D+=q.n*q.D/100;R+=q.n*q.R/100;I+=q.n*q.I/100}return{n,D:D/n*100,R:R/n*100,I:I/n*100}}if(l=='s')return regOf(popS(G.st),stB(G.st),G.st);return regOf(popL(),50+(G.lean.my||0)+G.env*.35,G.st,G.county)};
// How many people moved between parties: a steady churn, plus whatever it takes to reach the new totals
function rgFlow(l,a,b){const F=(G.rgf??={})[l]??={y:year(),v:[0,0,0,0,0,0,0,0,0,0],a:[a.n,a.D,a.R,a.I]},v=F.v,n=(a.n+b.n)/2,x=k=>b.n*b[k]/100-a.n*a[k]/100,c=n*.00042;let d=x('D'),r=x('R'),i=x('I');const nw=Math.max(0,b.n-a.n)+n*.0016,out=Math.max(0,a.n-b.n)+n*.0016,sh={D:.27,R:.25,I:.48};
 // order: I to D, I to R, D to I, R to I, D to R, R to D, new D, new R, new I, left the rolls
 v[6]+=nw*sh.D;v[7]+=nw*sh.R;v[8]+=nw*sh.I;v[9]+=out;d-=nw*sh.D-out*a.D/100;r-=nw*sh.R-out*a.R/100;v[0]+=c*a.D/100;v[2]+=c*a.D/100;v[1]+=c*a.R/100;v[3]+=c*a.R/100;v[4]+=c*.22;v[5]+=c*.22;if(d*r<0){const k=Math.min(Math.abs(d),Math.abs(r))*.35;if(d>0){v[5]+=k;d-=k;r+=k}else{v[4]+=k;d+=k;r-=k}}if(d>0)v[0]+=d;else v[2]-=d;if(r>0)v[1]+=r;else v[3]-=r}
function regTick(first){const H=G.rgh??={},b4=G.rgl||{},C=G.rgc??={};if(!first)for(const S in ST){const q=rgS(S);let a=0,i=0;for(const[,x,y]of rgWhy(S)){a+=x;i+=y}q[0]=Math.round(clamp(q[0]+a+gs(0,.02),4,96)*1000)/1000;q[1]=Math.round(clamp(q[1]+i+gs(0,.02),6,72)*1000)/1000;const y=year(),el=elecW(y+y%2)-G.w,bs=Math.abs(stB(S)-50)<3?.0016:.0008;q[2]=Math.round(clamp(q[2]+(el>0&&el<22?bs:-.0003),-.02,.05)*10000)/10000}
 // counties: registration trails a county that is moving, then catches up
 const av=drift(G.county);let a=0,w=0;const L=[];for(const f in GEO[G.st].c){const c=C[f]??=[0,0,drift(f),0],k=drift(f),d=k-c[2];c[2]=Math.round(k*100)/100;L.push([c,d]);const n=GEO[G.st].c[f][4];a+=d*n;w+=n}a/=w;for(const[c,d]of L){c[0]=Math.round((c[0]*.988-(d-a)*.85)*1000)/1000;c[1]=Math.round((c[1]*.985+(first?0:gs(0,.05)))*1000)/1000;c[3]=Math.round(c[3]*.99*10000)/10000}
 G.rgl={};for(const l of'csf'){const q=rgCnt(l);G.rgl[l]=q;if(b4[l]&&!first)rgFlow(l,b4[l],q);(H[l]??=[]).push([G.w,...[q.D,q.R,q.I].map(x=>Math.round(x*100)/100),Math.round(q.n)]);if(H[l].length>170)H[l].splice(1,1)}}
// A drive signs people up where you live
function regDrive(k){const cost=k=='s'?6e3:1500;if(G.energy<1)return{e:'Not enough hours left this week.'};const r=myRace(),c=r&&mine(r),bank=c?c.cash:G.cash;if(bank<cost)return{e:'You need '+money(cost)+'.'};G.energy--;if(c)c.cash-=cost;else G.cash-=cost;const C=G.rgc??={},f=G.county,q=C[f]??=[0,0,drift(f),0],p=me().p,s=p=='D'?1:p=='R'?-1:0,pw=(1+me().cha*.006)*(has('organizer')?1.35:1)*R(.8,1.2),n0=regOf(popC(f),cbase(f),G.st,f);q[3]=clamp(q[3]+.0042*pw,-.02,.07);q[0]=clamp(q[0]+s*.22*pw,-9,9);q[1]=clamp(q[1]-(s?.25:-.2)*pw,-9,9);if(c)c.org+=1.6*pw;G.party=clamp(G.party+1,-50,100);const n1=regOf(popC(f),cbase(f),G.st,f),k_=s?p:'I',d=n1.n*n1[k_]/100-n0.n*n0[k_]/100;const F=(G.rgf??={}).c;if(F){F.v[s>0?6:s<0?7:8]+=Math.max(0,d)}G.rgl&&(G.rgl.c=rgCnt('c'));return{m:`Volunteers bring back ${nf(Math.max(40,d))} new ${s>0?'Democrats':s<0?'Republicans':'independents'} in ${cname(f)}.`}}
/* ---------- the calendar ---------- */
function adaptInit(){if(G.rgh&&G.plt&&G.agd&&G.agd.f)return;for(const S in ST)plt('s',S);plt('f');plt('c');for(const S in ST)rgS(S);regTick(1);for(const l of'csf')agTick(l);for(const[l,S]of[['f'],['s',G.st],['c']]){dryOf(l,S);const q=plt(l,S);((G.plh??={})[l]??=[]).push([year(),Math.round(q.D),Math.round(q.R),Math.round(medV(l,S))])}}
newGame=(o=>function(c){const g=o(c);adaptInit();return g})(newGame);
WEEKLY.push(()=>{adaptInit();const y=year();for(const l of'csf')agTick(l);if(G.w%4==1)regTick();if(G.w%13==3)pltTick();if(G.w==weekOf(y,1,8)){dryYear();for(const l of'csf')if(G.rgf&&G.rgf[l]){const F=G.rgf[l];((G.rgy??={})[l]??=[]).push({y:y-1,v:F.v.map(Math.round),a:F.a.map(x=>Math.round(x*100)/100)});if(G.rgy[l].length>14)G.rgy[l].shift();const q=rgCnt(l);G.rgf[l]={y,v:[0,0,0,0,0,0,0,0,0,0],a:[q.n,q.D,q.R,q.I]}}}});
