// THE BALLOT BOX: ward names made of places, wards known by name alone, and what the screens say about a map that has not taken effect yet
/* ---------- names for wards ---------- */
const WD8=['East','Northeast','North','Northwest','West','Southwest','South','Southeast'],NSTC={auto:['Town and Side','Springdale North, Springdale South'],hyph:['Two Places','Uptown-Dilworth'],dir:['Side of Town','Inner North, South Side']};
// Inside its own city a ward does not need the city’s name
const cityOff=l=>{const c=typeof G=='object'&&G.city;if(!c)return l;const u=new Set(l),o=l.map(t=>{if(!t)return t;const v=t.startsWith(c+', ')?t.slice(c.length+2):t.startsWith(c+' near ')?'Near '+t.slice(c.length+6):t.startsWith(c+' ')&&!t.startsWith(c+' and ')?t.slice(c.length+1):t;return v});const n={};o.forEach(t=>n[t]=(n[t]||0)+1);return o.map((t,i)=>n[t]>1?l[i]:t)};
// gs holds one list of precincts for each ward. Every name is different
function wardNames(gs,st='auto'){const s=G.st,D=PRE[s];if(!D)return gs.map(()=>'');const base=arNames(s,gs);if(st=='auto'||!SHP[s]||!SHP[s].p)return base;const used=new Set,out=gs.map(()=>''),put=(k,t)=>{if(!t||t.length>34||used.has(t))return false;used.add(t);out[k]=t;return true};
 if(st=='hyph'){const p=SHP[s].p,cm=comOf(D,p),T=gs.map(l=>{const m={};for(const i of l){const c=cm[i];if(c==65535||!p[c])continue;m[p[c][0]]=(m[p[c][0]]||0)+D.q[i]+1}return Object.entries(m).sort((a,b)=>b[1]-a[1]).map(e=>e[0])});T.forEach((l,k)=>{for(let j=1;j<l.length;j++)if(put(k,l[0]+'-'+l[j]))return;put(k,base[k].replace(', ',' '))||put(k,base[k])});return out.map((t,k)=>t||base[k])}
 const C=gs.map(l=>{let x=0,y=0,w=0;for(const i of l){const q=D.q[i]+1;x+=D.x[i]*q;y+=D.y[i]*q;w+=q}return[x/(w||1),y/(w||1),w]}),W=sum(C.map(c=>c[2]))||1,cx=sum(C.map(c=>c[0]*c[2]))/W,cy=sum(C.map(c=>c[1]*c[2]))/W,h=C.map(c=>Math.hypot(c[0]-cx,c[1]-cy)),R=[...h].sort((a,b)=>a-b)[Math.floor(h.length*.9)]||1,n=gs.length;
 [...h.keys()].sort((a,b)=>h[a]-h[b]).forEach((k,j)=>{const a=(Math.round(Math.atan2(cy-C[k][1],C[k][0]-cx)/(Math.PI/4))+8)%8,d=WD8[a],r=h[k]/R,o=n<=9?[j==0&&r<.45?'Downtown':'',d.length>5?d:d+' Side',WD8[(a+1)%8],WD8[(a+7)%8]]:[j==0?'Downtown':r<.3?'Central '+d:'',r<.62?'Inner '+d:'Outer '+d,r<.62?'Near '+d:'Far '+d,d.length>5?d:d+' Side'],nb=(base[k]||'').split(/,| and /)[0];for(const t of o)if(put(k,t))return;const z=r<.62?'Inner '+d:'Outer '+d;if(nb&&put(k,z+', '+nb))return;for(let i=2;i<99;i++)if(put(k,z+' '+i))return});return out}
/* ---------- the drawing table ---------- */
const rwOn=()=>!!V.rwd&&!(RD&&RD.k=='h'),rdTi=d=>RD.k=='h'&&rdN()<2?'At-Large District':rwOn()&&rdNm(d)?rdNm(d):(RD.k=='h'?'District '+d:rdW(RD.k)+' '+rdLab(d));
A.rns=(o=>function(k){if(!RD||RD.k!='cc')return o(k);RD.ns=V.rns=k;RD.nm={};rdDone()})(A.rns);
A.rwd=()=>{V.rwd=V.rwd?0:1;draw()};
// A renamed copy of the adopted map can be opened, checked and replaced
A.nxsee=()=>{const q=nxOf(RD.k);if(!q)return;const f=unrle0(q.r,PRE[G.st].n_);RD.n=RD.k!='h'&&q.n!=nDist(G.st,RD.k)?q.n:0;RD.lk={};RD.nm={...(q.nm||{})};rdNew(Uint16Array.from(RD.S.ids?RD.S.ids:RD.S.n_===PRE[G.st].n_?Array.from(RD.as.keys()):RD.as.keys(),i=>f[i]||0),'Adopted Map')};
A.nxgo=k=>{V.rk=k;RD=null;V.nxs=1;A.go('maps');A.sub('dist')};
const nxTx=q=>{const now=seatsNow(q.k),k=q.k,W=wdK(k)+'s';return`${q.n!=now?`${q.n} ${W} instead of ${now}. `:''}It takes effect when candidates file for the ${q.y} election, in July ${q.y-1}.${q.n<now?` All ${now} members keep their seats until ${k=='h'?'the new Congress':'the winners take office'} in January ${q.y+1}.`:q.n>now?` The ${now} members in office now stay, and the new seats are filled in that election.`:' Members in office keep their current lines until then.'}`};
vDist=(o=>function(){const h=o();if(!RD||RD.s!=G.st)return h;const q=nxOf(RD.k);if(q&&V.nxs){V.nxs=0;setTimeout(()=>RD&&A.nxsee(),60)}if(!q||!h.includes('<div class="rdh">'))return h;return h.replace('<div class="rdh">',`<div class="rdb nxb_"><b>New ${kNm(q.k)} Map Adopted for ${q.y}</b><span>${nxTx(q)}</span>${RD.src=='Adopted Map'?btn('Map in Use','rcur',[],'q'):btn('See the New Map','nxsee',[],'go')}</div><div class="rdh">`)})(vDist);
/* ---------- names only, and when the switch happens ---------- */
const nxNm=()=>{for(const k in G.nxm||{}){const q=G.nxm[k];if(q.wd==null&&!q.s){q.wd=(G.nmw||{})[q.k]?1:0;(G.nmw??={})[q.k]=q.pw?1:0}}};
enact=(o=>function(b,how){const r=o(b,how);nxNm();return r})(enact);
cmLaw=(o=>function(){const r=o();nxNm();return r})(cmLaw);
/* ---------- government pages ---------- */
const nxCard=ks=>ks.map(k=>nxOf(k)).filter(Boolean).map(q=>`<section class="card zpc"><div class="row sp"><h3>${kNm(q.k)}: New Map for ${q.y}</h3>${btn('See the New Map','nxgo',[q.k],'q')}</div><p>${nxTx(q)}</p></section>`).join('');
const seatTag=s=>G.gone&&G.gone.includes(s)?`<span class="chip">Seat Ends Jan ${(G.gnY||{})[s]?G.gnY[s]+1:Math.ceil((year()-2)/10)*10+3}</span>`:G.newS&&G.newS.includes(s)?'<span class="chip">New Seat</span>':'';
vLevel=(o=>function(l){const h=o(l),c=nxCard(l=='c'?['cc']:l=='s'?['ss','sh']:['h']);return c?h.replace('<div class="col2">',c+'<div class="col2">'):h})(vLevel);
