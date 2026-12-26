// THE BALLOT BOX: the economy. Growth, prices, jobs and interest rates for city, state and nation, what drives each one, and public money: debt, reserves, bonds and wealth funds. No DOM access.
/* ---------- a few more policies about money ---------- */
{const L=`Sovereign Wealth Fund|econ|econ|-6|csf|0|trust 1,econ 1|r|swf:1
Rainy Day Reserve|tax|tax|14|csf|0|bal 2,trust 1|r|rsv:1
Balanced Budget Rule|tax|tax|34|csf|0|bal 4,infra -1|r|bbr:1
Public Works Jobs Program|labor|labor|-36|csf|-4|jobs 5,infra 3,biz -1|r
Economic Stimulus Checks|econ|econ|-22|sf|-6|econ 4,afford 4,bal -3|r
Price Gouging Limits|econ|econ|-36|csf|0|afford 3,biz -2
Site-Ready Industrial Parks|econ|econ|10|cs|-2|biz 4,jobs 2,env -1|r
Worker Retraining Guarantee|labor|labor|-16|csf|-2|jobs 3,edu 2|r
Export Port Expansion|infra|infra|8|sf|-2|econ 3,infra 2,env -1|r
Bank Capital Rules|econ|econ|-32|f|0|econ -1,trust 2,biz -1`.split('\n');
 for(const r of L){const[n,iss,cat,loc,lv,cost,fx,rec,sy]=r.split('|');POL.push({i:POL.length,n,iss,cat,loc:+loc,lv,cost:+cost,fx:Object.fromEntries(fx.split(',').map(z=>{const[a,b]=z.split(' ');return[a,+b]})),rec:!!rec,...(sy?{sy:sy.split(':')}:{})})}
 const q=(n,u,a,b,st,d,c,f,l)=>({n,u,a,b,st,d,c,f,l}),fund=q('Funding per Resident','$',1,120,1,20,-3,1,-6),start=q('Months Until It Takes Effect','mo',0,36,1,6,0,-.3,0);
 Object.assign(PRM,{'Sovereign Wealth Fund':[q('Share of Each Surplus Invested','%',0,100,5,50,0,0,-4),q('Share of Returns Paid to the Budget','%',0,100,5,40,0,0,-6),q('Most the Fund May Hold in Stocks','%',0,90,5,60,0,0,8)],'Rainy Day Reserve':[q('Reserve Target (% of Spending)','%',2,40,1,10,0,.2,4)],'Balanced Budget Rule':[q('Largest Deficit Allowed (% of Revenue)','%',0,10,.5,0,0,-.4,-10)],'Economic Stimulus Checks':[q('Check per Adult','$',100,3000,50,600,-7,1,-14),q('Income Limit','$K',30,400,10,100,-3,.4,-8)]});
 for(const p of POL)if(!p.map&&!PRM[p.n])PRM[p.n]=p.cost<0?[fund,start]:p.sy?[start]:[start,q('Largest Fine','$K',1,250,1,25,0,.3,0)]}
