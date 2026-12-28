// THE BALLOT BOX: the Capitol, the White House, and the rings that count seats and electoral votes. Original drawings with every part filled in
/* ---------- drawing kit ---------- */
function bldK(c={}){const a=c.wall||'var(--cw,#fbf9f4)',b=c.line||'var(--cl,#2a2d33)',s=c.shade||'var(--cs,#dcd8ce)',d=c.dark||'var(--cd,#9a968c)',o=[],f=v=>(+v).toFixed(2).replace(/\.?0+$/,''),st=`stroke="${b}" stroke-width=".9" stroke-linejoin="round"`,th=`stroke="${b}" stroke-width=".55"`;
 const k={a,b,s,d,o,st,th,p:(D,q=a,e=st)=>{o.push(`<path d="${D}" fill="${q}" ${e}/>`)},r:(x,y,w,h,q=a,e=st)=>{o.push(`<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" fill="${q}" ${e}/>`)},
 // a row of round columns with a cap, a foot and a shaded side
 cols:(x0,x1,n,y0,y1,w)=>{for(let i=0;i<n;i++){const X=n<2?(x0+x1)/2:x0+(x1-x0)*i/(n-1);k.r(X-w/2,y0,w,y1-y0,a,th);k.r(X+w*.12,y0,w*.38,y1-y0,s,'');k.r(X-w*.75,y0,w*1.5,Math.max(1,w*.32),a,th);k.r(X-w*.75,y1-Math.max(1,w*.32),w*1.5,Math.max(1,w*.32),a,th)}},
 // windows: arch 1 has a round top, 2 a small gable
 win:(x0,x1,n,y,w,h,arch=0)=>{for(let i=0;i<n;i++){const X=n<2?(x0+x1)/2:x0+(x1-x0)*i/(n-1);if(arch==1)k.p(`M${f(X-w/2)} ${f(y+h)}V${f(y+w/2)}a${f(w/2)} ${f(w/2)} 0 0 1 ${f(w)} 0V${f(y+h)}Z`,d,th);else k.r(X-w/2,y,w,h,d,th);if(arch==2)k.p(`M${f(X-w*.85)} ${f(y-.6)}L${f(X)} ${f(y-w*.6)}L${f(X+w*.85)} ${f(y-.6)}Z`,a,th);if(h>7)o.push(`<path d="M${f(X)} ${f(y+(arch==1?1:0))}V${f(y+h)}M${f(X-w/2)} ${f(y+h*.5)}h${f(w)}" stroke="${a}" stroke-width=".5"/>`);k.r(X-w*.68,y+h,w*1.36,1,a,th)}},
 bal:(x,y,w,h=6)=>{k.r(x,y,w,h,s,'');const n=Math.round(w/3);for(let i=1;i<n;i++)o.push(`<path d="M${f(x+w*i/n)} ${f(y)}v${f(h)}" stroke="${a}" stroke-width="1.300"/>`);k.r(x-.8,y-1.4,w+1.6,1.7,a,th);k.r(x-.8,y+h-.6,w+1.6,1.6,a,th)},
 ped:(x0,x1,y,h)=>{k.p(`M${f(x0)} ${f(y)}L${f((x0+x1)/2)} ${f(y-h)}L${f(x1)} ${f(y)}Z`);const m=(x1-x0)*.13;k.p(`M${f(x0+m)} ${f(y-h*.13)}L${f((x0+x1)/2)} ${f(y-h*.84)}L${f(x1-m)} ${f(y-h*.13)}Z`,s,th)},
 steps:(x0,x1,y0,y1,g)=>{const n=Math.max(3,Math.round((y1-y0)/2.6));k.p(`M${f(x0-g)} ${f(y1)}H${f(x1+g)}L${f(x1)} ${f(y0)}H${f(x0)}Z`);for(let i=1;i<n;i++){const t=i/n;o.push(`<path d="M${f(x0-g*t)} ${f(y0+(y1-y0)*t)}H${f(x1+g*t)}" ${th}/>`)}}};return k}
