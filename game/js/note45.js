// THE BALLOT BOX, round 45: notices in your own nation. Big stories, the state-by-state primaries for President, and the results of other states, on the same cards as in the main game
const nt45Ok=()=>!!(NX&&NX.W&&NX.W.w!=null&&V.v=='scn'&&V.pg&&V.pg!='who'&&!V.bl&&!V.mk&&!V.home&&!V.nn&&!V.pn&&!dlg.open&&!ADV&&!NX.W.night&&!NX.W.pmn),
nt45Pu=(h,first)=>{first?POPQ.unshift(h):POPQ.push(h);popNext()},
// The headline of a story, with its picture
nt45St=(a,act)=>{const g=(a.g||[])[0],im=g&&g.k!='rmap'?(()=>{try{return bPic({...g,v:a.id%3})}catch(e){return''}})():'';return`<div class="prh"><b class="tet">The Elected Times</b><button class="raw" data-a="prx" data-x="[]" aria-label="Close">✕</button></div><button class="raw bpp ${im?'im45':''}" ${x(act,a.id)}>${im?`<span class="bim">${im}</span>`:''}<span class="bt45"><b>${esc(a.h)}</b><u>Read the Story</u></span></button>`};
A.n45o=id=>{if(dlg.open)shut();document.querySelectorAll('.prc').forEach(c=>c.querySelector('.bpp')&&c.querySelector('button').click());Snd.fx('paper');V.art=id;V.artb=null;A.npg('b:nation:news');V.art=id;draw();const m=document.querySelector('.nma')||$('#main');if(m)m.scrollTop=0};
// Big stories: the two most important ones since the last look
function nt45Ar(){if(!bgHv()||SET.bbn===0||V.pg=='b:nation:news')return;let L=[];bgDo(g=>{const F=(g.bbn||[]).filter(a=>a.im>=3&&!a.sn);if(!F.length)return;L=F.filter(a=>a.w>=g.w-3).sort((a,b)=>b.im-a.im||b.id-a.id).slice(0,2).map(a=>nt45St(a,'n45o'));for(const a of F)a.sn=1});for(const h of L)nt45Pu(h)}
/* ---------- the primaries in every state ---------- */
const nt45Vt=(k,u,p)=>{try{return p4Vt(k,u,p)}catch(e){return 0}};
function nt45Pm(q){const y=q.y,ps=NX.pt.map(p=>p.k),mx=NX.st.map((_,i)=>[i,NX.W.mix[i].v]).sort((a,b)=>b[1]-a[1]).map(z=>z[0]);
 if(q.ks.includes('pr')){const P_=ps.map(p=>[p,pmSt(p,y)]).filter(z=>z[1]&&z[1].R.c.length);for(const i of mx.slice(0,10)){const rows=[];for(const[p,S]of P_){const v=S.V_[i].v,j=v.indexOf(Math.max(...v)),c=S.R.c[j];if(!c||S.R.c.length<2&&P_.some(z=>z[1].R.c.length>1))continue;rows.push({p,n:c[0],pc:v[j],v:Math.round(nt45Vt('pr',i,p)*v[j]/100),d:S.V_[i].q[j]})}if(rows.length)POPQ.push(popC_(`${esc(NX.st[i].n)} Primary`,rows.slice(0,4)))}
  for(const[p,S]of P_){const j=S.del.indexOf(Math.max(...S.del));if(S.R.c.length>1)POPQ.push(popC_('Primary Decided',[{p,n:S.R.c[0][0],w:`Wins the ${esc(nP(p).a)} Nomination`,t:`${nf(S.del[j])} of ${nf(Math.floor(S.tot/2)+1)} delegates needed`}]))}}
 if(q.ks.includes('gv')){const si=nNsi();for(const i of mx.filter(i=>i!=si&&pmUs('gv',y).includes(i)).slice(0,6)){const rows=[];for(const p of ps){const R=pmR('gv',i,p,y);if(R.c.length>R.m){const c=R.c[0];rows.push({p,n:c[0],pc:c[1],v:Math.round(nt45Vt('gv',i,p)*c[1]/100)})}}if(rows.length)POPQ.push(popC_(`${esc(NX.st[i].n)} ${esc(NX.gv.t)} Primary`,rows.slice(0,4)))}}
 popNext()}