const NUMSY=['swf','rsv','bbr'];
applySy=(o=>function(b){const p=POL[b.pol];if(!p.sy||!NUMSY.includes(p.sy[0]))return o(b);const k=p.sy[0],v=(b.val&&b.val.length?b.val:pdef(b.pol)).slice();G.law[b.l][k]=k=='swf'?{d:v[0]??50,p:v[1]??40,st:v[2]??60}:v[0];if(k=='swf')fundOf(b.l,1);say(lvN(b.l)+(k=='swf'?' sets up a wealth fund. '+(v[0]??50)+'% of each surplus goes in, and '+(v[1]??40)+'% of returns help pay for the budget.':k=='rsv'?' must now keep '+v[0]+'% of spending in reserve.':' may not pass a budget with a deficit above '+v[0]+'%.'),'law')})(applySy);
/* ---------- figures ---------- */
// name, unit, which way is good, where it is measured
const ECO={gr:['Economic Growth','%',1,'fsc','How fast output grows, as a yearly rate.'],un:['Unemployment','%',-1,'fsc','People looking for work who have not found it.'],inf:['Inflation','%',-1,'f','How much prices rose over the past year.'],inc:['Median Income','$',1,'fsc','What a household in the middle earns in a year.'],ff:['Fed Rate','%',0,'f','The central bank’s rate. It rises to cool prices and falls to support jobs.'],t10:['10-Year Treasury','%',0,'f','What the government pays to borrow for ten years.'],mg:['30-Year Mortgage','%',-1,'f','What a home buyer pays to borrow.'],sp:['Stock Index','',1,'f','Large companies’ share prices.'],cc:['Consumer Confidence','',1,'f','How people feel about money. 100 is excellent.']};
const EC0={gr:2.1,un:3.5,inf:6.4,inc:77500,ff:4.4,t10:3.6,mg:6.3,sp:3840,cc:65,gdp:26.6e12};
function ecInit(){const E=G.ec={f:{...EC0},s:{},c:{}};E.s={un:clamp(3.5+stU(),1.8,6),gr:2.1,inc:Math.round(EC0.inc*stI())};E.c={un:clamp(3.6+stU()+(hsh(G.city+'u')-.5)*1.6,1.6,7.5),gr:2,inc:Math.round(EC0.inc*stI()*(.82+hsh(G.city+'i')*.3))};E.yr={};G.ech={w:[],f:{},s:{},c:{}};ecRec()}
const stU=()=>(hsh(G.st+'un')-.5)*1.8,stI=()=>{let a=0,t=0;for(const f in GEO[G.st].c){const c=GEO[G.st].c[f];a+=(c[11]||55000)*c[1];t+=c[1]}return clamp(a/t/62000,.68,1.45)};
// Yearly output: national figure split by people and income
const gdpOf=l=>l=='f'?G.ec.f.gdp:G.ec.f.gdp*(lvPop(l)/lvPop('f'))*Math.pow(G.ec[l].inc/G.ec.f.inc,.8);
/* ---------- what moves each figure ---------- */
// Every row: [name, push, kind, id]. The push is in the figure's own units. Kinds: m a condition, e a figure, b public money, x fixed
const lvUp={s:'f',c:'s'};
function ecPull(l,k){const E=G.ec,M=G.M[l],F=E.f,r=[],a=(n,v,t,i,L)=>{if(Math.abs(v)>=.005)r.push([n,v,t,i,L||l])};
 if(l=='f'){if(k=='gr'){a('Long-Run Trend',2,'x');a('Economy',(M.econ-50)*.06,'m','econ');a('Business Growth',(M.biz-50)*.03,'m','biz');a('Fed Rate',-(F.ff-3)*.22,'e','ff');a('High Prices',-Math.max(0,F.inf-3.5)*.14,'e','inf')}
  if(k=='un'){a('Normal Rate',4.3,'x');a('Employment',-(M.jobs-50)*.075,'m','jobs');a('Economic Growth',-(F.gr-2)*.3,'e','gr')}
  if(k=='inf'){a('Normal Rate',2.3,'x');a('Affordability',-(M.afford-50)*.07,'m','afford');a('Tight Job Market',(4.3-F.un)*.35,'e','un');a('Fed Rate',-(F.ff-3)*.25,'e','ff');a('Federal Deficit',clamp((defPct('f')-24)*.03,-.6,1.2),'b','debt')}
  if(k=='ff'){a('Neutral Rate',2.6,'x');a('Inflation',(F.inf-2)*.95,'e','inf');a('Unemployment',-(F.un-4.3)*.7,'e','un')}
  if(k=='t10'){a('Fed Rate',F.ff*.55+1.1,'e','ff');a('Inflation',(F.inf-2)*.1,'e','inf');a('National Debt',clamp((debtR('f')-6.2)*.12,-.4,1.2),'b','debt')}
  if(k=='mg'){a('10-Year Treasury',F.t10,'e','t10');a('Lender Margin',2.2,'x')}
  if(k=='cc'){a('Middle Ground',62,'x');a('Affordability',(M.afford-50)*.8,'m','afford');a('Unemployment',-(F.un-4.5)*4,'e','un');a('Inflation',-Math.max(0,F.inf-2)*2.6,'e','inf');a('Public Trust',(M.trust-50)*.35,'m','trust')}
  if(k=='sp'){a('Long-Run Trend',6.5,'x');a('Economic Growth',(F.gr-2)*3.4,'e','gr');a('Fed Rate',-(F.ff-3)*1.3,'e','ff');a('Business Growth',(M.biz-50)*.22,'m','biz')}
  if(k=='inc'){a('Inflation',F.inf*.95,'e','inf');a('Economic Growth',(F.gr-1)*.45,'e','gr');a('Unemployment',-(F.un-4.3)*.4,'e','un')}}
 else{const U=lvUp[l],u=E[U];if(k=='un'){a(U=='f'?'The Country':SNAME[G.st],u.un,'e','un',U);a('Employment Here',-(M.jobs-G.M[U].jobs)*.055,'m','jobs');a('Local Industry',l=='s'?stU()*.6:(hsh(G.city+'u')-.5)*1.1,'x')}
  if(k=='gr'){a(U=='f'?'The Country':SNAME[G.st],u.gr,'e','gr',U);a('Economy Here',(M.econ-G.M[U].econ)*.05,'m','econ');a('Business Growth',(M.biz-50)*.03,'m','biz');a('Population Growth',(M.pop-50)*.02,'m','pop')}
  if(k=='inc'){a(U=='f'?'The Country':SNAME[G.st],F.inf*.95+(F.gr-1)*.45,'e','inc',U);a('Economic Growth Here',(E[l].gr-u.gr)*.5,'e','gr');a('Affordability',(M.afford-50)*.01,'m','afford')}}
 return r}
