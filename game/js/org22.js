// THE BALLOT BOX: housekeeping first. Every January a council, a legislature or Congress picks its leaders, fills its committees, elects its chairs and passes the budget. Only then can other bills move
OPT0.hsk='y';{const q=OPTR.find(z=>z[0]=='Lawmaking');if(q)q[1].unshift(['hsk','Housekeeping First','Leaders, committees, chairs and the budget are settled before any other bill can move',[['y','On'],['n','Off']]])}
// The week a new session votes for its leaders, and a plain way to say when something happens
const ogLw=()=>weekOf(year(),1,12),ogDt=w=>edate(w).replace(/, \d+/,''),ogWn=w=>w<=G.w?'Vote this week':`Vote on ${ogDt(w)}, in ${wks(w-G.w)}`;
let ogSes=(t,y)=>t=='cc'?y%2==0:t=='h'||t=='s'?y%2==1:ODDLEG.includes(G.st)?y%2==0:y%2==1,ogCh=l=>chambers(l).filter(t=>t!='sh'||ST[G.st].sh);
const ogL=l=>G.org&&G.org.y==year()?G.org.l[l]:null;
// Is this government open for ordinary bills?
function orgOpen(l){if(op('hsk')=='n'||!G.org)return true;const L=ogL(l);return L?!!L.op:false}
const ogWho=l=>l=='c'?'The City Council':l=='s'?(G.st=='NE'?'The Legislature':'The '+SNAME[G.st]+' Legislature'):'Congress';
const orgWhy=l=>{const s=ogSteps(l).find(z=>z.st!='on');return`${ogWho(l)} has to finish its housekeeping before new bills. ${s?`Next: ${s.n}${s.d?', '+s.d.replace(/<[^>]+>/g,'').replace(/^V/,'v'):''}. `:''}Save a draft and introduce it once that is done.`};
/* ---------- a new year ---------- */
const ogNew=(y,open)=>{const o={y,l:{}};for(const l of'csf')o.l[l]={op:open?G.w:0,ld:{},ch:{},cm:{},cv:{},bv:{},bw:0};return o};
const budWk=l=>{const w9=weekOf(year(),1,9),L=G.org?ogL(l):null;if(op('hsk')=='n'||!G.org)return G.w>w9&&L&&L.bw||w9;return L?L.bw||-1:-1};
/* ---------- chairs, one committee vote each ---------- */
function ogChairs(t,L){const C=(G.cmt||{})[t],out={};if(!C||C.c.all)return;const mj=majP(t),nM=q=>q.m.filter(i=>P(i)).length;for(const[k]of cmtDef(t)){const q=C.c[k];if(!q||L.cv[t]&&L.cv[t][k])continue;const N=nM(q);const a=P(q.ch);if(!a)continue;const r=q.m.map(P).filter(p=>p&&p.id&&p!==a&&cmtSide(p)==mj&&p.id!==q.rk).sort((x_,z)=>chScore(z,k)-chScore(x_,k)).reduce((m,p)=>m||p,cbkOf(t,k,q));if(!r){out[k]=[a.id,N,null,0];continue}
  const bk_=cbkOf(t,k,q),gap=a.id===0?0:chScore(a,k)-chScore(r,k)-(bk_?11+G.party*.1+me().cha*.06:0),run=!!bk_||rnd()<.42,sh=run?clamp(.6+gap*.007+gs(0,.08),.3,.93):1,busy=Object.values(C.c).some(z=>z.ch===r.id||z.rk===r.id),y=Math.round(N*(busy?Math.max(sh,.55):sh)),n=run?N-y:0;if(run&&n>y&&a.id!==0&&!busy){q.ch=r.id;out[k]=[r.id,n,a.id,y]}else out[k]=[a.id,Math.max(y,n),run?r.id:null,Math.min(y,n)]}
 L.cv[t]={...out,...(L.cv[t]||{})};cmtSync()}
