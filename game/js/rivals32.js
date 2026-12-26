// THE BALLOT BOX: rivals who think. They read the race each week, change plans, answer attacks and make mistakes. Also the census: new seat counts apply the week they come out
/* ---------- plans ---------- */
const RVP={tour:['Courting Your Voters','works the group that likes you most'],shake:['New Campaign Team','replaces the campaign manager'],hit:['On the Attack','goes after you in every speech'],ans:['Answering Your Ads','puts out an ad that answers yours'],save:['Saving for the Final Weeks','cuts spending and saves for the end'],push:['Final Push','spends what is left on the last weeks'],safe:['Protecting a Lead','plays it safe and takes few questions'],home:['On Your Home Ground','opens an office where you work most'],map:['Chasing Close States','moves staff to the closest states'],broad:['Moving to the Center','softens a few positions']},
 rvPlan=c=>c.pv&&RVP[c.pv.k]?RVP[c.pv.k][0]:'';
// How hard a rival can answer. It grows as the rival falls behind and has a ceiling for the whole race
const RVX=16;
function rvThink(r,S,left,d){const my=mine(r),t=typ(r.s),K=OFF[t].K,gen=r.stage=='general',J=jungle(r.s),me_=S[0]||0,note=(c,x)=>{(r.ai=r.ai||[]).unshift([G.w,c.id,x]);if(r.ai.length>14)r.ai.length=14},
 rv=r.c.filter(c=>c.id!==0&&!c.out&&c.vb==null&&(gen||J||c.p==my.p)).sort((a,b)=>(S[b.id]||0)-(S[a.id]||0)).slice(0,gen?1:3);
 for(const c of rv){const p=P(c.id);if(!p)continue;const gap=(S[c.id]||0)-me_,lead=c===rv[0],by=G.lean[r.s]!=null&&gen?(c.p=='D'?1:-1)*(r.lean||0):0,sk=.75+(p.int+p.cha)/400;let v=c.pv;
  c.rb??=0;
  // choose a plan for a few weeks at a time
  if(!v||G.w>=v.u){const o=[],hit=(my.hitw||0)>=G.w-3,ti=my.bl.indexOf(Math.max(...my.bl)),ld=gap>7,bd=gap<-5;
   if(left<=4)o.push(['push',6]);else if(left>16&&left<34&&c.cash<K*14)o.push(['save',1.4]);
   if(hit)o.push(['ans',3.2]);if(ld)o.push(['safe',4]);else o.push(['tour',2.2+(bd?1:0)]);
   if(bd&&left>5&&!(c.shk>1))o.push(['shake',1.6+(gap<-12?1.4:0)]);if(!ld)o.push(['hit',(p.f%4==2?2.4:1.1)+(bd?.8:0)]);if(gen&&t=='p'&&left<24)o.push(['map',2.4]);else if(my.co&&Object.keys(my.co).length&&!ld)o.push(['home',1.4]);if(gen&&Math.abs(p.ideo)>34&&left>8&&!c.brd)o.push(['broad',1.3]);
   let x=rnd()*sum(o.map(q=>q[1])),k=o[0][0];for(const q of o){x-=q[1];if(x<=0){k=q[0];break}}
   const was=v&&v.k;v=c.pv={k,u:G.w+(k=='push'?left+1:k=='shake'?5:RI(3,5)),b:ti};if(k=='shake')c.shk=(c.shk||0)+1;if(k!=was&&lead)note(c,k=='tour'?'Spends the week with '+BLOC[ti].toLowerCase().replace(/^(urban|suburban|rural)$/,'$1 voters'):RVP[k][1][0].toUpperCase()+RVP[k][1].slice(1));
   if(lead&&k!=was&&['shake','broad','push'].includes(k)&&rnd()<.6)say(p.n+(k=='shake'?' replaces the campaign manager and promises a new start.':k=='broad'?' softens several positions to reach the middle.':' starts a final push in the last weeks.'),'you')}
  // the work of the week. Behind and capable means more; a safe lead means less
  const ga=gen||J?gap:gap*.5,f=d*sk*clamp(.36+(-ga)*.052,.18,1.5)*clamp(1-by/60,.7,1.1)*(lead?1:.55)*(c.rb<RVX?1:.25)*(G.w%2?1.1:.9);let g=0;
  if(v.k=='tour'){c.bl[v.b]+=.42*f;my.bl[v.b]-=.12*f;c.mom+=.35*f;g=.35*f}
  else if(v.k=='shake'){c.org+=1.7*f;c.mom+=.95*f;g=.5*f}
  else if(v.k=='hit'){my.mom-=.9*f;my.neg+=.3*f;c.neg+=.14*f;g=.4*f;if(rnd()<.07){c.mom-=3;c.neg+=.8;if(lead)note(c,'An attack on you backfires')}}
  else if(v.k=='ans'){c.neg*=.8;c.mom+=.9*f;g=.3*f}
  else if(v.k=='save'){c.cash+=K*.8*f;c.mom-=.12}
  else if(v.k=='push'){const x=Math.min(c.cash*.5,K*7);c.cash-=x;c.sp=(c.sp||0)+x;c.mom+=x/K*.34*sk;c.nr+=x/K*.3;c.org+=.8*f;g=.4}
  else if(v.k=='safe'){c.mom-=.55;c.cash+=K*.3}
  else if(v.k=='home'){c.fd=clamp((c.fd||0)+.17*f,0,4.2);g=.25*f}
  else if(v.k=='map'){if(c.st){const u=Object.keys(EVS).map(s=>[s,Math.abs(stateD(r,s)-50)]).sort((a,b)=>a[1]-b[1]).slice(0,6);for(const[s]of u)if(rnd()<.5)c.st[s]=clamp((c.st[s]||0)+1.5*f,-20,25);g=.3*f}}
  else if(v.k=='broad'&&!c.brd){c.brd=1;c.bl=c.bl.map((x,i)=>x+(i==1?.9:i==5?.4:-.15));g=.5}
  c.rb+=g;
  // everyone makes mistakes, and front-runners make the ones people remember
  if(lead&&left>1&&rnd()<(gap>7?.075:gap>2?.045:.022)){const h=R(3,6.5)*(gap>10?1.35:1)*(1.25-p.int/260),w=pick(['A bad interview runs all week','Old expense claims come up again','A top aide resigns','A joke at a rally goes wrong','Skips a town hall and voters notice','Cannot explain the cost of a promise']);c.mom-=h;c.neg+=h*.09;note(c,w);if(rnd()<.6)say(p.n+(w[0]=='A'||w[0]=='O'?': '+w[0].toLowerCase()+w.slice(1)+'.':' '+w[0].toLowerCase()+w.slice(1)+'.'),'you')}
  trim(c)}
 // a runaway front-runner brings the others together
 if(r.stage=='primary'&&!J&&left>2&&me_>46){const l=r.c.filter(c=>c.p==my.p&&!c.out&&c.id!==0&&c.vb==null).sort((a,b)=>(S[b.id]||0)-(S[a.id]||0));if(l.length>1&&rnd()<(l.length>2?.13:.07)*d){const a=l[0],z=l[l.length-1],pz=P(z.id);if((S[z.id]||0)<17&&(pz.r||0)<18){z.out=1;z.quit=1;a.end+=4.5;a.mom+=3;a.org+=z.org*.25;a.cash+=z.cash*.5;note(z,'Drops out and backs '+P(a.id).n);say(pz.n+' drops out and backs '+P(a.id).n+' to stop you.','you')}}}
 trim(my)}
