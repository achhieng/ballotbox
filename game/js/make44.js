// THE BALLOT BOX: one character creator for both games. In a nation of your own, the groups inside its parties take the place of the caucuses on every page: the caucus cards, the compass and the platform
/* ---------- the parties of this nation, lent to the creator ---------- */
const m4K=i=>'n4f'+i,m4C=(p,i,n)=>{const c=rgb0(nCol(p)),t=n<2?0:(i/(n-1)-.5);return c.map(v=>Math.round(clamp(t<0?v*(1+t*.75):v+(255-v)*t*.75,0,255)))};
function rgb0(h){const m=/^#?([0-9a-f]{6})$/i.exec(String(h).trim());if(m){const v=parseInt(m[1],16);return[v>>16,v>>8&255,v&255]}const q=(String(h).match(/[\d.]+/g)||[120,120,120]).slice(0,3).map(Number);return q}
const m4At=g=>g.t&&IDL[g.t]?[IDL[g.t].x,IDL[g.t].y]:[g.x,g.y];
function m4W(fn){if(!w35On())return fn();const ps=nPs().filter(p=>p!='I'&&w35F(p).length),keep={},ks=[],PS={},cau0=mk.cau;for(const k in CAU){keep[k]=CAU[k];delete CAU[k]}
 for(const z in IDL)PS[z]=[IDL[z].P,IDL[z].S];
 try{for(const z in IDL){IDL[z].P=[];IDL[z].S=[]}
  for(const p of ps){const F=w35F(p),at=F.map(m4At);CAU[p]=F.map((g,i)=>[m4K(i),g.n,g.n,g.x,m4C(p,i,F.length),(IDL[g.t]||{}).d||`${Math.round(g.w/sum(F.map(z=>z.w))*100)}% of the party’s members.`]);
   F.forEach((g,i)=>{const c=g.t&&IDL[g.t]?posFrom(g.t):posFrom(idNear([g.x,g.y],1)[0]);CPOS[p+m4K(i)]=Object.keys(ISS).map(q=>c[q]||0);ks.push(p+m4K(i))});
   for(const z in IDL){const d=at.map((a,i)=>[i,Math.hypot(a[0]-IDL[z].x,(a[1]-IDL[z].y)*.8)]).sort((a,b)=>a[1]-b[1]);if(F.some(g=>g.t==z))IDL[z].P.push([p,m4K(F.findIndex(g=>g.t==z))]);else if(d[0][1]<27)IDL[z].P.push([p,m4K(d[0][0])]);for(const[i,v]of d)if(v<46&&!IDL[z].P.some(q=>q[0]==p&&q[1]==m4K(i)))IDL[z].S.push([p,m4K(i)])}}
  if(mk&&mk.p!='I')mk.cau=m4K(mk.fg||0);return fn()}
 finally{for(const k in CAU)delete CAU[k];Object.assign(CAU,keep);for(const k of ks)delete CPOS[k];for(const z in PS){IDL[z].P=PS[z][0];IDL[z].S=PS[z][1]}mk.cau=cau0}}
/* ---------- the pages ---------- */
W35.cau=()=>mk.p=='I'?`<div class="card"><h2>No Caucus</h2><p>Independents belong to no caucus. Once you win a seat you can sit with either side.</p><div class="row">${btn('Set My Positions','mt',['cmp'],'')}</div></div>`:kxPg.cau('');
W35.adv=()=>{const nm=([k,n])=>k=='lo'?NX.lo.mt:k=='sl'||k=='ss'||k=='cc'?NX[k].mt:n,L=w35St_.filter(([k])=>!/^s[ls]$/.test(k)||NX.sl.on&&(k=='sl'||NX.ss.on)).filter(([k])=>k!='ld'||mk.p!='I'),c=L.find(z=>z[0]==mk.ns)||L[0];return`<div class="card"><h2>Game Setup</h2>${frm(fr('Begin As',`<select data-w4n="1" aria-label="Begin as">${L.map(z=>`<option value="${z[0]}" ${z===c?'selected':''}>${esc(nm(z))}</option>`).join('')}</select>`),fr('Difficulty',sel('m-diff',[[.5,'Very Easy'],[.75,'Easy'],[1,'Normal'],[1.25,'Hard'],[1.5,'Very Hard']],mk.diff)),fr('Savings ($)',`<input id="m-cash" data-m="cash" type="number" min="0" placeholder="Default" value="${mk.cash}">`),fr('Political Capital',`<input id="m-pc" data-m="pc" type="number" min="0" max="150" placeholder="12" value="${mk.pc}">`),fr('Name Recognition',`<input id="m-fame" data-m="fame" type="number" min="0" max="95" placeholder="% of the Nation" value="${mk.fame}">`))}<p class="s">${c[0]=='ld'?`You take over ${esc(nTh(mk.p))}, seat and all.`:c[2]}</p></div>`};
document.addEventListener('change',e=>{const d=e.target.dataset;if(d&&d.w4n&&w35On())A.w35s(e.target.value)});
vMake=(o=>function(){return w35On()?m4W(()=>o.apply(this,arguments)).split('Faction Platform').join('Caucus Platform'):o.apply(this,arguments)})(vMake);
/* ---------- the buttons ---------- */
const m4I=k=>/^n4f\d+$/.test(k)?+k.slice(3):-1;
A.cau=(o=>function(k){const i=m4I(k);if(!w35On()||i<0)return o.apply(this,arguments);mk.fg=i;w35Pos();draw()})(A.cau);
A.cauk=(o=>function(k){const i=m4I(k);if(!w35On()||i<0)return o.apply(this,arguments);mk.fg=i;Snd.fx('tab');draw()})(A.cauk);
A.kxil=(o=>function(k,c){const i=m4I(c);if(!w35On()||i<0)return o.apply(this,arguments);mk.fg=i;mk.il=k;mk.pos=posFrom(k);draw()})(A.kxil);
