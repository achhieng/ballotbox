// THE BALLOT BOX, round 46: city hall. Local races have a building of their own, a town hall with a clock tower, wherever election night shows the Capitol for Congress and the White House for President. An original drawing
/* ---------- city hall: 400 wide, ground at 196, clock at 32, flag at -44 ---------- */
const hallArt=(x,y,w,c={})=>{const k=bldK(c),{o,a,b,s,d,st,th}=k;
 k.p('M17 195V92H143V80H175V10H225V80H257V92H383V195Z',s,'');
 // the tower behind the center block: a shaft, the clock, an open belfry and a cap
 k.r(174,14,52,70);k.r(174,14,6,70,s,th);k.r(220,14,6,70,s,th);k.win(188,212,2,62,6,13,1);k.r(168,9,64,6.5);k.r(171,55,58,3.5,a,th);
 k.r(181,-7,38,17,d,th);k.cols(183.5,216.5,5,-7,9,3.4);k.r(177,-11.500,46,5);k.p('M180 -11.500C181 -22 190 -27 197 -33H203C210 -27 219 -22 220 -11.500Z',s);k.p('M205 -31C212 -26 219 -21 220 -11.500H211C211 -20 209 -26 205 -31Z',d,'');
 o.push(`<circle cx="200" cy="36" r="15.500" fill="${a}" ${st}/><circle cx="200" cy="36" r="12.600" fill="${a}" ${th}/>${Array.from({length:12},(_,i)=>{const q=i*Math.PI/6,r0=i%3?10.600:9.300;return`<path d="M${(200+11.900*Math.sin(q)).toFixed(1)} ${(36-11.900*Math.cos(q)).toFixed(1)}L${(200+r0*Math.sin(q)).toFixed(1)} ${(36-r0*Math.cos(q)).toFixed(1)}" stroke="${b}" stroke-width="1.100"/>`}).join('')}<path d="M200 36V26.500M200 36L206.500 39.500" stroke="${b}" stroke-width="1.900" stroke-linecap="round" fill="none"/><circle cx="200" cy="36" r="1.500" fill="${b}"/>`);
 // wings, mirrored: a steep roof with small gables, tall windows above and an arcade below
 for(const m of[0,1]){const i0=o.length;
  k.p('M12 91L34 60H130L146 91Z',d);k.r(33,57,98,3.500,a,th);for(const X of[52,82,112]){k.r(X-6.500,72,13,16,a);k.r(X-3.300,75.500,6.600,10,d,th);k.p(`M${X-8.500} 72L${X} 63.500L${X+8.500} 72Z`)}
  k.r(16,96,130,92);k.r(11,89,138,8);k.win(30,130,6,104,9,24,2);k.r(16,134,130,4.500,a,th);
  for(let i=0;i<5;i++){const X=32+i*24.500;k.p(`M${X-8.500} 184V155a8.500 8.500 0 0 1 17 0V184Z`,d);o.push(`<path d="M${X} 147V184M${X-8.500} 158h17" stroke="${a}" stroke-width=".7"/>`)}k.r(14,184,134,5,s);
  const h=o.splice(i0).join('');o.push(m?`<g transform="translate(400 0) scale(-1 1)">${h}</g>`:h)}
 // the center block: a gable with a seal, a balcony for speeches, three doors and the stairs
 k.r(142,86,116,102);k.r(137,79,126,8);k.ped(140,260,79,22);o.push(`<circle cx="200" cy="70.500" r="5" fill="${a}" ${th}/><circle cx="200" cy="70.500" r="2.500" fill="${d}"/>`);
 for(const X of[146,254])k.r(X-2.800,87,5.600,97,a,th);k.win(162,238,3,94,15,30,1);k.bal(150,130,100,7.500);k.r(148,137.500,104,4.500,a,th);
 for(const X of[166,200,234]){k.p(`M${X-10.500} 182V159a10.500 10.500 0 0 1 21 0V182Z`,d);o.push(`<path d="M${X} 148.500V182M${X-10.500} 160h21" stroke="${a}" stroke-width=".9"/>`)}k.steps(150,250,182,190,10);
 k.r(6,189,388,7);
 return`<g transform="translate(${x} ${y}) scale(${(w/400).toFixed(4)})">${o.join('')}${c.flag!==0&&V.v!='scn'?flagP(200,-33,13,1):''}</g>`};
