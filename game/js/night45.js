// THE BALLOT BOX, round 45: election night you can point at. Counties, precincts and wards inside the race that is picked, a camera that waits while someone reads the map, and a full screen for every majority
/* ---------- who is reading the map ---------- */
let VW45=0,PD45=null;const vw45=()=>performance.now()-VW45<15000,pd45=e=>!!PD45&&!!e&&e.contains(PD45);
addEventListener('pointerdown',e=>{PD45=e.target},true);for(const n of['pointerup','pointercancel','blur'])addEventListener(n,()=>setTimeout(()=>{PD45=null},30),true);
{const on=()=>V.v=='night'&&NT&&NT.live||V.v=='scn'&&(V.nn||V.pn),f=e=>{const t=e.target;if(!t||!t.closest)return;const c=t.closest('.cmap,.tsd');VW45=c&&on()&&(t.tagName=='CANVAS'||c.classList.contains('tsd'))&&c.closest('.tmp,.nw,.t3')?performance.now():0};addEventListener('pointermove',f,{passive:true});addEventListener('wheel',f,{passive:true});document.documentElement.addEventListener('pointerleave',()=>{VW45=0})}
// The camera does not cut away under the pointer
tvNext=(o=>function(E){const T=NT&&NT.tv;if(T&&T.auto&&vw45()){T.until=Math.max(T.until,performance.now()+2200);return}return o.apply(this,arguments)})(tvNext);
/* ---------- places inside the race that is picked ---------- */
// One race seen the way its own results page sees it: every setting is borrowed for a moment and put back
const in45=(E,k,c,f)=>{const T=NT.tv,s={};for(const q of['key','cty','lay','dz','wd','ix','o','cm'])s[q]=NT[q];Object.assign(NT,{key:k,cty:c.cty||null,lay:'cty',dz:null,wd:c.wd||null,ix:c.ix||null,o:T.M[k],cm:T.md33=='share'?'share':'flip'});try{return f()}finally{c.ix=NT.ix;Object.assign(NT,s)}};
const mv45=(q,M)=>{const p=new Path2D;p.addPath(q.p,M);const P_=[[0,1],[2,3],[0,3],[2,1]].map(([a,b])=>M.transformPoint({x:q.bb[a],y:q.bb[b]})),X=P_.map(z=>z.x),Y=P_.map(z=>z.y);return{p,bb:[Math.min(...X),Math.min(...Y),Math.max(...X),Math.max(...Y)]}};
const cf45=T=>T.cf&&T.cfk===T.key?T.cf:null,CNT45=[[38,43,56],[236,214,150]];
// The layers on top of the big map: counties of the state, precincts of a county, a district or a ward
function sub45(E){const T=NT&&NT.tv,k=T&&T.key,b=T&&T.board;if(!k||!T.M||!T.M[k]||T.shf||!E.r[k.split('|')[0]])return null;const cf=cf45(T),id=[E.y,E.w,E.k,b,k,cf||'',G.mv||0,G.wv||0,NT.pty||'',T.auto?1:0].join();if(T.sb&&T.sb.id==id&&T.sb.ok)return T.sb;const o=T.M[k],S=o.st,L=[],nat=!isSub(b)&&b!='home',t=typ(k);let ok=1;
 const pre=c=>{/* the camera on its own never fetches a state’s precincts */if(T.auto&&!PRE[S])return;const sp=preL(S)&&shp(S)?in45(E,k,c,()=>nMap(E,k)):null;if(!sp){ok=0;return}const D=PRE[S],M=nat?toUS(S):null;L.push({c,sp,w:.22,pf:'q|',sh:sp.shapes.map(q=>({k:'q|'+q.k,q:q.k,...(M?D&&D.g[q.k]&&D.P&&D.P[q.k]===q.p?pU46(S,D,q.k):mv45(q,M):{p:q.p,bb:q.bb})}))})};
 if(o.cty){if(nat){const c={},sp=shp(S)?in45(E,k,c,()=>nMap(E,k)):null;if(!sp)ok=0;L.push({c,sp,w:.7,pf:'c|',ct:1,sh:Object.keys(GEO[S].c).map(f=>{const d=GEO[S].c[f][14];return{k:'c|'+f,q:f,p:p2(d),bb:bbOf(d)}})})}if(cf)pre({cty:cf})}
 else if(t=='my'){if(cf)pre({wd:cf.slice(2)})}else if(b!='home')pre({});
 return T.sb={id,ok,L,o:null}}