// The floor adopts the full list of seats
const ogRoll=t=>{const m=cMaj(t),mj=majP(t),a=m[mj]||0,b=sum(Object.values(m))-a,x_=Math.min(b,Math.round(b*(.18+rnd()*.5)));return[G.w,a+x_,b-x_]};
// Votes on the budget of the year, chamber by chamber
const ogRec=(l,t,a,b)=>{const y=year(),q=(G.bvr??={})[l];if(!q||q.y!=y)G.bvr[l]={y,v:{}};G.bvr[l].v[t]=[G.w,a,b]};
const ogBud=(l,L)=>{const R_=(G.bvr||{})[l],V_=R_&&R_.y==year()?R_.v:{};let O={};try{const b=G.bud[l],q=budSum(l,{l,rt:b.rt.slice(),ex:b.ex.slice()});for(const o of budOdds(l,q))O[o.c]=o}catch(e){}for(const t of ogCh(l)){const n=chm(t).length;L.bv[t]=V_[t]||(o=>{const y=clamp(Math.round((o?o.y:n*.6)+gs(0,Math.sqrt(n)*.4)),Math.floor(n/2)+1,n);return[G.w,y,n-y]})(O[t])}};
// Every member gets a seat. A new member lands where their own priorities are, and can ask for more
function ogSeat0(t){if(myOff()!=t||cmtWhole(t)||cmtsIn(t,0).length)return;const C=(G.cmt||{})[t],m=me(),s=sal(OFF[t].l),l=cmtDef(t).filter(d=>!/^(app|wm|fin|rul|ec|bud)$/.test(d[0])).map(d=>[d[0],Math.max(...d[2].split(' ').map(z=>Math.abs((m.pos||{})[z]||0)*6+(s[z]||0)),0)+hsh(m.n+d[0])*3]).sort((a,b)=>b[1]-a[1]);if(!C||!l.length)return;const q=C.c[l[0][0]];if(!q)return;const out=q.m.map(P).filter(p=>p&&p.id&&cmtSide(p)==cmtSide(m)&&p.id!==q.ch&&p.id!==q.rk).sort((a,b)=>chScore(a,l[0][0])-chScore(b,l[0][0]))[0];if(out)q.m=q.m.filter(i=>i!==out.id);q.m.push(0);say('Your leaders put you on the '+cmtNm(t,l[0][0])+' Committee.','law')}
/* ---------- one step a week ---------- */
function orgWeek(){const y=year();if(!G.org){G.org=ogNew(y,1);for(const l of'csf')if(G.bud[l]&&G.bud[l].y<y&&G.w<weekOf(y,1,9)&&G.w>4)G.org.l[l].op=0;return}
 if(G.org.y!=y)G.org=ogNew(y,0);const w0=weekOf(y,1,1),w1=weekOf(y,1,12),me_=myOff();
 for(const l of'csf'){const L=G.org.l[l];if(L.op)continue;let go_=1;
  for(const t of ogCh(l)){if(!ogSes(t,y)){L.ld[t]??=-1;L.ch[t]??=-1;L.cm[t]??=[-1];continue}
   if(!L.ld[t]){const Z=(G.lvr||{})[t],wait=G.lr&&G.lr.t==t;if(!wait&&!(Z&&Z.w>=w0)&&G.w>=w1&&typeof bgIs=='function'&&bgIs())o4Vote(t);if(!wait&&((G.lvr||{})[t]&&G.lvr[t].w>=w0||G.w>w1+5))L.ld[t]=(z=>z&&z.w>=w0?z.w:G.w)((G.lvr||{})[t]);else{go_=0;continue}}
   // Seats follow the leaders, then each committee votes on its chair
   if(!L.cm[t]){cmtSeat(t);if(me_==t)ogSeat0(t);L.cm[t]=ogRoll(t);const my=me_==t&&OFF[t].k=='leg'&&!cmtWhole(t);L.cw??={};L.cw[t]=cmtWhole(t)?G.w:G.w+(my?2:1);if(my&&!G.q.some(q=>q.t=='orgch'))G.q.push({t:'orgch',c:t})}
   if(!L.ch[t]){const race=G.chr&&G.chr.t==t;if(G.w>=L.cw[t]&&!race){ogChairs(t,L);L.ch[t]=G.w}else go_=0}}
  if(!go_)continue;const b=G.bud[l];
  if(!L.bw){L.bw=Math.max(G.w+1,weekOf(y,1,9));continue}
  if(b.y<y&&G.w>=weekOf(y,3,15)&&G.w>L.bw&&G.seats[execSeat(l)]===0){G.q=G.q.filter(q=>q.t!='budget'||q.l!=l);budAdopt(l,budDraft(l,'last'));say('No new budget was ready by mid-March, so last year’s numbers roll over.','law')}
  if(b.y>=y&&G.w>=L.bw||G.w>L.bw+16){ogBud(l,L);L.op=G.w;const mine_=(myLvl()||'')==l;if(mine_||l!='f')say(`${ogWho(l)} finishes its housekeeping. Bills can move.`,'law');if(mine_)toast(`${ogWho(l)} is open for ${l=='c'?'ordinances':'bills'}.`)}}}