// The building that stands for a kind of race: the White House, a governor's mansion, city hall, or the Capitol for every house and senate
const bldg=k=>(k=='pr'||k=='p'||k=='pp'?whArt:/^(my|cc|mc|sm\d*)$/.test(k)?hallArt:/^(g|gv\d*)$/.test(k)?manArt:capArt)(0,0,400,{flag:0});
/* ---------- the governor's mansion: 400 wide, ground at 196, lantern at 8 ---------- */
// A brick house with green-black shutters, tall columns to the roof and a glass lantern on top
const manArt=(x,y,w,c={})=>{const k=bldK(c),{o,a,b,s,d,st,th}=k;
 k.p('M22 195V126H60V74H340V126H378V195Z',s,'');
 // the lantern and the roof with its chimneys
 for(const X of[86,298]){k.r(X,30,16,42,s);k.r(X-2.500,27,21,5);k.r(X+3,23,4,4,d,th);k.r(X+9,23,4,4,d,th)}
 k.p('M52 80L104 46H296L348 80Z',d);k.r(100,43,200,4,a,th);k.r(170,16,60,28);k.win(181,219,3,21,9,17,1);k.r(165,12,70,5);k.p('M168 12C172 2 186 -4 200 -4S228 2 232 12Z',s);k.p('M198.600 -4L200 -13L201.400 -4Z',b,'');
 // side porches with a railing above
 for(const m of[0,1]){const i0=o.length;k.r(20,136,42,50,d,th);k.cols(24.500,57.500,3,136,186,5);k.r(16,129,48,7.500);k.bal(18,121,43,6.500);const h=o.splice(i0).join('');o.push(m?`<g transform="translate(400 0) scale(-1 1)">${h}</g>`:h)}
 // two floors of tall windows between shutters
 k.r(58,84,284,102);k.r(52,78,296,8);k.r(58,133,284,3.500,a,th);
 for(const m of[0,1]){const i0=o.length;for(const X of[82,122])for(const[Y,h]of[[94,30],[143,33]]){k.r(X-13.500,Y,6.500,h,b,th);k.r(X+7,Y,6.500,h,b,th);k.win(X,X,1,Y,12,h);k.p(`M${X-8} ${Y-1.500}L${X} ${Y-6.500}L${X+8} ${Y-1.500}Z`,a,th)}const h=o.splice(i0).join('');o.push(m?`<g transform="translate(400 0) scale(-1 1)">${h}</g>`:h)}
 // the portico: four great columns, a fan window over the door and a round window in the gable
 k.r(150,86,100,98,s,th);k.win(172,228,2,94,11,28);k.bal(178,124,44,7);k.p('M190 182V152a10 10 0 0 1 20 0V182Z',a);k.p('M192.500 182V156H207.500V182Z',d,th);k.p('M192 153a8 8 0 0 1 16 0Z',d,th);o.push(`<path d="M200 156V182M200 145v8M194 148l6 5 6 -5" stroke="${a}" stroke-width=".8" fill="none"/>`);k.win(170,230,2,146,10,26);
 k.r(144,78,112,9);k.ped(138,262,78,32);o.push(`<circle cx="200" cy="66" r="6.500" fill="${a}" ${th}/><circle cx="200" cy="66" r="4.200" fill="${d}" ${th}/>`);k.cols(153,247,4,87,182,8);k.steps(152,248,182,190,12);
 k.r(10,189,380,7);
 return`<g transform="translate(${x} ${y}) scale(${(w/400).toFixed(4)})">${o.join('')}</g>`};
