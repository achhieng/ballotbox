// THE BALLOT BOX: the political compass. Forty-eight schools of thought on one square, each with the caucuses and factions that share its ideas
/* ---------- the parts ---------- */
// Seven rows from Authoritarian to Libertarian. key|name|row|left edge|right edge|caucuses at home here|caucuses that overlap|pull with urban, suburban, rural, senior, young and working-class voters|symbol|what it stands for
const IDL=Object.fromEntries(`stalin|Stalinism|0|-100|-66.7|||-1.4 -2 -1.8 -1.600 -.8 -.6|star|One leader, one party and total control, held by fear.
marxlen|Marxism-Leninism|0|-66.7|-33.3|||-.8 -1.700 -1.500 -1.300 -.1 -.1|book|One party runs the state and the economy in the name of workers.
statecap|State Capitalism|0|-33.3|0|||-.5 -.6 -.4 -.4 -.4 0|factory|The government owns the big companies and runs them for profit.
natsoc|National Socialism|0|0|33.3|||-3 -3 -2.600 -2.800 -3 -2.600|none|A racist dictatorship. It brought war and genocide.
fascism|Fascism|0|33.3|66.7|||-2.500 -2.300 -1.600 -1.800 -2.300 -1.700|none|One leader, one nation and no dissent, enforced by violence.
monarch|Absolute Monarchy|0|66.7|100|||-1.700 -1.500 -1.200 -1 -1.700 -1.400|crown|One ruler, by birth, with no elections.
trot|Trotskyism|1|-100|-50|||-.3 -1.400 -1.400 -1.200 .4 .1|flame|Permanent revolution, led by workers in every country.
statesoc|State Socialism|2|-100|-75|||.2 -.9 -.6 -.2 .2 .7|gear|Government owns the industries everyone depends on.
marksoc|Market Socialism|1|-50|0|Gfun|Dprog|.4 -.4 -.4 -.3 .6 .6|share|Worker-owned companies that compete in a free market.
nation|Nationalism|1|0|33.3|Rnat|Rcon Dcon|-.8 -.4 1 .4 -.5 .8|flag|The nation comes first in trade, borders and foreign policy.
paleo|Paleoconservatism|1|33.3|66.7|Rnat|Rcon|-.8 -.4 1.300 .5 -.5 .5|oak|Less trade, fewer wars and older ways of living.
feudal|Feudalism|1|66.7|100|||-1.900 -1.600 -.9 -1.300 -1.900 -1.700|castle|Land and power belong to a few families.
demsoc|Democratic Socialism|3|-100|-75|Dprog|Gfun|.9 -.5 -.7 -.4 1.300 .5|rose|Public ownership and big programs, won at the ballot box.
leftpop|Left-Wing Populism|2|-75|-50|Dprog|Gfun|.4 -.3 .3 .1 .6 1|horn|The people against the powerful, starting with higher wages.
chrdem|Christian Democracy|2|-50|-25|Dcon Rmod|Rcon|-.1 .3 .6 .7 -.2 .4|hands|Family, faith and a fair economy.
techno|Technocracy|2|-25|0|Ffl Ffr|Dmod Rmod|.3 .7 -.3 .1 .1 -.2|chip|Trust the evidence and hire people who know the subject.
rpop|Right-Wing Populism|2|0|25|Rnat|Rcon|-.7 -.2 1.200 .4 -.2 1|crowd|The forgotten voter against the people in charge.
natcon|National Conservatism|2|25|50|Rnat|Rcon|-.7 -.2 1.100 .5 -.4 .7|shield|Borders, industry and national identity.
soccon|Social Conservatism|2|50|75|Rcon|Rnat Dcon|-.6 0 1 .9 -.6 .2|home|Protect the family, the faith and the way things were done.
corpor|Corporatism|2|75|100|||-.7 -.2 -.5 0 -.8 -.8|tower|Business, labor and government set the rules together, from the top.
ecosoc|Eco-Socialism|5|-100|-66.7|Gfun|Dprog|.7 -.5 -.9 -.5 1.200 .1|sprout|Public ownership in the service of the climate.
socdem|Social Democracy|3|-75|-50|Dprog|Genv Dmod Ffl|.6 .1 -.4 .1 .6 .5|flower|Free markets with strong unions and a wide safety net.
liberal|Liberalism|3|-50|-25|Dmod|Dprog Dcon Ffl Ffr Rmod|.6 .4 -.5 .1 .4 .1|torch|Active government, personal freedom and steady progress.
centrism|Centrism|3|0|25|Ffl Ffr|Dcon Rmod Dmod|.1 .7 .1 .3 0 .1|scale|A bit of both, and a deal at the end of the day.
third|Third Way|3|-25|0|Dmod|Ffl Dcon|.2 .8 -.1 .2 0 0|fork|Growth and fairness, without the old fights.
conserv|Conservatism|3|25|50|Rcon|Rmod Dcon Rnat Ffr|-.3 .5 .6 .4 -.2 .1|column|Lower taxes, strong defense and steady hands.
neocon|Neoconservatism|3|50|75|Rcon|Rmod|-.3 .3 .3 .6 -.4 0|eagle|Strength abroad and order at home.
pluto|Plutocracy|3|75|100|||-1 -.4 -1 -.5 -1.200 -1.500|coin|Wealth decides who governs.
enviro|Environmentalism|4|-100|-72|Genv|Dprog Ffl|.6 .1 -.6 -.2 1 -.2|leaf|Climate, clean air and clean water before anything else.
prog|Progressivism|4|-72|-48|Dprog|Dmod Genv Ffl|.8 0 -.7 -.2 1.100 .2|sun|Bold change on health care, climate and fairness.
soclib|Social Liberalism|4|-48|-25|Dmod|Dprog Ffl Lsoc|.6 .4 -.5 0 .6 0|dove|Personal freedom first, with help for those who need it.
greenlib|Green Liberalism|4|-25|0|Genv|Dmod Ffl|.5 .5 -.4 0 .6 -.3|wind|Markets and clean energy working together.
greencon|Green Conservatism|4|0|25|Rmod|Genv Ffr|.1 .7 .1 .3 .3 -.2|tree|Look after the land, and balance the budget.
neolib|Neoliberalism|4|25|49|Dmod|Rmod Rcon Dcon Ffr|.3 .8 -.3 .1 0 -.4|globe|Free trade, open markets and light rules.
fiscon|Fiscal Conservatism|4|49|73|Rcon|Rmod Dcon Ffr Lrgt|-.1 .8 .3 .3 0 -.2|ledger|Spend less, borrow less and tax less.
constcon|Constitutional Conservatism|4|73|100|Rcon|Lrgt Rnat|-.4 .4 .8 .4 -.2 .1|scroll|The Constitution as written, and a government that keeps to it.
leftcom|Left Communism|6|-75|-50|||-.3 -1.200 -1.200 -1.100 .5 0|star|Workers’ councils in charge, with no party above them.
libsoc|Libertarian Socialism|5|-66.7|-33.3|Gfun|Lsoc|.4 -.7 -.7 -.7 .9 .2|ring|No bosses and no strong state. Communities run things together.
libleft|Libertarian Left|5|-33.3|0|Lsoc|Dprog Genv Ffl|.5 .1 -.2 -.3 .9 .1|fist|Freedom from bosses and from the police state alike.
classlib|Classical Liberalism|5|0|33.3|Lrgt|Rmod Ffr|.1 .7 .1 0 .3 -.2|quill|Free trade, free speech and a small state.
libright|Libertarian Right|5|33.3|66.7|Lrgt|Rcon Rmod Ffr|0 .3 .4 -.3 .8 -.3|key|Leave people alone, in business and at home.
minarch|Minarchism|5|66.7|100|Lrgt|Rcon Ffr|-.2 .1 .5 -.4 .5 -.4|tent|Police, courts and an army. Nothing more.
ancom|Anarcho-Communism|6|-100|-75||Gfun|.2 -1.100 -1.100 -1 .7 -.1|half|No state, no money and everything shared.
ansynd|Anarcho-Syndicalism|6|-50|-25||Gfun|.1 -.9 -.9 -.8 .5 .4|cog|Unions run the economy, and the state goes away.
mutual|Mutualism|6|-25|0|Lsoc|Gfun|.2 -.3 -.2 -.5 .5 .1|link|Free exchange, credit unions and nobody living off rent.
anind|Anarcho-Individualism|6|0|33.3|Lsoc|Lrgt|0 -.4 0 -.7 .5 -.2|person|Nobody has the right to rule anyone else.
agorism|Agorism|6|33.3|66.7|Lrgt|Lsoc|-.1 -.3 .1 -.7 .5 -.1|stall|Build a free market outside the state until the state is not needed.
ancap|Anarcho-Capitalism|6|66.7|100|Lrgt||-.3 -.6 .2 -.8 .7 -.6|cube|No state at all. Markets for everything.`.split('\n').map(l=>{const[k,n,r,a,b,h,o,v,ic,d]=l.split('|'),y1=100-200/7*r,y0=y1-200/7,L=s=>s?s.split(' ').map(q=>[q[0],q.slice(1)]):[];return[k,{n,x:Math.round((+a+ +b)/2),y:Math.round((y0+y1)/2),q:[+a,y0,+b,y1],P:L(h),S:L(o),b:v.split(' ').map(Number),ic,d}]}));
const IDD=new Proxy({},{get:(_,k)=>(IDL[k]||{}).d||''});
// Simple symbols of our own. The two ideologies built on racial hatred and terror carry none
const IDI={star:'M12 3l2.600 5.700 6.200.7-4.600 4.200 1.300 6.100L12 16.600 6.500 19.700l1.300-6.100L3.200 9.400l6.200-.7z',book:'M4 5c3-1 6-.6 8 1 2-1.600 5-2 8-1v13c-3-1-6-.6-8 1-2-1.600-5-2-8-1zM12 6v13',factory:'M3 20V10l5 3V10l5 3V5h4l1 15zM7 16.500h2M12 16.500h2',crown:'M4 18h16M4 15L3 7l5 4 4-6 4 6 5-4-1 8z',flame:'M12 3c1 4 5 5.500 5 10.500A5 5 0 0 1 7 14c0-2 1-3 2-4 .2 1.500 1 2 1.600 2.200C10.500 9 10.500 6 12 3z',gear:'M12 8.500a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7M12 3v3M12 18v3M3 12h3M18 12h3M5.600 5.600l2.200 2.200M16.200 16.200l2.200 2.200M18.400 5.600l-2.200 2.200M7.800 16.200l-2.200 2.200',share:'M12 4v16M4 12h16M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16',flag:'M6 21V4c4-2 7 2 12 0v9c-5 2-8-2-12 0',oak:'M12 21v-8M12 13c-5 1-7-2-6-5 0-3 3-4 4-3.500C11 3 15 3 16 5c3 .5 4 4 2 6-1 2-4 2.500-6 2',castle:'M4 20V7h3v2h3V7h4v2h3V7h3v13zM10 20v-4a2 2 0 0 1 4 0v4',rose:'M12 12c-3 0-4-2-4-4 0-3 2-4 4-4s4 1 4 4c0 2-1 4-4 4zM12 12v9M12 17c-3 0-4-1-5-3M12 19c2.500 0 4-1 5-3M10 7c1.500-1 3-1 4 .5',horn:'M4 10v4h3l8 4V6L7 10zM18 9c1 1.500 1 4.500 0 6M8 14l1.500 5h2L10.500 15',hands:'M12 20c-6-4-8-7-8-10a4 4 0 0 1 8-1.500A4 4 0 0 1 20 10c0 3-2 6-8 10z',chip:'M7 7h10v10H7zM10 10h4v4h-4zM10 4v3M14 4v3M10 17v3M14 17v3M4 10h3M4 14h3M17 10h3M17 14h3',crowd:'M8 5a2.500 2.500 0 1 0 .1 0M16 5a2.500 2.500 0 1 0 .1 0M12 9a2.500 2.500 0 1 0 .1 0M3 17c0-6 8-6 9-3 1-3 9-3 9 3M7 20c0-6 10-6 10 0',shield:'M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6zM12 7v10M8 11h8',home:'M4 11l8-7 8 7M6 10v10h12V10M10 20v-5h4v5',tower:'M6 21V6l6-3 6 3v15M9 9h2M13 9h2M9 13h2M13 13h2M10 21v-4h4v4',sprout:'M12 21V11M12 13C7 13 5 10 5 6c5 0 7 3 7 7M12 11c0-4 2-6 7-6 0 4-2 7-7 7',flower:'M12 9a3 3 0 1 0 .1 0M12 9c-2-4 2-6 2-3M15 12c4-2 5 2 2 2M12 15c2 4-3 5-2 1M9 12c-4 2-5-3-1-2M12 15v6',torch:'M9 11h6l-1.500 10h-3zM12 3c2 2 3.500 3.500 3.500 5.500A2.500 2.500 0 0 1 13 11h-2a2.500 2.500 0 0 1-2.500-2.500C8.500 6.500 11 6 12 3z',scale:'M12 4v16M8 20h8M5 7h14M5 7l-2.500 6h5zM19 7l-2.500 6h5z',fork:'M12 21v-8M12 13L6 5M12 13l6-8M6 9V5h4M14 5h4v4',column:'M5 20h14M6 5h12M7 5v2h10V5M8.500 7v13M12 7v13M15.500 7v13',eagle:'M12 20l-2-5C5 15 3 11 2 6c4 3 7 3 9 3l1-3 1 3c2 0 5 0 9-3-1 5-3 9-8 9z',coin:'M12 4a8 8 0 1 0 .1 0M14.500 9c-1-1.200-5-1.500-5 1s5 1.500 5 4-4 2.200-5 1M12 6.500v11',leaf:'M5 19C4 9 10 4 20 4c0 10-5 16-13 14M5 19c3-5 6-8 10-10',sun:'M12 8a4 4 0 1 0 .1 0M12 2.500v2.500M12 19v2.500M2.500 12H5M19 12h2.500M5.300 5.300L7 7M17 17l1.700 1.700M18.700 5.300L17 7M7 17l-1.700 1.700',dove:'M3 13c4 1 6 0 8-3 1-3 3-4 5-4l4 1-3 2c0 6-4 9-9 9l-3 2 1-3c-2-1-3-2-3-4M11 10C9 8 7 6 4 6c0 3 2 5 4 6',wind:'M3 9h10a3 3 0 1 0-3-3M3 13h15a3 3 0 1 1-3 3M3 17h7a2 2 0 1 1-2 2',tree:'M12 21v-6M12 3l5 6h-3l4 6H6l4-6H7z',globe:'M12 4a8 8 0 1 0 .1 0M4 12h16M12 4c-5 5-5 11 0 16M12 4c5 5 5 11 0 16',ledger:'M6 3h12v18H6zM9 8h6M9 12h6M9 16h3',scroll:'M7 4h11v13a3 3 0 0 1-3 3H6a2 2 0 0 1-2-2v-1h9v1a2 2 0 0 0 2 2M7 4v13M10 8h5M10 12h5',ring:'M12 5a7 7 0 1 0 .1 0M12 9a3 3 0 1 0 .1 0',fist:'M7 11V7a1.500 1.500 0 0 1 3 0V6a1.500 1.500 0 0 1 3 0v1a1.500 1.500 0 0 1 3 0v1a1.500 1.500 0 0 1 2 1.500V13c0 3-2 4.500-3 5v3H9v-3c-2-1-4-3-4-5 0-1.500 1-2 2-2h5',quill:'M20 3C10 4 6 10 5 19M5 19l-1 2M7 14c6 0 10-3 13-11M9 10h5',key:'M8 11a4 4 0 1 0 .1 0M12 15h9M18 15v3M21 15v3',tent:'M3 19L12 5l9 14zM12 5v14M9 19l3-5 3 5',half:'M12 4a8 8 0 1 0 .1 0M6.300 17.700L17.700 6.300',cog:'M4 14a4 4 0 1 0 8 0 4 4 0 0 0-8 0M12 8a4 4 0 1 0 8 0 4 4 0 0 0-8 0',link:'M10 14a4 4 0 0 1 0-6l2-2a4 4 0 0 1 6 6l-1 1M14 10a4 4 0 0 1 0 6l-2 2a4 4 0 0 1-6-6l1-1',person:'M12 4a3.500 3.500 0 1 0 .1 0M5 20c0-8 14-8 14 0',stall:'M4 9l2-4h12l2 4zM4 9c0 3 4 3 4 0 0 3 4 3 4 0 0 3 4 3 4 0 0 3 4 3 4 0M6 12v8h12v-8',cube:'M12 3l8 4.500v9L12 21l-8-4.500v-9zM4 7.500l8 4.500 8-4.500M12 12v9'};
/* ---------- finding the part a point is in ---------- */
// How far a point is from a part: nothing inside it, and the distance to its edge outside
const idDs=(c,k)=>{const q=IDL[k].q,dx=Math.max(q[0]-c[0],0,c[0]-q[2]),dy=Math.max(q[1]-c[1],0,c[1]-q[3]);return Math.hypot(dx,dy)+Math.hypot(IDL[k].x-c[0],IDL[k].y-c[1])*.001};
const idNear=(c,n=6)=>Object.keys(IDL).map(k=>[k,idDs(c,k)]).sort((a,b)=>a[1]-b[1]).slice(0,n).map(z=>z[0]);
/* ---------- caucuses and ideas ---------- */
// The caucuses of one party that share an ideology, the closest first
const ilIn=(p,k)=>{const q=IDL[k];return q?[...q.P,...q.S].filter(z=>z[0]==p).map(z=>z[1]):[]},cauT=(p,k)=>(CAU[p]||[]).find(z=>z[0]==k),
 // every ideology a caucus is at home with, then the ones it overlaps
 cauIl=(p,c)=>{const h=[],o=[];for(const k in IDL){if(IDL[k].P.some(z=>z[0]==p&&z[1]==c))h.push(k);else if(IDL[k].S.some(z=>z[0]==p&&z[1]==c))o.push(k)}return[h,o]};
