// THE BALLOT BOX: game options, regional parties, and how voters behave over time. No DOM access.
/* ---------- options ---------- */
const OPT0={ev:'n',sc:'n',shk:'n',poll:'r',ai:'n',vs:'n',run:66,sg:'u',ptL:1,ptG:1,ptF:1,ptI:1,ptN:1,reg:1,gaf:'n'};
const FQ={o:0,r:.4,n:1,f:2.3},op=k=>((typeof G!='undefined'&&G&&G.opt)||(typeof SET!='undefined'&&SET.opt)||{})[k]??OPT0[k],opF=k=>FQ[op(k)]??1;
/* ---------- which parties exist ---------- */
const ptOn=k=>k=='D'||k=='R'||k=='X'||(G&&G.pols[0]&&me().p==k)||(/^N/.test(k)?!!op('ptN'):op('pt'+k)!==0);
// Home ground of every party that can form. A party with no list can grow anywhere
const NREG={'Granite Alliance':'NH VT ME MA','Prairie Populists':'ND SD NE KS MN IA','Cascade Greens':'WA OR ID','Lone Star Independence Party':'TX','Working People’s Party':'NY NJ PA CT OH MI WI','Constitutional Conservatives':'UT ID MT WY NV AZ','Coastal Coalition':'MD DE VA NC SC NJ','New Heartland':'OH IN IL MO IA KS','Family Farm Party':'WI MN IA SD ND MT','Commonwealth Party':'PA VA KY MA'};
const regn=k=>{const q=G.pty[k];return q&&/^N/.test(k)&&op('reg')?(q.rg||NREG[q.n]||'').split(' ').filter(Boolean):[]},regOK=(k,s)=>{const r=regn(k);return!r.length||!s||r.includes(s)};
onB=(o=>(k,s)=>ptOn(k)&&regOK(k,s)&&o(k,s))(onB);
newMinor=function(home){if(!op('ptN'))return;const us=Object.values(G.pty).map(q=>q.n),l=NPT.filter(q=>!us.includes(q[1])&&(!home||!NREG[q[1]]||NREG[q[1]].split(' ').includes(G.st)));if(!l.length)return;const q=pick(l),rg=NREG[q[1]]||'',R_=rg?rg.split(' '):null,k='N'+(Object.keys(G.pty).filter(k=>/^N\d/.test(k)).length+1),S=home?G.st:pick(R_||Object.keys(ST)),c=MAPC[S],near=(R_||Object.keys(ST)).filter(s=>s!=S&&(R_||Math.hypot(MAPC[s][0]-c[0],MAPC[s][1]-c[1])<120)).slice(0,RI(0,2)),h=rnd()*360,f=n=>{const z=(n+h/30)%12;return Math.round(255*(.42-.2184*Math.max(-1,Math.min(z-3,9-z,1))))};
 G.pty[k]={k,n:q[1],m:q[0],pl:q[0]+' Members',a:q[0],ab:q[1].replace(/[^A-Z]/g,'').slice(0,3).padEnd(2,q[0][1].toUpperCase()),c:[f(0),f(8),f(4)],ideo:q[2],sym:SYMOK.includes(q[3])?q[3]:'star',sh:pick(['circle','shield','hex','square']),std:{c:R(2,6),s:R(1.2,4),f:.4},acc:[S,...near],rg,b:G.w,mo:R(.2,1)};syncP();say('A new party is born: the '+q[1]+', on the ballot in '+[S,...near].map(s=>SNAME[s]).join(' and ')+(rg?'. It speaks for its own region and runs nowhere else.':'.'),'nation')};
