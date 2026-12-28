// THE BALLOT BOX 2.1.1: calls for a mayor fill the screen on the county that votes, and the camera flies there from the state and back, in the main game and in a nation of your own
/* ---------- the picture behind the name ---------- */
// One place drawn large. With lines inside it, or with its neighbors around it
const bx45=d=>/l/.test(d)?bbOf(d):bbS(d),gc45=(P_,on,o={})=>{const l=P_.filter(Boolean);if(!on||!o.in&&!l.length)return'';const b=o.in?bx45(on):bbS(...l),w=b[2]-b[0],h=b[3]-b[1],m=Math.max(w,h)*.014,q=bx45(on),sm=!o.in&&Math.max((q[2]-q[0])/w,(q[3]-q[1])/h)<.09,v=n=>n.toFixed(2),u='gc'+(++UID);
 return`<svg class="fss fdst${o.in?' fcty':''}" viewBox="${[b[0]-m,b[1]-m,w+2*m,h+2*m].map(v).join(' ')}" aria-hidden="true">${o.in?'':l.filter(p=>p!==on).map(p=>`<path d="${p}" vector-effect="non-scaling-stroke"/>`).join('')}<path class="on" d="${on}" vector-effect="non-scaling-stroke"/>${o.in&&l.length?`<clipPath id="${u}"><path d="${on}"/></clipPath><g clip-path="url(#${u})">${l.map(p=>`<path class="wl" d="${p}" vector-effect="non-scaling-stroke"/>`).join('')}</g>`:''}${sm?`<circle cx="${v((q[0]+q[2])/2)}" cy="${v((q[1]+q[3])/2)}" r="${v(Math.max(w,h)*.06)}" vector-effect="non-scaling-stroke"/>`:''}</svg>`},
gx45=(h,s)=>s?String(h).replace(/<svg class="fss[^"]*"[\s\S]*?<\/svg>/,()=>s):h;
/* ---------- the main game ---------- */
const gk45=o=>Object.keys(o).filter(k=>+k>0).map(k=>o[k]).filter(Boolean),
// The state, its counties, and the wards of the city
gsc45=S=>{const H=SHP[S],D=preL(S)&&PRE[S];if(!H||!H.c||!D)return null;return{c:H.c,o:O1('gst45'+S+D.n_,()=>ringsS(D,new Uint8Array(D.n_).fill(1),.05,10)[1]||''),w:()=>O1('gwd45'+G.county+(G.wv||0)+D.n_,()=>{const W=S==G.st&&wards();return W?gk45(ringsS(D,W,.03,10)):[]}),wn:n=>O1('gwo45'+G.county+(G.wv||0)+D.n_,()=>ringsS(D,wards(),.03,10))[n],l:t=>O1('gld45'+S+t+(G.mv||0)+D.n_,()=>ringsS(D,sdAs(S,t),.05,10))}},
// Which race is drawn where: a mayor on the county, a council seat on its ward, a legislator on the district
gp45=k=>{const t=typ(k),S=stOf(k)||G.st;if(!['my','cc','sh','ss'].includes(t)||S!==G.st)return null;const Z=gsc45(S);if(!Z)return null;if(t=='my')return{t,Z,on:Z.c[G.county],P:Z.w(),in:1};const d=+(/(\d+)$/.exec(k)||[])[1];if(!d)return null;if(t=='cc'){const p=Z.wn(d);return p?{t,Z,on:p,P:Z.w()}:null}const R_=Z.l(t);return R_[d]?{t,Z,on:R_[d],P:gk45(R_)}:null};
function gz45(E,k,W,h){const q=gp45(k);if(!q||!q.on)return null;const cl=kzCol(W.p),ct=Z=>Object.entries(Z.c).filter(z=>z[1]).map(([f,p])=>({p,b:bx45(p)})),nat=[{p:q.Z.o||q.on,b:bx45(q.Z.o||q.on)}],cb=bx45(q.Z.c[G.county]),tg=[{p:q.on,b:bx45(q.on),a:kzCol(h),c:cl}],home=NT&&(NT.tv?NT.tv.board=='home':NT.key==k)&&(q.t=='my'||q.t=='cc');
 return q.t=='cc'?{nat:[{p:q.Z.c[G.county],b:cb}],sub:q.P.map(p=>kzS(p)),tg,v0:cb,v2:cb}:{nat,sub:q.t=='my'?ct(q.Z):q.P.slice(0,420).map(p=>kzS(p)),tg,v0:nat[0].b,v2:home?cb:nat[0].b}}