WEEKLY.push(()=>{try{orgWeek()}catch(e){console.error(e)}});
/* ---------- nothing else moves until then ---------- */
stepBill=(o=>function(b,my){if(my===undefined&&!b.done&&!orgOpen(b.l)&&b.st!='executive'&&b.st!='override'){b.w=G.w+1;return}return o(b,my)})(stepBill);
npcBill=(o=>function(l){return orgOpen(l)?o(l):undefined})(npcBill);
proposeAt=(o=>function(l,...a){return orgOpen(l)?o(l,...a):{e:orgWhy(l)}})(proposeAt);
// A race for a chair during housekeeping ends on the day the caucus votes on all of them, and costs less to enter
chairRun=(o=>function(t,k){const L=ogL(OFF[t].l),on=L&&!L.op&&L.cw&&L.cw[t]&&!L.ch[t]&&op('hsk')!='n';if(!on)return o(t,k);const pc=G.pc;if(pc>=4&&pc<8)G.pc=8;const r=o(t,k);if(r.e){G.pc=pc;return r}G.pc=pc-4;G.chr.w=Math.max(G.w+1,L.cw[t]);return{m:`You are running to lead ${cmtNm(t,k)}. The committee votes in ${wks(G.chr.w-G.w)}.`}})(chairRun);
chairVote=(o=>function(){const R_=G.chr,L=R_&&ogL(OFF[R_.t].l),n=G.q.length;o();const q=G.q[G.q.length-1];if(L&&!L.op&&q&&G.q.length>n&&q.t=='chres'&&q.mj){const v=q.v.slice().sort((a,b)=>b[1]-a[1]);(L.cv[q.c]??={})[q.k]=[v[0][0],v[0][1],v[1]?v[1][0]:null,v[1]?v[1][1]:0];const c=cmtOf(q.c,q.k);if(c&&v[0][0]!==0)c.ch=v[0][0]}})(chairVote);
/* ---------- the checklist ---------- */
function ogSteps(l){const L=ogL(l),y=year(),cs=ogCh(l),nm=t=>chS_(t);if(!L)return[{n:'Leaders',st:'now',d:ogWn(ogLw())},{n:'Committee Seats',st:''},{n:'Chairs',st:''},{n:'The Budget',st:''}];
 const ses=cs.filter(t=>ogSes(t,y)),all=(o,f)=>cs.every(t=>o[t]!=null&&(!f||o[t])),ldD=all(L.ld,1),cmD=all(L.cm),chD=all(L.ch,1),b=G.bud[l],bD=b.y>=y&&!!L.op||b.y>=y&&L.bw&&G.w>=L.bw,ex=P(G.seats[execSeat(l)]),bn_=b.y>=y&&L.bv,
 ldT=ses.length?cs.filter(t=>L.ld[t]).map(t=>{const p=P((G.ldr[t]||{})[t=='s'?'ml':'sp'])||P((G.ldr[t]||{}).ml);return p?p.id===0?yoL():last(p):''}).filter(Boolean).join(' and '):'Same as last year';
 const w=G.lr&&cs.includes(G.lr.t)?Math.max(1,G.lr.w-G.w):0,cw=cs.map(t=>(L.cw||{})[t]||0).filter(v=>v>G.w),r=[
  {k:'ld',n:'Leaders',st:ldD?'on':'now',d:ldD?ldT+(d=>d>0&&ses.length?`, ${ogDt(d)}`:'')(Math.max(...cs.map(t=>L.ld[t]||0))):ogWn(w?G.w+w:ogLw())},
  {k:'cm',n:'Committee Seats',st:cmD?'on':ldD?'now':'',d:cmD?ses.filter(t=>L.cm[t][1]).map(t=>(ses.length>1?nm(t)+' ':'')+L.cm[t][1]+' to '+L.cm[t][2]).join(', ')||'Same as last year':''},
  {k:'ch',n:'Chairs',st:chD?'on':cmD?'now':'',d:chD?ses.length?(n=>n?n+' elected':'The council meets as one')(sum(ses.map(t=>Object.keys(L.cv[t]||{}).length))):'Same as last year':cmD&&cw.length?ogWn(Math.min(...cw)):''},
  {k:'bd',n:'The Budget',st:bD?'on':chD?'now':'',d:bD?cs.filter(t=>L.bv[t]).map(t=>(cs.length>1?nm(t)+' ':'')+L.bv[t][1]+' to '+L.bv[t][2]).join(', ')||'Adopted':chD?ex&&ex.id===0?'Waiting for you':L.bw>G.w?ogWn(L.bw):'On the table':''}];return r}