minorYear=function(y){for(const k of['L','G','F',...Object.keys(G.pty).filter(k=>/^N\d/.test(k)&&!G.pty[k].dead)]){if(!ptOn(k))continue;const q=G.pty[k],m=q.std.s+q.std.f*.6,rg=regn(k);q.acc=(q.acc||[]).filter(s=>!rg.length||rg.includes(s));const dst=(a,b)=>Math.hypot(MAPC[a][0]-MAPC[b][0],MAPC[a][1]-MAPC[b][1]),out=(rg.length?rg:Object.keys(ST)).filter(s=>!q.acc.includes(s));if(out.length&&rnd()<clamp((m-1.7)*.22,0,.85)){q.acc.push(q.acc.length?out.sort((a,b)=>Math.min(...q.acc.map(z=>dst(z,a)))-Math.min(...q.acc.map(z=>dst(z,b))))[0]:pick(out))}else if(q.acc.length>1&&rnd()<clamp((1.6-m)*.3,0,.7)){const x=pick(q.acc);if(x!=G.st)q.acc=q.acc.filter(s=>s!=x)}
  if(/^N/.test(k)){q.mo=clamp((q.mo||0)*.7+gs(0,.6),-1.6,1.6);for(const l of'cs')q.std[l]=clamp(q.std[l]*(1+(q.mo>0?q.mo*.32*(1-q.std[l]/22):q.mo*.35))-Math.max(0,q.std[l]-12)*.14,.2,40);if(q.std.s<1&&q.std.c<1.6&&G.w-q.b>100&&q.p!=me().p&&k!=me().p){q.dead=y;say('The '+q.n+' folds after '+Math.max(1,Math.round((G.w-q.b)/52))+' years.','nation')}}}
 const n=Object.keys(G.pty).filter(k=>/^N\d/.test(k)&&!G.pty[k].dead).length;if(op('ptN')&&n<4&&rnd()<.3)newMinor(rnd()<.45)};
// Switching a party off takes it off every ballot that is not final yet. Its officeholders finish their terms as independents
function applyPt(){if(!G)return 0;let n=0;for(const k in G.pty)if(/^N\d/.test(k)&&!G.pty[k].dead&&!ptOn(k)){G.pty[k].dead=year();for(const p of Object.values(G.pols))if(p.p==k&&p!==me()){p.p='I';p.cau=null}}
 for(const r of Object.values(G.races)){if(r.stage=='done')continue;const l=r.c.filter(c=>c.id===0||!isM(c.p)||c.inc||ptOn(c.p)&&onB(c.p,stOf(r.s)));if(l.length<r.c.length&&l.length>1){n+=r.c.length-l.length;r.c=l}}return n}
