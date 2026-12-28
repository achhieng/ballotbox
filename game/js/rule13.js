// THE BALLOT BOX: election rules. Presidential delegates, term limits, required voting and turnout, independent and write-in runs, and the governors’ races of 2023. No DOM access.
/* ---------- the laws behind them ---------- */
{const L=`Mandatory Voting|vote|vote|-34|csf|0|trust 2||mv:1
Proportional Presidential Delegates|vote|vote|-14|sf|0|trust 1||dele:p
Winner-Take-All Presidential Delegates|vote|vote|24|sf|0|trust -1||dele:w
Presidential Delegates by District|vote|vote|10|sf|0|trust 0||dele:d
Electoral Votes by House District|vote|vote|-4|s|0|trust 1||evd:d
Winner-Take-All Electoral Votes|vote|vote|8|s|0|trust 0||evd:w
Governor Term Limits|vote|vote|14|s|0|trust 2||gtl:1
Mayor Term Limits|vote|vote|12|c|0|trust 2||mtl:1
End Term Limits|vote|vote|-6|csf|0|trust -3||ntl:1
Sore Loser Law|vote|vote|12|s|0|trust 0||sore:1`.split('\n');
 for(const r of L){const[n,iss,cat,loc,lv,cost,fx,rec,sy]=r.split('|');const f=Object.fromEntries(fx.split(',').map(z=>{const[a,b]=z.split(' ');return[a,+b]}));for(const k in f)if(!f[k])delete f[k];POL.push({i:POL.length,n,iss,cat,loc:+loc,lv,cost:+cost,fx:f,rec:!!rec,sy:sy.split(':')})}
 const q=(n,u,a,b,st,d,c,f,l)=>({n,u,a,b,st,d,c,f,l}),start=q('Months Until It Takes Effect','mo',0,36,1,6,0,-.3,0),out=q('Years Out Before Running Again','yr',2,40,2,4,0,.2,0);
 Object.assign(PRM,{'Mandatory Voting':[q('Fine for Not Voting','$',5,500,5,25,0,.4,-10)],'Proportional Presidential Delegates':[q('Vote Needed to Win Delegates','%',0,30,1,15,0,0,8),q('Vote That Wins Them All (100 for Never)','%',50,100,5,100,0,0,-6)],'Winner-Take-All Presidential Delegates':[start],'Presidential Delegates by District':[start],'Electoral Votes by House District':[start],'Winner-Take-All Electoral Votes':[start],'Governor Term Limits':[q('Terms Allowed','n',1,5,1,2,0,-.4,-6),out],'Mayor Term Limits':[q('Terms Allowed','n',1,5,1,2,0,-.4,-6),out],'End Term Limits':[start],'Sore Loser Law':[start]});
 const c=POL.find(p=>p.n=='Congressional term limits');if(c){c.sy=['ctl','1'];c.fx.trust=2;PRM[c.n]=[q('Terms in the House','n',1,12,1,3,0,-.3,-6),q('Terms in the Senate','n',1,6,1,2,0,-.3,-6)]}}