// What the members of each caucus usually believe
const ILW=Object.fromEntries('Dprog prog 5 socdem 4 demsoc 3 leftpop 3 liberal 1 libleft .6 marksoc .3|Dmod liberal 5 soclib 4 third 3 neolib 2 prog 1 socdem 1 centrism 1 greenlib .7 techno .5|Dcon chrdem 3 liberal 2 conserv 2 centrism 2 fiscon 1.5 neolib 1 third 1 soccon .6 nation .3|Rmod conserv 4 neolib 2 fiscon 2 centrism 1.5 chrdem 1.5 greencon 1.2 classlib 1 liberal .5 libright .4|Rcon conserv 5 fiscon 3 soccon 3 constcon 3 neocon 2 libright .8 neolib .5 paleo .3|Rnat rpop 5 natcon 4 nation 2 paleo 2 conserv 1 soccon 1|Genv enviro 5 greenlib 3 prog 2 socdem 1 libleft .5|Gfun ecosoc 5 libsoc 2 demsoc 2 marksoc 1 mutual .3|Lsoc libleft 5 classlib 1 soclib 1 mutual .6 anind .5|Lrgt libright 5 minarch 3 classlib 2 ancap .8 agorism .4|Ffl centrism 4 techno 3 liberal 2 soclib 2 prog 1 third 1|Ffr centrism 4 techno 3 fiscon 2 classlib 1 conserv 1 neolib 1|I0 socdem 3 prog 2 leftpop 3 enviro 2 demsoc 1|I1 liberal 3 soclib 2 leftpop 2 centrism 3 greenlib 1|I2 centrism 5 techno 3 third 2 chrdem 2 liberal 1|I3 centrism 3 fiscon 3 classlib 2 greencon 2 conserv 2|I4 rpop 3 natcon 2 constcon 2 libright 3 paleo 1'.split('|').map(l=>{const a=l.split(' '),o=[];for(let i=1;i<a.length;i+=2)o.push([a[i],+a[i+1]]);return[a[0],o]}));
const ilPk=(c,f)=>{const l=ILW[c]||ILW.I2,T=sum(l.map(z=>z[1]));let r=hsh('il24'+f)*T;for(const[k,w]of l){r-=w;if(r<=0)return k}return l[0][0]};
const idOf=p=>{if(p.il&&IDL[p.il])return p.il;if(p.id===0||p.pos)return idNear(posXY(p.pos),1)[0];const c=cauOf(p);return ilPk(c?p.p+c[0]:'I'+(p.ideo<-45?0:p.ideo<-14?1:p.ideo<15?2:p.ideo<46?3:4),p.f)},idName=p=>IDL[idOf(p)].n;
// Where someone stands: your own positions, or a spot inside the part that fits them
const cmpOf=p=>{if(p.id===0||p.pos)return posXY(p.pos);const q=IDL[idOf(p)].q,m=.14,r=(a,b,s)=>Math.round(a+(b-a)*(m+(1-2*m)*hsh(s+p.f)));return[r(q[0],q[2],'cx'),r(q[1],q[3],'cy')]};
// The caucus an ideology points to: one that is at home there, then one that overlaps, then the closest platform
const ilBs=(p,k,f)=>{const g=t=>IDL[k][t].filter(z=>z[0]==p).map(z=>z[1]),h=g('P'),o=g('S'),q=l=>l.includes(f)?f:l[0];return h.length?q(h):o.length?q(o):f},
 ilCau=(p,k)=>ilBs(p,k,cauFit(p,posFrom(k))),
 ilFit=(p,pos)=>{const c=posXY(pos),L=idNear(c,99);if(!CAU[p])return[L[0],null];const X_=CAU[p].find(z=>{const q=cposOf(p,z[0]);return Object.keys(ISS).every(i=>q[i]==(pos[i]||0))});if(X_){const m=L.find(k=>IDL[k].P.some(z=>z[0]==p&&z[1]==X_[0]));return[m&&idDs(c,m)<45?m:L[0],X_[0]]}return[L[0],ilBs(p,L[0],cauFit(p,pos))]},
 cauBest=m=>!CAU[m.p]?null:m.il&&IDL[m.il]?ilBs(m.p,m.il,cauFit(m.p,m.pos||posFrom(m.il))):m.pos?ilFit(m.p,m.pos)[1]:cauFit(m.p,m.pos);
