// THE BALLOT BOX: independents with a color of their own, running mates for governors and independents, and the election nobody wins in the Electoral College. No DOM access.
/* ---------- the independent's color ---------- */
const INDPAL=[[126,84,180],[14,132,124],[206,112,26],[178,62,132]],cdst=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]);
// The first color no other party on this ballot is close to
function indPick(r){const ps=(r?live(r).map(c=>c.p):Object.keys(G.pty).filter(k=>k!='I'&&!G.pty[k].dead)).filter(p=>p!='I'),l=ps.map(p=>pty(p).c),c=INDPAL.find(q=>l.every(z=>cdst(q,z)>58))||INDPAL[0];if(G.pty.I){G.pty.I={...G.pty.I,c:c.slice()};if(typeof pstyle=='function'&&typeof document!='undefined')pstyle()}return c}
goAlone=(o=>function(r,id,k){for(const c of r.c)if(c.p=='I'&&c.id!==id&&!c.out&&c.vb!=null){c.out=1;c.quit=1}const c=o(r,id,k);indPick(r);if(id===0){c.dbr=[];if(['p','g'].includes(typ(r.s)))mateAsk(r)}else if(typ(r.s)=='p'&&r.mate&&r.mate.I==null)r.mate.I=(gsPol('I',null)||newPol('I','h',pick(Object.keys(ST)))).id;return c})(goAlone);
/* ---------- running mates ---------- */
// The 26 states where governor and lieutenant governor share one November ticket
const LGT='AK CO CT FL HI IL IN IA KS KY MD MA MI MN MT NE NJ NM NY ND OH PA SC SD UT WI'.split(' '),lgOn=r=>typ(r.s)=='g'&&LGT.includes(stOf(r.s));
const gsPol=(p,S)=>{const l=Object.values(G.seats).map(P).filter(q=>q&&q.id&&(!p||q.p==p)&&(!S||q.st==S));return l.length?pick(l):null};
// Names for the short list: allies first, then lawmakers and mayors who fit
function mateList(r){const p=typ(r.s)=='p',S=p?null:stOf(r.s),c=mine(r),me_=me(),us=new Set(r.c.map(z=>z.id)),L=[];const add=q=>{if(q&&q.id&&!us.has(q.id)&&q.age>=(p?35:30)&&L.length<6){us.add(q.id);L.push(q.id)}};
 for(const z of G.prot.slice().sort((a,b)=>b.loy-a.loy).slice(0,2))add(P(z.id));
 const pool=Object.keys(G.seats).filter(s=>(p?['g','s','h']:['ss','sh','my','h','ag','tr','sos']).includes(typ(s))&&(p||(stOf(s)||G.st)==S)).map(s=>P(G.seats[s])).filter(q=>q&&q.id&&(c&&c.p=='I'?Math.abs(q.ideo-me_.ideo)<46:q.p==(c?c.p:me_.p))).map(q=>[q,q.fame*.5+q.cha*.5+(q.r||0)*.25+(q.st&&q.st!=me_.st&&p?6:0)+hsh(q.n+r.y)*24]).sort((a,b)=>b[1]-a[1]);
 for(const[q]of pool.slice(0,8))add(q);while(L.length<3)L.push(newPol(c?c.p:me_.p,p?'h':'sh',p?pick(Object.keys(ST)):S,{age:RI(38,62)}).id);return L}