const RULSY=['mv','dele','evd','gtl','mtl','ntl','sore','ctl'];
applySy=(o=>function(b){const p=POL[b.pol];if(!p.sy||!RULSY.includes(p.sy[0]))return o(b);const k=p.sy[0],v=(b.val&&b.val.length?b.val:pdef(b.pol)).slice(),W=G.law[b.l];W[k]=k=='dele'?{m:p.sy[1],th:p.sy[1]=='p'?v[0]:0,tr:p.sy[1]=='p'&&v[1]<100?v[1]:0}:k=='gtl'||k=='mtl'?[v[0],v[1]]:k=='ctl'?{h:v[0],s:v[1]}:k=='mv'?v[0]:k=='evd'?p.sy[1]:1;if(k=='gtl'||k=='mtl'||k=='ctl')delete W.ntl;if(k=='ntl'){delete W.gtl;delete W.mtl;delete W.ctl;delete W.tlim}say(lvN(b.l)+' changes its rules: '+p.n.toLowerCase()+'.','law')})(applySy);
/* ---------- presidential delegates ---------- */
// Pledged Democratic delegates and all Republican delegates by state in 2024 (Wikipedia). Delaware and Florida Democrats from the party’s allocation
const DELD=Object.fromEntries('AL52 AK15 AZ72 AR31 CA424 CO72 CT60 DE19 FL224 GA108 HI22 ID23 IL147 IN79 IA40 KS33 KY53 LA48 ME24 MD95 MA92 MI117 MN75 MS35 MO64 MT20 NE29 NV36 NH25 NJ126 NM34 NY268 NC116 ND13 OH127 OK36 OR66 PA159 RI26 SC55 SD16 TN63 TX244 UT30 VT16 VA99 WA92 WV20 WI82 WY13 DC20'.split(' ').map(z=>[z.slice(0,2),+z.slice(2)])),
 DELR=Object.fromEntries('AL50 AK29 AZ43 AR40 CA169 CO37 CT28 DE16 FL125 GA59 HI19 ID32 IL64 IN58 IA40 KS39 KY46 LA47 ME20 MD37 MA40 MI55 MN39 MS40 MO54 MT31 NE36 NV26 NH22 NJ12 NM22 NY91 NC74 ND29 OH79 OK43 OR31 PA67 RI19 SC50 SD29 TN58 TX161 UT40 VT17 VA48 WA43 WV32 WI41 WY29 DC19'.split(' ').map(z=>[z.slice(0,2),+z.slice(2)]));
// After a census moves House seats, delegates move with them
dele=(o=>(s,p)=>{if(G&&G.dlo)return o(s,p);const T=p=='R'?DELR:DELD,h=ST[s]?ST[s].h:0,h0=ST[s]?H0[s]:0;return Math.max(3,Math.round((T[s]||12)*(h0?(h+2.5)/(h0+2.5):1)))})(dele);
// How Republicans divide them, modelled on 2024: w winner takes all, d by district, t proportional unless someone passes half, p proportional
const RDL={w:'FL OH AZ NE MT SD DE KS NJ',d:'WI MD IN SC GA IL PA WV LA',p:'IA NH NV NC VA HI AK DC KY OR NM ND WY'},RDM={};for(const k in RDL)for(const s of RDL[k].split(' '))RDM[s]=k;
const DELN={p:'Proportional',t:'Proportional, Majority Takes All',w:'Winner Takes All',d:'By District'};
function delRule(s,p){const W=G.law||{},L=W.f&&W.f.dele||(s==G.st&&W.s&&W.s.dele);if(L)return{m:L.m=='p'&&L.tr?'t':L.m,th:L.th??15,tr:L.tr||0,law:1};if(p!='R')return{m:'p',th:15,tr:0};const m=RDM[s]||'t';return m=='t'?{m,th:20,tr:50}:m=='p'?{m,th:s=='IA'?0:s=='NH'?10:5,tr:0}:{m,th:0,tr:0}}
const delTx=(s,p)=>{const r=delRule(s,p);return r.m=='w'?'Winner takes all':r.m=='d'?'Winner of each district, and of the state':'Proportional'+(r.th?' above '+r.th+'%':'')+(r.tr?', and '+r.tr+'% takes them all':'')};
// Splits n delegates so they always add up. sh: vote shares in the order of the candidates
function allot(s,p,sh,n,y,ids){const r=delRule(s,p),k=sh.length,o=sh.map(()=>0);if(!k)return o;const mx=Math.max(...sh),top=sh.indexOf(mx);if(k==1||r.m=='w'||r.tr&&mx>=r.tr){o[top]=n;return o}
 if(r.m=='d'){const h=ST[s]?ST[s].h:1,at=Math.max(0,n-h*3);o[top]+=n-Math.min(n,h*3);let left=Math.min(n,h*3);for(let i=0;i<h&&left>0;i++){const v=sh.map((x,j)=>x+(hsh(s+p+y+i+'d'+ids[j])-.5)*26),w=v.indexOf(Math.max(...v)),g=Math.min(3,left);o[w]+=g;left-=g}o[top]+=left;return o}
 const th=Math.min(r.th,Math.max(0,mx-10)),q=sh.map(v=>v>=th?v:0),T=sum(q)||1,e=q.map(v=>v/T*n);let g=0;e.forEach((v,i)=>{o[i]=Math.floor(v);g+=o[i]});e.map((v,i)=>[v-Math.floor(v),i]).filter(z=>q[z[1]]).sort((a,b)=>b[0]-a[0]).slice(0,n-g).forEach(z=>o[z[1]]++);return o}
