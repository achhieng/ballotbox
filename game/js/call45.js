// THE BALLOT BOX, round 45: when a race is called. Nobody is called while behind. A race is over once the lead is bigger than the votes still out. In a place that nearly always votes one way it can also be over sooner: when the polls close in a safe state, or when the first results show too small a swing to change it
/* ---------- the main game ---------- */
// How far ahead a party was in the same place last time. A seat with no earlier result goes by how the place votes
const pr45=(E,key,s,W)=>{const sd=W.p=='D'?1:W.p=='R'?-1:0;if(!sd)return W.inc?8:null;try{if(key=='p')return(2*prevD(E,s)-100)*sd;const z=swK({k:'general',y:E.y},key);if(z&&z.v.D>0&&z.v.R>0)return(z.v.D-z.v.R)*sd;const t=typ(key);if(['h','sh','ss'].includes(t)&&G.lean[key]!=null)return 2*G.lean[key]*sd;return(2*prevD(E,s)-100)*sd}catch(e){return null}};
// The moments new votes arrive in one race
const clW45=(E,key,Z)=>{const Q=new Set;if(Z.cty){for(const f in Z.cty)for(const x_ of ctyDrop(Z.st,f).T)Q.add(x_)}else{const m=E.r[key].mm,k=m&&!m.ls&&E.r[m.ks[0]]?m.ks[0]:key;dropF(Z.st,k,0);const q=FD.k.get('d'+k+fdY());for(const x_ of q?q.T:feedT(Z.st))Q.add(x_)}return[...Q].sort((a,b)=>a-b)};
// For every contest in a race, the moment each winner is settled. The whole count is looked at from the end, so a call is never made while the winner trails or could fall behind again
let CL45=new WeakMap;
function cl45(E,key,s,o){let m=CL45.get(E);if(!m||m.v!==clKy()){m=new Map;m.v=clKy();CL45.set(E,m)}const id=key+'|'+(s||'')+'|'+(E.r[key].rnd||'');if(m.has(id))return m.get(id);let R_=null;m.set(id,R_);
 const Z=o(E,key,T1,s);if(!Z||!Z.g.length)return null;const ts=clW45(E,key,Z),rows=ts.map(t=>o(E,key,t,s)),CL=CLOSEH[Z.st]||20,pr=E.k=='primary',n=ts.length,wd=!!Z.cty,h=(hsh(key+(Z.st||'')+'n')-.5)*7;
 const rem=(q,g)=>pr&&q.g.length>1?q.f>0?g.T*(1-q.f)/q.f:1e12:q.all*(1-q.f),find=(g,c)=>g.l.find(z=>z.id===c.id&&z.n===c.n);
 // when: the first moment from which c stays in front of everyone in "out", and one of the tests is met
 const when=(k,c,out,test)=>{let i=n-1,ok=n;for(;i>=0;i--){const q=rows[i],g=q.g.find(z=>z.k==k);if(!g||!(g.T>0)){if(q.f>0)break;ok=i;continue}if(q.f>=.999){ok=i;continue}const a=find(g,c),b=Math.max(0,...out.map(z=>(find(g,z)||{v:0}).v));if(!a||a.v<=b)break;ok=i}
  // no votes at all: only for a place that is safe
  if(ok==0&&test(null,null,1,0))return CL;for(let j=ok;j<n;j++){const q=rows[j],g=q.g.find(z=>z.k==k);if(q.f>=.999)return Math.max(CL,ts[j]);if(!g||!(g.T>0))continue;const a=find(g,c),b=Math.max(0,...out.map(z=>(find(g,z)||{v:0}).v)),L=a.v-b;if(L>rem(q,g)||test(q,g,1-q.f,L,a))return Math.max(CL,ts[j])}return T1};
 R_=Z.g.map(g=>{const k=g.k;if(g.list)return null;const l=g.l.slice().sort((a,b)=>b.fin-a.fin);
  if(g.ro){const i=rows.findIndex(q=>{const z=q.g.find(z=>z.k==k);if(!z||!(z.T>0))return false;if(q.f>=.97)return true;const v=z.l.map(c=>c.v).sort((a,b)=>b-a),r=rem(q,z);return(v[0]+r)/(z.T+r)<.5&&(v[1]||0)-(v[2]||0)>r});return{k,ro:Math.max(CL,i<0?T1:ts[i])}}
  if(g.av>1){const W=g.l.filter(c=>c.adv),out=g.l.filter(c=>!c.adv),cut=out.length?Math.max(...out.map(c=>c.fin)):-99,Q=((Z.R||{}).stv||{}).q;
   return{k,av:W.map(c=>[c.id,c.n,!out.length?CL:Q?when(k,c,out,(q,z,u,L,a)=>!!q&&a.v>=Q/100*q.all):when(k,c,out,(q,z,u,L)=>!!q&&c.fin-cut+u*h>(pr?18+25*u:14+20*u)&&L/z.T*100>=5+9*u)])}}
  const W=g.called;if(!W)return null;const out=g.l.filter(c=>c!==W),sec=out.length?Math.max(...out.map(c=>c.fin)):-99,fin=W.fin-sec;if(!out.length||fin>=99)return{k,t:CL,id:W.id,n:W.n};
  if(fin<=0)/* won after preferences or a runoff count, not on first votes */return{k,t:Math.max(CL,(i=>i<0?T1:ts[i])(rows.findIndex(q=>q.f>=.999))),id:W.id,n:W.n};
  const M0=pr?null:pr45(E,key,Z.st,W),sf=wd?12:22,rk=(Z.R||{}).rk;
  return{k,id:W.id,n:W.n,t:when(k,W,out,(q,z,u,L)=>{if(rk&&(W.fin<50||q&&z.T&&(find(z,W)||{pct:0}).pct<50))return false;const est=fin+u*h;if(!q)return!['cc','my'].includes(typ(key))&&M0!=null&&Math.min(M0,est)>=sf;/* the lead on screen has to say the same thing */const on=L/z.T*100;return pr?est>18+25*u&&on>=8+10*u:M0!=null&&M0>0&&est>4+14*u&&on>=3+8*u})}});
 m.set(id,R_);return R_}