const flagP=(x,y,h,an)=>`<g><path d="M${x} ${y}V${y-h}" stroke="#8d8f96" stroke-width="1.200"/><g ${an?'class="fwv"':''} style="transform-origin:${x}px ${y-h}px"><path d="M${x} ${y-h}q5 -2 9 0t9 0v11q-5 2 -9 0t-9 0z" fill="#b8232f"/><path d="M${x} ${y-h+2.4}q5 -2 9 0t9 0M${x} ${y-h+5.6}q5 -2 9 0t9 0M${x} ${y-h+8.800}q5 -2 9 0t9 0" stroke="#fff" stroke-width="1.300" fill="none"/><path d="M${x} ${y-h}q4 -1.500 8 -.4v5.800q-4 -1 -8 .4z" fill="#23386f"/></g></g>`;
/* ---------- the Capitol: 400 wide, ground at 196, statue at -26 ---------- */
capArt=(x,y,w,c={})=>{const k=bldK(c),{o,a,b,s,d,st,th}=k;
 // one solid shape behind everything, so no background shows through
 k.p('M2 195V189H14V113H30L62 99 94 113H110V134H135V105H155V83H164V53H169V36H171C171 14 185 2 195 1V-12H205V1C215 2 229 14 229 36H231V53H236V83H245V105H265V134H290V113H306L338 99 370 113H386V189H398V195Z',s,'');
 // dome, drawn first because the center block stands in front of it
 k.r(154,82,92,26);k.r(150,78,100,5);k.r(163,55,74,24,d,th);k.cols(166,234,15,56,79,2.7);k.r(158,50,84,5.5);k.r(168,38,64,12.500);k.win(172.500,227.500,11,40.500,2.6,7,1);k.r(164,33.500,72,4.8);
 k.p('M169.500 33.500C169.500 12 184 1 200 1s30.500 11 30.500 32.500Z');k.p('M212 3.500C224 9 230.500 19 230.500 33.500H219C219 19 217 10 212 3.500Z',s,'');for(const q of[-24,-18.500,-11,-3.7,3.7,11,18.500,24])o.push(`<path d="M${(200+q*1.18).toFixed(1)} 33C${(200+q*1.18).toFixed(1)} 17 ${(200+q*.72).toFixed(1)} 6 ${(200+q*.24).toFixed(1)} 1.500" fill="none" ${th}/>`);for(const q of[-22,-13,-4.4,4.4,13,22])o.push(`<ellipse cx="${200+q*.96}" cy="19" rx="1.500" ry="2.200" fill="${d}" ${th}/>`);
 k.r(192,-1.500,16,3.5);k.r(194,-12,12,11,d,th);k.cols(195.500,204.500,4,-12,-1.500,1.7);k.p('M192.500 -12H207.500C206 -17 203 -19 200 -19S194 -17 192.500 -12Z');k.p('M198 -18.500L198.600 -23Q200 -27 201.400 -23L202 -18.500Z',b,'');
 // wings and links, mirrored
 for(const m of[0,1]){const i0=o.length;
  k.r(108,134,32,48);k.r(108,127,32,7.5);k.win(114,134,3,139,4.6,12,1);k.win(114,134,3,160,4.6,12);
  k.r(13,120,98,62);k.r(9,112,106,8.5);k.bal(13,105,98,6.5);k.win(18.500,29.500,2,127,5,14,1);k.win(18.500,29.500,2,151,5,14);k.win(94.500,105.500,2,127,5,14,1);k.win(94.500,105.500,2,151,5,14);
  k.r(36,120,52,52,d,th);k.win(43,81,5,126,3.6,13,1);k.win(43,81,5,148,3.6,18);k.r(32,112,60,8.5);k.ped(29,95,112,17);k.cols(38.500,85.500,8,120.500,171,4);k.steps(35,89,171,182,5);
  const h=o.splice(i0).join('');o.push(m?`<g transform="translate(400 0) scale(-1 1)">${h}</g>`:`<g>${h}</g>`)}
 // center block and its great stairs
 k.r(134,112,132,70);k.r(130,104,140,8.5);k.bal(136,97,24,6.5);k.bal(240,97,24,6.5);k.win(139.500,153,2,119,5,15,1);k.win(139.500,153,2,146,5,15);k.win(247,260.500,2,119,5,15,1);k.win(247,260.500,2,146,5,15);
 k.r(160,112,80,58,d,th);k.win(167.500,232.500,7,118,4.6,15,1);k.win(167.500,232.500,7,143,4.6,25,1);k.r(155,104,90,8.5);k.ped(151,249,104,21);k.cols(163,237,8,112.500,169,4.8);k.steps(158,242,169,186,13);
 k.r(4,182,136,7);k.r(260,182,136,7);k.r(0,189,400,7);
 return`<g transform="translate(${x} ${y}) scale(${(w/400).toFixed(4)})">${o.join('')}${c.flag?flagP(62,98,20,1)+flagP(338,98,20,1):''}</g>`};
