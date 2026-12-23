// THE BALLOT BOX: maps that open to the full screen, hover cards that always sit on top, and archive maps for every primary with the same map views as November
/* ---------- hover cards above everything ---------- */
// The card lives in the browser's top layer, so a window or a big map never covers it
let TPN=0;const topOn=el=>{const n=document.querySelectorAll('dialog[open]').length;if(!el.showPopover)return;if(el.popover!='manual')el.popover='manual';const on=el.matches(':popover-open');if(on&&TPN!=n)el.hidePopover();if(!el.matches(':popover-open'))try{el.showPopover()}catch(e){}TPN=n};
tip=(o=>function(h,x,y){if(!h){o(h);if(tipEl&&tipEl.hidePopover&&tipEl.popover&&tipEl.matches(':popover-open'))tipEl.hidePopover();return}if(!tipEl)o(' ',x,y);if(tipEl.isConnected===false)document.body.append(tipEl);tipEl.style.display='block';topOn(tipEl);o(h,x,y)})(tip);
/* ---------- a big map ---------- */
let BIG=null;const bigD=()=>{let d=document.getElementById('mbd');if(!d){d=document.createElement('dialog');d.id='mbd';d.setAttribute('aria-label','Big map');document.body.append(d);d.addEventListener('close',bigOff);d.addEventListener('click',e=>{if(e.target===d)d.close()})}return d};
const bigHost=k=>[...document.querySelectorAll('[data-mk]')].find(h=>h.dataset.mk.split(':')[0]==k&&!h.closest('#mbd'));
function bigTx(h){const w=h&&h.closest('.amp,.elp_,section,.card,.wk,#main,dialog'),t=h&&(h.closest('dialog,.zpp,#main')||document).querySelector('h1');return{t:h&&h.dataset.big||t&&t.textContent.trim()||'Map',seg:[...(h&&h.closest('.amp,.zpw')||document.createElement('i')).querySelectorAll('.amd,.zpa')].map(e=>e.outerHTML).join(''),key:(()=>{const p=h&&h.parentNode,k=p&&(p.querySelector(':scope>.key')||(h.closest('.amp,.zpw')||p).querySelector('.key'));return k?k.outerHTML:''})(),w}}
function bigOn(m){const k=Object.keys(MC).find(q=>MC[q]===m);if(!k)return;if(BIG)return bigD().close();const d=bigD();BIG={k,m};d.innerHTML=`<header><h2></h2><div class="mbs"></div><button type="button" class="q" data-mbx>Close</button></header><div class="mbv"></div><footer></footer>`;d.querySelector('[data-mbx]').onclick=()=>d.close();if(!d.open)d.showModal();m.big=1;bigSync();Snd.fx('tab')}
// Keeps the big map in step when the page behind it is drawn again
function bigSync(){if(!BIG)return;const d=bigD(),h=bigHost(BIG.k);if(!h){d.close();return}const q=bigTx(h);d.querySelector('h2').textContent=q.t;const s=d.querySelector('.mbs'),f=d.querySelector('footer');if(s.innerHTML!=q.seg)s.innerHTML=q.seg;f.innerHTML=q.key;f.hidden=!q.key;const v=d.querySelector('.mbv');if(BIG.m.el.parentNode!==v){v.append(BIG.m.el);BIG.m.size()}bigBt(BIG.m)}
function bigOff(){const b=BIG;BIG=null;tip();if(!b)return;b.m.big=0;bigBt(b.m);const h=bigHost(b.k);if(h){h.append(b.m.el);b.m.size()}else b.m.el.remove()}
const bigBt=m=>{const b=m.el.querySelector('[data-z="3"]');if(b){b.setAttribute('aria-label',m.big?'Close Big Map':'Bigger Map');b.title=m.big?'Close Big Map':'Bigger Map';b.classList.toggle('on',!!m.big)}};
mount=(o=>function(){o();if(BIG)bigSync()})(mount);
document.addEventListener('keydown',e=>{if(e.key=='Escape'&&BIG){e.stopPropagation()}},true);
/* ---------- primary maps with every view ---------- */
AMN.cc='Wards';
const priM=(s,k)=>{const s0=s.replace('~',''),ps=s0.startsWith('p-'),S=ps?s0.slice(2):stOf(s0)||G.st,t=typ(s0);return ps||wide(s0)?['cty','pre',...(ST[S]&&ST[S].h>1?['h']:[]),...(S==G.st&&ST[S].sh&&(SLD[S]||{}).l?['sh']:[]),...(S==G.st&&(SLD[S]||{}).u?['ss']:[])]:t=='my'?['pre','cc']:t=='cc'?['pre']:['pre','cty']};
// Leader, or how strong one candidate was everywhere
const whoC=(C,l,v,w)=>{if(w==null||!l[w])return leadC(C,l,v);const z=Math.max(4,l[w][3]);return mixc(none(),C[l[w][1]]||INDC,clamp(.5+(v[w]-z)/z*1.15,.08,1))};
function priMap2(y,s,l,C,m,kk,w,tag=''){const S=s.startsWith('p-')?s.slice(2):stOf(s)||G.st,wd=s.startsWith('p-')||wide(s),R={c:l.map(c=>[c[0],c[1],kk=='x'?c[2]:l[0][2],c[3],c[4]])},key=s+y+kk+tag;if(!GEO[S])return null;const kx='ap2'+key+(G.mv||0)+(G.wv||0)+l.map(c=>c[3]).join();
 const wait=typeof dlg!='undefined'&&dlg.open?pgWait:f=>{f();return null};
 if(wd&&m=='cty'){if(!shp(S))return wait(()=>shp(S));const q=ctyPri(R,S,key,kk!='x','pr');return spST(S,f=>q[f]?whoC(C,l,q[f],w):none(),{hover:f=>q[f]?leadT(cname(f),SNAME[S],C,l,q[f]):''})}
 if(!preL(S)||!shp(S))return wait(()=>preL(S)&&shp(S));const D=PRE[S];let ids,v;
 if(wd){v=O1(kx,()=>{const q=ctyPri(R,S,key,kk!='x','pr'),o=new Map;for(const f of D.f){if(!q[f])continue;const I=inCty(S,f);if(!I.length)continue;prePri(D,I,R,q[f],key,false,S).forEach((r,n)=>o.set(I[n],r))}return o});ids=landI(S)}
 else{ids=aIds(s,S,D);v=O1(kx,()=>{const o=new Map;prePri(D,ids,R,l.map(c=>c[3]),key,false,S).forEach((r,n)=>o.set(ids[n],r));return o})}
 const p=l[0][2],wt=i=>(kk=='x'?D.d[i]+D.r[i]:p=='D'?D.d[i]:p=='R'?D.r[i]:D.d[i]+D.r[i])+.01;
 const agg=f=>O1(kx+m,()=>{const o={};for(const i of ids){const r=v.get(i),g=f(i);if(!r||!g&&g!==0)continue;const z=o[g]??={t:0,v:l.map(()=>0)},q=wt(i);z.t+=q;r.forEach((x,j)=>z.v[j]+=x*q)}for(const g in o)o[g]=o[g].v.map(x=>x/o[g].t);return o});
 if(wd&&['h','sh','ss'].includes(m)){const a=layAs(S,m),q=agg(i=>a[i]),dn=z=>m=='h'?+String(z).split('-')[1]:z+1,o={hover:z=>{const r=q[dn(z)],n=layN(S,m,dn(z));return r?leadT(n[0],n[1]||SNAME[S],C,l,r):''}},f=z=>q[dn(z)]?whoC(C,l,q[dn(z)],w):none();return m=='h'?spDist(S,f,o):spSD(S,m,f,o)}
 if(!wd&&(m=='cty'||m=='cc')){const W=m=='cc'?wards()||{}:null,g=i=>W?W[i]:D.c[i],q=agg(g);return spPre(S,()=>ids,'ap2'+key+m+(G.mv||0)+(G.wv||0),i=>q[g(i)]?whoC(C,l,q[g(i)],w):none(),{hover:i=>q[g(i)]?leadT(W?wT(W[i]):cname(D.f[D.c[i]]),W?G.city:'In this district',C,l,q[g(i)]):'',noln:1,lw:.01,...(W?{lines:[{p:O1('wed'+G.county+(G.wv||0),()=>edges(D,Uint16Array.from({length:D.n_},(_,i)=>W[i]||0))),w:1.4}]}:{})})}
 return spPre(S,()=>ids,'ap2'+key+(G.mv||0)+(G.wv||0),i=>v.has(i)?whoC(C,l,v.get(i),w):none(),{hover:i=>v.has(i)?leadT(pnm(D,i),cname(D.f[D.c[i]]),C,l,v.get(i)):'',...(wd?{lw:.2,mz:40}:{})})}
