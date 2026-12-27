// THE BALLOT BOX: name recognition. Every ad, visit and event makes a candidate better known, and the better known a candidate is, the more each of them is worth
/* ---------- how far the work reaches ---------- */
// 1 at half the voters. A stranger gets about two thirds of the good out of a rally, a household name a third more
const nrX=c=>c&&c.nr!=null?clamp(.64+c.nr/140,.64,1.35):1,
nrZ=c=>[c.mom,c.org,c.bl?c.bl.slice():null],
nrUp=(c,z,x)=>{if(!c||x==1)return;if(c.mom>z[0])c.mom=z[0]+(c.mom-z[0])*x;if(c.org>z[1])c.org=z[1]+(c.org-z[1])*(1+(x-1)*.6);if(z[2])c.bl=c.bl.map((v,i)=>v>z[2][i]?z[2][i]+(v-z[2][i])*x:v)},
NRG={town:1.2,speech:.9,vol:.7,rally:1.2,calls:.25,dinner:.35};
for(const k of['doors','rally','town','ads','speech','vol','calls','dinner'])if(ACT[k])ACT[k].fx=(o=>function(c,m,...a){if(!c||c.nr==null)return o.call(this,c,m,...a);const x=nrX(c),z=nrZ(c),r=o.call(this,c,m,...a);nrUp(c,z,x);if(NRG[k])c.nr+=NRG[k]*Math.max(0,m)*Math.max(.12,1-c.nr/105);return r})(ACT[k].fx);
// Every kind of ad puts the name in front of people, whatever else it says
adRun=(o=>function(a,sp){const c=mine(myRace()),x=nrX(c),z=nrZ(c),n=c.nr,r=o.apply(this,arguments),K=OFF[typ(myRace().s)].K;nrUp(c,z,x);c.nr+=Math.max(0,100-c.nr)/100*2.4*Math.min(7,Math.pow(sp/(3*K),.7));trim(c);a.nr=(a.nr||0)+Math.max(0,c.nr-n)*.5;return r})(adRun);
// Rivals live by the same rule
aiRace=(o=>function(r){const L=r&&r.c?r.c.filter(c=>c.id!==0&&!c.out&&c.vb==null).map(c=>[c,c.mom]):[],q=o.apply(this,arguments);for(const[c,m]of L){const b=m>0?m*.94:m*.94,d=c.mom-b;if(d>0&&!c.out){c.mom=b+d*nrX(c);trim(c)}}return q})(aiRace);
/* ---------- what it does to the vote in your own nation ---------- */
// The first steps count as before. A campaign far ahead of the rest in recognition, momentum and people on the ground now moves many more voters
cmEdg=function(r){const S_=cmPn(r),g=r.c.filter(c=>S_.has(c)),w=g.map(c=>r.bs[c.p]||.01),U=g.map(c=>cmU(c,r)+Math.max(0,(c.nr||0)-50)*.008),T=sum(w)||1,m=sum(U.map((x_,i)=>x_*w[i]))/T,o={};g.forEach((c,i)=>{const d=U[i]-m;o[c.p]=clamp(d*.175+(d>1.2?.07*Math.pow(d-1.2,1.6):0),-.6,1.35)});return o};
const nrTx=c=>{const x=nrX(c);return`${Math.round(c.nr)}% of voters know the name, so every ad, rally and visit is worth ${Math.round(x*100)}% of the usual`};
// Why a race cannot be entered any more, for the button itself
const rnWhy=r=>{try{return r&&typeof pmWhy=='function'?pmWhy(r)||'':''}catch(e){return''}};