/* ---------- the White House, north front: 400 wide, ground at 196, flag at 36 ---------- */
const whArt=(x,y,w,c={})=>{const k=bldK(c),{o,a,b,s,d,st,th}=k,gr=c.green||'';
 k.p('M1 195V161H42V90H94L109 69H291L306 90H358V161H399V195Z',s,'');
 // roof, chimneys and the flag
 k.p('M92 88L108 68H292L308 88Z',s);for(const X of[112,146,246,280]){k.r(X,54,8,16);k.r(X-1.500,52,11,3.2)}k.r(170,62,60,8,a);
 // low side galleries
 for(const m of[0,1]){const i0=o.length;k.r(2,160,40,28);k.r(0,155,42,5.5);k.win(8,35,4,164.500,5.500,20,1);const h=o.splice(i0).join('');o.push(m?`<g transform="translate(400 0) scale(-1 1)">${h}</g>`:h)}
 // the house: two tall floors over a base
 k.r(40,96,320,92);k.r(36,88,328,8.5);k.bal(42,80,316,7.5);k.r(38,182,324,6,s);
 for(const x0 of[56,272]){k.win(x0,x0+72,4,102,9,15);[0,1,2,3].forEach(i=>k.win(x0+24*i,x0+24*i,1,136,10,30,2));}
 for(const X of[44,140,260,356])o.push(`<rect x="${X-2.2}" y="96.500" width="4.400" height="86" fill="${a}" ${th}/>`);
 // the north portico
 k.r(150,92,100,92,d,th);k.r(150,92,100,92,s,'');k.win(170,230,3,104,8.500,14);k.win(168,232,2,140,9,28,2);k.p('M190 182V148a10 10 0 0 1 20 0V182Z',a);k.p('M192.500 182V152H207.500V182Z',d,th);k.p('M192 148a8 8 0 0 1 16 0Z',d,th);o.push(`<path d="M200 152V182M200 140v8M194 143l6 5 6 -5" stroke="${a}" stroke-width=".7" fill="none"/>`);
 k.r(142,84,116,11);k.ped(138,262,84,26);k.cols(151,249,4,95,182,8.5);k.cols(170,230,2,95,182,6);o.push(`<path d="M200 95V120" stroke="${b}" stroke-width=".7"/>`);k.p('M196.500 120h7l1.500 12h-10z',a,th);
 k.steps(146,254,182,192,8);k.r(0,188,138,8);k.r(262,188,138,8);k.p('M130 196L138 188H262L270 196Z',a,th);
 const bush=gr?[14,58,84,116,284,316,342,386].map((X,i)=>`<ellipse cx="${X}" cy="190" rx="${13+i%3*3}" ry="8" fill="${gr}"/><ellipse cx="${X-3}" cy="187.500" rx="7" ry="3.500" fill="#fff" opacity=".13"/>`).join(''):'';
 return`<g transform="translate(${x} ${y}) scale(${(w/400).toFixed(4)})">${flagP(200,62,26,1)}${o.join('')}${bush}</g>`};