const oneCol=(y,s,l,k)=>l.length>1?fldC(y,s,l,k):{[l[0][1]]:solid(l[0][2])};
const segM=(M,m,act)=>M.length>1?`<div class="seg amd" role="group" aria-label="Map view">${M.map(z=>`<button ${x(act,z)} aria-pressed="${z==m}">${z=='ss'&&G.st=='NE'?'Legislature':AMN[z]}</button>`).join('')}</div>`:'';
const segW=(l,w,act)=>l.length>1?`<div class="seg zpa" role="group" aria-label="Color by"><button ${x(act,-1)} aria-pressed="${w==null}">Leader</button>${l.slice(0,5).map((c,i)=>`<button ${x(act,i)} aria-pressed="${w===i}">${esc(nmU(l.map(c=>c[1]))(c[1]))}</button>`).join('')}</div>`:'';
// The map section on a primary page in the archive
function priSec(y,s,k,l,C){const M=priM(s,k),m=M.includes(V.am)?V.am:M[0],w=l.length>1&&V.apw!=null&&l[V.apw]?V.apw:null;return`<section class="amp">${segM(M,m,'amap')}${segW(l,w,'apw')}${mapBox('arch:p2'+y+s+k+m,()=>priMap2(y,s,l,C,m,k,w),'mh sm')}${w==null?priKey(C,l):key([css(mixc(none(),C[l[w][1]]||INDC,.15)),'Weak for '+esc(nmU(l.map(c=>c[1]))(l[w][1]))],[css(C[l[w][1]]||INDC),'Strong for '+esc(nmU(l.map(c=>c[1]))(l[w][1]))])}</section>`}
A.apw=i=>{V.apw=+i<0?null:+i;const t=dlg.scrollTop;showPg();dlg.scrollTop=t};
A.pgs=(o=>function(...a){V.apw=null;o(...a)})(A.pgs);A.astg=(o=>function(k){V.apw=null;o(k)})(A.astg);
pPrim=(o=>function(s,y,k){const h=o(s,y,k),q=priOf(y,s),l=q&&q.kind!='none'?(k=='x'?q.all:(q.by||{})[k])||[]:[];if(!l.length)return h;const sec=priSec(y,s,k,l,oneCol(y,s,l,k)),i=h.indexOf('<section class="amp">');if(i>=0){const j=h.indexOf('</section>',i)+10;return h.slice(0,i)+sec+h.slice(j)}return h.replace('<h2>Results</h2>',sec+'<h2>Results</h2>')})(pPrim);
/* ---------- November maps in every state ---------- */
// County results for far-away Senate and governor races are worked out when the page opens. They are never written to the save
const ctFill=(y,s)=>{const A_=G.arch[y],g=A_&&A_.g[s];if(!g||A_.ct&&A_.ct[s]||!['s','g'].includes(typ(s))||!GEO[stOf(s)])return;const d=g.find(c=>c[2]=='D'),r=g.find(c=>c[2]=='R');if(!d||!r)return;try{const q=ctyShares(stOf(s),100*d[3]/(d[3]+r[3]),s+y),o={};for(const f in q)o[f]=Math.round(q[f]*10)/10;A_.ct??={};Object.defineProperty(A_.ct,s,{value:o,enumerable:false,configurable:true,writable:true})}catch(e){}};
aModes=(o=>function(y,s){ctFill(y,s);const t=typ(s),S=stOf(s)||G.st;if(t=='h'&&S!=G.st)return['pre','cty'];return o(y,s)})(aModes);
aMap=(o=>function(y,s,m){const S=s=='p'?G.st:stOf(s)||G.st;if(!(s=='p'&&(m=='st'||m=='cty'))){if(m=='cty'&&G.arch[y].ct&&G.arch[y].ct[s]){if(!shp(S))return pgWait(()=>shp(S))}else if(!preL(S)||!shp(S))return pgWait(()=>preL(S)&&shp(S))}return o(y,s,m)})(aMap);
