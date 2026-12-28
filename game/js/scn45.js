// THE BALLOT BOX, round 45: election night in your own nation. Counties and precincts under the pointer, how much is counted beside every name, and a full screen for every winner, on television and on the results page
/* ---------- what belongs to both screens ---------- */
const fsT46=()=>V.nn&&(V.nn.tv||V.nn.tw);
n3Fn=(o=>function(){const T=fsT46();/* calls wait while someone reads the map. A majority does not */if(T&&!T.fo&&T.fq.length&&T.fq[0].k4&&!T.fq[0].me&&vw45()){const b=T.fq.findIndex(q=>!q.k4);if(b>0)T.fq.unshift(T.fq.splice(b,1)[0]);else{if(T.fq.length>6)T.fq=T.fq.slice(-6);clearTimeout(T.fw);T.fw=setTimeout(()=>n3Fn(),900);return}}return o.apply(this,arguments)})(n3Fn);
n3Nx=(o=>function(){const T=V.nn.tv;if(T.auto&&vw45()){T.until=Math.max(T.until,performance.now()+2200);return}return o.apply(this,arguments)})(n3Nx);
p4Nx=(o=>function(){const T=V.pn.tv;if(T.auto&&vw45()){T.until=Math.max(T.until,performance.now()+2200);return}return o.apply(this,arguments)})(p4Nx);
ffAuto=(o=>function(D){const T=ffT();if(T&&!T.ff&&vw45()){T.ffn=Math.max(T.ffn||0,performance.now()+5000);return}return o.apply(this,arguments)})(ffAuto);
/* ---------- the banner under the name ---------- */
// The same as in the main game: who wins, who leads, or that it is too close
const ban46=(E,q,bd)=>{const b=(t,c,g)=>c?`<div class="rcb win tvb" style="--c:${css(c)};--ct:${css(onCol(c))}"><b>${esc(t)}</b>${wtk('rgba(255,255,255,.3)',17)}${g?`<span class="tvf">${g}</span>`:''}</div>`:`<div class="rcb tvb early"><b>${esc(t)}</b></div>`,l=Object.keys(q.v||{}).sort((a,b)=>q.v[b]-q.v[a]);
 if(q.n>1)return q.ok?b(`${q.n} Members Elected`,solid(q.l[0])):b(q.f<.06?'Too Early to Call':`${q.n} Seats, Still Counting`);if(q.st)return b(q.f<.06?'Too Early to Call':n3Mg(q)<2?'Level':E.k=='pr'?`${(E.c.find(c=>c[2]==l[0])||['',nP(l[0]).a])[1]} ${q.ok?'Wins':'Leads'}`:`${nP(l[0]).a} ${q.ok?'First':'Ahead'}`,q.ok?solid(l[0]):null);
 if(q.ok)return b(`${q.r.w[0][1]} Wins`,solid(q.r.w[0][2]),n3Gn(q)?'Gain':'');if(q.r2)return b('Second Round on '+n42D(E.e0||E));if(q.f<.06)return b('Too Early to Call');return b(tcLe(E,q.r,q)||(n3Mg(q)<3?'Too Close to Call':n3Cn(E,q.r,l[0])+' Leads'))};
/* ---------- places inside the seat or the state that is picked ---------- */
const in46=(c,f)=>{const N=V.nn,s={u:N.u,lv:N.lv,e7:N.e7,ml:N.ml};Object.assign(N,{u:c.u??null,lv:c.lv,ml:N.ml=='share'?'share':'lead'});try{return f()}finally{Object.assign(N,s)}};
// A district opens on its precincts and a state on its counties. A county opens on its precincts
function sub46(){const N=V.nn,T=N&&N.tv,E=N&&n3E();if(!T||!E||T.key==null||!NG_||T.auto)return null;const un=E.k!='pr'&&nChE(E.k,E).U[0].st>=0,cf=un?null:cf45(T),id=[NX.id,E.id,T.key,cf||'',N.ml=='share'?1:0,NG_.key,isDark()].join();if(T.sb&&T.sb.id==id)return T.sb;const L=[];
 const add=(c,w,pf,keep)=>{const sp=in46(c,()=>g7Map());if(!sp)return;L.push({c,sp,w,pf,sh:sp.shapes.filter(q=>!keep||keep(q.k)).map(q=>({k:pf+q.k,q:q.k,p:q.p,bb:q.bb}))})};
 if(un)add({u:T.key,lv:'pc'},.22,'q|');else{const c=xCutS(T.key);add({lv:'ct'},.6,'c|',k=>c.in('ct',k));if(cf){const i=NG_.f.indexOf(cf);add({lv:'pc'},.22,'q|',k=>NG_.c[k]==i)}}
 return T.sb={id,L}}