const RATE={sp:1,inc:1};// these grow by a yearly percentage instead of settling at a level
function ecTick(){if(!G.ec)ecInit();const E=G.ec,F=E.f,st=(l,k,sp,n,a,b)=>{const t=sum(ecPull(l,k).map(z=>z[1]));E[l][k]=clamp(E[l][k]+(t-E[l][k])*sp+gs(0,n),a,b)};
 st('f','gr',.06,.09,-7,8);st('f','un',.04,.03,1.8,14);st('f','inf',.028,.045,-2,14);st('f','t10',.09,.045,.3,14);st('f','mg',.14,.03,2,17);st('f','cc',.07,.8,15,98);
 F.sp*=Math.exp(sum(ecPull('f','sp').map(z=>z[1]))/100/52+gs(0,.0135));F.gdp*=Math.exp((F.gr+F.inf*.8)/100/52);F.inc*=Math.exp(sum(ecPull('f','inc').map(z=>z[1]))/100/52);
 // The Fed meets every six weeks and moves a quarter point at a time, or more when it is far behind
 if(G.w%6==0){const t=clamp(sum(ecPull('f','ff').map(z=>z[1])),.1,12),d=t-F.ff,m=Math.abs(d)<.4?0:Math.sign(d)*(Math.abs(d)>2.4?.75:Math.abs(d)>1.3?.5:.25);if(m){F.ff=Math.round(clamp(F.ff+m,.1,12)*100)/100;G.fed=[G.w,m];if(Math.abs(m)>=.5||rnd()<.3)say('The Fed '+(m>0?'raises':'cuts')+' interest rates by '+Math.abs(m)+' points, to '+F.ff.toFixed(2)+'%.','nation')}}
 for(const l of'sc'){st(l,'un',.05,.035,1.2,18);st(l,'gr',.07,.1,-9,11);E[l].inc*=Math.exp(sum(ecPull(l,'inc').map(z=>z[1]))/100/52)}
 fundWeek();if(G.w%4==0)ecRec()}
