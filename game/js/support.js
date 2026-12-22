// THE BALLOT BOX: a rough guide to who leads where in your race, and where your support is growing. No DOM access.
const supC=r=>r.stage=='general'||jungle(r.s)?r.c.filter(c=>!c.out):r.c.filter(c=>!c.out&&c.p==me().p);
// Overall standing: recent polls, newest weighted most, or the model when nobody has polled yet
function supN(r){const cs=supC(r),l=(r.log||[]).slice(-6),o={};let T=0;if(l.length){const w1=l[l.length-1].w;for(const c of cs){let a=0,t=0;for(const p of l)if(p.s[c.id]!=null){const k=Math.exp(-(w1-p.w)/4);a+=p.s[c.id]*k;t+=k}o[c.id]=t?a/t:0}}if(!l.length||!sum(Object.values(o))){const s=shares(r);r.c.forEach((c,i)=>{if(cs.includes(c))o[c.id]=s[i]})}for(const c of cs){o[c.id]=Math.max(.3,o[c.id]||0);T+=o[c.id]}for(const k in o)o[k]=o[k]/T*100;return o}
const supP=r=>typ(r.s)=='p'?Object.fromEntries(Object.keys(EVS).filter(s=>ST[s]).map(s=>[s,EVS[s]])):scope(r.s);
const supMeta=r=>{const k=[r.id,r.stage,G.w,(r.log||[]).length,r.c.filter(c=>!c.out).length,JSON.stringify((mine(r)||{}).co||0).length].join();if(supMeta.k==k&&supMeta.g===G)return supMeta.v;const cs=supC(r),N=supN(r),W=supP(r),p=typ(r.s)=='p',T=sum(Object.values(W))||1,c0=mine(r)||{},L=f=>p?LEAN[f]||0:placeL(f),Lb=sum(Object.keys(W).map(f=>W[f]*L(f)))/T,co=p?c0.st||{}:c0.co||{},cb=sum(Object.keys(W).map(f=>W[f]*(co[f]||0)))/T,D=cs.filter(c=>c.p=='D'),R_=cs.filter(c=>c.p=='R'),two=(r.stage=='general'||jungle(r.s))&&D.length&&R_.length;let pq=null;if(!two&&!p&&!zonesOf(r.s)&&['g','s','h','tr','sos','ag','sh','ss'].includes(typ(r.s))){const S=stOf(r.s)||G.st;pq=ctyPri({c:cs.map(c=>[c.id,(P(c.id)||{n:'x'}).n,c.p,N[c.id]]),co:c0.co?[1,c0.co]:null},S,r.s+r.y,false,'pr')}
 supMeta.k=k;supMeta.g=G;return supMeta.v={cs,N,W,L,Lb,co,cb,D,R_,two,pq,p,m:{}}};
// Estimated shares for every candidate in one place, in the order of supC
function supAt(r,f){const q=supMeta(r);if(q.m[f])return q.m[f];const{cs,N,co,cb,two,pq,p}=q,me_=c=>c.id===0?((co[f]||0)-cb):0;let v;
 if(p&&r.stage!='general'){const y=r.con&&r.con[f]&&r.con[f][me().p];if(y){v=cs.map(c=>(y.find(z=>String(z[0])==String(c.id))||[0,0])[1]||.1)}}
 if(!v&&two){const dn=sum(q.D.map(c=>N[c.id])),rn=sum(q.R_.map(c=>N[c.id])),m=100-dn-rn,sg=(c=>c?c.p=='D'?1:c.p=='R'?-1:0:0)(cs.find(c=>c.id===0)),pl=p&&r.poll&&r.poll.st?r.poll.st[f]:null;let d=pl!=null?pl:100*dn/(dn+rn)+(q.L(f)-q.Lb);d=clamp(d+sg*me_({id:0})*(p?.25:.72)+hg('sup'+r.id+f)*1.1,2,98);
  const w=cs.map(c=>c.p=='D'?N[c.id]/dn*d*(100-m)/100*(q.D.length>1?Math.exp(hg('sa'+c.id+f)*.25+me_(c)*.08):1):c.p=='R'?N[c.id]/rn*(100-d)*(100-m)/100*(q.R_.length>1?Math.exp(hg('sa'+c.id+f)*.25+me_(c)*.08):1):N[c.id]*Math.exp(hg('sa'+c.id+f)*.2+me_(c)*.1));v=w}
 if(!v&&pq&&pq[f])v=pq[f].slice();
 if(!v){const z=(q.L(f)-q.Lb)/14,av=sum(cs.map(c=>(P(c.id)||{ideo:0}).ideo))/cs.length;v=cs.map(c=>{const i=P(c.id)||{ideo:0};return N[c.id]*Math.exp(clamp((av-i.ideo)/26,-1.2,1.2)*clamp(z,-1.5,1.5)*.3+hg('sa'+c.id+f)*.3+me_(c)*.1+(p&&i.st==f?.75:0))})}
 const T=sum(v)||1;return q.m[f]=v.map(x=>x/T*100)}
const supMe=(r,f)=>{const i=supMeta(r).cs.findIndex(c=>c.id===0);return i<0?0:supAt(r,f)[i]};
// One reading a week, so the map can show what changed over the last month
function supWeek(){for(const r of Object.values(G.races))if(r.sup&&(r.stage=='done'||!mine(r)||mine(r).out))delete r.sup;const r=myRace(),c=r&&mine(r);if(!c||c.out)return;if(r.supS!=r.stage){r.supS=r.stage;r.sup=[]}const o={};for(const f in supP(r))o[f]=Math.round(supMe(r,f)*10)/10;(r.sup??=[]).push([G.w,o]);if(r.sup.length>9)r.sup.shift()}
const supOld=r=>{const l=r.sup||[];return l.find(q=>G.w-q[0]<=5)||l[0]||null},supD=(r,f)=>{const q=supOld(r);return q&&q[1][f]!=null&&G.w-q[0]>0?supMe(r,f)-q[1][f]:0};
WEEKLY.push(supWeek);