const ogTick='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.500 8.500l3 3 6-7" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function orgCard(l,full){if(op('hsk')=='n'||!G.org)return'';const L=ogL(l),S=ogSteps(l),dn=L&&L.op,y=year(),t=myOff(),my=t&&OFF[t].k=='leg'&&OFF[t].l==l,go_={ld:G.lr&&my?btn('Run for Leadership','ldgo',[],'go sm'):'',ch:my&&L&&L.cw&&L.cw[t]&&!L.ch[t]&&!cmtWhole(t)?btn('Run for a Chair','ogc',[t],'go sm'):'',bd:G.seats[execSeat(l)]===0&&S[2].st=='on'&&S[3].st=='now'?btn('Open the Budget','budl',[l],'go sm'):''};
 if(dn&&!full&&!V.ogx)return L.op<=weekOf(y,1,1)+1&&!Object.keys(L.ld).length?'':`<div class="ogl"><i>${ogTick}</i><span>Housekeeping for ${y} finished ${edate(L.op).replace(/, \d+/,'')}.</span><button class="lk raw" ${x('ogx')}>See the Votes</button></div>`;
 if(dn&&!Object.keys(L.ld).length)return'';const c=S.find(z=>z.st=='now');
 return`<section class="card ogc"><header><h2>${dn?`Housekeeping, ${y}`:'Housekeeping Comes First'}</h2><span class="chip ${dn?'g_Good':''}">${dn?'Open Since '+edate(L.op).replace(/, \d+/,''):'Bills Wait'}</span></header>${dn?'':`<p class="s">${ogWho(l)} settles these four things before any other ${l=='c'?'ordinance':'bill'} can move.</p>`}<ol class="ogs">${S.map((z,i)=>`<li class="${z.st}"><i>${z.st=='on'?ogTick:i+1}</i><div><b>${z.n}</b>${z.d?`<small>${z.d}</small>`:''}${c&&c.k==z.k&&go_[z.k]?go_[z.k]:''}${z.st=='on'&&z.k=='ld'&&L&&Object.values(L.ld).some(v=>v>0)?ogCh(l).filter(t=>L.ld[t]>0).map(t=>`<button class="lk raw" ${x('celv',t,L.ld[t])}>${ogCh(l).length>1?chS_(t)+' ':''}Vote</button>`).join(''):''}${z.st=='on'&&z.k=='ch'&&L&&Object.keys(L.cv).length?`<button class="lk raw" ${x('ogv',l)}>Votes</button>`:''}</div></li>`).join('')}</ol>${dn&&!full?`<div class="row">${btn('Close','ogx',[],'q sm')}</div>`:''}</section>`}