function mateAsk(r){r.mate??={};if(G.q.some(q=>q.t=='mate'&&q.r==r.id))return;G.q.push({t:'mate',r:r.id,l:mateList(r),k:typ(r.s)=='g'?'lg':'vp'})}
// The mate joins the ticket the candidate is on, whatever party the mate belongs to
setMate=(o=>function(r,id){const c=mine(r),p=P(id);if(!c||!p||c.out||(c.p==p.p&&typ(r.s)=='p'))return o(r,id);r.mate??={};r.mate[c.p]=id;c.mom+=2+p.cha*.03;if(typ(r.s)=='p'){if(p.st)c.st[p.st]=(c.st[p.st]||0)+8}else{const f=Object.keys(ST[p.st]?GEO[p.st].c:{});if(f.length&&c.co){const h=f[Math.floor(hsh(p.n)*f.length)];c.co[h]=(c.co[h]||0)+3}c.sb=(c.sb||0)+(c.p=='I'?1.5:0)}if(typeof vpAsk=='function')vpAsk(r,c.p,1)})(setMate);
// Governor races reach November with a full ticket
function lgFill(r){if(!lgOn(r))return;r.mate??={};for(const c of live(r)){if(r.mate[c.p]!=null)continue;if(c.id===0)mateAsk(r);else if(!isM(c.p))r.mate[c.p]=((l=>l.length?pick(l):null)(Object.keys(G.seats).filter(s=>['ss','sh','my'].includes(typ(s))).map(s=>P(G.seats[s])).filter(q=>q&&q.id&&q.p==c.p&&q.age>=30&&!r.c.some(z=>z.id==q.id)))||newPol(c.p,'ss',stOf(r.s),{age:RI(38,62)})).id}}
doPrimary=(o=>function(r){o(r);if(r.stage=='general')try{lgFill(r)}catch(e){console.error(e)}})(doPrimary);
settleEnd=(o=>function(r,k){o(r,k);if(k=='general'&&lgOn(r)&&r.mate&&r.win!=null){const c=r.c.find(z=>z.id===r.win);if(c&&r.mate[c.p]!=null)(G.lgv??={})[stOf(r.s)]=r.mate[c.p]}})(settleEnd);
// A lieutenant governor who was elected on the ticket is the one who takes over
{const f0=fill;fill=function(s,party){if(typ(s)=='g'&&G.lgv&&G.lgv[stOf(s)]!=null){const id=G.lgv[stOf(s)],p=P(id);delete G.lgv[stOf(s)];if(p&&id!==0&&(!party||p.p==party||p.p=='I')){seat(id,s);return p}}return f0(s,party)}}
cull=(o=>function(){const k=Object.values(G.lgv||{}).map(i=>[i,P(i)]).filter(z=>z[1]);o();for(const[i,p]of k)G.pols[i]??=p})(cull);
/* ---------- nobody reaches 270 ---------- */
// The House picks a President from the top three. Each state delegation has one vote and 26 win it. The Senate picks a Vice President from the top two, and 51 win it
const DLG=()=>Object.keys(ST).filter(s=>ST[s].h&&s!='DC');
const elP=s=>{const e=G.elect[s]!==undefined?G.elect[s]:G.seats[s];if(typeof e=='string'){const z=e.split(':');return{p:z[1],n:z[2],ideo:z[1]=='D'?-42:42,id:e}}return P(e)||null};
function contInit(r){const ev=Object.entries(r.ev).filter(z=>z[1]>0).sort((a,b)=>b[1]-a[1]),c=ev.slice(0,3).map(([p,n])=>{const q=live(r).find(z=>z.p==p);return q?{id:q.id,p,n:P(q.id).n,ev:n,i:P(q.id).ideo}:null}).filter(Boolean);if(c.length<2)return null;
 const C=r.cnt={y:r.y,c,lob:{},rd:[],w:null,vw:null,vr:[]};contSet(r);contRun(r);return live(r).find(z=>z.id===C.w)||live(r).find(z=>z.p==c[0].p)}
// How one member of the House sees each of the three
function memU(r,S,m,c,k){const C=r.cnt,sh=(r.sr||{})[S],own=m.p==c.p,sx=((r.sx||{})[S]||{})[c.id],w=(r.sw||{})[S]==c.p;let u=own?3.1:c.p=='I'||m.p=='I'?.75-Math.abs(m.ideo-c.i)/60:-2.2-Math.abs(m.ideo-c.i)/90;if(w)u+=.75;if(!isM(c.p)&&sh!=null)u+=((c.p=='D'?sh:100-sh)-50)/26;else if(sx)u+=sx/40;const l=(C.lob[S]||{})[c.id]||0;return u+l*.55+(c.id===0?(m.r||0)/90:0)+(k||0)}
// Every member is drawn once. A state with a tie casts no vote
function contSet(r){const C=r.cnt;C.d={};for(const S of DLG()){const M=[];for(let i=1;i<=ST[S].h;i++){const m=elP('h-'+S+'-'+i);if(m)M.push(m)}C.d[S]=M.map(m=>[m.p,Math.round(m.ideo||0),Math.round(m.r||0),hsh((m.n||m.id)+S+r.y+'cn')])}}
const contBal=(r,k,lift)=>{const C=r.cnt,o={},T={};for(const S in C.d){const v={};for(const m of C.d[S]){let b=null,bu=-1e9;for(const c of C.c){const q={p:m[0],ideo:m[1],r:m[2],n:''},u=memU(r,S,q,c,(lift[c.id]||0)*(m[0]==c.p?.4:1))+(m[3]-.5)*1.5*(hsh(m[3]+c.p+k)>.5?1:-.6);if(u>bu){bu=u;b=c}}v[b.id]=(v[b.id]||0)+1}const l=Object.entries(v).sort((a,b)=>b[1]-a[1]);const w=l[0]&&(!l[1]||l[0][1]>l[1][1])?C.c.find(c=>String(c.id)==l[0][0]).id:null;o[S]={v,w};if(w!=null)T[w]=(T[w]||0)+1}return{s:o,t:T}};
// Ballot after ballot until 26 states agree. Members drift toward whoever can still win, or toward a compromise
function contRun(r){const C=r.cnt;C.rd=[];const lift={};let w=null;for(let k=0;k<14&&w==null;k++){const b=contBal(r,k,lift);C.rd.push(b);const l=C.c.map(c=>[c,b.t[c.id]||0]).sort((a,z)=>z[1]-a[1]);if(l[0][1]>=26){w=l[0][0].id;break}
  // the leader gains, and so does a compromise figure once the two sides are stuck
  lift[l[0][0].id]=(lift[l[0][0].id]||0)+.34;const cm=C.c.find(c=>c.p=='I'||isM(c.p));if(cm&&k>0)lift[cm.id]=(lift[cm.id]||0)+.5+(l[0][1]>=23?0:.12);if(k>7)lift[l[0][0].id]+=.8}
 if(w==null){const b=C.rd[C.rd.length-1];w=C.c.slice().sort((a,z)=>(b.t[z.id]||0)-(b.t[a.id]||0))[0].id}C.w=w;
 // the Senate, each senator one vote
 const V=C.c.slice(0,2).map(c=>({p:c.p,id:(r.mate||{})[c.p]!=null?r.mate[c.p]:newPol(c.p,'vp',pick(Object.keys(ST))).id})),ss=Object.keys(G.seats).filter(s=>typ(s)=='s').map(elP).filter(Boolean);for(let k=0;k<6;k++){const t=[0,0];for(const m of ss){const f=V.map(z=>{const q=P(z.id)||{ideo:0};return(m.p==z.p?2.6:z.p=='I'?.2-Math.abs((m.ideo||0)-q.ideo)/60:-1.4)-Math.abs((m.ideo||0)-q.ideo)/120+(hsh((m.n||m.id)+z.p+k+r.y)-.5)*(1.2+k*.7)});t[f[0]>=f[1]?0:1]++}C.vr.push(t);if(t[0]!=t[1]&&Math.max(...t)>=51){C.vw=V[t[0]>t[1]?0:1].id;break}}
 if(C.vw==null)C.vw=V[0].id;C.v=V;return w}