evDist=(o=>S=>{const L=S==G.st&&G.law&&G.law.s&&G.law.s.evd;return L=='d'?(ST[S].h>1?ST[S].h:0):L=='w'?0:o(S)})(evDist);
/* ---------- term limits ---------- */
// Governors in 2026: [terms in a row, years out before returning]. 99 is for life. States that are not listed have no limit
const TLG={};for(const[r,l]of[[[2,4],'AK AZ NM CO SD NE KS KY TN AL GA FL SC NC WV OH PA NJ MD ME RI HI'],[[1,4],'VA'],[[2,4],'OR IN'],[[2,8],'MT WY'],[[2,99],'CA NV ND MO OK AR LA MS MI DE']])for(const s of l.split(' '))TLG[s]=r;
const G2T='AL AK CA CO FL GA KS ME MI NM OH OK SC SD TN WY NC DE IN MO WV LA NJ PA0'.split(' ');// in a second term when the game begins
const TLC=['New York','Los Angeles','Houston','Philadelphia','Phoenix','San Antonio','San Diego','Dallas','San Jose','Austin','Jacksonville','San Francisco','Denver','Washington','Atlanta','New Orleans','Memphis','Oklahoma City','Albuquerque','Tucson','Omaha','Colorado Springs','Oakland','Wichita','Tampa','Miami','Orlando','Kansas City','Detroit0'];
function tlR(s){const t=typ(s),W=G.law||{c:{},s:{},f:{}},S=stOf(s),home=S==G.st;if(t=='p')return W.f.ntl?null:[2,99];if(t=='h'||t=='s')return W.f.ctl?[W.f.ctl[t],99]:null;
 if(t=='my')return W.c.mtl||(W.c.ntl?null:TLC.includes(G.city)?[2,4]:null);if(t=='cc'||t=='sh'||t=='ss')return null;if(!['g','tr','sos','ag'].includes(t))return null;if(home&&W.s.ntl)return null;if(home&&W.s.gtl)return W.s.gtl;const r=TLG[S];return t=='g'?r||null:r?[2,4]:null}
