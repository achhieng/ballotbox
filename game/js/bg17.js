// THE BALLOT BOX: splitting precincts along census block group lines during a career, and what the drawing tool needs to follow highways and rivers
/* ---------- natural lines ---------- */
// Rivers and highways, strongest first. A border that runs along one costs less to use
const natL=s=>[...(SHP[s]&&SHP[s].r||[]),...(HWY[s]?HWY[s].l.filter(r=>r[1]!='s'):[])];
function prepS(s){const D=PRE[s];if(!D||!SHP[s])return null;hwL(s);comOf(D,SHP[s].p||[]);if(!D.jl||!D.jb||!D.jn||HWY[s]&&!D.hw){delete D.jo;prepBord(D,natL(s));D.hw=HWY[s]?1:0}return D}
geoReady=s=>prepS(s);
/* ---------- which precincts can split, and which already have ---------- */
const cutDone=s=>{const c=G&&G.cut&&G.cut[s]||[],D=PRE[s];if(!D)return new Set(c);if(!D.cs_||D.cs_.n!=c.length){D.cs_=new Set(c.map(z=>typeof z=='number'?z:z[0]));D.cs_.n=c.length}return D.cs_};
const bgHas=(s,i)=>{const D=PRE[s],B=BGF[s];return!!(D&&B&&i<(D.n0||D.n_)&&B.has(i)&&!cutDone(s).has(i)&&!(D.wa&&D.wa[i]))};
// Split precincts for good. Every map in this career that was drawn before keeps its lines, because each part takes the district its precinct had
function addCut(s,ids){const B=BGF[s];if(!B||!PRE[s])return 0;const l=[...new Set(ids)].filter(i=>bgHas(s,i));if(!l.length)return 0;const O=PRE[s],D=cutD(O,l.map(i=>B.get(i)));if(D===O)return 0;/* only the ones that worked are written down, with the size of this batch, so the same numbers come back on loading */const ok=[];for(let z=O.n_;z<D.n_;z++)if(ok[ok.length-1]!==D.pa[z])ok.push(D.pa[z]);{const S=new Set(ok);for(const i of l)if(!S.has(i))B.delete(i)}cutKeep(s,D,ok);return ok.length}
// Write a batch of splits into the career, and carry every map over to the new parts
function cutKeep(s,D,ok){const c=(G.cut??={})[s]??=[],b=(G.cutb??={})[s]??=[],h=sum(b);if(h<c.length)b.unshift(c.length-h);c.push(...ok);b.push(ok.length);(G.cutn??={})[s]=D.n_;PRE[s]=D;if(G.map[s])G.map[s]=Array.from(fitAs(G.map[s],D));
 if(s==G.st){for(const k in G.map2)if(G.map2[k])G.map2[k]=Array.from(fitAs(G.map2[k],D));for(const b of G.bills)if(Array.isArray(b.map)&&b.map.length)b.map=Array.from(fitAs(b.map,D));if(V.rpk&&V.rpk.s==s)for(const k in V.rpk.m)V.rpk.m[k].a=fitAs(V.rpk.m[k].a,D)}
 wipe();for(const z in LOC)delete LOC[z];if(G.rsd)G.rsd=null;if(typeof RD!='undefined'&&RD&&RD.s==s)rdGrow()}
// The open drawing takes on the new parts
function rdGrow(){const o=RD.S,D=PRE[RD.s];RD.S=rdGeo(RD.s,RD.k);const S=RD.S,N=S.n_;let up;if(S.ids){const at=new Map;o.ids.forEach((j,z)=>at.set(j,z));up=j=>at.get((D.pr||D.pa)[S.ids[j]])}else up=j=>(D.pr||D.pa)[j];const grow=a=>{if(!a||a.length>=N)return a;const q=new Uint16Array(N);q.set(a);for(let j=a.length;j<N;j++)q[j]=q[up(j)]??0;return q};RD.grow=grow;
 RD.as=grow(RD.as);if(RD.sv)RD.sv=grow(RD.sv);RD.un=RD.un.map(grow);RD.re=RD.re.map(grow);RD.T=rdT();RD.q=null;RD.nwT=null;RD.ca=null;RD.ed=null;RD.hd=null;RD.so=null}
/* ---------- a drawing made of parts, without splitting anything yet ---------- */
// Splits a list of precincts on a copy, so the tool can try the parts and keep only the ones it uses
function bgTry(s,S,list,as,T){const D=PRE[s],B=BGF[s],cs=list.map(i=>B.get(i)),D2=cutD(D,cs);if(D2===D)return null;D2.cm=null;comOf(D2,SHP[s].p||[]);delete D2.jo;prepBord(D2,natL(s));const parts=new Map;for(let z=D.n_;z<D2.n_;z++){const i=D2.pa[z],l=parts.get(i);l?l.push(z):parts.set(i,[i,z])}
 let ids=null,S2=D2,pos=null;if(S.ids){const inn=new Set(S.ids);ids=S.ids.slice();for(const[i,l]of parts)if(inn.has(i))ids.push(...l.slice(1));S2=subD(D2,ids);pos=new Map(S.ids.map((j,k)=>[j,k]))}
 const N=S2.n_,a=new Uint16Array(N),t={d:new Float64Array(N),r:new Float64Array(N)},up=new Int32Array(N);for(let j=0;j<N;j++){const g=ids?ids[j]:j,b=g<D.n_?g:cs.length?D2.pa[g]:g;up[j]=ids?pos.get(b):b}
 // votes of a precinct go to its parts in the shares of the last count
 const sd=new Map;for(const[i,l]of parts)sd.set(i,[sum(l.map(u=>D2.d[u]))||1,sum(l.map(u=>D2.r[u]))||1]);for(let j=0;j<N;j++){const g=ids?ids[j]:j,i=g<D.n_?g:D2.pa[g],q=sd.get(i),u=up[j];a[j]=as[u];if(q&&parts.has(i)){t.d[j]=T.d[u]*D2.d[g]/q[0];t.r[j]=T.r[u]*D2.r[g]/q[1]}else{t.d[j]=T.d[u];t.r[j]=T.r[u]}}
 const sib=new Int32Array(N);for(let j=0;j<N;j++){const g=ids?ids[j]:j;sib[j]=g<D.n_?g:D2.pa[g]}return{D2,S2,as:a,T:t,parts,ids,sib}}