// After lobbying, the House votes for real and everything that names a winner follows
function contDone(r){const C=r.cnt;if(!C||C.done)return;const w0=r.win;C.vr=[];contSet(r);contRun(r);C.done=1;r.win=C.w;G.elect.p=C.w;G.elect.vp=C.vw;const y=r.y,E=G.E&&G.E.y==y&&G.E.r&&G.E.r.p?G.E:null;if(E){E.r.p.win={x:C.w};E.cnt=C;E.house=1}const A=G.arch[y];if(A){A.cnt={c:C.c,t:C.rd.map(b=>b.t),w:C.w,vw:(P(C.vw)||{}).n,s:Object.fromEntries(Object.entries(C.rd[C.rd.length-1].s).map(([k,v])=>[k,v.w]))};if(A.w)A.w.p=C.w;if(A.w&&A.w.g)A.w.g.p=C.w}
 if(w0!==C.w){const m=mine(r);if(m&&!m.out){if(C.w===0){G.stats.won++;G.stats.lost=Math.max(0,G.stats.lost-1);G.pc+=12;G.hist.push({w:G.w,t:'Chosen as President by the House'})}else if(w0===0){G.stats.won=Math.max(0,G.stats.won-1);G.stats.lost++;const i=G.hist.findIndex(h=>h.t=='Elected President');if(i>=0)G.hist.splice(i,1)}for(const q of G.q)if(q.t=='speech'&&q.s=='p')q.w=C.w===0?1:0;for(const q of G.q)if(q.t=='chief'&&q.r==r.id)q.k=C.w===0?'wg':'lg'}}
 C.d=null;C.rd.forEach((b,i)=>{if(i<C.rd.length-1)b.s=Object.fromEntries(Object.entries(b.s).map(([k,v])=>[k,{w:v.w}]))});
 say('The House chooses '+(P(C.w)||{n:'a President'}).n+' as President on ballot '+C.rd.length+'. The Senate chooses '+(P(C.vw)||{n:'a Vice President'}).n+' as Vice President.','nation')}
// Asking a delegation for its vote costs political capital
function contAsk(r,S){const C=r.cnt,L=(C.lob[S]??={}),n=L[0]||0;if(n>=2)return{e:'You have done all you can in '+SNAME[S]+'.'};if(G.pc<4)return{e:'You need 4 political capital.'};G.pc-=4;L[0]=n+1;return{m:'The delegation from '+SNAME[S]+' will hear you out.'}}
electionDay=(o=>function(y){o(y);const r=G.races['p@'+y];if(r&&r.cnt&&!r.cnt.done){const i=G.q.findIndex(z=>z.t=='count'&&z.k=='general');G.q.splice(i<0?0:i+1,0,{t:'cont',r:r.id})}})(electionDay);
// Older careers pick up the new color when they load
mig=(o=>function(){o();const c=G.pty.I&&G.pty.I.c;if(c&&cdst(c,[118,112,130])<4)indPick(Object.values(G.races||{}).find(r=>typ(r.s)=='p'&&r.stage=='general'))})(mig);
newGame=(o=>function(){const r=o.apply(this,arguments);if(G&&G.pty)indPick();return r})(newGame);