/* ---------- governors and mayors in the ticker of your own nation ---------- */
// The two in front with their pictures, the share of each and the lead, the way the main game shows a governor
const ex46L=E=>{const gv=/^gv/.test(E.k),i=gv?+E.k.slice(2):0,n=gv?(NX.st[i]||NX).n:nCyN();return`<div class="k24c t"><span class="k24a"><svg viewBox="-6 -40 412 244">${bldg(E.k)}</svg></span><div class="k24t"><b class="${n.length>15?'sm_':''}">${esc(n)}</b><small>${esc(gv?(NX.gv||{}).t||'Governor':NX.my&&NX.my.t||'Mayor')}</small></div></div>`},
ex46=(E,o)=>{const N=V.nn,done=!E.p1&&N.t>=prT46(E),f=N.t>=1?1:o.f||0,T=n41Lv(E,null,{v:o.v,f,ok:done}),fp=Object.fromEntries(E.c.map(c=>[c[2],o.v[c[2]]||0])),v=T?T.v:fp,ks=Object.keys(v).filter(k=>E.c.some(c=>c[2]==k)).sort((a,b)=>(done?(b==E.wp)-(a==E.wp):0)||v[b]-v[a]).slice(0,2);if(!ks.length)return null;const l=ks.map(k=>{const c=E.c.find(c=>c[2]==k);return{k,id:c[0],n:c[1],v:v[k],w:done&&c[0]===E.win}}),w=l.find(c=>c.w),two=l.slice().sort((a,b)=>nLr(a.k)-nLr(b.k)),mg=l[1]?l[0].v-l[1].v:100,ld=l[0],fl=w&&E.b4&&typeof E.b4=='string'&&E.b4!=w.k,mr=c=>`${esc(nP(c.k).ab||nP(c.k).a)} +${mg.toFixed(mg<.1?2:1)}`,st=done||f>.9?'':f<.1?'Too Early to Call':mg<2.2&&f>.3?'Too Close to Call':'',
 bl=(c,sd)=>`<div class="k26h ${sd} ${w?c===w?'w':'x':''}" style="--c:${nCol(c.k)}">${cuP24(n3Fc(c.id,c.n,c.k))}<span class="k24w k26a"><b>${esc(nm1(c.n)||c.n)}</b><em class="num">${c.v.toFixed(1)}%</em></span>${!w&&ld===c&&f>.02?`<i class="k26g k26a">${mr(c)}</i>`:''}${c===w?`${inkS(c.k,E.id+c.n)}<span class="k26w ${c.n.length>19?'lng':''}"><span><b>${esc(c.n)}</b><small>${n3Nm(c.k)}${fl?'<u>Gain</u>':''}</small></span><em class="num">${c.v.toFixed(1)}%</em><i class="k26g">${mr(c)}</i></span>`:''}</div>`,nm=/^gv/.test(E.k)?(NX.st[+E.k.slice(2)]||NX).n:nCyN();
 return`<div class="k24r k26r ${w?'won':''}" ${w?`style="--c:${nCol(w.k)}"`:''}><div><b>${esc(/^gv/.test(E.k)?(NX.gv||{}).t||'Governor':NX.my&&NX.my.t||'Mayor')}${w?`<i class="k26k">${wtk('#fff',17).replace(/stroke="#fff"/g,`stroke="${nCol(w.k)}"`)}</i>`:''}</b></div><span class="k24p"><i style="width:${(f*100).toFixed(1)}%"></i></span><small><b>${f>=.999?'100%':Math.max(1,Math.round(f*100))+'%'} Counted</b>${T?T.ro?'Second Round':'Two-Candidate':''}</small></div><div class="k24m k26m ${w?'won':''} ${two.length<2?'solo':''}">${bl(two[0],'l')}${two[1]?bl(two[1],'r'):''}${st?`<div class="k26y">${two.map((c,i)=>`<span class="p${i}">${cuP24(n3Fc(c.id,c.n,c.k))}</span>`).join('')}<b>${st}</b></div>`:''}</div>`};
cvPg=(o=>function(id,E){const L=o.apply(this,arguments);if(id!='st')return L;const N=V.nn,T=N.tv,x_=(N.all||N.ids).map(i=>i=='st'?null:n42F(i)).filter(E=>E&&E.c&&/^(gv\d+|my)$/.test(E.k)&&E.c.length);if(!x_.length)return L;const S=T.tkx46??={},q=x_.sort((a,b)=>(S[a.id]||0)-(S[b.id]||0)).slice(0,3);for(const E of q)S[E.id]=(S[E.id]||0)+1;const r=[];q.forEach((E,i)=>{r.push({id:E.id,ty:'ex'});if(L[i])r.push(L[i])});return[...r,...L.slice(q.length)]})(cvPg);
