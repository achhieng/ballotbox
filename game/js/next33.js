// THE BALLOT BOX: a new map waits for the next election. Members keep the seats they won, on the lines they won them on, until candidates file for the election that uses the new districts
/* ---------- when a new map counts ---------- */
const kZ=(k,s=G.st)=>k=='h'?'h-'+s+'-1':k+'-1',kUp=(k,y,s=G.st)=>k=='h'?y%2==0:[kZ(k,s),...chSeats(k).slice(0,3)].some(z=>up(z,y));
// The next election a map adopted today can be used for: filing must still be open
function useY(k,s=G.st,big){const my=myRace();for(let y=year(),i=0;i<9;i++,y++)if(kUp(k,y,s)&&G.w<fileBy(kZ(k,s),y)&&!(big&&my&&typ(my.s)==k&&my.y==y&&s==G.st))return y;return year()+1}
// Filing opens the July before
const openW=y=>weekOf(y-1,7,1),nxG=()=>G.nxm||(G.nxm={}),nxK=(k,s=G.st)=>k=='h'&&s!=G.st?'h-'+s:k,nxOf=(k,s=G.st)=>(G&&G.nxm||{})[nxK(k,s)]||null;
const KNM={h:'U.S. House',ss:'State Senate',sh:'State House',cc:'City Council'},kNm=k=>k=='ss'&&G.st=='NE'?'Legislature':KNM[k],wdK=k=>k=='cc'?'ward':'district';
// After a census the tools work with the new count, and the seats in use change when filing opens
const cenN=s=>G&&G.cen&&!G.cen.ok&&G.cen.ch[s]?G.cen.ch[s][1]:ST[s].h;
nDist=(o=>(s,k='h')=>k=='h'?cenN(s):o(s,k))(nDist);
const seatsNow=k=>k=='h'?ST[G.st].h:k=='cc'?nW():nDist(G.st,k);
/* ---------- adopting a map ---------- */
const nxBase=enactMap;
enactMap=function(a,by,S,k='h',nm,n_){const s=S||G.st,court=by=='the court';if(court||!PRE[s])return nxBase(a,by,S,k,nm,n_);const n=k=='h'?cenN(s):n_||nDist(s,k),big=k!='h'&&n!=nDist(s,k),y=useY(k,s,big),q={k,s:s==G.st?undefined:s,r:rle0(a),n,nm:nm&&Object.keys(nm).length?{...nm}:null,by,w:G.w,y,pw:(G.nmw||{})[k]?1:0,b:(G.bills.find(z=>z.map&&z.done=='law'&&z.end==G.w)||{}).id};
 if(k=='h'){if(s==G.st)G.redY=year()%10==0?year()+1:year();if(G.cen&&s==G.st)G.cen.nw=null}
 if(G.w>=openW(y)&&(k!='h'||!G.cen||G.cen.ok))return nxUse(q);
 const was=nxG()[nxK(k,s)];G.nxm[nxK(k,s)]=q;
 if(s==G.st)say(`${was?'A newer':'The new'} ${kNm(k)} map is adopted. It takes effect for the ${y} election, and members keep their current seats until then.`,'law')};
// The day it takes effect
function nxUse(q){const k=q.k,s=q.s||G.st,D=PRE[s];if(!D)return 0;const a=Array.from(unrle0(q.r,D.n_)),n0=k=='h'?ST[s].h:nDist(s,k);if(k=='h'&&q.n!=n0){if(s==G.st)say('The adopted House map no longer fits the number of seats, so the old lines stay.','law');return 1}
 const mp=G.mpn,sw=G.swapNow;G.mpn=1;try{q.n!=n0?resize(q,a):nxBase(a,q.by,q.s,k,q.nm)}finally{G.mpn=mp||0;G.swapNow=sw||0}if(s==G.st&&q.wd!=null)(G.nmw??={})[k]=q.wd;return 1}
