// THE BALLOT BOX: precincts that split along census block group lines. Geometry only, so it also runs in tests and at build time. No DOM access.
/* ---------- one precinct becomes several ----------
 D: a state's precincts after prepPre. L: [[precinct, lines, parts], ...]
 lines: cut lines inside the precinct as [x, y, dx, dy, ...] in hundredths of a map unit
 parts: [x, y, people, D votes, R votes, white, Black, Hispanic, income] per part, x and y being a point inside it
 The first part keeps the precinct's number. The others are added at the end, so every older map still fits. */
function cutD(D,L){const N0=D.n_,A=D.A.slice(),LN=D.L.slice(),own=D.own.slice(),g=D.g.slice(),cl=D.cl?D.cl.slice():null,cS=cl?new Set(cl):null,fresh=new Set,par=[],vals=[],aff=new Set,first=new Map,R2=v=>Math.round(v*100),K=(x,y)=>R2(x)+','+R2(y);
 const cow=u=>{if(!fresh.has(u)){fresh.add(u);g[u]=g[u].map(P=>P.map(R=>R.slice()))}return g[u]},len=a=>{let l=0;for(let i=2;i<a.length;i+=2)l+=Math.hypot(a[i]-a[i-2],a[i+1]-a[i-1]);return l};
 // break an arc in two and tell everyone who uses it
 const breakArc=(k,at,x,y,on)=>{const a=A[k],m=a.length/2,k2=A.length;let f,s;if(on){f=a.slice(0,at*2+2);s=a.slice(at*2)}else{f=new Float32Array(at*2+4);f.set(a.subarray(0,at*2+2));f[at*2+2]=x;f[at*2+3]=y;s=new Float32Array((m-at-1)*2+2);s[0]=x;s[1]=y;s.set(a.subarray(at*2+2),2)}
  A[k]=f;A.push(s);LN[k]=len(f);LN.push(len(s));own[k2]=own[k].slice();if(cS&&cS.has(k)){cl.push(k2);cS.add(k2)}for(const u of new Set(own[k]))for(const P of cow(u))for(const R of P)for(let i=R.length-1;i>=0;i--)if(R[i]===k)R.splice(i,1,k,k2);else if(R[i]===~k)R.splice(i,1,~k2,~k)};
 let nU=N0;
 for(const E_ of L){const[i,lines,,tie,pm]=E_;let parts=E_[2];if(!parts||typeof parts!='function'&&parts.length<2)continue;/* a precinct that gave parts of its land to its neighbors keeps only the splits on the land it still has */let LS_=lines;if(D.td&&D.td.has(i)&&typeof parts!='function'&&!E_[4]){parts=parts.filter(p=>pcAt(D,D.g[i],p[0],p[1]));if(parts.length<2)continue;LS_=lines.filter(l=>{let x=l[0],y=l[1];const X=[x],Y=[y];for(let z=2;z<l.length;z+=2){x+=l[z];y+=l[z+1];X.push(x);Y.push(y)}const m=X.length>>1;return pcAt(D,D.g[i],(X[m-1]+X[m])/200,(Y[m-1]+Y[m])/200)})}cow(i);const arcsOf=()=>{const s=new Set;for(const P of g[i])for(const R of P)for(const q of R)s.add(q<0?~q:q);return s};
  // 1. put every line end that sits on the edge at a corner of its own
  const decoded=LS_.map(l=>{const o=new Float32Array(l.length);let x=l[0],y=l[1];o[0]=x/100;o[1]=y/100;for(let z=2;z<l.length;z+=2){x+=l[z];y+=l[z+1];o[z]=x/100;o[z+1]=y/100}return o});
  const ends=new Map,node=new Map;for(const k of arcsOf()){const a=A[k],m=a.length;node.set(K(a[0],a[1]),[a[0],a[1]]);node.set(K(a[m-2],a[m-1]),[a[m-2],a[m-1]])}
  const cnt=new Map;for(const o of decoded)for(const z of[0,o.length-2]){const k=K(o[z],o[z+1]);cnt.set(k,(cnt.get(k)||0)+1)}
  for(const o of decoded)for(const z of[0,o.length-2]){const k=K(o[z],o[z+1]);if(ends.has(k))continue;if(node.has(k)){ends.set(k,node.get(k));continue}
   const x=o[z],y=o[z+1];let b=cnt.get(k)<2?.0025:.00008,h=null;for(const q of arcsOf()){const a=A[q];for(let j=2;j<a.length;j+=2){const dx=a[j]-a[j-2],dy=a[j+1]-a[j-1],l=dx*dx+dy*dy||1e-12,t=Math.max(0,Math.min(1,((x-a[j-2])*dx+(y-a[j-1])*dy)/l)),e=(x-a[j-2]-t*dx)**2+(y-a[j-1]-t*dy)**2;if(e<b){b=e;h=[q,j/2-1,t]}}}
   if(!h){ends.set(k,[x,y]);continue}const[q,j,t]=h,a=A[q],m=a.length/2,near=(p)=>Math.hypot(a[p*2]-x,a[p*2+1]-y)<.008;let v=near(j)?j:near(j+1)?j+1:-1;if(v==0||v==m-1){ends.set(k,[a[v*2],a[v*2+1]]);continue}if(v>0){const p=[a[v*2],a[v*2+1]];breakArc(q,v,0,0,1);ends.set(k,p);node.set(K(p[0],p[1]),p)}else{breakArc(q,j,x,y,0);ends.set(k,[Math.fround(x),Math.fround(y)]);node.set(k,[x,y])}}
  // 2. every edge as two directed half-edges, sorted around each corner
  const H=[],at=new Map,ring=new Set,add=(k,cut)=>{const a=A[k],m=a.length;for(const r of[0,1]){const s=r?[a[m-2],a[m-1]]:[a[0],a[1]],e=r?[a[0],a[1]]:[a[m-2],a[m-1]];let z=1;const px=j=>r?a[m-2-j*2]:a[j*2],py=j=>r?a[m-1-j*2]:a[j*2+1];while(z<m/2-1&&Math.hypot(px(z)-s[0],py(z)-s[1])<1e-5)z++;const h={q:r?~k:k,s:K(s[0],s[1]),e:K(e[0],e[1]),an:Math.atan2(py(z)-s[1],px(z)-s[0]),cut,u:0};H.push(h);let l=at.get(h.s);if(!l)at.set(h.s,l=[]);l.push(h)}H[H.length-1].t=H[H.length-2];H[H.length-2].t=H[H.length-1]};
  const old=g[i],k0=A.length,ra=arcsOf(),outer=old.map(P=>new Set(P[0].map(q=>q<0?~q:q)));for(const k of ra){ring.add(k);add(k,0)}
  for(const o of decoded){const p=ends.get(K(o[0],o[1])),q=ends.get(K(o[o.length-2],o[o.length-1]));if(p){o[0]=p[0];o[1]=p[1]}if(q){o[o.length-2]=q[0];o[o.length-1]=q[1]}A.push(o);LN.push(len(o));own.push([]);add(A.length-1,1)}
  for(const l of at.values())l.sort((a,b)=>a.an-b.an);
  // 3. walk the faces, always turning the same way
  const cyc=[];for(const h0 of H){if(h0.u)continue;const c=[];let h=h0,n=0;while(!h.u&&n++<9999){h.u=1;c.push(h);const l=at.get(h.e),z=l.indexOf(h.t);h=l[(z+l.length-1)%l.length]}const P=[];for(const e of c){const a=A[e.q<0?~e.q:e.q],m=a.length/2;for(let j=0;j<m-1;j++){const v=e.q<0?m-1-j:j;P.push(a[v*2],a[v*2+1])}}let s=0;for(let j=0,z=P.length-2;j<P.length;z=j,j+=2)s+=P[z]*P[j+1]-P[j]*P[z+1];cyc.push({c,P,s:s/2,x:c.map(e=>e.q)})}
  const inside=(x,y,P)=>{let q=false;for(let j=0,z=P.length-2;j<P.length;z=j,j+=2)if((P[j+1]>y)!=(P[z+1]>y)&&x<(P[z]-P[j])*(y-P[j+1])/(P[z+1]-P[j+1])+P[j])q=!q;return q};
  const face=cyc.filter(c=>c.s>0),pp=[],used=new Set;let bad=0;// a cut whose parts are not known yet: whoever asked for it is shown the new shapes and says who lives in each
  if(typeof parts=='function'){parts=parts(face.filter(f=>!old.some((P,j)=>P[0].length==f.x.length&&f.x.every(q=>outer[j].has(q<0?~q:q)))).map(f=>f.P));if(!parts||parts.length<2){A.length=LN.length=own.length=k0;continue}E_[2]=parts}
  for(const p of parts){let b=null;for(const f of face)if(inside(p[0],p[1],f.P)&&(!b||f.s<b.s))b=f;if(!b||used.has(b)){bad=1;break}used.add(b);pp.push([[b.x]])}
  if(bad){A.length=LN.length=own.length=k0;continue}
  const fc=[...used];// holes, and specks of the precinct that no part claimed
  for(const c of cyc)if(c.s<=0){const S=new Set(c.x.map(q=>q<0?~q:q));let b=null,z=-1;fc.forEach((f,j)=>{if(f.x.some(q=>S.has(q<0?~q:q)))return;if(inside((c.P[0]+c.P[2])/2,(c.P[1]+c.P[3])/2,f.P)&&(!b||f.s<b.s)){b=f;z=j}});if(z>=0)pp[z][0].push(c.x)}
  old.forEach((P,j)=>{const f=face.find(f=>!used.has(f)&&f.x.every(q=>outer[j].has(q<0?~q:q)));if(!f||P[0].length!=f.x.length)return;let b=0,bd=1e18;if(pm&&pm[j]!=null)b=pm[j];else parts.forEach((p,z)=>{const d=(p[0]-f.P[0])**2+(p[1]-f.P[1])**2;if(d<bd){bd=d;b=z}});pp[b].push(P.map(r=>r.slice()))});
  // 4. hand the new shapes out
  const id=pp.map((_,z)=>z?nU++:i);first.set(i,id);pp.forEach((G_,z)=>{g[id[z]]=G_;fresh.add(id[z])});for(const k of ra){own[k]=own[k].filter(u=>u!==i)}for(let k=k0;k<A.length;k++)own[k]=[];
  pp.forEach((G_,z)=>{for(const P of G_)for(const R of P)for(const q of R){const k=q<0?~q:q;if(own[k]===D.own[k])own[k]=own[k].slice();if(own[k].indexOf(id[z])<0)own[k].push(id[z])}});
  for(const u of id){aff.add(u);par[u]=i}vals.push([id,parts,tie])}
 if(nU==N0)return D;
 // everything known about the parts
 const N=nU,S={...D,n_:N,A,L:LN,own,g,cl,a:null,P:D.P?D.P.slice():[]},grow=a=>{const o=Array.isArray(a)?a.slice():new(a.constructor)(N);if(!Array.isArray(a))o.set(a);else o.length=N;for(let u=N0;u<N;u++)o[u]=a[par[u]];return o};
 for(const k of['c','k','l','u','tw','sw','t','q','d','r','x','y','n','ew','eb','eh','ei','ar'])if(D[k])S[k]=grow(D[k]);if(D.wa){S.wa=new Uint16Array(N);S.wa.set(D.wa)}
 S.pa=new Int32Array(N);for(let u=0;u<N;u++)S.pa[u]=u<N0?(D.pa?D.pa[u]:u):(D.pa?D.pa[par[u]]:par[u]);// the precinct each part was cut from last
 S.pr=new Int32Array(N);for(let u=0;u<N;u++)S.pr[u]=u<N0?(D.pr?D.pr[u]:u):par[u];S.n0=D.n0||N0;S.B=D.B||D;S.bb=new Float32Array(N*4);S.bb.set(D.bb);
 const deal=(T,w)=>{const s=w.reduce((a,b)=>a+b,0)||1,o=w.map(v=>Math.floor(T*v/s)),f=w.map((v,z)=>[T*v/s-o[z],z]).sort((a,b)=>b[0]-a[0]);let r=T-o.reduce((a,b)=>a+b,0);for(let z=0;r>0;z=(z+1)%f.length,r--)o[f[z][1]]++;return o};
 for(const[id,pt]of vals){const i=id[0],q=deal(D.q[i],pt.map(p=>p[2])),d=deal(D.d[i],pt.map(p=>p[3])),r=deal(D.r[i],pt.map(p=>p[4])),t=deal(D.t[i],pt.map(p=>p[3]+p[4]));id.forEach((u,z)=>{S.q[u]=q[z];S.d[u]=d[z];S.r[u]=r[z];S.t[u]=t[z];if(S.ew){S.ew[u]=pt[z][5];S.eb[u]=pt[z][6];S.eh[u]=pt[z][7];S.ei[u]=pt[z][8]}S.n[u]=pt[z][9]??D.n[i]+(id.length>1?' '+String.fromCharCode(65+z):'');S.P[u]=null;
  let X=0,Y=0,W=0,AR=0,x0=1e9,y0=1e9,x1=-1e9,y1=-1e9,big=0;for(const P of g[u])P.forEach((R,k)=>{let s=0,cx=0,cy=0,px,py,fx,fy,f=1;for(const e of R){const a=A[e<0?~e:e],m=a.length/2;for(let j=0;j<m;j++){const v=e<0?m-1-j:j,x=a[v*2],y=a[v*2+1];if(f){fx=x;fy=y;f=0}else{const w=px*y-x*py;s+=w;cx+=(px+x)*w;cy+=(py+y)*w}px=x;py=y;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}}{const w=px*fy-fx*py;s+=w;cx+=(px+fx)*w;cy+=(py+fy)*w}s/=2;AR+=(k?-1:1)*Math.abs(s);if(!k&&Math.abs(s)>big){big=Math.abs(s);X=cx/6/s;Y=cy/6/s}});S.ar[u]=Math.max(AR,1e-4);S.x[u]=Math.round(X*100);S.y[u]=Math.round(Y*100);S.bb.set([x0,y0,x1,y1],u*4)})}
 // neighbors, only where something changed
 const arcs=u=>{const s=new Set;for(const P of g[u])for(const R of P)for(const q of R)s.add(q<0?~q:q);return s},nb=D.nb.slice(),nl=D.nl.slice();S.ext=new Float32Array(N);S.ext.set(D.ext);const all=new Set(aff);for(const u of aff)for(const k of arcs(u))for(const o of own[k])all.add(o);
 const link=[];for(const u of all)if(u<N0)D.nb[u].forEach((j,z)=>{if(D.nl[u][z]<=.0100001)link.push([u,j])});
 for(const u of all){const m=new Map;let e=0;for(const k of arcs(u)){const o=own[k];if(o.length<2)e+=LN[k];else for(const j of o)if(j!=u)m.set(j,(m.get(j)||0)+LN[k])}nb[u]=[...m.keys()];nl[u]=[...m.values()];S.ext[u]=e}
 const near=(X,Y,l)=>l.reduce((b,j)=>{const d=(X-S.x[j])**2+(Y-S.y[j])**2;return d<b[0]?[d,j]:b},[1e18,l[0]])[1],join=(a,b)=>{if(a==b)return;if(nb[a].indexOf(b)<0){nb[a]=[...nb[a],b];nl[a]=[...nl[a],.01]}if(nb[b].indexOf(a)<0){nb[b]=[...nb[b],a];nl[b]=[...nl[b],.01]}};
 // Pieces of one precinct that touch nothing else are tied to the rest of it. The tie depends on that precinct alone, so it is the same whatever else splits
 for(const[id,,tie]of vals){const I=new Set(id),sn=new Set,G_=[];for(const u of id){if(sn.has(u))continue;const l=[u];sn.add(u);let e=0;for(let h=0;h<l.length;h++)for(const j of nb[l[h]])if(!I.has(j))e=1;else if(!sn.has(j)){sn.add(j);l.push(j)}G_.push({l,e,a:l.reduce((s,q)=>s+S.ar[q],0)})}if(G_.length<2)continue;G_.sort((a,b)=>b.e-a.e||b.a-a.a);const ok=G_[0].l.slice();for(const q of G_.slice(1)){if(!q.e||tie){let bd=1e18,p=0,z=0;for(const x of q.l)for(const y of ok){const d=(S.x[x]-S.x[y])**2+(S.y[x]-S.y[y])**2;if(d<bd){bd=d;p=x;z=y}}join(p,z)}ok.push(...q.l)}}
 for(const[u,j]of link){const a=first.get(u)||[u],b=first.get(j)||[j];if(a.length*b.length==1)join(a[0],b[0]);else{const O=D.B||D,pu=D.pa?D.pa[u]:u,pj=D.pa?D.pa[j]:j;join(near(O.x[pj],O.y[pj],a),near(O.x[pu],O.y[pu],b))}}
 for(const u of aff)if(!nb[u].length){let bd=1e18,b=-1;for(let j=0;j<N;j++)if(j!=u&&!(S.wa&&S.wa[j])){const d=(S.x[u]-S.x[j])**2+(S.y[u]-S.y[j])**2;if(d<bd){bd=d;b=j}}if(b>=0)join(u,b)}
 // cuts made by hand can leave a few pieces touching only each other. They are tied to the nearest place, so the whole state stays connected
 if(L.some(e=>e.length>4||e[2]&&e[2][0]&&e[2][0].length>9)){const cp=new Uint8Array(N),m=[];for(let i=0;i<N;i++)if(!cp[i]&&!(S.wa&&S.wa[i])){const q=[i];cp[i]=1;for(let h=0;h<q.length;h++)for(const j of nb[q[h]])if(!cp[j]){cp[j]=1;q.push(j)}m.push(q)}if(m.length>1){m.sort((a,b)=>b.length-a.length);const bs=m[0];for(const q of m.slice(1)){let bd=1e18,p=q[0],z=bs[0];for(const i of q)for(const j of bs){const d=(S.x[i]-S.x[j])**2+(S.y[i]-S.y[j])**2;if(d<bd){bd=d;p=i;z=j}}join(p,z);for(const i of q)bs.push(i)}}}
 S.nb=nb;S.nl=nl;for(const k of['cm','cn','jo','jj','jl','jz','jb','rs','el','T_'])delete S[k];return S}
// A map made before some precincts were split: every part takes the district its precinct had
function fitAs(a,D){if(!a||!D||a.length>=D.n_||!D.pa)return a;const o=Array.isArray(a)?a.slice():new Uint16Array(D.n_);if(!Array.isArray(a))o.set(a);const up=D.pr||D.pa;for(let i=a.length;i<D.n_;i++)o[i]=o[up[i]];return o}
