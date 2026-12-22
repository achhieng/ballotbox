// THE BALLOT BOX: how each state really votes. Primary types, runoff rules, ranked choice, primary dates and split electoral votes.
// Sources: National Conference of State Legislatures (primary types and runoffs, 2026), Louisiana Secretary of State, FairVote, state election calendars.
// c closed, s open to unaffiliated voters, o open, t top two, f top four, j Louisiana majority primary, n nonpartisan top two, x no primary, p presidential contests
const PRT={AL:'o',AK:'f',AZ:'s',AR:'o',CA:'t',CO:'s',CT:'c',DE:'c',FL:'c',GA:'o',HI:'o',ID:'c',IL:'o',IN:'o',IA:'o',KS:'c',KY:'c',LA:'j',ME:'s',MD:'c',MA:'s',MI:'o',MN:'o',MS:'o',MO:'o',MT:'o',NE:'s',NV:'c',NH:'s',NJ:'c',NM:'c',NY:'c',NC:'s',ND:'o',OH:'o',OK:'c',OR:'c',PA:'c',RI:'s',SC:'o',SD:'c',TN:'o',TX:'o',UT:'c',VT:'o',VA:'o',WA:'t',WV:'c',WI:'o',WY:'c'};
const PRO={AL:50,AR:50,GA:50,MS:50,OK:50,SC:50,TX:50,NC:30,SD:35};
Object.assign(RULE,{c:'Closed primary: only registered party members vote',s:'Partly open primary: party members and unaffiliated voters',o:'Open primary: any voter picks one party’s ballot',t:'Top-two primary: every candidate on one ballot, two advance',f:'Top-four primary: every candidate on one ballot, four advance',j:'Majority primary: every candidate on one ballot, over 50% wins outright, otherwise the top two advance',n:'Nonpartisan primary: no party labels, the top two advance',x:'No primary: everyone goes straight to a ranked November ballot'});
// Cities that elect their mayor and council on party lines. Most American cities do not.
const PCITY='New York|Buffalo|Rochester|Syracuse|Albany|Yonkers|Philadelphia|Pittsburgh|Allentown|Erie|Scranton|Baltimore|Indianapolis|Fort Wayne|Evansville|South Bend|New Haven|Hartford|Bridgeport|Stamford|Waterbury|Providence|Wilmington|Charlotte|Tucson|Akron|Canton|Youngstown|Charleston|Huntington|Burlington|Greenville|Louisville|Washington'.split('|'),PCST='NY PA IN CT WV'.split(' ');
// By default most cities hold separate Democratic and Republican primaries. The option "Real Rules" uses each city's own system
const ptCity=()=>G.st=='SC'?G.city=='Greenville':PCITY.includes(G.city)||PCST.includes(G.st),partisanCity=()=>op('cpr')=='r'?ptCity():!'CA WA AK LA NE'.split(' ').includes(G.st)||ptCity(),noPri=()=>RCVC.includes(G.city)&&!['New York','Burlington'].includes(G.city);
function rules(s){const t=typ(s);if(t=='p')return{k:'p',ro:0};if(t=='cc'||t=='my')return{k:noPri()?'x':partisanCity()?('cso'.includes(PRT[G.st])?PRT[G.st]:'c'):G.st=='LA'?'j':'n',ro:0};
 const S=stOf(s),W=S==G.st&&G.law&&G.law.s.prim,y=nextUp(s,year());if(W)return{k:W,ro:'tfjn'.includes(W)?0:PRO[S]||0};
 let k=PRT[S]||'o',ro=PRO[S]||0;if(S=='LA'&&OFF[t].l=='f'&&y>=2026){k='c';ro=50}if(S=='NM'&&y>=2026)k='s';if(S=='NE'&&t=='ss')k='n';if(S=='SD'&&!['s','h','g'].includes(t))ro=0;return{k,ro}}
const ruleTx=s=>{const r=rules(s);return RULE[r.k]+(r.ro?`. A runoff follows if nobody passes ${r.ro}%`:'')+'.'};
function sysOf(s){const t=typ(s),S=stOf(s),l=OFF[t].l,W=G.law||{c:{},s:{},f:{}},home=l=='c'||S==G.st;let g='fptp',ch=['cc','sh','ss','h'].includes(t)?'smd':null;
 if(l=='c')g=W.c.g||(noPri()?'rcv':'fptp');else if(t!='p')g=(home&&W.s.g)||(l=='f'&&W.f.g)||(S=='ME'&&l=='f'||S=='AK'?'rcv':S=='GA'||S=='LA'||S=='MS'&&['g','tr','sos','ag'].includes(t)?'ro':'fptp');
 if(ch)ch=(l=='c'?W.c.ch:l=='s'?W.s.ch:W.f.ch)||'smd';return{g,ch}}