const natS=(x,y)=>x.localeCompare(y,'en',{numeric:true});
// A chamber with more or fewer seats. Everyone in office moves to the new district that holds most of their voters. Members left without one serve until their term ends
function resize(q,a){const k=q.k,s=G.st,D=PRE[s],n=q.n,old=chSeats(k).filter(z=>!(G.gone||[]).includes(z)).sort(natS),A0=k=='cc'?wards()||{}:sdAs(s,k),nm0=Object.fromEntries(old.map(z=>[z,seatName(z)])),ln0=Object.fromEntries(old.map(z=>[z,G.lean[z]||0])),dOf=z=>k=='cc'?+z.split('-')[1]:(dInfo(z).i??+z.split('-')[1]-1)+1,M={};
 for(let i=0;i<D.n_;i++){const d=A0[i],e=a[i];if(d&&e){const m=M[d]??={};m[e]=(m[e]||0)+D.q[i]}}
 const mem=old.map(z=>[z,G.seats[z]]).filter(z=>z[1]!=null&&P(z[1])),pr=[];for(const[z,i]of mem)for(const e in M[dOf(z)]||{})pr.push([M[dOf(z)][e]*(i===0?1e6:1),i,+e]);pr.sort((x,y)=>y[0]-x[0]);
 const to={},used={};for(const[,i,e]of pr)if(to[i]==null&&!used[e]&&e<=n){to[i]=e;used[e]=1}
 for(const[,i]of mem)if(to[i]==null){const e=Array.from({length:n},(_,j)=>j+1).find(j=>!used[j]);if(e){to[i]=e;used[e]=1}}
 for(const id in G.races)if(typ(G.races[id].s)==k&&G.races[id].stage!='done')delete G.races[id];
 for(const z of old){delete G.seats[z];delete G.lean[z];if(G.spec)delete G.spec[z];if(G.sh)delete G.sh[z];const w=P(mem.find(m=>m[0]==z)?.[1]);if(w)w.o=null}
 if(k!='cc'){(G.nS??={})[k]=n;setH();G.map2[k]=null}for(let i=1;i<=n;i++){G.seats[k+'-'+i]=null;G.lean[k+'-'+i]=0}
 G.swapNow=1;nxBase(a,q.by,null,k,q.nm,n);G.swapNow=0;zonesOf.k={};scope.k={};
 const keep=(i,z)=>{const f=P(i).fame,c=P(i).since;seat(i,z);P(i).fame=f;P(i).since=c};G.gone??=[];G.newS??=[];G.gnY??={};G.gnN??={};let x=n;
 for(const[z,i]of mem){if(to[i]!=null){keep(i,k+'-'+to[i]);continue}const g=k+'-'+(++x);G.seats[g]=null;G.lean[g]=ln0[z];keep(i,g);G.gone.push(g);G.gnY[g]=q.y;G.gnN[g]=nm0[z]}
 for(let i=1;i<=n;i++)if(G.seats[k+'-'+i]==null){const z=k+'-'+i;G.newS.push(z);G.gnY[z]=q.y}
 const own=mem.find(m=>m[1]===0),sg=me().p=='D'?6:me().p=='R'?-6:0,L=Array.from({length:n},(_,i)=>i+1),near=k=='cc'?L.sort((p,r)=>Math.abs(G.lean[k+'-'+p]-sg)-Math.abs(G.lean[k+'-'+r]-sg)):L.filter(i=>(G.mapx2[k].c||[])[i-1]==+G.county.slice(2)).concat(L);G.home[k]=own&&to[0]!=null?to[0]:near[0];
 G.mv=(G.mv||0)+1;const cut=mem.filter(m=>to[m[1]]==null).length,add=n-mem.length+cut;
 say(`${k=='cc'?G.city+' now has '+n+' wards on its new map':chName('s',k)+' districts now follow the new map, with '+n+' seats'}. ${cut?`${cut} ${cut==1?'member whose seat was cut serves':'members whose seats were cut serve'} until January ${q.y+1}.`:add>0?`${add} new ${add==1?'seat opens':'seats open'} in the ${q.y} election.`:''}`,'law')}
