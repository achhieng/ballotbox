// THE BALLOT BOX: under mixed voting, how each district picks its member. Most votes can win, or voters rank the candidates, and the paper, the count and the law books follow
/* ---------- the choices ---------- */
const M9D=[['fptp','Most Votes Wins','One mark for a candidate. Whoever has the most votes takes the district.'],['irv','Preferential Voting','Voters number the candidates. The last one drops out and those votes move on, until somebody has a majority.'],['ro','Two Rounds','The top two meet again when nobody passes half.']],
M9R=[['some','As Many as You Like','A ballot stops counting when everyone it ranks is out.'],['all','Every Candidate','A ballot counts to the end, and one with a number missing does not count at all.'],[3,'Up to Three','Short and quick, but more ballots run out before the end.'],[5,'Up to Five','Most ballots last to the final count.']];
// Whether voters rank anybody under these rules
const m9Rk=c=>['irv','stv'].includes(c.sys)||NLS(c.sys)&&nDr(c)=='irv',m9Cl=(v,n)=>{if(['irv','ro'].includes(v.dr))n.dr=v.dr;if(v.rk=='all'||v.rk==3||v.rk==5)n.rk=v.rk=='all'?'all':+v.rk},m9Bk=(c,R)=>{const rk=NLS(c.sys)&&nDr(c)=='irv'&&R.length>2;return{...(rk?{dk:'rank'}:{}),...(m9Rk(c)&&c.rk&&c.rk!='some'?{full:c.rk}:{})}},m9Tx=(L,v)=>(L.find(z=>String(z[0])==String(v))||L[0])[2];
// The same two choices, for a law, for one state and in the maker
const m9Dg=(d,sg)=>`${NLS(d.sys)?`<div><h3>How Districts Are Won</h3>${sg('dr',M9D.map(z=>[z[0],z[1]]))}<p class="s">${m9Tx(M9D,d.dr)}</p></div>`:''}${m9Rk(d)?`<div><h3>How Many to Rank</h3>${sg('rk',M9R.map(z=>[z[0],z[1]]))}<p class="s">${m9Tx(M9R,d.rk)}</p></div>`:''}`,
m9Fr=k=>{const c=NX[k],P_=k+'.';return[...(NLS(c.sys)?[fr('How Districts Are Won',nG(P_+'dr',M9D.map(z=>[z[0],z[1]]),c.dr||'fptp')+`<small class="s">${m9Tx(M9D,c.dr)}</small>`)]:[]),...(m9Rk(c)?[fr('How Many to Rank',nG(P_+'rk',M9R.map(z=>[z[0],z[1]]),c.rk||'some')+`<small class="s">${m9Tx(M9R,c.rk)}</small>`)]:[])]};
// They stand right under the cards that choose the system
const m9In=(h,k)=>{const L=m9Fr(k);if(!L.length)return h;const i=h.indexOf('<div class="npr sys">');if(i<0)return h;const j=h.indexOf('</div>',i)+6,m=/^<div class="[^"]*">/.exec(h.slice(j));return m?h.slice(0,j)+m[0]+L.join('')+h.slice(j+m[0].length):h.slice(0,j)+frm(...L)+h.slice(j)};
nChC=(o=>function(k,t){const h=o(k,t);return k=='up'&&!NX.up.on?h:m9In(h,k)})(nChC);nChS=(o=>function(k,t){const h=o(k,t);return NX[k].on?m9In(h,k):h})(nChS);
// How much minor parties are squeezed where only the most votes win
const M9T=[[.4,'Few Voters','Most people vote for their favorite, whatever the odds.'],[1,'Many Voters','When a favorite cannot win, most people move to the closer of the two leaders. A strong local campaign holds on to its own.'],[1.4,'Most Voters','Races come down to two candidates almost everywhere.']];
NVW.vot=(o=>function(){const h=o.call(this);return NX.st.length?h+card('Voting Tactically',frm(fr('Who Switches',nG('tac',M9T.map(z=>[z[0],z[1]]),NX.tac??1)+`<small class="s">${(M9T.find(z=>z[0]==(NX.tac??1))||M9T[1])[2]} It matters in seats that go to whoever has the most votes.</small>`))):h})(NVW.vot);
nCleanIn=(o=>function(d){const r=o(d);if(M9T.some(z=>z[0]===+d.tac))r.tac=+d.tac;else delete r.tac;return r})(nCleanIn);
/* ---------- the ballot ---------- */
fillBallot=(o=>function(k){o(k);if(!BL||!BL.C||k=='clr')return;const L=BL.C.filter(c=>c.k=='mix'&&c.dk=='rank');if(!L.length)return;const keep={...BL.pick};for(const c of L)c.k='rank';try{o(k)}finally{for(const c of L)c.k='mix'}for(const c of L)if(BL.pick[c.id])keep[c.id]=BL.pick[c.id];BL.pick=keep;for(const c of BL.C)if(c.full=='all'&&Array.isArray(BL.pick[c.id])){const a=BL.pick[c.id].filter(Boolean);for(const q of c.rows)if(!a.includes(b31Id(q)))a.push(b31Id(q));BL.pick[c.id]=a}})(fillBallot);
b31Smp=(o=>function(){const r=o.apply(this,arguments);if(r&&r.E&&r.sy&&['pr','ams'].includes(r.sy.ch))for(const s of r.l){const R=r.E.r[s],f=m9W(s);if(f.dr==1&&R.c.length>2){R.dk='rank';if(f.rk)R.full='all'}}return r})(b31Smp);
/* ---------- the main game: the same choices in its laws ---------- */
const m9Lw=(n,L)=>{const a=PRM[n];if(a&&!a.some(z=>z.n==L[0].n))a.push(...L)};
m9Lw('Proportional representation',[optQ('How Districts Are Won',['Most Votes Wins','Preferential Voting'],0,-2),optQ('How Many to Rank',['As Many as You Like','Every Candidate'],0)]);
m9Lw('Additional Member System',[optQ('How Districts Are Won',['Most Votes Wins','Preferential Voting'],0,-2),optQ('How Many to Rank',['As Many as You Like','Every Candidate'],0)]);
m9Lw('Multi-member districts',[optQ('How Many to Rank',['As Many as You Like','Every Candidate'],0)]);
m9Lw('Ranked-choice voting',[optQ('How Many to Rank',['As Many as You Like','Every Candidate'],0)]);
const m9Ix=(n,q)=>(PRM[n]||[]).findIndex(z=>z.n==q);
applySy=(o=>function(b){o(b);const p=POL[b.pol];if(!p||!p.sy||!PRM[p.n])return;const W=G.law[b.l],v=b.val&&b.val.length?b.val:pdef(b.pol),g=q=>{const i=m9Ix(p.n,q);return i<0?0:v[i]??0};if(p.n=='Proportional representation'&&W.mmp){W.mmp.dr=g('How Districts Are Won');W.mmp.rk=g('How Many to Rank')}if(p.n=='Additional Member System'&&W.ams){W.ams.dr=g('How Districts Are Won');W.ams.rk=g('How Many to Rank')}if(p.n=='Multi-member districts')W.mmr=g('How Many to Rank');if(p.n=='Ranked-choice voting'&&W.rcv)W.rcv.full=g('How Many to Rank')?'all':0})(applySy);
unSy=(o=>function(l,p){o(l,p);if(p.n=='Multi-member districts')delete G.law[l].mmr})(unSy);
// The rule for the district half of a mixed chamber. Games from before keep what they had
const m9W=s=>{const l=OFF[typ(s)].l,W=(G.law||{})[l]||{},r=(m9W.o||sysOf)(s);return(r.ch=='pr'?W.mmp:r.ch=='ams'?W.ams:null)||{}};
sysOf=(o=>{m9W.o=o;return function(s){const r=o(s);if(r.ch=='pr'||r.ch=='ams'){const f=m9W(s);if(f.dr!=null&&r.g!='ro')r.g=f.dr?'rcv':'fptp'}return r}})(sysOf);
/* ---------- the main game: voters who think ahead ---------- */
// In a race that goes to whoever has the most votes, supporters of a minor candidate who cannot win drift to the better of the leaders. Names and organizers on the ground hold on to them
shares=(o=>function(r,n=0){const l=o(r,n);if(!r||r.scn||r.stage!='general'||typ(r.s)=='p'||!r.c||r.c.filter(c=>!c.out).length<3)return l;const g=sysOf(r.s).g,k={fptp:.55,ro:.18}[g];if(!k)return l;const ix=l.map((v,i)=>i).filter(i=>!r.c[i].out&&l[i]>0).sort((a,b)=>l[b]-l[a]);if(ix.length<3||l[ix[2]]<5)return l;const T=sum(ix.map(i=>l[i]))||1,q=tacV(ix.map(i=>l[i]/T),ix.map(i=>pfXY(P(r.c[i].id)||{ideo:(pty(r.c[i].p)||{}).ideo??0})),ix.map(i=>{const c=r.c[i];return clamp(((c.org||10)-10)/75*.55+((c.nr||0)-30)/100*.4,0,.85)}),k);ix.forEach((i,j)=>l[i]=q[j]*T);return l})(shares);