const sbN46=(l,f)=>in46(l.c,f);
function hv46(s){if(!s||s.hv46)return s;s.hv46=1;const h=s.hover,c=s.click,T=()=>V.nn&&V.nn.tv,is=k=>typeof k=='string'&&/^[cq]\|/.test(k),fd=k=>{const S=T()&&sub46();return S&&sbFind45(S,k)};
 s.over=()=>{const S=T()&&sub46();if(!S||!S.L.length)return null;const id=V.nn.t+'|'+isDark();if(!S.o||S.oid!==id){S.oid=id;S.o=S.L.flatMap(l=>sbN46(l,()=>l.sh.map(q=>({p:q.p,c:l.sp.fill(q.q)||none(),w:l.w}))))}return S.o};
 s.sub=(x_,y,g)=>{const S=T()&&sub46();if(!S)return null;for(let i=S.L.length-1;i>=0;i--)for(const q of S.L[i].sh){const b=q.bb;if(b&&x_>=b[0]&&x_<=b[2]&&y>=b[1]&&y<=b[3]&&g.isPointInPath(q.p,x_,y,'evenodd'))return q.k}return null};
 s.hkp=k=>{const z=is(k)&&fd(k);return z?z[1].p:null};s.hover=k=>{if(!is(k))return h?h(k):'';const z=fd(k);return z?sbN46(z[0],()=>z[0].sp.hover(z[1].q)):''};
 s.click=k=>{if(is(k)){if(k[0]=='c')A.n3cf(k.slice(2));return}if(c)c(k)};return s}
A.n3cf=f=>{const T=V.nn&&V.nn.tv;if(!T||T.key==null)return;T.auto=0;T.cf=f&&f!==cf45(T)?f:null;T.cfk=T.key;T.go=1;Snd.fx('tab');n3Pt()};
A.n3ba=()=>{const T=V.nn&&V.nn.tv;if(!T)return;T.key=null;T.cf=null;T.go=1;n3Pt()};
n3Cm=(o=>function(){const T=V.nn.tv,m=n3Mp(),cf=cf45(T);if(m&&m.sp&&m.W&&T.key!=null&&cf){const z=sbFind45(sub46(),'c|'+cf);if(z){m.select(z[1].bb,z[1].p);m.shot(z[1].bb,.2,60);tvFx('tvzoom');return}}return o.apply(this,arguments)})(n3Cm);
// Under the card: the way back
n3Cd=(o=>function(E,S){const T=V.nn.tv,h=o.apply(this,arguments);if(!h||!E||T.key==null||T.auto)return h;const cf=cf45(T),bk=(a,t)=>`<button class="raw kbk" ${a}>${ico('l',13)}<span>${esc(t)}</span></button>`;
 if(cf){const z=sbFind45(sub46(),'c|'+cf);if(z)return`<div class="kv46">${sbN46(z[0],()=>z[0].sp.hover(z[1].q))}</div>${bk(x('n3cf',''),'All of '+NX.st[T.key].n)}`}
 return h+bk(x('n3ba'),'All of '+cvWh(E))})(n3Cd);