// One point a month for every figure
function ecRec(){const H=G.ech??={w:[],f:{},s:{},c:{}},E=G.ec,n=H.w.length;H.w.push(G.w);const pt=(l,k,v)=>{const a=H[l][k]??=[];while(a.length<n)a.unshift(null);a.push(v)};for(const l of'fsc'){for(const k in ECO)if(ECO[k][3].includes(l))pt(l,k,E[l][k]==null?null:k=='gdp'?Math.round(E[l][k]/1e6)*1e6:k=='sp'||k=='inc'?Math.round(E[l][k]):Math.round(E[l][k]*100)/100);for(const k in MET)pt(l,'m_'+k,Math.round(G.M[l][k]*10)/10);const b=G.bud&&G.bud[l];if(b){pt(l,'debt',Math.round(b.debt/1e6));pt(l,'res',Math.round((b.res||0)/1e6));pt(l,'swf',Math.round((b.swf?b.swf.v:0)/1e6))}}
 if(H.w.length>420){H.w.shift();for(const l of'fsc')for(const k in H[l])if(H[l][k].length>H.w.length)H[l][k].shift()}}
/* ---------- the economy pushes back on daily life ---------- */
condPull=(o=>(l,k)=>{const r=o(l,k),E=G.ec;if(!E)return r;const F=E.f,b=G.bud&&G.bud[l],a=(n,v)=>{if(Math.abs(v)>.05)r.push([n,v])};
 if(k=='afford'&&l=='f')a('Inflation',clamp(-(F.inf-2.5)*1.15,-9,4));if(k=='afford'&&l!='f')a('Mortgage Rates',clamp(-(F.mg-5.8)*.5,-3,2));
 if(k=='econ'&&l=='f'){a('Interest Rates',clamp(-(F.ff-3.2)*.7,-5,3));a('Stock Market',clamp(((G.ec.yr.sp?F.sp/G.ec.yr.sp:1)-1.05)*8,-3,3))}
 if(k=='trust'&&l=='f')a('Unemployment',clamp(-(F.un-4.5)*.6,-4,1.5));
 if(k=='bal'&&b&&b.res!=null){a('Debt Load',clamp(-(debtR(l)-D0_[l])*(l=='f'?1.1:9),-7,5));a('Reserves',clamp(resPct(l)*.12-.8,-1,3.5));if(b.swf)a('Wealth Fund',clamp(b.swf.v/revOf(l)*4,0,5))}
 if(k=='infra'&&b&&crN(l)>5)a('Costly Borrowing',-(crN(l)-5)*.6);return r})(condPull);
/* ---------- public money ---------- */
const D0_={c:.62,s:.48,f:6.6},revOf=l=>sum(G.bud[l].rv)||1,expOf=l=>sum(G.bud[l].ex)||1,debtR=l=>G.bud?G.bud[l].debt/revOf(l):D0_[l],resPct=l=>(G.bud[l].res||0)/expOf(l)*100,defPct=l=>{const b=G.bud&&G.bud[l];return b?clamp(-(b.pct0??-24),-40,90):24};
const INTX={c:12,s:11,f:13},CRN=['AAA','AA+','AA','AA−','A+','A','A−','BBB+','BBB','BB','B'],
 // 0 is the best rating. Debt, weak reserves and deficits push it down
 crN=l=>{const b=G.bud[l];if(!b)return 2;return Math.round(clamp(l=='f'?(debtR(l)-5.4)*.8+Math.max(0,defPct(l)-20)*.05:debtR(l)*3.2-resPct(l)*.06+Math.max(0,-(b.pct0||0))*.45+(50-G.M[l].bal)*.03+.4-(typeof plnCr=='function'?plnCr(l):0),0,10))},crOf=l=>CRN[crN(l)],
 yldOf=l=>clamp(G.ec.f.t10-(l=='f'?0:.75)+crN(l)*(l=='f'?.03:.16),.4,16);