const tlTx=s=>{const r=tlR(s),t=typ(s);if(r)return r[0]+(r[0]==1?' term':' terms')+(r[1]>=40?' for life':r[1]?' in a row, then '+r[1]+' years out':'');const l=t=='cc'?'c':t=='sh'||t=='ss'?'s':null,v=l&&G.law[l]&&G.law[l].tlim;return v?v+' years':'No limit'};
// Terms are kept with each person: in a row (tc), in total (tt), and the week they last left (te)
const tcOf=(p,t)=>t=='g'&&p.tm!=null?p.tm:t=='p'?p.tp||0:(p.tc||{})[t]||(p.o&&typ(p.o)==t?1:0);
termed=(o=>function(p,s){if(!p)return false;if(p.id===0&&G.tlo)return false;const t=typ(s),r=tlR(s);if(['cc','sh','ss'].includes(t))return o(p,s);if(!r)return false;const c=tcOf(p,t),tt=Math.max((p.tt||{})[t]||0,c),holds=p.o&&typ(p.o)==t&&G.seats[p.o]===p.id;if(r[1]>=40)return tt>=r[0];if(c<r[0])return false;if(holds)return true;const e=(p.te||{})[t];return e!=null&&(G.w-e)/52.2<r[1]-.4})(termed);
swearIn=(o=>function(){const K=['g','my','tr','sos','ag','h','s'],b={};for(const s in G.elect){const t=typ(s);if(K.includes(t))b[s]=G.seats[s]}o();for(const s in b){const t=typ(s),n=G.seats[s],p=P(n),q=b[s]!=null&&b[s]!==n?P(b[s]):null;if(q){(q.te??={})[t]=G.w}if(!p)continue;const re=n===b[s];(p.tc??={})[t]=re?((p.tc||{})[t]||1)+1:1;(p.tt??={})[t]=((p.tt||{})[t]||(re?1:0))+1}})(swearIn);
const tlInit=()=>{for(const S of G2T){const p=P(G.seats['g-'+S]);if(p&&p.id&&p.tm==null)p.tm=2}};
// You are told well before filing opens, and may ignore the limit
WEEKLY.push(()=>{const s=seatOf(0),y=year();if(!s||G.tlo||G.w!=weekOf(y,6,14))return;if(up(s,y+1)&&termed(me(),s))G.q.push({t:'tlim',s,y:y+1})});
canFile=(o=>function(s,y,id=0){const e=o(s,y,id);return e=='Term limit reached'?'Term limit: '+tlTx(s):e})(canFile);
/* ---------- turnout ---------- */
const TLAW={'Same-day voter registration':3,'Automatic voter registration':2,'Vote by Mail for All':4,'Early Voting Expansion':1.5,'Election Day holiday':2.5,'Voter ID requirement':-1.3,'Proof of Citizenship to Register':-2.4,'Voting Rights After Prison':.6};
const mvFine=S=>{const W=G.law||{};return Math.max(W.f&&W.f.mv||0,S==G.st?Math.max(W.s&&W.s.mv||0,W.c&&W.c.mv&&year()%4==3?W.c.mv:0):0)},mvTurn=f=>93-9*Math.exp(-f/60);
// Registered voters in a state or behind one seat
const enrS=(S,s)=>{const t=s?typ(s):'',reg=regOf(100,50,S).n/100,k=1+(mvFine(S)?.12:0)+(S==G.st&&inForce('s',POL.findIndex(p=>p.n=='Automatic voter registration'))?.03:0);const n=!s||['g','s','tr','sos','ag','p'].includes(t)?popS(S):t=='cc'?popL()*.55/nW():t=='my'?popL()*.55:t=='mc'?((GEO[S].c[s.slice(3)]||[])[4]||2e4)*1.1:dInfo(s).pop;return Math.round(n*reg*Math.min(1.12,k))};
// How keen people are to vote in each state: close races, a hot mood, and campaigns that knock on doors
function keen(S,E){let v=0,m=60;for(const s in E.r){const R=E.r[s];if(R.st!=S||!R.w||!R.c||R.c.length<2)continue;const l=R.c.map(c=>c[3]).sort((a,b)=>b-a);m=Math.min(m,l[0]-l[1])}if(E.sr&&E.sr[S]!=null)m=Math.min(m,Math.abs(2*E.sr[S]-100));v+=clamp((12-m)*.17,-2,2.2);v+=clamp(Math.abs(G.env)*.25-.5,0,1.5);const r=Object.values(G.races).find(r=>r.c.some(c=>c.id===0&&!c.out)&&(stOf(r.s)==S||typ(r.s)=='p'));if(r){const t=r.tly||{},c=mine(r),big=['g','s','p'].includes(typ(r.s))?1:.45;v+=clamp(((c.org||0)-25)*.035+Math.log10(1+(t.crowd||0))*.3+Math.log10(1+(t.doors||0))*.25,0,3.6)*big}return v}
const BASET={p:75,g:56,o:37,pr:21};
function turnMul(E){const vk=E.k=='primary'?'pr':E.y%4==0?'p':E.y%2==0?'g':'o',o={};for(const S of new Set(Object.values(E.r).map(R=>R.st||G.st))){if(!ST[S])continue;const B=BASET[vk];let a=keen(S,E);if(vk!='pr'){for(const n in TLAW){const p=POL.find(z=>z.n==n);if(p&&S==G.st&&inForce('s',p.i)&&!(inForce('s',p.i).o))a+=TLAW[n]*bmulOf(inForce('s',p.i))}if(S==G.st||0)a+=clamp((G.M.s.trust-50)*.05,-1.5,1.5);const f=mvFine(S);if(f)a=Math.max(a,mvTurn(f)-B)}else a=clamp(a*.4,-2,4);o[S]=Math.round((B+a)/B*1000)/1000}return o}
const bmulOf=z=>clamp((z.k||1),.4,1.5);
// Votes cast, spoiled ballots and enrollment, kept with the archive
function turnOf(E,s){const R=E.r[s];if(!R)return null;const S=R.st||G.st,q=s=='p'?null:tally(E,s,99);let v=0,en=0;if(s=='p'){for(const x in EVS){const t=tally(E,'p',99,x),n=sum(t.c.map(c=>c.v));v+=n;en+=ST[x]?enrS(x):n/.66}}else{v=sum(q.c.map(c=>c.v));en=enrS(S,s)*(R.mm?R.mm.z||R.mm.n:1)}if(!v||!en)return null;const f=mvFine(S),inf=(f?.046+hsh(s+E.y)*.012:.007+hsh(s+E.y)*.006)+(R.rk=='rcv'?.006:0),all=v/(1-inf);if(!f){const t=all/en;if(t>.66)en=Math.round(all/(.66+(t-.66)*.52))}en=Math.max(en,Math.round(all/.965));return[Math.round(v),Math.round(all-v),en]}
electionDay=(o=>function(y){o(y);const E=G.E;E.tm=turnMul(E);const A_=G.arch[y];A_.tv={};for(const s in E.r)if(s=='p'||(E.r[s].st||G.st)==G.st)try{const q=turnOf(E,s);if(q)A_.tv[s]=q}catch(e){}})(electionDay);
recPrimary=(o=>function(l){const E=o(l);E.tm=turnMul(E);return E})(recPrimary);
/* ---------- losing a primary is not always the end ---------- */
const soreOK=s=>!(stOf(s)==G.st&&G.law&&G.law.s&&G.law.s.sore);
// k: 'i' an independent line on the ballot, 'w' a write-in campaign
function goAlone(r,id,k){const p=P(id),K=OFF[typ(r.s)].K,old=r.c.find(c=>c.id===id),sh=old&&r.pres?r.pres[id]||0:0;let c=old;if(!c){c=cand(p,r.s);r.c.push(c)}c.out=0;c.quit=0;c.p='I';c.sgk=1;if(k=='w')c.wi=1;else c.so=1;c.sb=clamp(sh*.3+p.fame/(p.fame+OFF[typ(r.s)].f)*9,2,24);c.org=Math.max(c.org*.55,8);c.mom=4;c.end=0;c.vb=null;delete c.vb;if(id===0){c.own=Math.round(G.cash);c.cash=c.own+K*2;G.cash=0;G.party=clamp(G.party-(k=='w'?14:22),-50,100);G.brand=null;G.needBrand=1;G.plat=G.plat||[];G.loc=typ(r.s)=='p'?G.st:homeZone(r.s);G.route=[]}else c.cash=K*6;
 say(p.n+(k=='w'?' starts a write-in campaign for ':' will run for ')+seatName(r.s)+(k=='w'?'.':' as an independent.'),id===0?'you':'nation');return c}