/* ---------- one office: a governor or a mayor ---------- */
// The mayor, and the county that votes for the office
const nMyC=()=>{let c='';try{c=xpNm('lo','ct',NX.W.cty.f)[0]}catch(e){}return NX.my.t+(c&&c!=nCyN()?', '+c:'')};
function gv46(E,o){const w=E.c.find(c=>c[0]===E.win);if(!w)return null;const F=E.r&&E.r.length?Object.fromEntries(E.r[E.r.length-1].map(z=>[z[0],z[1]])):null,v=c=>F&&F[c[2]]!=null?F[c[2]]:o.v[c[2]]||0,r=E.c.filter(c=>c!==w).sort((a,b)=>v(b)-v(a))[0],my=E.k=='my',i=my?-1:+E.k.slice(2),pl=my?nCyN():NX.st[i].n,of=my?nMyC():NX.gv.t,fl=E.b4&&E.b4!=w[2],inc=(()=>{const p=NX.W.el.filter(e=>e.k==E.k&&!e.sp&&e.w<(E.e0||E).w).pop();return!!p&&p.win===w[0]})(),m=w[1].split(' '),last=m.slice(1).join(' ')||m[0],d=v(w)-(r?v(r):0),P_=my?null:nUsS().P[i+1],b=P_?bbOf(P_):null;
 return kyF({k4:1,me:mine38(E),c:fsC4(w[2]),cls:'rac n4r '+(nLr(w[2])>=8?'r':'l'),ms:6200,fx:fl?'tvflip':'tvcall',f:()=>`${fsBg()}${b?`<svg class="fss fdst" viewBox="${b[0]} ${b[1]} ${b[2]-b[0]} ${b[3]-b[1]}" aria-hidden="true"><path class="on" d="${P_}" vector-effect="non-scaling-stroke"/></svg>`:''}${cuP24(n3Fc(w[0],w[1],w[2]),'fsp')}<div class="fsw"><h2 class="sn24"><span>${esc(pl)}</span></h2><p class="fso">${esc(of)}${fl?'<b>Gain</b>':''}</p><h2 class="nm ${last.length>11?'lg':''}">${m.length>1?`<i>${esc(m[0])}</i>`:''}${esc(last)}</h2><div class="fsg">${n3Nm(w[2])}<span>${inc?'Re-⁠Elected':'Projected Winner'}</span></div><div class="fsm"><div><em class="num">${v(w).toFixed(1)}%</em><small>${mk44('e',18,{cl:'sm',go:1,w:1150,c:fsC4(w[2])})}${esc(nm1(w[1])||w[1])}</small></div>${r?`<div><em class="num s2">${v(r).toFixed(1)}%</em><small>${mk44('d',18,{cl:'sm',go:1,w:1500})}${esc(nm1(r[1])||r[1])}</small></div><div class="fsd"><em class="num">+${d.toFixed(d<.1?2:1)}</em><small>${F?eDr(E)=='ro'?'Second Round Margin':'Two-Candidate Margin':'Margin'}</small></div>`:''}</div></div>${n3Ft(E)}`},'Projection',pl,of)}
/* ---------- every winner, whichever screen is on ---------- */
// Television already shows the chambers on its menu. This adds the offices, and the whole set on the results page
function wn46(){const N=V.nn;if(!N||V.v!='scn')return;const tv=!!N.tv,t=N.t,S=N.w46??={s:new Set},jp=S.t==null||t<S.t-1e-6||t-S.t>.09;S.t=t;if(t>=1&&!jp&&S.end)return;if(t>=1)S.end=1;else S.end=0;if(!tv)N.tw??={fs:1,fq:[],fo:0};const C=n4S(),si=nNsi(),nw=(id,ok,mk)=>{if(!ok){S.s.delete(id);return}if(S.s.has(id))return;S.s.add(id);if(!jp)try{n3Fs(mk())}catch(e){console.error(e)}};
 for(const id of new Set([...N.ids,...(N.all||[])])){if(id=='st')continue;const E=n42F(id);if(!E||E.sp)continue;const k=E.k;
  if(/^(gv|my)/.test(k)&&E.c){const own=k=='my'||k=='gv'+si||mine38(E),fl=E.b4&&E.b4!=(E.c.find(c=>c[0]===E.win)||[])[2];if(!own&&!(tv&&(C.s=='all'||fl&&C.s!='off')))continue;if(!E.p1)nw(id+'o',t>=on46(E),()=>gv46(E,n3St(E,t)))}
  else if(!tv&&k=='pr'){if(!E.p1)nw(id+'p',t>=prT46(E),()=>n3FP(E,n3St(E,t)))}
  else if(!tv&&E.u&&!E.c){if(/^s[ls]\d/.test(k)&&+k.slice(2)!=si)continue;S.n=(S.n||0)+1;const o=n3St(E,t);if(!o.sm)nw(id+'m',!!n3Win(o)||t>=.985&&o.c>=o.tot,()=>n3FM(E,o));for(const q of E.u)if(q.w.length==1&&mine38(E,q.u)){const z=o.R.get(q.u);nw(id+'u'+q.u,!!(z&&z.ok),()=>{const f=n4Rc(E,o,q.u);return f&&{...f,me:1}})}}}}
nNPaint=(o=>function(){const r=o.apply(this,arguments);try{wn46()}catch(e){console.error(e)}const m=V.nn&&(V.nn.tv?MC.nntv:MC.nnight);if(m&&m.rehov)m.rehov();return r})(nNPaint);
for(const k of['nnsk','n3tv','nnj'])if(A[k])A[k]=(o=>function(){const N=V.nn;if(N&&N.tw&&!N.tv){N.tw.fq=[];n3Fe()}return o.apply(this,arguments)})(A[k]);
p4Pt=(o=>function(){const r=o.apply(this,arguments),m=MC.pmtv;if(m&&m.rehov&&V.pn&&V.pn.tv)m.rehov();return r})(p4Pt);