/* ---------- a primary is as big as its party ---------- */
// Small parties poll a few points in November but draw almost nobody to their own primaries. In North Carolina in March 2024 about 1.8 million people voted, and roughly 5,000 of them took a Libertarian ballot
const minPri=m=>Math.max(.12,m*clamp(.05+m*.03,.07,.85));
const mSup=(r,k)=>{const l=r.c.filter(c=>c.p==k&&!c.out);if(!l.length)return.5;const v=l.map(c=>c.vb!=null?c.vb:Math.min(60,via(c,r)));return Math.max(...v)};
const priPs=(ps,p)=>{const T=sum(Object.values(ps));return(ps[p]||0)/T*100};
recPrimary=(o=>function(list){const E=o(list);for(const[r]of list){const R_=E.r[r.s];if(!R_||R_.j)continue;const d=clamp(50+(G.lean[r.s]||r.lean||0)+G.env*.4,3,97),n=p=>R_.c.filter(c=>c[2]==p).length,ps={};if(n('D'))ps.D=d*(n('D')>1?1:.74);if(n('R'))ps.R=(100-d)*(n('R')>1?1:.74);for(const k of new Set(R_.c.map(c=>c[2])))if(k!='D'&&k!='R')ps[k]=minPri(mSup(r,k));R_.ps=ps}return E})(recPrimary);
// What share of everyone voting in this primary took each party's ballot. db: local Democratic share
const priF=(R_,p,db)=>{const ps=R_.ps||{};if(p=='D'||p=='R'){const mj=(ps.D&&ps.R||!R_.ps)?(p=='D'?db:100-db):(p=='D'?db:100-db);return mj/100*(R_.c.filter(c=>c[2]==p).length>1||!R_.ps?1:.74)}return(ps[p]??minPri(pstd(p,'s')))/100};
/* ---------- loyalty and popularity ---------- */
// Most people vote the way they did last time: about 4 in 100 switch sides between presidential elections. So no campaign moves a race without limit, and national races move least
const LOY={p:9,s:14,h:11.5,g:22,ag:14,sos:14,tr:14,ss:14,sh:14,cc:22,my:25},loyal=(v,t)=>{const c=LOY[t]||14;return c*Math.tanh(v/c)};
// A popular governor or mayor can win far outside the party's reach. Members of Congress get a point or two
const APK={g:[.68,17],my:[.6,17],cc:[.3,9],ag:[.24,7],sos:[.2,6],tr:[.2,6],ss:[.17,6],sh:[.17,6],s:[.2,6.5],h:[.15,5],p:[.2,5]},apE=(ap,t)=>{const[k,c]=APK[t]||[.16,6];return c*Math.tanh(((ap??50)-50)*k/c)};
{const o=shD_;shD_=(q,s)=>{const i=q.inc&&P(G.seats[s]);return o(q,s)+(i?(q.inc=='D'?1:-1)*(apE(i.ap,typ(s))-.9):0)}}
// Approval of everyone in office drifts with the job, the person and the times
function apWeek(){for(const s in G.seats){if(s=='p')continue;const p=P(G.seats[s]);if(!p||p.id===0||(G.w+p.id)%4)continue;const t=typ(s),sg=p.p=='D'?1:p.p=='R'?-1:0,tg=48+(t=='g'||t=='my'?6:t=='s'?0:1)+(p.cha-52)*.2+(p.integ-55)*.12+(((p.id*7919)%97)/97-.5)*14+G.env*sg*.8;p.ap=clamp((p.ap??50)+(tg-(p.ap??50))*.06+gs(0,1.1),18,84)}}
/* ---------- gradual realignment ---------- */
// Places drift for years in one direction. Every state, region and kind of county carries its own momentum, which fades and is replaced by new trends
const RGN={NE:'ME NH VT MA RI CT NY NJ PA DE MD DC',MW:'OH MI IN IL WI MN IA MO',PL:'ND SD NE KS OK AR',SO:'VA WV KY TN NC SC GA FL AL MS LA TX',MT:'MT ID WY CO UT NV AZ NM',PC:'WA OR CA AK HI'},RGOF={};for(const k in RGN)for(const s of RGN[k].split(' '))RGOF[s]=k;
const VSM={s:.5,n:1,v:1.9};
const dvNew=()=>{const r={},s={};for(const k in RGN)r[k]=gs(0,.35);for(const k in ST)s[k]=gs(0,.45);return{d:[-.55+gs(0,.2),.4+gs(0,.2),-.15+gs(0,.2)],r,s}};
cycle=function(){const v=G.dv??=dvNew(),n=(x,k,z)=>clamp(x*k+gs(0,z),-2.2,2.2);v.d=v.d.map(x=>n(x,.74,.34));for(const k in v.r)v.r[k]=n(v.r[k],.62,.36);for(const k in ST)v.s[k]=n(v.s[k]||0,.6,.5)};
function driftQ(){const v=G.dv??=dvNew(),m=(VSM[op('vs')]||1)/8;G.dr=G.dr.map((x,i)=>clamp(x+v.d[i]*m,-9,9));for(const s in ST)G.sdr[s]=clamp((G.sdr[s]||0)+(v.s[s]+(v.r[RGOF[s]]||0))*m,-9,9);let a=0,t=0;for(const s in GEO)for(const f in GEO[s].c){a+=drift(f)*GEO[s].c[f][4];t+=GEO[s].c[f][4]}a/=t;G.dr=G.dr.map(x=>Math.round((x-a)*1000)/1000);for(const s in G.sdr)G.sdr[s]=Math.round(G.sdr[s]*1000)/1000;applyTrend()}
/* ---------- people who run again ---------- */
// Losing candidates remember the seat. Some come back, better known than before
settleEnd=(o=>function(r,k){if(k=='general'&&typ(r.s)!='vp'){const l=(G.lost??={});l[r.s]=[...(l[r.s]||[]).filter(z=>P(z.id)&&r.y-z.y<9),...r.c.filter(c=>c.id&&c.id!==r.win&&!isM(c.p)&&P(c.id)&&c.nr>24).map(c=>({id:c.id,p:c.p,y:r.y}))].slice(-8)}return o(r,k)})(settleEnd);
challenger=(o=>function(s,party,run){const l=((G.lost||{})[s]||[]).filter(z=>{const p=P(z.id);return z.p==party&&p&&run[z.id]==null&&!seatOf(z.id)&&p.age<74&&(p.ag||0)<(typ(s)=='p'?1:3)});if(l.length&&rnd()<op('run')/100){const z=l[l.length-1],p=P(z.id);G.lost[s]=G.lost[s].filter(q=>q!==z);p.ag=(p.ag||0)+1;p.fame=Math.min(70,p.fame*1.12+1);return p}return o(s,party,run)})(challenger);
cull=(o=>function(){const k=[];for(const s in G.lost||{})for(const z of G.lost[s])if(P(z.id))k.push([z.id,P(z.id)]);o();for(const[i,p]of k)G.pols[i]=p})(cull);
shadows=(o=>function(y){o(y);const L=G.slost||{};for(const s in G.sh){const q=G.sh[s];for(const p of'DR'){const z=(L[s]||{})[p];if(z&&q.inc!=p&&typeof q.o[p][0]=='string'&&rnd()<op('run')/100*.6){q.o[p]=[z[0],z[0],p,0,0,z[1],z[2]];delete L[s][p]}}}})(shadows);
quick=(o=>function(s){const q=G.sh[s];o(s);const R_=q&&G.E&&G.E.r[s];if(R_&&R_.win){const l=R_.c.find(c=>c[0]!==R_.win.x);if(l&&typeof l[0]=='string'&&l[3]>40)((G.slost??={})[s]??={})[l[2]]=[l[1],l[5]||'m',l[6]||'euro']}})(quick);
// The kind of sign a politician starts with is the one they keep
cand=(o=>function(p,s){p.sl0??=OFF[typ(s)].l;return o(p,s)})(cand);
/* ---------- polls ---------- */
poll=(o=>function(r,q){o(r,q);const k=op('poll');if(!r.poll||r.stage=='primary'&&!jungle(r.s))return;const z=k=='a'?.2:k=='w'?2.9:1.05,b=(hsh('miss'+r.y+(G.pols[0]||{}).n)-.5)*2*z+(hsh('miss'+r.y+r.s)-.5)*1.6*z,s=r.poll.s,d=r.c.filter(c=>c.p=='D'&&s[c.id]>0),e=r.c.filter(c=>c.p=='R'&&s[c.id]>0),A=sum(d.map(c=>s[c.id])),B=sum(e.map(c=>s[c.id]));if(!A||!B)return;const x=clamp(b,-A*.3,B*.3);d.forEach(c=>s[c.id]=Math.round(s[c.id]*(A+x)/A*10)/10);e.forEach(c=>s[c.id]=Math.round(s[c.id]*(B-x)/B*10)/10)})(poll);
/* ---------- old saves and new careers ---------- */
mig=(o=>function(){o();const f=!G.opt;G.opt={...OPT0,...((typeof SET!='undefined'&&SET.opt)||{}),...(G.opt||{})};G.dv??=dvNew();for(const k in G.pty)if(/^N/.test(k)&&G.pty[k].rg==null){G.pty[k].rg=NREG[G.pty[k].n]||'';const r=regn(k);if(r.length){const a=(G.pty[k].acc||[]).filter(s=>r.includes(s));G.pty[k].acc=a.length?a:[r[0]]}}if(f)applyPt()})(mig);
newGame=(o=>function(c){const r=o(c);G.opt={...OPT0,...((typeof SET!='undefined'&&SET.opt)||{}),...(G.opt||{})};G.dv=dvNew();return r})(newGame);
WEEKLY.push(()=>{apWeek();if(G.w%13==0&&G.w!=elecW(year()))driftQ()});