tally=(o=>function(E,key,t,sO){const q=o(E,key,t,sO);if(!q||t>=T1||!q.g||!q.g.length||!NT||nE()!==E)return q;let C=null;if(t>=(CLOSEH[q.st]||20))try{C=cl45(E,key,sO,o)}catch(e){console.error(e);return q}
 q.g.forEach((g,i)=>{if(g.list)return;const c=C&&C.find(z=>z&&z.k==g.k);if(!c){if(g.av>1||g.ro)for(const z of g.l)delete z.adv;g.called=null;g.ro=false;return}
  if(c.ro!=null){g.called=null;g.ro=t>=c.ro;if(!g.ro)for(const z of g.l)delete z.adv;return}
  if(c.av){for(const z of g.l){const a=c.av.find(a=>a[0]===z.id&&a[1]===z.n);if(a&&t>=a[2])z.adv=1;else delete z.adv}const A_=g.l.filter(z=>z.adv);g.ro=false;g.called=q.R.mm?A_.length>=g.av?g.l.find(z=>z.id===(q.R.win||{}).x)||A_[0]:null:A_.length?A_.slice().sort((a,b)=>b.fin-a.fin)[0]:null;return}
  g.ro=false;g.called=t>=c.t?g.l.find(z=>z.id===c.id&&z.n===c.n)||null:null});return q})(tally);