const gn45=k=>typ(k)=='my'?[G.city,'Mayor, '+cname(G.county)]:null;
{const wr=(o,pri)=>function(E,k,p,g){const n=gn45(k),t0=t24N;let q;if(n)t24N=z=>z===k?n:t0(z);try{q=o.apply(this,arguments)}finally{t24N=t0}if(!q||!g||!g.called||!['my','cc','sh','ss'].includes(typ(k)))return q;
  let s=null;const f=q.f,W=g.called,h=!pri&&E.k=='general'?tvPrev(E,k,p):null,fl=!!h&&h!=W.p,z0=q.z;q.f=function(){try{s??=(z=>z&&z.on?gc45(z.P,z.on,{in:z.in}):'')(gp45(k))}catch(e){console.error(e);s=''}return gx45(f.apply(this,arguments),s)};
  if(z0)q.z=()=>{let S=null;try{S=gz45(E,k,W,fl?h:null)}catch(e){console.error(e)}const b=z0();return S&&b?{...b,...S}:S?{...S,f:fl,c:css(solid(W.p)),s:n?n[1]:'',n:n?n[0]:'',t:W.n}:b};return q};
 fsRace=wr(fsRace,0);fsPrim=wr(fsPrim,1)}
/* ---------- a nation of your own ---------- */
const gw45=()=>{const U=nUs('cc').P;return U?gk45(U):[]},gct45=si=>{const c=xCutS(si);return nCtS().filter(q=>c.in('ct',q.k)).map(q=>({p:q.p,b:q.bb}))};
// The home state with its counties, and the city's county picked out
const gm45=(col,h)=>{const Q=nUsS(),si=nNsi(),nat=NX.st.map((_,i)=>Q.P[i+1]).filter(Boolean).map(d=>kzS(d)),sb=Q.bb[si]||kzB(...nat.map(z=>z.b)),c=xCutY();return{nat,sub:gct45(si),tg:[kzS(c.out,col)],v0:sb,v2:h?c.bb:sb}};
gv46=(o=>function(E,S_){const q=o.apply(this,arguments);if(!q||!NG_)return q;const my=E.k=='my',w=E.c.find(c=>c[0]===E.win),fl=E.b4&&E.b4!=w[2],f=q.f,si=my?nNsi():+E.k.slice(2);if(si<0||!NX.st[si])return q;let s=null;
 if(my)q.f=function(){try{s??=gc45(gw45(),xCutY().out,{in:1})}catch(e){console.error(e);s=''}const h=f.apply(this,arguments);return /<svg class="fss/.test(h)?gx45(h,s):h.replace(/(<img|<svg|<div|<span)[^>]*class="[^"]*fsp/,m=>s+m)};
 q.z=()=>{const at0=n3E(),X=my?gm45({a:fl?nCol(E.b4):null,c:nCol(w[2])},at0&&/^(my|cc)$/.test(at0.k)):null,Q=nUsS(),nat=NX.st.map((_,i)=>Q.P[i+1]).filter(Boolean).map(d=>kzS(d)),all=kzB(...nat.map(z=>z.b)),sb=Q.bb[si]||all,col={a:fl?nCol(E.b4):null,c:nCol(w[2])},at=n3E(),ls=/^(s[lsm]|gv)/.test(at&&at.k||'');
  return{...(my?{...X,v2:/^(my|cc|s[ls]|gv)/.test(at&&at.k||'')?X.v2:all}:{nat,sub:[],tg:[kzS(Q.P[si+1],col)],v0:all,v2:ls?sb:all}),f:fl,c:nCol(w[2]),s:my?nMyC():NX.gv.t,n:my?nCyN():NX.st[si].n,t:`${w[1]}, ${nP(w[2]).a}${fl?' Gain':''}`}};return q})(gv46);
/* ---------- the mayor of your city is always called on television ---------- */
crAdd=(o=>function(E){const T=NT.tv,R=T&&crNew(T),k=E.k!='primary'&&T&&tvIt(E).map(z=>z.k).find(k=>typ(k)=='my'),was=!k||R.seen.has(k),out=o.apply(this,arguments);
 if(k&&!was&&R.seen.has(k)&&!out.has(k)){const p=T.M[k],g=p&&tvG(p);if(g&&g.called&&!(g.av>1)&&mm1(E,k)){out.add(k);fsAdd(fsRace(E,k,p,g))}}return out})(crAdd);
/* ---------- map charts name the place that counted the votes ---------- */
nSheet=(o=>function(E){const Q=o.apply(this,arguments);if(Q&&E&&/^(cc|my|s[lsm]\d|gv\d)/.test(E.k)&&Q.src===(NX.ful||NX.n))Q.src=cvWh(E);return Q})(nSheet);