// Party primaries counted by ranked choice: all of Maine's, and New York City's
const priRcv=s=>{const t=typ(s);return t!='p'&&(['cc','my'].includes(t)?G.city=='New York':stOf(s)=='ME')};
// State primary days: presidential years, midterm years, and the few states that vote in odd years
const pd_=t=>Object.fromEntries(t.split(' ').map(q=>{const[s,d]=q.split(':');return[s,d.split('/').map(Number)]}));
const PD4=pd_('AL:3/5 AR:3/5 CA:3/5 NC:3/5 TX:3/5 MS:3/12 IL:3/19 OH:3/19 PA:4/23 IN:5/7 MD:5/14 NE:5/14 WV:5/14 GA:5/21 ID:5/21 KY:5/21 OR:5/21 IA:6/4 MT:6/4 NJ:6/4 NM:6/4 SD:6/4 ME:6/11 NV:6/11 ND:6/11 SC:6/11 OK:6/18 VA:6/18 CO:6/25 NY:6/25 UT:6/25 AZ:7/30 TN:8/1 KS:8/6 MI:8/6 MO:8/6 WA:8/6 HI:8/10 CT:8/13 MN:8/13 VT:8/13 WI:8/13 AK:8/20 FL:8/20 WY:8/20 MA:9/3 DE:9/10 NH:9/10 RI:9/10 LA:10/8');
const PD2=pd_('AR:3/3 NC:3/3 TX:3/3 MS:3/10 IL:3/17 IN:5/5 OH:5/5 NE:5/12 WV:5/12 LA:5/16 AL:5/19 GA:5/19 ID:5/19 KY:5/19 OR:5/19 PA:5/19 CA:6/2 IA:6/2 MT:6/2 NJ:6/2 NM:6/2 SD:6/2 ME:6/9 NV:6/9 ND:6/9 SC:6/9 OK:6/16 VA:6/16 NY:6/23 MD:6/30 UT:6/23 CO:6/30 AZ:7/21 KS:8/4 MI:8/4 MO:8/4 WA:8/4 TN:8/6 HI:8/8 CT:8/11 MN:8/11 VT:8/11 WI:8/11 AK:8/18 FL:8/18 WY:8/18 MA:9/1 DE:9/8 NH:9/8 RI:9/8'),PD1={KY:[5,16],MS:[8,8],LA:[10,14],VA:[6,17],NJ:[6,6]};
function primW(s,y){const t=typ(s);if(t=='cc'||t=='my')return weekOf(y,9,secondTue(y,9));if(t=='p')return weekOf(y,6,4);const S=stOf(s),d=(y%2?PD1:y%4?PD2:PD4)[S]||[6,secondTue(y,6)];return S=='LA'&&OFF[t].l!='f'&&y%2==0?weekOf(y,10,8):weekOf(y,d[0],d[1])}
/* ---------- electoral votes by district in Maine and Nebraska ---------- */
const EVDS=['ME','NE'],evDist=S=>EVDS.includes(S)?ST[S].h:0;
function distEV(r,S){const n=evDist(S);if(!n)return;const L=[...Array(n)].map((_,i)=>G.lean['h-'+S+'-'+(i+1)]||0),a=sum(L)/n;r.ed=r.ed||{};L.forEach((l,i)=>r.ed[S+'-'+(i+1)]=Math.round(clamp(r.sr[S]+(l-a),3,97)*10)/10)}
// Electoral votes a state hands out, by party. The two statewide votes go to the winner, the rest by district
function evOf(E,S){const w=E.sw&&E.sw[S]?E.sw[S]:E.sr[S]>50?'D':'R',n=E.ed?evDist(S):0,o={[w]:EVS[S]-n};for(let i=1;i<=n;i++){const v=E.ed[S+'-'+i],p=isM(w)?w:v>50?'D':'R';o[p]=(o[p]||0)+1}return o}
/* ---------- repair for careers where lawmakers rewrote the rules on their own ---------- */
{const o=mig;mig=function(){o();if(G.rfx)return;G.rfx=1;const my=new Set;for(const b of G.bills||[])if(b.done=='law'&&POL[b.pol]&&POL[b.pol].sy&&(b.sp===0||b.push||b.mine))my.add(b.l+POL[b.pol].sy[0]);let n=0;for(const l of'csf')for(const k of['prim','g'])if(G.law&&G.law[l]&&G.law[l][k]&&!my.has(l+k)){delete G.law[l][k];n++}if(n)say('Election rules are back to each state’s real system.','nation');for(const r of Object.values(G.races||{}))if(r.stage=='primary'&&typ(r.s)!='p'){const w=primW(r.s,r.y);if(w>G.w)r.pw=w}}}