aiRace=(o=>function(r){o(r);const my=mine(r);if(!my||my.out||r.stage=='done')return;const t=typ(r.s),dec=r.stage=='general'?r.gw:r.stage=='runoff'?r.rw:t=='p'?weekOf(r.y,6,4):r.pw,left=Math.max(0,dec-G.w);if(left>40)return;const s=shares(r),S={};r.c.forEach((c,i)=>S[c.id]=s[i]);rvThink(r,S,left,G.diff*({p:.5,n:1,r:1.4}[op('ai')]||1))})(aiRace);
// Attack ads and attack weeks get an answer
act=(o=>function(k,x){const r=o(k,x),q=k=='neg'&&!r.e&&myRace();if(q){const c=mine(q);if(c)c.hitw=G.w}return r})(act);
/* ---------- the census ---------- */
// New seat counts apply the week the count comes out, so new districts can be drawn right away
census=(o=>function(){o();if(year()%10==0&&G.cen&&G.cen.y==year()&&!G.cen.ok&&G.w>=weekOf(year(),12,18)){const c=G.cen.ch[G.st];if(c&&c[1]>1)G.cen.nw=c}})(census);
// A map drawn in the last days of a census year counts as the new one
enactMap=(o=>function(a,by,S,k='h',nm,n_){const r=o(a,by,S,k,nm,n_);if(k=='h'&&(!S||S==G.st)&&G.cen){if(year()%10==0&&G.cen.y==year())G.redY=year()+1;G.cen.nw=null}return r})(enactMap);
tick=(o=>function(){const v=o.apply(this,arguments),y=year();if(G&&y%10==1&&G.w>=weekOf(y,10,1)&&G.redY!=y&&G.redY!=y+0&&cmnS(G.st)&&!(fdWho()==2&&(G.fcy||0)>=y)&&ST[G.st].h>1&&G.cen&&G.cen.y==y-1&&!G.redo){G.redY=y;G.redo={mode:'fair'}}return v})(tick);