/* ---------- results from the rest of the nation ---------- */
function nt45Rs(L){const si=nNsi(),by={};for(const E of L){if(E.sp&&E.u&&!/^s[ls]/.test(E.k)){const C=nChE(E.k,E);for(const r of E.u.slice(0,3)){const w=r.w[0];if(!w||mine38(E,r.u))continue;const F=n3Fin(r);POPQ.push(popC_(`${esc(C.nm[r.u])} Special Election`,[{p:w[2],n:w[1],w:r.h&&r.h!=w[2]?`gains the seat from ${esc(nP(r.h).a)}`:'wins',pc:F[w[2]]||0,v:Math.round((a7Vt(E,r.u)||0)*(r.v[w[2]]||0)/100),t:esc(nCNm(E.k))}]))}continue}
  const m=/^(gv|sl|ss)(\d+)$/.exec(E.k);if(!m||+m[2]==si||E.sp)continue;(by[m[2]]??={})[m[1]]=E}
 for(const i of Object.keys(by).sort((a,b)=>NX.W.mix[b].v-NX.W.mix[a].v).slice(0,8)){const z=by[i],rows=[];if(z.gv&&z.gv.c){const E=z.gv,c=E.c.find(c=>c[0]===E.win),F=E.r&&E.r.length?Object.fromEntries(E.r[E.r.length-1].map(q=>[q[0],q[1]])):null;if(c)rows.push({p:c[2],n:c[1],w:`wins ${esc(NX.gv.t)}`,pc:F&&F[c[2]]!=null?F[c[2]]:c[3],t:E.b4&&E.b4!=c[2]?`Gain from ${esc(nP(E.b4).a)}`:''})}for(const k of['sl','ss']){const E=z[k];if(!E||!E.s)continue;const T=sum(Object.values(E.s)),a=Object.keys(E.s).sort((p,q)=>E.s[q]-E.s[p])[0],mj=Math.floor(T/2)+1;if(a)rows.push({p:a,n:n3Lg(a),w:E.s[a]>=mj?`${n3V(a,'wins','win')} a majority`:`${n3V(a,'finishes','finish')} first`,t:`${E.s[a]} of ${T} seats, ${esc(nCfg(E.k).n)}`})}if(rows.length)POPQ.push(popC_(`${esc(NX.st[i].n)} Election`,rows))}popNext()}
/* ---------- when they come ---------- */
draw=(o=>function(){const r=o.apply(this,arguments);if(!nt45Ok())return r;const W=NX.W;try{if(W.n45==null)W.n45=W.w;else if(W.w<W.n45)W.n45=W.w;
 if(W.pm45){const q=W.pm45;W.pm45=null;if(W.w-q.w<=2)nt45Pm(q)}
 if(W.w>=W.n45&&W.el.length){const id=W.e45||0,L=W.el.filter(e=>e.id>id&&e.w>=W.n45-1&&W.w-e.w<=2);const mx=Math.max(id,...W.el.slice(-60).map(e=>+e.id||0));if(W.e45==null)W.e45=mx;else if(mx>id){W.e45=mx;if(L.length)nt45Rs(L)}}W.n45=W.w;nt45Ar()}catch(e){console.error(e)}return r})(draw);
// The primaries stay in mind once their night is over or has been passed over
for(const k of['g8x','pmsk'])A[k]=(o=>function(){const N=V.pn,n=NX.W.pmn;if(N&&n&&NX.W){const seen=N.k=='pr'&&N.t>=1;NX.W.pm45={y:n.y,w:NX.W.w,ks:n.ks.filter(z=>z!='pr'||!seen)}}return o.apply(this,arguments)})(A[k]);
g8Dn=(o=>function(n){NX.W.pm45={y:n.y,w:NX.W.w,ks:n.ks.slice()};return o.apply(this,arguments)})(g8Dn);
// The main game shows the picture of the story too
/* ---------- limits on local rates in a nation of your own ---------- */
bgNew=(o=>function(){const a=NX.W.g0;if(a)try{lmFix(a)}catch(e){}LMN45++;let g;try{g=o.apply(this,arguments)}finally{LMN45--}if(g&&typeof g=='object')g.lm45=1;const b=bgG();if(b)b.lm45=1;return g})(bgNew);
bgOn=(o=>function(){const r=o.apply(this,arguments);if(bgIs()&&!G.lm45&&!LMN45&&!bgMk.on)try{lmFix()}catch(e){console.error(e)}return r})(bgOn);
