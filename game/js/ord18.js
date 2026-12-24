// 1.8: a city council does not pass acts. It passes ordinances, and the words on the page say so
const ordT=h=>String(h).replace(/(^|>)([^<]+)(?=<|$)/g,(m,a,t)=>a+ordW(t)).replace(/(placeholder|aria-label|title)="([^"]*)"/g,(m,k,t)=>`${k}="${ordW(t)}"`);
const ordW=t=>/\bbills?\b/i.test(t)?t.replace(/(utility|water|power|energy|heating|medical|electric|share of|household|pay(?:ing)? (?:the|their)|over) bills?\b/gi,m=>m.replace(/b(ill)/i,'\u0001$1')).replace(/\b(a|A) (new |local |city |second )?bill\b/g,(m,a,n)=>(n?a+' '+n:a+'n ')+'ordinance').replace(/\bA (New |Local )?Bill\b/g,(m,n)=>(n?'A '+n:'An ')+'Ordinance').replace(/\ba (New |Local )?Bill\b/g,(m,n)=>(n?'a '+n:'an ')+'Ordinance').replace(/\bBill(s?)\b/g,'Ordinance$1').replace(/\bbill(s?)\b/g,'ordinance$1').replace(/\u0001/g,'b'):t;
// Old careers keep the names their laws were filed under, minus the act
const ordN=t=>t.replace(/ Act( of \d{4})?$/,' Ordinance'),isOrd=b=>!!b&&b.l=='c';
bn=(o=>b=>{const t=o(b);return isOrd(b)?ordN(t):t})(bn);
bnA=(o=>b=>{if(!isOrd(b))return o(b);const t=bn(b);return b.rep||/ (Ordinance|Resolution|Plan|Bond|Budget|Measure|Amendment|Map|Seats)$|Plan to |^Repeal /i.test(t)?t:t+' Ordinance'})(bnA);
const ordHere=()=>V.v=='law'&&sub()!='arch'&&sub()!='exo'&&lawLv()=='c';
VIEW.law=(o=>()=>{const h=o();return ordHere()?ordT(h):h})(VIEW.law);
VIEW.gov=(o=>()=>{const h=o();return sub()=='local'?ordT(h):h})(VIEW.gov);
toast=(o=>function(t,...r){return o(typeof t=='string'&&ordHere()?ordW(t):t,...r)})(toast);
// Pop-ups about one ordinance
bShell=(o=>function(b,z,...r){if(isOrd(b)){z={...z};for(const f of['h','s','a','b','f'])if(typeof z[f]=='string')z[f]=ordT(z[f]);if(z.st)z.st=z.st.map(t=>typeof t=='string'&&t.length>1?ordW(t):t)}return o(b,z,...r)})(bShell);
bArt=(o=>function(a){const h=o(a),b=a.bl&&bill(a.bl);return isOrd(b)?ordT(h):h})(bArt);
A.whips=(o=>function(id,...r){const v=o.call(this,id,...r);if(isOrd(bill(id))&&dlg.open){const w=document.createTreeWalker(dlg,4);for(let n;n=w.nextNode();){const t=ordW(n.data);if(t!=n.data)n.data=t}}return v})(A.whips);
// Careers saved before this: old stories lose a doubled word, and local ones say ordinance
const ordOld=()=>{G.oft=1;const f=t=>typeof t=='string'?t.replace(/ Act of (\d{4}) Act\b/g,' Act of $1'):t,g=t=>typeof t=='string'?t.replace(/ Act( of \d{4})?\b/g,' Ordinance'):t;for(const a of G.bbn||[]){const b=a.bl&&bill(a.bl),k=isOrd(b)?t=>g(f(t)):f;a.h=k(a.h);a.d=k(a.d);a.b=(a.b||[]).map(k)}for(const n of G.news||[]){n.t=f(n.t);if(n.t.startsWith(G.city+' '))n.t=g(n.t)}};
draw=(o=>function(...a){if(G&&!G.oft)ordOld();if(G&&V.v=='law'){const c=lawLv()=='c';for(const t of NAV.law[1]){if(t[0]=='floor')t[1]=c?'Ordinances':'Bills';if(t[0]=='write')t[1]=c?'Write an Ordinance':'Write a Bill'}}return o(...a)})(draw);