const sbCol45=(E,l,q)=>{const T=NT.tv,o=T.M[T.key],nn=l.ct?CNT45[0]:none();if(l.ct){const z=o.cty[q.q];if(T.md33=='count')return mixc(...CNT45,z?z.f:0);if(!z||!z.f)return CNT45[0];return T.md33=='share'?shdS(o,z.v,G1(o)):shd(o,z.v,G1(o))}const c=in45(E,T.key,l.c,()=>l.sp.fill(q.q))||nn;return T.md33=='count'?(z=>c[0]==z[0]&&c[1]==z[1]&&c[2]==z[2]?CNT45[0]:CNT45[1])(none()):c};
const sbHov45=(E,l,q)=>{const T=NT.tv,k=T.key,o=T.M[k];if(l.sp)return in45(E,k,l.c,()=>l.sp.hover(q.q));const z=o.cty[q.q];return vcard(cname(q.q),SNAME[o.st],!z||!z.f?'Waiting':z.f>=.999?'Complete':Math.round(z.f*100)+'% in',z&&z.f?vrow(o,z.v,G1(o)):[])};
const sbFind45=(S,k)=>{for(const l of S?S.L:[]){const q=l.sh.find(q=>q.k===k);if(q)return[l,q]}return null};
tvMap=(o=>function(E){const s=o.apply(this,arguments);if(!s||s.hv45)return s;s.hv45=1;const h=s.hover,c=s.click,T=()=>NT&&NT.tv,is=k=>typeof k=='string'&&/^[cq]\|/.test(k);
 s.over=()=>{const t=T();if(!t)return null;const S=sub45(E);if(!S||!S.L.length)return null;const id=[NT.t,t.md33||'',isDark(),S.L.length].join();if(!S.o||S.oid!==id){S.oid=id;S.o=S.L.flatMap(l=>l.sh.map(q=>({p:q.p,c:sbCol45(E,l,q),w:l.w})))}return S.o};
 s.sub=(x_,y,g)=>{const S=T()&&sub45(E);if(!S)return null;for(let i=S.L.length-1;i>=0;i--)for(const q of S.L[i].sh){const b=q.bb;if(x_>=b[0]&&x_<=b[2]&&y>=b[1]&&y<=b[3]&&g.isPointInPath(q.p,x_,y,'evenodd'))return q.k}return null};
 s.hkp=k=>{const z=is(k)&&T()&&sbFind45(sub45(E),k);return z?z[1].p:null};
 s.hover=k=>{if(!is(k))return h?h(k):'';const z=T()&&sbFind45(sub45(E),k);return z?sbHov45(E,...z):''};
 s.click=k=>{if(is(k)){if(k[0]=='c')A.tvcf(k.slice(2));return}const t=T(),r=t&&t.board=='home'&&t.key;if(r&&t.M[r]&&t.M[r].cty&&t.M[r].cty[k])return A.tvcf(k);if(r&&typ(r)=='my')return A.tvcf('w|'+k);if(c)c(k)};return s})(tvMap);
// The camera goes to the county
tvCam=(o=>function(E){const T=NT.tv,m=MC.tv,cf=cf45(T);if(m&&m.sp&&m.W&&T.key){const S=sub45(E),z=cf&&(sbFind45(S,'c|'+cf)||[0,m.sp.shapes.find(q=>String(q.k)===cf.replace(/^w\|/,''))])[1];if(z){m.select(z.bb,z.p);m.shot(z.bb,.2,70);tvFx('tvzoom');return}if(T.board=='h'){const s=m.sp.shapes.find(q=>q.k===keyOnMap(T.key));if(s){m.select(s.bb,s.p);m.shot(s.bb,.26,46);tvFx('tvzoom');return}}}return o.apply(this,arguments)})(tvCam);
A.tvcf=f=>{const T=NT.tv;if(!T||!T.key)return;T.auto=0;T.cf=f&&f!==cf45(T)?f:null;T.cfk=T.key;T.cur={ty:'pick',k:T.key,b:T.board};T.go=1;if(f&&/^\d/.test(f))preL(fst(f));Snd.fx('tab');draw()};
// The card for the county or the ward
tvCard=(o=>function(E){const T=NT.tv,cf=cf45(T),k=T.key,q=cf&&T.M&&T.M[k];if(!q||T.cur&&T.cur.ty=='multi')return o.apply(this,arguments);const wd=cf.startsWith('w|'),z=wd?wdRes(E,k,q,+cf.slice(2)):q.cty&&q.cty[cf];if(!z)return o.apply(this,arguments);
 const g=tvG(q),l=z.f?vrow(q,z.v,g.k):[],W=z.f>=.999&&l[0]?l[0]:null,n=tvN(k),nm=wd?wT(+cf.slice(2)):cname(cf),whl=wd?G.city:SNAME[q.st],i=q.c.findIndex(c=>c.p=='D'),j=q.c.findIndex(c=>c.p=='R'),dr=!wd&&E.k!='primary'&&z.f&&i>=0&&j>=0&&z.v[i]+z.v[j]>0?100*z.v[i]/(z.v[i]+z.v[j])-cty0(E,cf):null;
 return`<div class="kh"><b>${esc(nm)}</b><small>${evB(esc((wd?'':whl+', ')+(k.includes('|')||k.startsWith('p-')?'President':n[1].split(',')[0])))}</small>${inB(z.f)}</div>${l.length?`<div class="rcb ${W?'win':'lean'} tvb" style="${rcSty(css(ccol(q,l[0])))}"><b>${esc(W?W.n+' Wins '+(wd?'the Ward':'the County').replace('County',/Parish$/.test(nm)?'Parish':/ County$/.test(nm)?'County':'Vote Here'):nm1(l[0].n)+' Leads')}</b>${W?wtk('rgba(255,255,255,.3)',17):''}</div>${h2h(l,{col:c=>css(ccol(q,c)),win:W,nomaj:E.k=='primary'})}${dr!=null&&Math.abs(dr)>.05?`<small class="kf">Shift: <b class="${dr>0?'D':'R'}">${dr>0?'D':'R'}+${Math.abs(dr*2).toFixed(1)}</b> since the last presidential vote.</small>`:''}`:'<p class="kn">No votes from here yet.</p>'}<button class="raw kbk" ${x('tvcf','')}>${ico('l',13)}<span>All of ${esc(whl)}</span></button>`})(tvCard);