// Seats that are ending never go on a ballot again, and leave the books when the new members are sworn in
// A brand new seat is filled at the first election on the new map, whatever its usual cycle
up=(o=>(s,y)=>!(G&&G.gone&&G.gone.includes(s))&&(o(s,y)||!!(G&&G.newS&&G.gnY&&G.gnY[s]===y&&G.newS.includes(s))))(up);
function goneOut(){const Y=year(),d=z=>G.gnY&&G.gnY[z]!=null?Y>G.gnY[z]:Y%10==3;if(G.gone){for(const s of G.gone.filter(d)){const p=P(G.seats[s]);if(p&&p.o==s)p.o=null;delete G.seats[s];delete G.lean[s];if(G.gnN)delete G.gnN[s]}G.gone=G.gone.filter(z=>!d(z)||G.seats[z]!==undefined);if(!G.gone.length)G.gone=null}if(G.newS){G.newS=G.newS.filter(z=>!d(z));if(!G.newS.length)G.newS=null}if(G.gnY)for(const z in G.gnY)if(Y>G.gnY[z])delete G.gnY[z]}
const goneN=s=>G&&G.gnN&&G.gnN[s]||null;
seatName=(o=>function(s){return goneN(s)||o(s)})(seatName);dNum=(o=>s=>goneN(s)?String(goneN(s)).replace(/^.* City Council, /,'').replace(/ \(.*\)$/,''):o(s))(dNum);
dInfo=(o=>function(s){const r=o(s);if(goneN(s)&&typ(s)!='h')return{...r,i:undefined,t:'',n:r.n||''};return r})(dInfo);
/* ---------- each week ---------- */
function nxWeek(){const y=year();
 // House counts from the census change when filing opens for the next House election
 if(G.cen&&!G.cen.ok&&G.w>=openW(G.cen.y+2))reapply();
 for(const key of Object.keys(G.nxm||{})){const q=G.nxm[key],k=q.k,s=q.s||G.st;if(G.w<openW(q.y))continue;if(!PRE[s]){if(typeof preL=='function')preL(s);continue}
  if(q.n!=(k=='h'?ST[s].h:nDist(s,k))&&s==G.st&&G.w<fileBy(kZ(k,s),q.y)-1&&Object.values(G.races).some(r=>r.stage!='done'&&typ(r.s)==k&&r.y<q.y))continue;
  if(nxUse(q))delete G.nxm[key]}
 if(G.nxm&&!Object.keys(G.nxm).length)delete G.nxm}
WEEKLY.push(nxWeek);
// A map struck down before it was used is simply dropped
mapBack=(o=>function(b){const q=nxOf(b.mk);if(q&&(q.b===b.id||b.id===-9)){delete G.nxm[b.mk];if(b.id!==-9){if(isMyB(b)){me().ap=clamp(me().ap-1.5,5,95);accNote(b,'fail',b.st)}say('The new map is dropped before anyone ran on it. The current districts stay.','law')}return}return o(b)})(mapBack);
/* ---------- careers saved before 1.3.3 ---------- */
mig=(o=>function(){o();if(!G.nx33){G.nx33=1;for(const k in G.nSq||{}){const q=G.nSq[k];nxG()[k]={k,r:q.r,n:q.n,nm:q.nm,by:q.by,w:G.w,y:useY(k,G.st,1)}}delete G.nSq;const l=(G.mpq||[]).filter(q=>q.b!=-1);for(const q of l)nxG()[q.k]={k:q.k,r:q.r,n:q.k=='h'?cenN(G.st):nDist(G.st,q.k),nm:q.nm,by:q.by,b:q.b,w:G.w,y:useY(q.k)};if(G.mpq)G.mpq=G.mpq.filter(q=>q.b==-1);if(G.nxm&&!Object.keys(G.nxm).length)delete G.nxm}})(mig);
newGame=(o=>function(c){const r=o(c);G.nx33=1;return r})(newGame);