// Keep the splits a drawing really used and hand its districts to the open map
function bgKeep(s,q,a){const at=q.ids?new Map(q.ids.map((g,j)=>[g,j])):null,get=g=>at?(at.has(g)?a[at.get(g)]:0):a[g],used=[],whole=new Map;for(const[i,l]of q.parts){if(at&&!at.has(i))continue;const v=l.map(get);if(v.some(d=>d!=v[0]))used.push([i,v]);else whole.set(i,v[0])}
 const n0=PRE[s].n_,o=new Uint16Array(RD.S.n_);for(let j=0;j<RD.S.n_;j++){const g=RD.S.ids?RD.S.ids[j]:j;o[j]=whole.has(g)?whole.get(g):get(g)}RD.as=o;if(!used.length)return 0;addCut(s,used.map(u=>u[0]));const D=PRE[s],nw=new Map,V_=new Map(used),at_={};for(const[i,v]of used)nw.set(i,v[0]);for(let z=n0;z<D.n_;z++){const i=D.pa[z],v=V_.get(i),k=at_[i]=(at_[i]||0)+1;if(v)nw.set(z,v[Math.min(k,v.length-1)])}
 for(let j=0;j<RD.S.n_;j++){const g=RD.S.ids?RD.S.ids[j]:j;if(nw.has(g))RD.as[j]=nw.get(g)}return used.length}
// The lines inside one precinct, or inside all of them, as a path
const cutP=(s,i)=>O1('cp'+s+i,()=>{const p=new Path2D;for(const l of BGF[s].get(i)[1]){let x=l[0],y=l[1];p.moveTo(x/10,y/10);for(let z=2;z<l.length;z+=2){x+=l[z];y+=l[z+1];p.lineTo(x/10,y/10)}}return p});
const cutAll=(s,k,ids)=>O1('ca'+s+k+(G.cut&&G.cut[s]||[]).length,()=>{const p=new Path2D,S=ids?new Set(ids):null;for(const i of BGF[s].keys())if((!S||S.has(i))&&bgHas(s,i))p.addPath(cutP(s,i));return p});
const hwP=(s,k)=>O1('hw'+s+k,()=>{const p=new Path2D;for(const r of HWY[s].l){if(r[1]!=k)continue;const a=r[2];p.moveTo(a[0]*10,a[1]*10);for(let i=2;i<a.length;i+=2)p.lineTo(a[i]*10,a[i+1]*10)}return p});
// The land next door, for maps that show where a state ends and the sea begins
const nbP=s=>O1('nbp'+s,()=>(HWY[s]&&HWY[s].n||[]).map(([n,R])=>{const p=new Path2D;for(const r of R){let x=r[0],y=r[1];p.moveTo(x,y);for(let i=2;i<r.length;i+=2){x+=r[i];y+=r[i+1];p.lineTo(x,y)}p.closePath()}return[n,p]}));
/* ---------- longitude and latitude ---------- */
const llT=s=>{const h=HWY[s];if(!h)return null;const[a,b,c,d]=h.ll,g=h.g,n=20,f=(u,v)=>{const i=Math.max(0,Math.min(n-1,Math.floor(u))),j=Math.max(0,Math.min(n-1,Math.floor(v))),x=u-i,y=v-j,q=(p,k)=>g[p][k],P=j*21+i;return[0,1].map(k=>(q(P,k)*(1-x)+q(P+1,k)*x)*(1-y)+(q(P+21,k)*(1-x)+q(P+22,k)*x)*y)};
 return{to:(lo,la)=>f(((lo>0?lo-360:lo)-a)/(c-a)*n,(la-b)/(d-b)*n),back:(x,y)=>{let u=10,v=10;for(let k=0;k<14;k++){const p=f(u,v),e=.01,q=f(u+e,v),r=f(u,v+e),A=(q[0]-p[0])/e,B=(r[0]-p[0])/e,C=(q[1]-p[1])/e,D=(r[1]-p[1])/e,t=A*D-B*C||1e-9,X=x-p[0],Y=y-p[1];u+=(D*X-B*Y)/t;v+=(A*Y-C*X)/t;if(Math.abs(X)+Math.abs(Y)<1e-4)break}return[a+u*(c-a)/n,b+v*(d-b)/n]}}};