Object.assign(A,{ogx(){V.ogx=V.ogx?0:1;draw()},ogc(t){ogDlg(t)},
 ogv(l){const L=ogL(l);if(!L)return;open(hd('Committee Chairs',`${esc(ogWho(l))}, ${year()}. The members of each committee vote.`)+Object.keys(L.cv).map(t=>`<h3>${esc(chName(l,t))}</h3><div class="scroll"><table class="mt1"><tr><th>Committee</th><th>Chair</th><th class="n">Votes</th><th>Challenger</th><th class="n">Votes</th></tr>${Object.keys(L.cv[t]).map(k=>{const[a,v,b,n]=L.cv[t][k],p=P(a),q=b!=null?P(b):null;return`<tr><td>${esc(cmtNm(t,k))}</td><td>${p?`<button class="lk raw ${p.p}" ${x('who',a)}><b>${a===0?yoN():esc(p.n)}</b></button>`:'Former Member'}</td><td class="n num"><b>${v}</b></td><td>${q?`<button class="lk raw" ${x('who',b)}>${b===0?yoN():esc(q.n)}</button>`:'<small>Uncontested</small>'}</td><td class="n num">${q?n:''}</td></tr>`}).join('')}</table></div>`).join('')+ok(),'wide2')},
 ogrun(t,k){const r=chairRun(t,k);res(r);if(!r.e){if(G.q[0]&&G.q[0].t=='orgch')G.q.shift();shut();go('law','cmt');V.ly={...V.ly,wl:OFF[t].l,cmc:t};draw();queue()}}});
/* ---------- your own chance at a gavel ---------- */
function ogDlg(t,ev){const L=ogL(OFF[t].l),mj=cmtSide(me())==majP(t),mine_=cmtsIn(t,0),w=L&&L.cw?Math.max(1,L.cw[t]-G.w):2,row=k=>{const q=cmtOf(t,k),c=P(mj?q.ch:q.rk),O=chairOdds(t,k),v=Math.round(O.o[0]/O.n*100);return`<div class="ogr"><div><b>${esc(cmtNm(t,k))}</b><small>${c?`${mj?'Chair':'Ranking member'} now: ${c.id===0?yoN():esc(c.n)}`:'No one holds the post'}</small></div><span><small>Support</small><b class="num">${v}%</b></span>${c&&c.id===0?'<span class="chip me_">Yours</span>':btn('Run (4 Capital)','ogrun',[t,k],'go sm',G.chr?'You are already in a race':G.pc<4?'Needs 4 political capital':Object.values(G.cmt[t].c).some(z=>z.ch===0||z.rk===0)?'You already lead a committee':'')}</div>`};
 open(hd(mj?'Committee Chairs Are Open':'Ranking Members Are Open',`${esc(chName(OFF[t].l,t))} votes in ${wks(w)}`)+`<p>The leaders have handed out the committee seats. ${mj?'The members of each committee elect its chair, and your party has the majority on every one.':'Your party’s members on each committee elect its ranking member.'} After that comes the budget, and then other ${OFF[t].l=='c'?'ordinances':'bills'}.</p>${mine_.length?`<h3>Your Committees</h3>${mine_.map(row).join('')}`:'<p class="note">You have no committee seat yet. Ask for one on the Committees page.</p>'}<div class="row">${ev?btn('Not This Time','pop',[],'q'):btn('Done','close',[],'q')}${btn('All Committees',ev?'ogall':'ogall2',[t],'q')}</div>`)}
A.ogall=t=>{pop1();shut();go('law','cmt');V.ly={...V.ly,wl:OFF[t].l,cmc:t};draw()};A.ogall2=t=>{A.close();go('law','cmt');V.ly={...V.ly,wl:OFF[t].l,cmc:t};draw()};
DQ.orgch=q=>{const t=q.c,L=ogL(OFF[t].l);if(myOff()!=t||!L||L.op||L.ch[t]||!(G.cmt||{})[t]||cmtWhole(t)){G.q.shift();return queue()}Snd.fx('gavel');ogDlg(t,1)};
/* ---------- where the checklist shows ---------- */
VIEW.law=(o=>()=>{const h=o(),t=sub();if(!['floor','write','cmt','cham'].includes(t)||!myOff()&&t=='write')return h;const c=orgCard(lawLv());if(!c)return h;const i=h.indexOf('<div class="lyrs">');if(i<0)return h+c;let d=0,j=i;const re=/<(\/?)div\b[^>]*>/g;re.lastIndex=i;for(let m;m=re.exec(h);){d+=m[1]?-1:1;if(!d){j=re.lastIndex;break}}return h.slice(0,j)+c+h.slice(j)})(VIEW.law);