function treInit(){for(const l of'csf'){const b=G.bud&&G.bud[l];if(!b||b.res!=null)continue;b.res=l=='f'?0:sum(b.ex)*(l=='s'?.11:.09);b.yl=l=='f'?2.35:l=='s'?3.1:3.4;b.oth=Math.max(0,b.ex[INTX[l]]-b.debt*b.yl/100);b.th=[]}}
// Interest follows the real debt. The rest of the line, such as pensions, grows with prices
needAt=(o=>(l,i)=>{const b=G.bud[l];return i==INTX[l]&&b.yl!=null?b.oth*1.03+b.debt*b.yl/100:o(l,i)})(needAt);
const fundOf=(l,mk)=>{const b=G.bud[l];if(!b.swf&&mk)b.swf={v:0,in:0,yr:0,h:[],w:G.w};return b.swf};let fundLaw=l=>G.law&&G.law[l]&&typeof G.law[l].swf=='object'?G.law[l].swf:null,fundPay=l=>{const f=fundOf(l),L=fundLaw(l);return f?Math.max(0,f.yr)*(L?L.p:40)/100:0};
function fundWeek(){const F=G.ec.f;for(const l of'csf'){const b=G.bud[l];if(b.yl!=null)b.yl+=(yldOf(l)-b.yl)*(l=='f'?.0035:.006)*(b.lk||1);const f=b.swf;if(!f||f.v<=0)continue;fdWeek(l,f)}G.ec.sp0=F.sp;G.ec.t10p=F.t10}
// Money left after a budget: the fund's share, then debt, then reserves. A shortfall drains reserves before it becomes debt
budSum=(o=>function(l,d){const q=o(l,d),b=G.bud[l],p=fundPay(l),dep=q.rev*(d.dep||0)/100;if(p){q.rev+=p;q.fpay=p}if(dep){q.exp+=dep;q.dep=dep}if(p||dep){q.bal=q.rev-q.exp;q.pct=q.bal/q.exp*100;q.fx.bal=clamp((q.pct-(b.pct0??(l=='f'?-22:0)))*(l=='f'?.18:.45),-10,10)}const B=G.law&&G.law[l]&&G.law[l].bbr;if(B!=null&&q.bal<-q.rev*B/100-1)q.ill=1;return q})(budSum);
let split_=(l,q)=>{const b=G.bud[l],o={};if(q.bal>=0){const L=fundLaw(l);let v=q.bal;if(L){o.fund=v*L.d/100;v-=o.fund}o.debt=Math.min(v,b.debt);v-=o.debt;o.res=v}else{let v=-q.bal;const T=Math.max(0,(b.res||0)-expOf(l)*.02);o.res=-Math.min(v*(l=='f'?0:1),T);v+=o.res;o.debt=-v}return o};
budAdopt=(o=>function(l,d,by){const b=G.bud[l],D=b.debt,q=o(l,d,by);b.debt=D;const s=split_(l,q);b.debt=Math.max(0,D-(s.debt||0));b.res=Math.max(0,(b.res||0)+(s.res||0));const f=s.fund||q.dep||fundOf(l)?fundOf(l,1):null;if(f){const pay=q.fpay||0,add=(s.fund||0)+(q.dep||0);f.v=Math.max(0,f.v+add-pay);f.in+=add;f.h.push([year(),Math.round(f.v/1e5)/10,Math.round(f.yr/1e5)/10,Math.round(pay/1e5)/10,Math.round(add/1e5)/10]);if(f.h.length>40)f.h.shift();f.yr=0}
 b.sp_=s;b.oth=(b.oth||0)*1.03;(b.th??=[]).push([year(),Math.round(b.debt/1e6),Math.round(b.res/1e6),Math.round((b.swf?b.swf.v:0)/1e6),crN(l),Math.round(b.debt*b.yl/1e8)]);if(b.th.length>40)b.th.shift();
 if(l=='s'&&D>0&&b.debt<=0)say(SNAME[G.st]+' pays off the last of its debt. New surpluses go to reserves.','law');if(l!='f'&&!b.swfq&&!fundLaw(l)&&debtR(l)<(l=='s'?.2:.25)&&resPct(l)>9&&OFF[myOff()||'cc'].l==l&&myOff()){b.swfq=1;G.q.push({t:'fundq',l})}return q})(budAdopt);
