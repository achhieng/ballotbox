// THE BALLOT BOX: every precinct knows its suburb, town and county. Precincts, wards, districts and electorates take their names from the real places in them
// D.sw holds the suburb or neighborhood of each precinct, D.tw the town or city around it. Both point into D.tn
/* ---------- which suburb a precinct is in ---------- */
comOf=(o=>function(D,p){if(D.cm)return D.cm;if(!D.sw||!p||!p.length||!D.tn||p.length!=D.tn.length)return o(D,p);const cm=D.cm=new Uint16Array(D.n_);D.cn=p;for(let i=0;i<D.n_;i++)cm[i]=D.sw[i]>=0?D.sw[i]:65535;return cm})(comOf);
// The town or city itself, for work that is about whole cities
const muOf=D=>O1(['mu45',D.n_,D.f[0],D.tn.length].join(),()=>Uint16Array.from({length:D.n_},(_,i)=>D.tw[i]>=0?D.tw[i]:65535));
const PLB45=/\b(Air Force|Army|Naval|Navy|Marine Corps|Coast Guard|Reservation|University of|State University|Medical Center|Botanical|Airport|Military|Base|Pueblo Bonito)\b|^(MIT|VCU|Presidio|Fort [A-Z]\w+)$/,PLS45=new WeakMap;
// "Shelby Township" is Shelby, unless the state has another Shelby
function pn45(D,id){if(id==null||id<0||!D.tn[id])return'';let s=PLS45.get(D.tn);if(!s||s.n!=D.tn.length){s=new Set(D.tn);s.n=D.tn.length;const c={};for(const t of D.tn)if(/ Township$/.test(t))c[t]=(c[t]||0)+1;s.c=c;PLS45.set(D.tn,s)}const n=D.tn[id];if(n.endsWith(' Township')){const b=n.slice(0,-9);if(!s.has(b)&&s.c[n]==1)return b}return n}
const cn45=f=>cname(f).replace(/ (County|Parish|Borough|Census Area|Municipality|City and Borough|Planning Region|city)$/i,''),ctn45=f=>typeof nCn35=='function'?nCn35(f):cn45(f);
/* ---------- the name of a precinct ---------- */
// An official name that says something is kept and tidied. A bare number becomes the suburb and the precinct's place in it
const GW45=new Set('precinct precincts pct prec pcts ward wards wd district districts dist voting votng voter vtd vp poll polling place township twp twps town city village borough boro county cnty co cty no number num part of the at an and large rural outside inside north south east west northeast northwest southeast southwest ne nw se sw central st ed ad cd hd sd sec section unit div division absentee remainder annex court courthouse not defined census tract block group vote district town prct'.split(' '));
const TW45=[[/\btwps?\b\.?/gi,'Township'],[/\bcnty\b\.?/gi,'County'],[/\b(pct|prec|prct)\b\.?/gi,'Precinct'],[/\b(wd|wds)\b\.?/gi,'Ward'],[/\bhts\b\.?/gi,'Heights'],[/\bmt\b\.?/gi,'Mount'],[/\belem\b\.?( sch(ool)?\b\.?)?/gi,'Elementary School'],[/\bsch\b\.?/gi,'School'],[/\bch\b\.?$/gi,'Church'],[/\bbapt\b\.?/gi,'Baptist'],[/\bcomm\b\.?/gi,'Community'],[/\bctr\b\.?/gi,'Center'],[/\bbldg\b\.?/gi,'Building'],[/\blib\b\.?$/gi,'Library'],[/\bfd\b\.?$/gi,'Fire Department'],[/\bvfd\b\.?/gi,'Fire Department']];
const TW46=[[/\bhgts\b\.?/gi,'Heights'],[/\brd\b\.?/gi,'Road'],[/\bblvd\b\.?/gi,'Boulevard'],[/\bsr\b\.?/gi,'Senior'],[/ w\/o /gi,' without '],[/ w\/(?=\w)/gi,' with '],[/\btwnshp\b\.?/gi,'Township']];
function opn45(D,i){const B=D.o45??=[];if(B[i]!==undefined)return B[i];return B[i]=opm45(D,i)}
function opm45(D,i){const n=D.n&&D.n[i];if(!n)return'';let t=String(n);
 // names cut short in the official lists lose their last, broken word
 if(t.length>=26&&/\w$/.test(t)&&t.split(' ').length>2)t=t.replace(/\s+\S+$/,'');
 t=t.replace(/^VTD[- ]*(-\s*)?/i,'').replace(/-?\s*Voting District.*$/i,'').replace(/(township|borough|city|town|village)\s+v\w*( di\w*)?\s*$/i,'$1').replace(/\s*\([^)]*\)?\s*$/,'').replace(/[_]+/g,' ').replace(/\s+/g,' ').trim();
 const w=t.toLowerCase().replace(/[^a-zñ' ]+/g,' ').split(' ').filter(z=>z.length>2&&!GW45.has(z)),c=(cname(D.f[D.c[i]])+' '+(D.tn&&D.tw&&D.tw[i]>=0?D.tn[D.tw[i]]:'')+' '+(D.tn&&D.sw&&D.sw[i]>=0?D.tn[D.sw[i]]:'')).toLowerCase(),q=w.filter(z=>!c.includes(z.replace(/'s?$/,'')));if(!q.length||q.join('').length<4||!/[aeiouy]/.test(q.join('')))return'';
 for(const[a,b]of TW45.concat(TW46))t=t.replace(a,b);t=t.replace(/^[\dA-Z]{1,3}[- ]?\d+[A-Z]?\s*[-:]?\s+(?=[A-Za-z]{3})/,'').replace(/^\d+[\s.:-]+(?=[A-Za-z]{3})/,'').replace(/^[-:. ]+|[-:.,( ]+$/g,'').replace(/ 0+(\d)/g,' $1');
 // a town code with a long run of numbers is an address, not a name
 const m=t.match(/(\d+)\S*$/);if(m&&(+m[1]>12||/\d[-.]\w+$/.test(t))||/ [A-Z]{1,2}$/.test(t))return'';
 return TC(t.toLowerCase()).replace(/\bMc([a-z])/g,(_,a)=>'Mc'+a.toUpperCase()).replace(/([-/])([a-z])/g,(_,d,a)=>d+a.toUpperCase()).replace(/\b(Ii|Iii|Iv|Vi|Vii|Viii)\b/g,z=>z.toUpperCase()).replace(/#\s*(\d)/g,'No. $1').replace(/\bNo\.?\s*(\d)/g,'No. $1').replace(/(\d)([a-z])\b/g,(_,d,a)=>/^(st|nd|rd|th)/.test(a)?_:d+a.toUpperCase())}
// Which number of its suburb each precinct is, in the official order
const po45=D=>{const B=D.B||D;if(B.po45)return B.po45;const c={},o=new Uint16Array(B.n_);for(let i=0;i<B.n_;i++){if(B.t&&!B.t[i]&&!B.q[i]||B.wa&&B.wa[i])continue;const k=B.sw&&B.sw[i]>=0?B.sw[i]:'c'+B.c[i];if(B.n&&opn45(B,i))continue;o[i]=c[k]=(c[k]||0)+1}/* a suburb with one precinct needs no number */for(let i=0;i<B.n_;i++){const k=B.sw&&B.sw[i]>=0?B.sw[i]:'c'+B.c[i];if(o[i]&&c[k]==1)o[i]=65535}return B.po45=o};
const su45=(D,i)=>D.sw&&D.sw[i]>=0?D.tn[D.sw[i]]:D.tw&&D.tw[i]>=0?D.tn[D.tw[i]]:cn45(D.f[D.c[i]]);
function nm45(D,i){let j=i,sx='';if(D.pa&&D.n0&&i>=D.n0){j=D.pa[i];const m=String(D.n&&D.n[i]||'').match(/((?: [A-Z]\d*)+)$/);sx=m?m[1].replace(/ /g,''):'';sx=sx?', Part '+sx:''}const B=D.ids?null:D;const n=opn45(D,j);if(n)return n+sx;let k=0;if(B)k=po45(B)[j];return su45(D,j)+(k==65535?'':k?' Precinct '+k:' Precinct')+sx}
pnm=(o=>(D,i)=>{if(!D.sw)return o(D,i);if(D.t&&!D.t[i]&&!(D.q&&D.q[i]))return'No Voters';return nm45(D,i)})(pnm);
// The line under it: the suburb if the name does not say it, then the city, then the county
const psb=(D,i)=>{let c=cname(D.f[D.c[i]]);if(!D.sw||D.sw[i]<0)return c;const s=D.tn[D.sw[i]],t=D.tw[i]>=0?D.tn[D.tw[i]]:s,own=opn45(D,D.pa&&D.n0&&i>=D.n0?D.pa[i]:i),l=[];if(own&&!own.toLowerCase().includes(s.toLowerCase()))l.push(s);if(t!=s&&!s.includes(t)&&!(/^36(005|047|061|081|085)$/.test(D.f[D.c[i]])&&c.replace(/ County$/,'')==t.replace(/^The /,'')))l.push(t);/* a city that is its own county is named once */if(/ city$/.test(c)||/^(San Francisco|Philadelphia|Denver) County$/.test(c))c=c.replace(/ (city|County)$/,'');l.push(c);return[...new Set(l)].join(', ')};
// The smallest places on the map, each in the precinct closest to it
const xn45=D=>{if(D.xn45)return D.xn45;const L=[],add=(S,at)=>{for(const z of (SHP[S]||{}).xn||[]){const q=at(z[1],z[2]);L.push([z[0],q[0],q[1]])}};if(D===NG_&&D.so)for(const S of D.so){const F=gFr(S);add(S,(x_,y)=>{const q=F.at(x_*10,y*10);return[q[0]*100,q[1]*100]})}else{const S=fst(D.f[0]);add(S,(x_,y)=>[x_*100,y*100])}let a=1e18,b=1e18,c=-1e18,e=-1e18;for(let i=0;i<D.n_;i++){a=Math.min(a,D.x[i]);b=Math.min(b,D.y[i]);c=Math.max(c,D.x[i]);e=Math.max(e,D.y[i])}const N=Math.max(8,Math.min(260,Math.round(Math.sqrt(D.n_/4)))),w=(c-a)/N||1,h=(e-b)/N||1,G_=new Map,o=[];for(let i=0;i<D.n_;i++){if(D.wa&&D.wa[i])continue;const k=Math.floor((D.x[i]-a)/w)*1000+Math.floor((D.y[i]-b)/h);(G_.get(k)||G_.set(k,[]).get(k)).push(i)}for(const[n,x_,y]of L){const u=Math.floor((x_-a)/w),v=Math.floor((y-b)/h);let m=1e18,j=-1;for(let p=-1;p<2;p++)for(let q=-1;q<2;q++)for(const i of G_.get((u+p)*1000+v+q)||[]){const d=(D.x[i]-x_)**2+(D.y[i]-y)**2;if(d<m){m=d;j=i}}if(j>=0&&m<D.ar[j]*1e4*2.2)o.push([n,j])}return D.xn45=o};
/* ---------- names for a whole map ---------- */
const DR45=['East','Southeast','South','Southwest','West','Northwest','North','Northeast'],dr45=(dx,dy,R)=>Math.hypot(dx,dy)<R*.24?'Central':DR45[(Math.round(Math.atan2(dy,dx)/(Math.PI/4))+8)%8];
// gs: one list of precincts for each district. o.fb: names to fall back on, o.city: the city a council is for, o.used: names already taken, o.max: longest name
function names45(D,gs,o={}){const n=gs.length,mx=o.max||30,nT=D.tn.length,all=(a)=>{const m=new Float64Array(nT);for(let i=0;i<D.n_;i++)if(a[i]>=0)m[a[i]]+=D.q[i];return m},aS=all(D.sw),aT=all(D.tw),aC=new Float64Array(D.f.length),bx=new Map;for(let i=0;i<D.n_;i++)aC[D.c[i]]+=D.q[i];
 const mid=(k,f)=>{const id=k;if(bx.has(id))return bx.get(id);let x=0,y=0,w=0,a=1e9,b=1e9,c=-1e9,d=-1e9;for(let i=0;i<D.n_;i++)if(f(i)){const q=D.q[i]+.1;x+=D.x[i]*q;y+=D.y[i]*q;w+=q;a=Math.min(a,D.x[i]);b=Math.min(b,D.y[i]);c=Math.max(c,D.x[i]);d=Math.max(d,D.y[i])}const r=[x/(w||1),y/(w||1),Math.hypot(c-a,d-b)*.34||1];bx.set(id,r);return r};
 const ok=t=>t&&!PLB45.test(t),cr=s=>s.replace(/^(North|South|East|West|Upper|Lower|Old|New|Mount|Downtown|Midtown|Near|Far|Greater) /,'').replace(/ (Heights|Park|Hills|Township|North|South|East|West)$/,''),pr=(a,b)=>a!=b&&cr(a)!=cr(b)&&!a.includes(b)&&!b.includes(a)&&!/ and /.test(a+b)&&(a+' and '+b).length<=mx?a+' and '+b:'';
 const L=gs.map(l=>{const S=new Map,T=new Map,C=new Map,par=new Map;let p=0,x=0,y=0;const ad=(m,k,q)=>m.set(k,(m.get(k)||0)+q);for(const i of l){const q=D.q[i];p+=q;x+=D.x[i]*(q+.1);y+=D.y[i]*(q+.1);if(D.sw[i]>=0){ad(S,D.sw[i],q);par.set(D.sw[i],D.tw[i])}if(D.tw[i]>=0)ad(T,D.tw[i],q);ad(C,D.c[i],q)}const w=p+.1*l.length||1,P=p||1,srt=(m,A_)=>[...m].map(([k,q])=>({k,q,s:q/P,f:q/(A_[k]||1)})).sort((a,b)=>b.q-a.q);return{P,x:x/w,y:y/w,S:srt(S,aS).map(z=>({...z,p:par.get(z.k),n:pn45(D,z.k)})).filter(z=>ok(z.n)),T:srt(T,aT).map(z=>({...z,n:pn45(D,z.k)})).filter(z=>ok(z.n)),C:srt(C,aC).map(z=>({...z,n:ctn45(D.f[z.k])}))}});
 const opt=(z,u)=>{const r=[],t=z.T[0],t2=z.T.slice(1).find(a=>a.f>.45&&a.s>.06),c=z.C[0],put=(...a)=>{for(const v of a)if(v&&v!==o.city&&v.length<=Math.max(mx,34)&&!r.includes(v))r.push(v)};if(!c)return[o.fb&&o.fb[u]||'District'];
  const sub=(id)=>{const l=z.S.filter(a=>a.p==id&&a.k!=id&&(a.f>=.42||a.s>.3)).map(a=>({...a,w:a.q*(.45+.55*Math.min(1,a.f))})).sort((a,b)=>b.w-a.w);return l};
  const side=(k,nm,f)=>{const m=mid(k,f),d=dr45(z.x-m[0],z.y-m[1],m[2]);return d=='Central'?'Central '+nm:nm+' '+d};
  const pairs=l_=>{const l=o.city?l_.filter(a=>a.n!==o.city):l_,a=l[0],b=l[1],d=l[2],e=l[3];if(!a)return;const big=a.s>.5||!b||b.w<a.w*.34;if(big)put(a.n);else put(pr(a.n,b.n)||(d&&d.w>a.w*.34?pr(a.n,d.n):''),a.n);put(b&&pr(b.n,a.n),b&&b.n,d&&pr(a.n,d.n),d&&b&&pr(b.n,d.n),d&&d.n,e&&pr(a.n,e.n),e&&e.n)};
  // one whole county, or nearly
  const di=v=>/^((Far|Near|Inner|Outer|Upper|Lower|Old|South|North) )?(North|South|East|West|Central|Mid|Downtown)/.test(v)&&t&&v.includes(t.n)&&v!=t.n;/* one side of a city, cut into several districts: the small places inside it, or how far out it lies */if(z.S[0]&&di(z.S[0].n)&&z.S[0].f<.42&&!z.S.some(a=>a.f>=.42&&a.s>.2&&a.k!=a.p&&!di(a.n))&&t){const inn=new Set(gs[u]);for(const[n,j]of xn45(D))if(inn.has(j)&&ok(n)&&n.length<22&&!/Crossroad|Corner|Estates|Trailer|Junction|Farm|Manor$|Heights Addition/.test(n)&&D.tw[j]==t.k)put(n);const m=mid('t'+t.k,i=>D.tw[i]==t.k),h=Math.hypot(z.x-m[0],z.y-m[1])/m[2],d=dr45(z.x-m[0],z.y-m[1],m[2]*.6);put(d=='Central'?'Central '+t.n:t.n+' '+d,d=='Central'?'Inner '+t.n:t.n+(h>.75?' Outer ':' Inner ')+d,d=='Central'?null:t.n+(h>.75?' Inner ':' Outer ')+d)}
  const cw=c.s>.86&&c.f>.72&&D.f.length>1&&!o.city;if(cw){if(t&&t.s>.55&&t.f>.7)put(t.n);put(c.n)}
  if(t){const sp=sub(t.k),cut=t.f<.62;
   if((cut||o.city)&&t.s>.28&&sp.length){pairs(sp);if(!o.city)put(side('t'+t.k,t.n,i=>D.tw[i]==t.k))}
   else if(cut&&t.s>.28){if(t2&&t2.s>.16)put(t.n===o.city?t2.n:pr(t.n,t2.n));put(side('t'+t.k,t.n,i=>D.tw[i]==t.k));if(t2)put(t2.n)}
   // whole towns
   const W=z.T.filter(a=>a.f>=.5||a.s>.4).map(a=>({...a,w:a.q}));
   if(W.length&&(W[0].s>.11||z.C.length<3))pairs(W);
   // country: its counties, then its biggest town
   if(c.f>.6&&c.s>.4)put(c.n);if(z.C[1]&&z.C[1].s>.18)put(pr(c.n,z.C[1].n));if(c.s>.6&&!o.city)put(side('c'+c.k,c.n,i=>D.c[i]==c.k));pairs(W);
   const m2=z.S.filter(a=>a.f>.4).map(a=>({...a,w:a.q}));pairs(m2);for(const a of [...m2.slice(0,9),...z.T.slice(0,6)])put(a.n)}
  if(o.fb&&o.fb[u])put(o.fb[u]);put(c.n);return r};
 const O=L.map(opt),out=Array(n).fill(''),used=new Set(o.used||[]),str=u=>{const a=L[u].T[0],b=L[u].S[0];return Math.max(a?a.s*Math.min(1,a.f*1.2):0,b?b.s*b.f:0)};const ord=[...out.keys()].sort((a,b)=>str(b)-str(a)||a-b);
 for(let k=0;k<14;k++)for(const u of ord)if(!out[u]&&gs[u].length&&O[u][k]&&!used.has(O[u][k])){out[u]=O[u][k];used.add(out[u])}
 for(const u of ord)if(!out[u]&&gs[u].length){const b=O[u][0]||'District';for(let i=2;i<200;i++)if(!used.has(b+' '+i)){out[u]=b+' '+i;used.add(out[u]);break}}return out}
const gs45=(D,a,n)=>{const g=Array.from({length:n},()=>[]);for(let i=0;i<D.n_;i++){const d=a[i]-1;if(d>=0&&d<n&&!(D.wa&&D.wa[i]))g[d].push(i)}return g};
/* ---------- the main game ---------- */
NSTY.sub=['Suburbs and Towns','Brightmoor and Warrendale, Dearborn'];NSTC.sub=['Suburbs','Myers Park and Dilworth'];
for(const N of[NSTY,NSTC]){const o={...N};for(const k in N)delete N[k];N.sub=o.sub;Object.assign(N,o)}
wordNames=(o=>function(s,a,n,st='sub'){const D=PRE[s];if(st!='sub'||!D||!D.sw)return o(s,a,n,st=='sub'?'auto':st);return names45(D,gs45(D,a,n),{fb:o(s,a,n,'auto')})})(wordNames);
wardNames=(o=>function(gs,st='sub'){const D=PRE[G.st];if(st!='sub'||!D||!D.sw)return o(gs,st=='sub'?'auto':st);return names45(D,gs,{fb:o(gs,'auto'),city:G.city})})(wardNames);
// Wards that shipped with the city take their names from their suburbs too
arNames=(o=>function(s,gs){const D=PRE[s];if(!D||!D.sw||!SHP[s]||!SHP[s].p)return o(s,gs);if(arNames.in)return o(s,gs);arNames.in=1;try{return names45(D,gs,{fb:o(s,gs),city:G&&G.city||'x'})}finally{arNames.in=0}})(arNames);
/* ---------- towns and suburbs on the page of a district ---------- */
dsPl_=(o=>(D,p)=>{if(!D.sw)return o(D,p);return O1(['dspm45',D.n_,D.f[0],D.tn.length].join(),()=>({m:muOf(D),n:D.tn.map((_,j)=>pn45(D,j))}))})(dsPl_);
dsPn=(o=>()=>{const D=NG_;if(!D||!D.sw)return o();return O1('dspn45'+D.key,()=>({m:muOf(D),n:D.tn.map((_,j)=>pn45(D,j))}))})(dsPn);
// The suburbs of a city inside one district, with the most people first
function sb45(D,as,n){const m=new Map;let P_=0;for(let i=0;i<D.n_;i++)if(as[i]==n){P_+=D.q[i];if(D.sw&&D.sw[i]>=0&&D.sw[i]!=D.tw[i])m.set(D.sw[i],(m.get(D.sw[i])||0)+D.q[i])}return[...m].filter(z=>z[1]>P_*.012).sort((a,b)=>b[1]-a[1]).slice(0,9).map(z=>pn45(D,z[0]))}
const sbT45=(D,as,n)=>{const l=sb45(D,as,n);return l.length>1?` Its largest suburbs and neighborhoods are ${names2(l.map(z=>`<b>${esc(z)}</b>`))}.`:l.length?` It includes <b>${esc(l[0])}</b>.`:''};
/* ---------- custom scenarios ---------- */
nNames=(o=>function(as,U){const c=nNames.c,st=c&&c.dn;if(st&&st!='town'||!NG_||!NG_.sw)return o(as,U);const D=NG_,n=U.length,one={},used=[];for(const z of U)one[z.st]=(one[z.st]||0)+1;const fb=o(as,U),g=gs45(D,as,n),k=[],r=fb.slice();U.forEach((z,i)=>{if(one[z.st]==1&&NX.st[z.st]){r[i]=NX.st[z.st].n;used.push(r[i])}else k.push(i)});if(!k.length)return r;const v=names45(D,k.map(i=>g[i]),{fb:k.map(i=>fb[i]),used});k.forEach((i,j)=>r[i]=v[j]||fb[i]);return r})(nNames);
const NDN0=NDN.find(z=>z[0]=='town');if(NDN0)NDN0[1]='Suburbs and Towns';
// Precincts there: the same names as in the main game
const sj45=i=>{const D=NG_,S=D.so&&D.so[D.rs[i]];return O1('sj45'+(NGB||D).key,()=>{const D=NGB||NG_,o=new Int32Array(D.n_).fill(-1),FS=new Set(D.f);let z=0;for(const S of D.so){const P_=PRE[S]&&(PRE[S].B||PRE[S]);if(!P_)return o;for(let i=0;i<P_.n_;i++)if(FS.has(P_.f[P_.c[i]])){if(z<o.length)o[z]=i;z++}}if(z!=D.n_)o.fill(-1);return o})[i]??-1},snm45=i=>{const D=NG_;if(!D||!D.sw)return'';let k=i,n=0;while(D.pr&&D.n0&&k>=D.n0&&n++<9)k=D.pr[k];const S=D.so[D.rs[k]],P_=PRE[S]&&(PRE[S].B||PRE[S]),j=sj45(k);if(!P_||j<0||P_.f[P_.c[j]]!=D.f[D.c[k]])return su45(D,i)+' Precinct';return nm45(P_,j)+(k!=i?', Part '+String.fromCharCode(65+pt45(i)%26):'')},pt45=i=>{const D=NG_;let n=0;for(let z=D.n0;z<i;z++)if(D.pr[z]==D.pr[i])n++;return n};
const ssb45=i=>{const D=NG_,s=D.sw&&D.sw[i]>=0?D.tn[D.sw[i]]:'',t=D.tw[i]>=0?D.tn[D.tw[i]]:'',c=cname(D.f[D.c[i]]),n=snm45(i),l=[];if(s&&!n.toLowerCase().includes(s.toLowerCase()))l.push(s);if(t&&t!=s&&!s.includes(t))l.push(t);l.push(c);return[...new Set(l)].join(', ')};
xpNm=(o=>(k,l,i,E)=>{if(l!='pc'||!NG_||!NG_.sw)return o(k,l,i,E);return[snm45(i),`${ssb45(i)}, ${(NX.st[nSa()[i]-1]||{n:''}).n}. ${nf(Math.round(NG_.q[i]))} people`]})(xpNm);
nWdN=(o=>function(as,n){const D=NG_;if(!D||!D.sw||!NX.W.cty)return o(as,n);return names45(D,gs45(D,as,n),{fb:o(as,n),city:NX.W.cty.n})})(nWdN);

// "Northern Bronx", not "Northern The Bronx"
nDnm=(o=>function(as,U,st){return o(as,U,st).map(z=>typeof z=='string'?z.replace(/^((?:North|South|East|West|Central)\w*|Inner|Outer|Upper|Lower) The (?=[A-Z])/,'$1 '):z)})(nDnm);

/* ---------- map charts: the chamber in front of a district name ---------- */
// A district with a name is listed by its name alone. One that only has a number keeps the chamber, unless Map Studio says otherwise (c.dpx: auto, on, off)
// z.pn is the name alone, z.px the name with its chamber, z.no marks a number, z.nt marks lists where the chamber is plain from the heading
const PF45=/^(Local )?(District|Ward|Seat) (\d+|[A-Z]{1,2})$|^At-Large( District)?$/;
const pfCut=(t,p)=>{t=String(t||'');for(const s of[', ',' | ',' '])if(p&&t.startsWith(p+s)&&(s!=' '||PF45.test(t.slice(p.length+1))))return t.slice(p.length+s.length);return t.replace(/^[A-Z]{2,3} \| /,'').replace(/^[A-Z]{2} (U\.S\. House|House|Senate|Legislative)(, | (?=District ))/,'')};
const pfSet=(z,p,nt)=>{if(!z.dn||!z.wh||!p)return;const n=pfCut(z.dn,p);z.pn=n;z.no=PF45.test(n)?1:0;z.nt=nt?1:0;z.px=p+(nt==1?' | ':z.no?' ':', ')+n};
function pfNm(q,z,c,mode){if(mode=='c')return z.wh||z.t;const P=c.dpx||'auto',d=z.px==null?z.dn:P=='on'?z.px:P=='off'?z.pn:z.no&&!z.nt?z.px:z.pn;if(mode=='d')return d||z.t2||z.t;if(z.n&&c.ixn!==0&&z.wh&&(/^(Local )?District \d+$/.test(d||'')||P=='off'&&z.no))return z.wh;return z.dn&&z.wh&&!q.noD?d+', '+last({n:z.wh}):z.t}
const pfRows=q=>(q.ixg||[{h:'',l:q.ix||[]}]).flatMap(g=>g.l),pfH=(q,c,m)=>{const L=pfRows(q).filter(z=>z.px!=null);if(!L.length||!/b|d/.test(m))return'';const e=L.find(z=>!z.no)||L[0];return`<h3>Chamber Before the Name</h3>${mpG('dpx',[['auto','Numbered Districts'],['on','Always'],['off','Never']],c.dpx||'auto')}<p class="s">For example: ${esc(pfNm(q,e,c,'d'))}. ${{on:'Every district is listed with its chamber.',off:'Names and numbers stand alone.'}[c.dpx]||'A district with a name is listed by its name. One with only a number keeps its chamber.'}</p>`};
const pfLab=q=>{for(const z of q.lab||[])if(z.dn)z.dn=pfCut(z.dn)};
svData=(o=>function(y,id){const q=o.apply(this,arguments);if(!q||!G)return q;const[k,t]=String(id).split(':');if(k=='c'&&/^(sh|ss|h|cc)$/.test(t)){const S=G.st,p=t=='h'?PB(S):t=='cc'?G.city+' Council':PB(S)+(S=='NE'?' Legislature':t=='sh'?' House':' Senate');for(const z of new Set([...pfRows(q),...(q.ix||[])]))pfSet(z,p,t=='h'?1:t=='cc'?2:0);pfLab(q)}else if(id=='n:h'){const ab=Object.fromEntries(Object.entries(SNAME).map(([a,b])=>[b,PB(a)]));for(const g of q.ixg||[])for(const z of g.l)pfSet(z,ab[g.h],1);pfLab(q)}return q})(svData);
nSheet=(o=>function(E){const q=o.apply(this,arguments);if(!q||!E||!E.u)return q;const k=E.k,s2=/^s[lsm]\d/.test(k),nt=k=='lo'||k=='up';if(!s2&&!nt&&k!='cc')return q;const by=Object.fromEntries(NX.st.map(s=>[s.n,s.ab])),at=new Map((q.lab||[]).map(z=>[z.dn,by[z.sn]])),st=s2&&NX.st[+k.slice(2)];for(const g of q.ixg||[{h:'',l:q.ix||[]}])for(const z of g.l){const p=s2?st&&st.ab+' '+bgStn(nCfg(k).n):nt?by[g.h]||at.get(z.dn):a7Pl('cc')+' Council';if(!by[z.dn])pfSet(z,p,nt?1:k=='cc'?2:0)}return q})(nSheet);