/* ---------- a full screen for every majority ---------- */
// It used to wait for the camera, and never came once the camera was off
const big45=q=>{if(!q)return;const i=FSQ.findLastIndex(z=>z.lv=='big');FSQ.splice(i+1,0,q);if(!FS)fsNext()},win45=(E,e)=>{tvTalk(E,e);if(!fsSet().ctl)return;if(e.s3)big45(fs33(E,e.b));else if(e.c270)big45(fs270(E));else if(e.b=='p')big45(fsPres(E,e.p));else if(!fsSafe(E,e.b,e.p))big45(fsCtlW(E,e.b,e.p,e.n))};
tvDetect=(o=>function(E){const r=o.apply(this,arguments),T=NT&&NT.tv;if(!T||!T.q)return r;const live=T.lv45;if(NT.t<T1)T.lv45=1;const W=T.q.filter(e=>e.ty=='win');if(!W.length)return r;T.q=T.q.filter(e=>e.ty!='win');for(const e of W.sort((a,b)=>b.w-a.w))if(live||e.b=='p')try{win45(E,e)}catch(x_){console.error(x_)}return r})(tvDetect);
// Going back in time makes every call new again
tvSync=(o=>function(E){const T=NT.tv;if(T){T.d33=null;T.lv3=NT.t<T1?1:T.lv3;if(T.rd&&NT.t<T1-.01){const M=tvM(E);T.rd.seen=new Set([...T.rd.seen].filter(k=>{const q=M[k];return q&&q.g[0]&&q.g[0].called}));T.rd.L=[]}}return o.apply(this,arguments)})(tvSync);
// The results page shows the same: every chamber, and your own governor, senator and mayor
calls=(o=>function(E,t){const was={...NT.cl};o.apply(this,arguments);if(!NT||!NT.live||NT.tv||E.k!='general'||NT.sil||NT.t>=T1&&!NT.sp)return;const B=NT.fsb??={},F=fsSet();
 for(const k of Object.keys(E.r)){const y=typ(k),own=E.r[k].c.some(c=>c[0]===0);if(k=='p'||was[k]!=null||NT.cl[k]==null||NT.cl[k]=='ro'||!own&&!(['g','s'].includes(y)&&stOf(k)==G.st&&F[y]!='off'||y=='my'))continue;const q=tl(E,k),g=q.g[0];if(g&&g.called&&!(g.av>1))fsAdd({...fsRace(E,k,q,g),must:own?1:0})}
 if(!F.ctl||(B.n||0)%5)return;for(const b of['sh','ss','cc'])if(!B[b]&&Object.keys(E.r).some(k=>typ(k)==b)&&s33On(E,b))try{const S=s33(E,b);if(S.win){B[b]=S.win;if((B.n||0)>5&&ctlIn(E,b))big45(fs33(E,b))}}catch(x_){console.error(x_)}})(calls);
/* ---------- the card under the pointer keeps counting ---------- */
tvPaint=(o=>function(E){const r=o.apply(this,arguments);if(NT&&NT.tv&&V.v=='night'&&MC.tv&&MC.tv.rehov)MC.tv.rehov();return r})(tvPaint);
nPaint=(o=>function(){if(pd45($('#nl')))return;const r=o.apply(this,arguments);if(MC.night&&MC.night.rehov)MC.night.rehov();return r})(nPaint);