// Moves the treasury can make between budgets. The governor, mayor, president or treasurer decides
const canTre=l=>G.seats[execSeat(l)]===0||l=='s'&&myOff()=='tr';
function treAct(l,k,sh=.25){const b=G.bud[l];if(!canTre(l))return{e:'Only the '+(l=='c'?'mayor':l=='s'?'governor or the state treasurer':'president')+' can do this. You can write a bill instead.'};if(G.pc<2)return{e:'You need 2 political capital.'};const E=expOf(l);let v;
 if(k=='pay'){v=Math.min(b.debt,(b.res||0)*sh);if(v<1e5)return{e:b.debt?'Reserves are empty.':'There is no debt to pay.'};b.res-=v;b.debt-=v;G.pc-=2;return{m:money(v)+' of debt paid off from reserves.'}}
 if(k=='inv'){if(!fundLaw(l))return{e:'A wealth fund needs a law first.'};v=(b.res||0)*sh;if(v<1e5)return{e:'Reserves are empty.'};b.res-=v;const f=fundOf(l,1);f.v+=v;f.in+=v;G.pc-=2;return{m:money(v)+' moves from reserves into the fund.'}}
 if(k=='draw'){const f=fundOf(l);if(!f||f.v<1e5)return{e:'The fund is empty.'};v=f.v*sh;f.v-=v;b.res+=v;G.pc-=2;me().integ=clamp(me().integ-.5,0,100);return{m:money(v)+' moves from the fund to reserves.'}}
 if(k=='bond'){v=E*.03;if(crN(l)>8)return{e:'Lenders are not interested at this rating.'};if((b.bw||-99)>G.w-13)return{e:'You sold bonds recently. Ready '+fdate(b.bw+13)+'.'};b.bw=G.w;b.debt+=v;b.res+=v*.35;G.pc-=2;G.fx.push({l,k:'infra',d:3/20,n:20},{l,k:'jobs',d:1.5/20,n:20});return{m:money(v)+' in bonds sold at '+yldOf(l).toFixed(2)+'%. Building starts this month.'}}
 if(k=='refi'){if((b.rw||-99)>G.w-52)return{e:'The debt was refinanced within the past year.'};const y=yldOf(l);if(y>b.yl-.05)return{e:'Today’s rate of '+y.toFixed(2)+'% is no better than the '+b.yl.toFixed(2)+'% you pay now.'};b.rw=G.w;const s=b.debt*(b.yl-y)*.7/100;b.yl-=(b.yl-y)*.7;G.pc-=2;G.fx.push({l,k:'bal',d:1.5/16,n:16});return{m:'Refinanced. Interest falls by '+money(s)+' a year.'}}return{e:''}}
/* ---------- causes and effects of anything ---------- */
// One list for the page: [name, push, kind, id, level]. For conditions, laws appear one by one
function drivers(l,k){if(ECO[k])return ecPull(l,k);const r=[],F={};for(const[n,v]of condPull(l,k)){if(n=='Laws in Force')continue;const m=Object.keys(MET).find(z=>MET[z]==n),e={'Inflation':'inf','Interest Rates':'ff','Mortgage Rates':'mg','Stock Market':'sp','Unemployment':'un'}[n];r.push([n,v,m?'m':e?'e':n==SNAME[G.st]||n=='The country'?'u':'b',m||e||(n==SNAME[G.st]||n=='The country'?k:'debt'),m?l:e?'f':n==SNAME[G.st]?'s':n=='The country'?'f':l])}
 let tot=0;const q=infL(l),ls=[];for(const z of q){const f=POL[z.p]&&POL[z.p].fx[k];if(f){const v=f*z.k*Math.pow(.82,(G.w-z.w)/52)*.34;ls.push([tc_(POL[z.p].n),v,'l',z.p,l,z]);tot+=v}}const cap=tot?9*Math.tanh(tot/9)/tot:1;for(const z of ls)z[1]*=cap;const rest=lawPull(l,k)-tot*cap;r.push(...ls);if(Math.abs(rest)>.3)r.push(['Rising Expectations',rest,'x','']);
 for(const f of G.fx||[])if(f.l==l&&f.k==k){const n=f.b&&G.bills.find(b=>b.id==f.b);F[n?bn(n):'Recent Budget']=(F[n?bn(n):'Recent Budget']||0)+f.d*f.n}for(const n in F)if(Math.abs(F[n])>.2)r.push([n,F[n],'t','']);for(const s of G.shk||[])if(s.l==l&&s.fx[k])r.push([s.t,s.fx[k]*s.n,'s','']);let fl=0;for(const w in G.flw||{})fl+=G.flw[w][l+k]||0;if(Math.abs(fl)>.15)r.push(['Flow-On From Other Changes',fl,'x','']);return r}