via=(o=>function(c,r){let v=o(c,r);if(c.sb)v+=c.sb*(sysOf(r.s).g=='rcv'?1.15:1);if(c.wi)v*=.42+.3*clamp((c.nr||0)/100,0,1);return clamp(v,.2,88)})(via);
const goState=(s,y)=>{const r=G.races[raceId(s,y)];if(!r||r.stage!='general'||r.gw-G.w<2||running()[0]||typ(s)=='p'&&r.gw-G.w<9)return null;const c=r.c.find(c=>c.id===0);if(c&&!c.out)return null;if(me().age<OFF[typ(s)].min||termed(me(),s))return null;return{r,i:r.gw-G.w>8&&(!c||soreOK(s)),w:1}};
doPrimary=(o=>function(r){o(r);if(r.stage!='general'||typ(r.s)=='p'||jungle(r.s))return;const m=mine(r);if(m&&m.out&&!m.so&&!m.wi&&P(r.c.find(c=>!c.out&&c.p==m.p)?.id??-1))G.q.push({t:'sore',r:r.id});
 // Now and then a strong loser runs anyway
 if(!op('ptI'))return;for(const p of'DR'){const l=r.c.filter(c=>c.p==p&&c.out&&c.id!==0&&(r.pres[c.id]||0)>27&&!c.quit).sort((a,b)=>r.pres[b.id]-r.pres[a.id])[0];if(!l||rnd()>(l.inc?.3:.05)*(['s','g','my','h'].includes(typ(r.s))?1.2:.6))continue;goAlone(r,l.id,soreOK(r.s)&&rnd()<.65?'i':'w')}})(doPrimary);