// Chips that link an ideology to its caucuses
const ilChp=(k,p)=>{const q=IDL[k],one=(z,h)=>{const c=cauT(z[0],z[1]);return c?`<span class="ilk ${h?'h':''} ${p&&z[0]!=p?'o':''}" style="--c:${rgb(c[4])}"><i></i>${esc(c[1])}</span>`:''};return q.P.length+q.S.length?`<div class="ilks">${q.P.map(z=>one(z,1)).join('')}${q.S.map(z=>one(z,0)).join('')}</div>`:'<div class="ilks"><span class="ilk n">No Party Caucus</span></div>'};
// Labels from older careers move to the closest part of the new compass
const IL_OLD={marx:'marxlen',ancom:'libsoc',eco:'ecosoc',state:'statesoc',labour:'socdem',csoc:'chrdem',green:'enviro',modlib:'liberal',southpop:'leftpop',agrar:'chrdem',region:'centrism',digi:'libleft',leftlib:'libleft',blue:'chrdem',cent:'centrism',radcent:'centrism',commu:'chrdem',georg:'libleft',authdem:'techno',onena:'greencon',rocke:'greencon',main:'conserv',fisc:'fiscon',classic:'classlib',ordo:'neolib',libcon:'constcon',libert:'libright',paleolib:'minarch',trad:'soccon',relig:'soccon',authnat:'nation',theo:'soccon'};
mig=(o=>function(){o();for(const p of Object.values(G.pols||{}))if(p.il&&!IDL[p.il]){const n=IL_OLD[p.il];if(n)p.il=n;else delete p.il}})(mig);
// Older stories use the caucus names of today
const CAU_OLD=[['Nationalist Republican','Right Populist Republican'],['Green Environmentalists','Environmentalist Greens'],['Green Environmentalist','Environmentalist Green'],['Green Fundamentalists','Fundamentalist Greens'],['Green Fundamentalist','Fundamentalist Green'],['Social Libertarians','Libertarian Left'],['Social Libertarian','Left Libertarian'],['Right Libertarians','Libertarian Right']];
const cuWalk=(o,d=0)=>{if(!o||typeof o!='object'||d>5)return;for(const k in o){const v=o[k];if(typeof v=='string'){if(/ublican|Greens?\b|ibertarian|nvironmentalist/.test(v))for(const[a,b]of CAU_OLD)if(v.includes(a))o[k]=(o[k]).split(a).join(b)}else if(v&&typeof v=='object')cuWalk(v,d+1)}};
mig=(o=>function(){o();if(!G.cu24){G.cu24=1;cuWalk(G.bbn);cuWalk(G.news);cuWalk(G.hist)}})(mig);