// The work is done in small pieces in the background as the night opens, so that no closing time stops the clock
let CQ45=0;const clQ45=E=>{const my=++CQ45,L=[...new Set(tvIt(E).map(z=>z.k))].sort((a,b)=>(CLOSEH[(E.r[a.split('|')[0]]||{}).st||a.split('|')[1]||stOf(a)||G.st]||20)-(CLOSEH[(E.r[b.split('|')[0]]||{}).st||b.split('|')[1]||stOf(b)||G.st]||20));let i=0;const f=()=>{if(my!==CQ45||!NT||nE()!==E||V.v!='night')return;const t0=performance.now();while(i<L.length&&performance.now()-t0<9){const[a,s]=L[i++].split('|');try{tally(E,a,T1-.001,s)}catch(e){}}if(i<L.length)setTimeout(f,24)};setTimeout(f,60)};
{const o=AFTER.night;AFTER.night=()=>{o();const E=NT&&NT.live&&V.v=='night'&&nE();if(E&&NT.cq45!==E&&NT.t<T1){NT.cq45=E;clQ45(E)}}}
/* ---------- the ratings before a call ---------- */
// Lean and Likely belong to whoever is in front. When the best estimate and the count disagree, it is too close to call
rcSt=(o=>function(E,q,g){const z=o(E,q,g);if(z&&(z.k=='lean'||z.k=='likely')&&g&&g.l[0]&&z.c&&(z.c.n!==g.l[0].n||g.l[1]&&g.l[0].v<=g.l[1].v))return{k:'close',t:'Too Close to Call'};return z})(rcSt);
/* ---------- your own nation ---------- */
// The same rule in every seat. A lead counts once it is bigger than the votes still out. A party can also be called early in a seat it already holds comfortably, once the first votes show too small a swing to lose it
const tc46=(M_,o,k,f)=>{const m=M_.m??=new WeakMap,z=m.get(o);if(z&&z.k===k)return z.v;const v=f();m.set(o,{k,v});return v};
function cl46(E,r){return tc46(cl46,r,(NX.pcl??'r')+'|'+E.id+'|'+(r.p1?1:0),()=>{const a=n3T0(E,r.u),e=n3En(E,r.u),n=r.w.length,S=26,at=i=>a+(e-a)*i/S+1e-6,fr=i=>i>=S?1:n3F(E,r,at(i));
 if(n!=1){for(let i=0;i<=S;i++)if(fr(i)>=.95)return Math.min(at(i),.984);return e}
 // a first round is over when nobody can still pass half
 if(r.p1){for(let i=1;i<=S;i++){const f=fr(i),v=n3No(E,r.u,r.v||{},f);if(f>=.97||Math.max(...Object.values(v))*f+(1-f)*100<50)return Math.min(at(i),.984)}return e}
 const W=r.w[0][2],F=n3Fin(r),ks=Object.keys(F).filter(k=>F[k]>0);if(ks.length<2)return at(0);
 const lead=i=>{const f=fr(i),d=n3Dv(E,r,n3No(E,r.u,r.v||{},f),f,false);return[f,(d[W]||0)-Math.max(0,...Object.keys(d).filter(k=>k!=W).map(k=>d[k]))]};
 const R_=[];let ok=S;for(let i=S-1;i>=0;i--){const z=lead(i);if(!(z[1]>0))break;R_[i]=z;ok=i}
 const h=r.h||W,fin=(F[W]||0)-Math.max(0,...ks.filter(k=>k!=W).map(k=>F[k]));let M0=null;if(h==W)try{const b=ks.filter(k=>k!=W).sort((x_,y)=>F[y]-F[x_])[0],q=sw0(E,r.u);if(q&&q.v){const s=sw0T(E,r.u,W,b),l=Object.keys(q.v).filter(k=>k!=W).map(k=>q.v[k]);M0=s!=null?2*s-100:(q.v[W]||0)-Math.max(0,...l)}}catch(x_){}
 for(let i=ok;i<S;i++){const[f,L]=R_[i],u=1-f,est=fin+u*(hsh('es'+E.id+r.u)-.5)*7;if(f>=.985||L*f>u*100||M0!=null&&(M0>=24&&est>=20||M0>6&&est>5+16*u&&L>=4+10*u))return Math.min(at(i),.984)}return Math.min(e,.984)})}
// One office for the whole city, state or nation: a mayor, a governor, a president
const lt46=(E,f,v,W,two)=>{const l=Object.keys(v).sort((a,b)=>v[b]-v[a]),L=(v[l[0]]||0)-(v[l[1]]||0);return f>=.985||!two&&l[0]==W&&f>.02&&L*f>(1-f)*100},
sc46=(E,W,two,q,a,b,n)=>{let ok=n;const R_=[];for(let i=n-1;i>=0;i--){const t=a+(b-a)*i/n,[f,v]=q(t);R_[i]=[t,f,v];if(f<.985&&!two&&!E.p1&&n3Top(v)!=W)break;ok=i}for(let i=E.p1||two?0:ok;i<n;i++){const[t,f,v]=R_[i]||[a+(b-a)*i/n,...q(a+(b-a)*i/n)];if(E.p1?f>=.97||f>.1&&Math.max(...Object.values(v))*f+(1-f)*100<50:lt46(E,f,v,W,two))return t}return b};
function on46(E){return tc46(on46,E,(NX.pcl??'r')+'|'+E.id,()=>{const a=E.k=='my'?.12:hsh('sn'+E.id)*.3+.06,fin=Object.fromEntries(E.c.map(c=>[c[2],c[3]])),W=(E.c.find(c=>c[0]===E.win)||[])[2]??E.wp,two=!!(E.r&&E.r.length)||n3Top(fin)!=W;if(E.c.length<2)return a;return sc46(E,W,two,t=>{const f=clamp((t-a)/(.94-a),0,1);return[f,n3No(E,'one',fin,f,12)]},a,.945,60)})}
function prT46(E){return E?tc46(prT46,E,(NX.pcl??'r')+'|'+E.id,()=>{if(!E.c||E.c.length<2)return .3;const W=(E.c.find(c=>c[0]===E.win)||[])[2]??E.wp,fin=Object.fromEntries(E.c.map(c=>[c[2],c[3]])),two=!!(E.r&&E.r.length)||n3Top(fin)!=W;try{return sc46(E,W,two,t=>{const o=n3St(E,t);return[o.f,o.v]},.12,.955,56)}catch(x_){return .93}}):.93}