doneConv=(o=>function(r,C){const m=r.c.find(c=>c.id===0),was=m&&!m.out;o(r,C);if(was&&m.out&&!isM(C.p)&&(r.pres||1))G.q.push({t:'sore',r:r.id})})(doneConv);
nominee=(o=>function(r,p,c){o(r,p,c);if(p=='I')for(const x of r.c)if(x.so||x.wi)x.out=x.id===c.id?0:x.out})(nominee);
/* ---------- governors in 2023 ---------- */
// Kentucky’s Democratic governor wins a second term. Mississippi and Louisiana finish within one to three points, either way
hisT=(o=>function(s,y){if(y==2023&&(s=='g-KY'||s=='g-MS'||s=='g-LA')){const h=hsh(s+(G.gs??=Math.floor(hsh(me().n+G.st+G.city)*1e6))),aj=adjOf(s);let d=s=='g-KY'?52.55:50+(h<.5?-1:1)*(.5+hsh(s+G.gs+'m'));d=clamp(d+aj,3,97);return{w:d>50?'D':'R',d}}return o(s,y)})(hisT);
quits=(o=>function(p,s,y){return y==2023&&(s=='g-KY'||s=='g-MS')?false:o(p,s,y)})(quits);
/* ---------- older saves ---------- */
mig=(o=>function(){o();G.gs??=Math.floor(hsh(me().n+G.st+G.city)*1e6);if(!G.r13){G.r13=1;if(G.w<60)tlInit();const r=Object.values(G.races).find(r=>typ(r.s)=='p'&&r.stage=='primary'&&Object.keys(r.con||{}).length);if(r)G.dlo=r.y}})(mig);
newGame=(o=>function(c){const r=o(c);G.gs=(c.seed||0)%1e6||Math.floor(rnd()*1e6);G.r13=1;delete G.dlo;tlInit();return r})(newGame);
WEEKLY.push(()=>{if(G.dlo&&!Object.values(G.races).some(r=>typ(r.s)=='p'&&r.y==G.dlo&&r.stage=='primary'))delete G.dlo});
/* ---------- crowded fields where voters rank their choices ---------- */
ensureRace=(o=>function(s,y){const had=G.races[raceId(s,y)],r=o(s,y);if(had||!r||!['my','g','s'].includes(typ(s))||!priRcv(s))return r;const p=(G.lean[s]||0)>=-2?'D':'R',l=r.c.filter(c=>c.p==p),inc=l.some(c=>c.inc),want=(inc?3:5)+RI(0,2);for(let i=l.length;i<want;i++){const q=newPol(p,typ(s),stOf(s)||G.st);q.ideo=Math.round(clamp((p=='D'?-1:1)*(14+68*((i+rnd()*.7)/want)),-92,92));q.fame=Math.max(q.fame||0,14+rnd()*34);const c=cand(q,s);c.nr=clamp((c.nr||0)+rnd()*26,0,80);r.c.push(c)}return r})(ensureRace);