// Everything this one moves
function effects(l,k){const r=[],mv=(n,v,t,i,L)=>{if(Math.abs(v)>=.04)r.push([n,v,t,i,L||l])};if(MET[k]){const v=G.M[l][k]-50;for(const m in LINK)for(const[x,w]of LINK[m])if(x==k)mv(MET[m],w*v,'m',m);for(const L in UPL)if(UPL[L]==l&&k!='bal')mv(MET[k]+' in '+(L=='s'?SNAME[G.st]:G.city),.38*v,'m',k,L)}
 for(const L of'fsc')for(const e in ECO)if(ECO[e][3].includes(L))for(const z of ecPull(L,e))if(z[3]==k&&z[4]==l&&(MET[k]?z[2]=='m':z[2]=='e')&&!(L==l&&e==k))mv(ECO[e][0]+(L!=l?', '+lvN(L):''),z[1]*(ECO[e][2]||1)>=0?Math.abs(z[1]):-Math.abs(z[1]),'e',e,L);
 if(ECO[k]&&l=='f')for(const m of['afford','econ','trust'])for(const L of m=='afford'?'fsc':'f')for(const[n,v]of condPull(L,m))if({inf:'Inflation',ff:'Interest Rates',mg:'Mortgage Rates',sp:'Stock Market',un:'Unemployment'}[k]==n)mv(MET[m]+(L!='f'?' in '+(L=='s'?SNAME[G.st]:G.city):''),v,'m',m,L);
 const ex=P(G.seats[execSeat(l)]);if(MET[k]&&ex)mv((ex.id===0?'Your':title(ex)+' '+last(ex)+'’s')+' Approval',(G.M[l][k]-50)/Object.keys(MET).length,'a','');return r}
/* ---------- hooks ---------- */
budInit=(o=>function(){o();for(const l of'csf')delete G.bud[l].res;treInit()})(budInit);
WEEKLY.push(()=>{if(G.w==weekOf(year(),1,7))G.ec.yr={sp:G.ec.f.sp,...Object.fromEntries('fsc'.split('').map(l=>[l,{...G.ec[l]}]))};ecTick()});
mig=(o=>function(){o();if(G.bud)treInit();if(!G.ec){ecInit();if(G.w>60)Object.assign(G.ec.f,{inf:clamp(2.6-(G.M.f.afford-50)*.05,.5,7),un:clamp(4.3-(G.M.f.jobs-50)*.06,2.5,8),ff:3.2,t10:3.7,mg:6,sp:EC0.sp*Math.exp(.07*G.w/52),gdp:EC0.gdp*Math.exp(.045*G.w/52),inc:EC0.inc*Math.exp(.035*G.w/52)}),G.ec.s.inc*=Math.exp(.035*G.w/52),G.ec.c.inc*=Math.exp(.035*G.w/52),G.ech={w:[],f:{},s:{},c:{}},ecRec()}})(mig);
newGame=(o=>function(c){const r=o(c);treInit();ecInit();return r})(newGame);