/* ---------- candidate cards: the color rises with the vote ---------- */
// A party mark in white, with its details cut out in the card's color
const wlogo=(k,z,c)=>{const q=typeof k=='object'?k:pty(k),C=typeof c=='string'?c:rgb(c);if(q.k=='D'||q.k=='R')return plogo(k,z,{mono:'#fff',st:C});return plogo(k,z,{c:[1,2,3]}).replace(/#fff(?![0-9a-f])/g,'@@').split(rgb([1,2,3])).join('#ffffff').split('@@').join(C)};
cflag=(o0=>function(p,o={}){if(o.h==null)return o0(p,o);const C=typeof o.c=='string'?o.c:rgb(o.c||cauCol(p)),h=clamp(o.h,0,100)/100*140,H=Math.max(18,h),s=o0(p,{c:[1,2,3]}),i=s.indexOf('<rect y="118"'),dk=isDark()||document.body.classList.contains('tvon');return s.slice(0,i)+`<rect y="${(140-H).toFixed(1)}" width="208" height="${H.toFixed(1)}" fill="${C}"/><rect y="${(140-H).toFixed(1)}" width="208" height="2.500" fill="#fff" opacity=".6"/><g data-pt="${esc(ptTip(p.p))}" transform="translate(9 ${H>58||dk?84:68})"><rect width="48" height="48" fill="transparent"/>${H>58||dk?wlogo(p.p,46,C):plogo(p.p,48)}</g></svg>`})(cflag);
portraitCard=(p,cls='',o={})=>`<div class="pcd ${cls}">${cflag(p,o)}<div class="fg2">${figure(p,0,0,400,500).replace('<svg ','<svg style="position:absolute;inset:0;width:100%;height:100%" ')}</div></div>`;
// Ranked choice: the winner can trail on first choices. This says so in words
function rcvOf(E,k,o){if(!o||E.k=='primary'&&!o.R.j)return null;const q=k.startsWith('p|')?(E.rx||{})[o.st]:o.R.rd&&o.R.rk=='rcv'?{r:o.R.rd}:null,w=o.g[0]&&o.g[0].called;if(!q||!w||!q.r||q.r.length<2)return null;const z=Object.entries(q.r[q.r.length-1]).sort((a,b)=>b[1]-a[1]),f=Object.entries(q.r[0]).sort((a,b)=>b[1]-a[1]),nm=id=>nm1((o.c.find(c=>String(c.id)==id||c.n==id)||{n:'x Other'}).n);if(!z[1])return null;return{w:nm(z[0][0]),l:nm(z[1][0]),a:z[0][1],b:z[1][1],n:q.r.length-1,first:nm(f[0][0]),fm:f[0][1]-f[1][1],flip:f[0][0]!=z[0][0]}}
const rcvTx=q=>`<b>${esc(q.w)}</b> wins on ranked choice, ${q.a.toFixed(1)}% to ${q.b.toFixed(1)}% in the final round.${q.flip?` ${esc(q.first)} led on first preferences by ${q.fm.toFixed(1)} points, but nobody passed 50%.`:''}`;
/* ---------- seats in Congress, around the Capitol ---------- */
const SRV={};
// q: p {D:[held, flipped], R:[held, flipped]}, ld seats leaning each way, ot other parties, n seats, mj majority
function seatRing(q,o={}){const id=o.id||'sr',T=q.n,R=150,W=34,ld=q.ld||{D:0,R:0},M=Object.entries(q.ot||{}).filter(z=>z[1]).sort((a,b)=>(pty(a[0]).ideo||0)-(pty(b[0]).ideo||0)),mt=sum(M.map(z=>z[1])),D=q.p.D[0]+q.p.D[1],Q=q.p.R[0]+q.p.R[1],was=SRV[id+o.k]||{},C=k=>css(solid(k)),dim=k=>css(mixc(document.body.classList.contains('tvon')?[30,37,55]:none(),solid(k),.45)),out=[],now={};
 // Every block is a closed shape with its own four corners, so a joint in the circle can never fold a seat over itself
 const pt_=(v,r,sd)=>{const q=v/T*Math.PI*2;return[(200+sd*Math.sin(q)*r).toFixed(2),(200+Math.cos(q)*r).toFixed(2)]},slab=(a,l,sd)=>{const r0=R-W/2,r1=R+W/2,m=a+l/2,b=a+l,f=(v,r)=>pt_(v,r,sd).join(' '),s1=sd<0?1:0;return`M${f(a,r1)}A${r1} ${r1} 0 0 ${s1} ${f(m,r1)}A${r1} ${r1} 0 0 ${s1} ${f(b,r1)}L${f(b,r0)}A${r0} ${r0} 0 0 ${1-s1} ${f(m,r0)}A${r0} ${r0} 0 0 ${1-s1} ${f(a,r0)}Z`};
 const arc=(side,a,l,col,key,sk)=>{const p0=was[key]||[a,0];now[key]=[a,l];if(l<=0&&p0[1]<=0)return;const ch=p0[0]!=a||p0[1]!=l,d=slab(a,Math.max(l,.0001),side),fr=ch&&!calm?Array.from({length:13},(_,i)=>{const e=1-Math.pow(1-i/12,3);return slab(p0[0]+(a-p0[0])*e,Math.max(.0001,p0[1]+(l-p0[1])*e),side)}):null;out.push(`<path d="${d}" fill="${col}"${sk?` stroke="${sk}" stroke-width="2.400"`:''}>${fr?`<animate attributeName="d" values="${fr.join(';')}" dur=".9s" fill="freeze"/>`:''}</path>`)};
 out.push(`<circle cx="200" cy="200" r="150" fill="none" stroke="var(--rn,var(--none))" stroke-width="${W}"/>`);let a=0;const st=`url(#${id}h)`;
 arc(-1,0,q.p.D[0],C('D'),'d0');arc(-1,q.p.D[0],q.p.D[1],C('D'),'d1');arc(-1,q.p.D[0],q.p.D[1],st,'d1s');arc(-1,D,ld.D||0,dim('D'),'dl');if(q.hd&&q.hd.D)arc(-1,0,q.hd.D,hpLt('D'),'dh',C('D'));a=clamp((T-mt)/2,D+(ld.D||0),Math.max(D+(ld.D||0),T-Q-(ld.R||0)-mt));for(const[k,v]of M){const c_=q.od?Math.min(v,q.od[k]||0):v;arc(-1,a,c_,C(k),'m'+k);if(q.od)arc(-1,a+c_,v-c_,dim(k),'l'+k);a+=v}
 arc(1,0,q.p.R[0],C('R'),'r0');arc(1,q.p.R[0],q.p.R[1],C('R'),'r1');arc(1,q.p.R[0],q.p.R[1],st,'r1s');arc(1,Q,ld.R||0,dim('R'),'rl');if(q.hd&&q.hd.R)arc(1,0,q.hd.R,hpLt('R'),'rh',C('R'));SRV[id+o.k]=now;
 // thin gaps between seats, or between blocks of five in the big chambers
 const bk=T>160?5:1,n=Math.round(T/bk);out.push(`<path d="${Array.from({length:n},(_,i)=>`M${pt_(i*bk,R-W/2-.5,-1).join(' ')}L${pt_(i*bk,R+W/2+.5,-1).join(' ')}`).join('')}" stroke="var(--card)" stroke-width="${(942/n*(bk>1?.05:T>70?.09:.07)).toFixed(2)}" opacity=".9"/>`);
 const w=o.w!==undefined?o.w:D>=q.mj?'D':Q>=q.mj?'R':null,nm=k=>k=='D'?'Democrats':'Republicans',pop=k=>was[k+'n']!=null&&was[k+'n']!=(k=='D'?D:Q)?'class="spop"':'',big=(k,v,x)=>`<g ${pop(k)} style="transform-origin:${x}px 255px"><text x="${x}" y="${mt?243:264}" text-anchor="middle" font-family="Franklin,Arial" font-weight="700" font-size="${mt?30:33}" fill="${css(txc(solid(k)))}">${v}</text></g><text x="${x}" y="${mt?259:281}" text-anchor="middle" font-family="Franklin,Arial" font-weight="600" font-size="12" fill="var(--ink)">${nm(k)}</text>${w==k?wtkS(x+txW(nm(k),12)/2+4,mt?255:277,k,12):''}`;now.Dn=D;now.Rn=Q;
 const left=T-D-Q-(q.od?sum(Object.values(q.od)):mt),fl=(z=>z.length?'Flips: '+z.join(', '):'')([q.p.D[1]?q.p.D[1]+' to D':'',q.p.R[1]?q.p.R[1]+' to R':''].filter(Boolean));
 return`<svg class="ring sring ${left?'live_':''}" viewBox="20 6 360 366" role="img" aria-label="${D} seats for Democrats, ${Q} for Republicans, ${left} not decided"><defs><pattern id="${id}h" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V7" stroke="#fff" stroke-width="3.400" opacity=".5"/></pattern></defs>${out.join('')}<path d="M200 24V76" stroke="var(--ink)" stroke-width="2.500"/><text x="200" y="19" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)" font-family="Franklin,Arial">${q.mj} for control</text>${(o.cc?hallArt:capArt)(...(mt?[104,106,192]:[88,116,224]),{flag:1})}${big('D',D,143)}${big('R',Q,257)}${mt?rgOth(M,k=>k=='I'&&M.find(z=>z[0]=='I')[1]==1?'Independent':pplu(k),286):''}${left?`<text x="200" y="${mt?317:300}" text-anchor="middle" font-size="11.500" fill="var(--dim)" font-family="Franklin,Arial">${left} to be called</text>`:fl?`<text x="200" y="${mt?317:300}" text-anchor="middle" font-size="11" fill="var(--dim)" font-family="Franklin,Arial">${fl}</text>`:''}</svg>`}
