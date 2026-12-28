// THE BALLOT BOX: one way to mark a winner and one way to show a party. A circle in the winner's color with a white check, and a small shaded tag beside the name
const tkC=c=>c&&/^[A-Z]\w{0,3}$/.test(c)&&pty(c)?css(solid(c)):c||'currentColor',
 wtk=(c,z=16,t='Winner')=>`<svg class="wtk" viewBox="0 0 20 20" width="${z}" height="${z}" role="img" aria-label="${t}"><circle cx="10" cy="10" r="10" fill="${tkC(c)}"/><path d="M5.600 10.500l3.100 3.200 5.900-7" fill="none" stroke="#fff" stroke-width="2.550" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
 // the same mark inside a drawing, just after a word
 wtkS=(x,y,c,z=11)=>`<g transform="translate(${(+x).toFixed(1)} ${(+y-z/2).toFixed(1)}) scale(${(z/20).toFixed(3)})"><circle cx="10" cy="10" r="10" fill="${tkC(c)}"/><path d="M5.600 10.500l3.100 3.200 5.900-7" fill="none" stroke="#fff" stroke-width="2.550" stroke-linecap="round" stroke-linejoin="round"/></g>`,
 txW=(t,fs,b=600)=>{const g=(txW.c??=document.createElement('canvas').getContext('2d'));g.font=`${b} ${fs}px Franklin,Arial,sans-serif`;return g.measureText(t).width},
 // A small logo on election night and TV. Everywhere else the party has its full name
 pfn=(p,x='',b='')=>{const q=pty(p);return q?`<span class="pfn ${x}" style="--c:${css(txc(solid(p)))}">${esc(q.a||q.m)}${b&&b!=p?'-'+b:''}</span>`:''},ntOn=()=>typeof NT!='undefined'&&NT&&V.v=='night'&&!dlg.open,pabA=(p,x='',b='')=>ntOn()?pab(p,x,b):pfn(p,x,b),
 // The party's own logo stands in for its letters. Point at it to read the name
 ptTip=(p,b='')=>{const q=pty(p);return q?(q.n&&/party/i.test(q.n)?q.n:p=='I'?'Independent':/party$/i.test(q.a||'')?q.a:(q.a||q.m)+' Party')+(b&&b!=p?', Votes With '+pplu(b):''):''},pab=(p,x='',b='')=>{const q=pty(p);return q?`<i class="pmk ${x}" role="img" data-pt="${esc(ptTip(p,b))}" aria-label="${esc(ptTip(p,b))}">${plogo(p,17)}</i>`:''};
// "J. Navarro", as results pages write it
const nmF_=n=>{const a=String(n||'').split(' ');return a.length>1?a[0][0]+'. '+a.slice(1).join(' '):a[0]};
// Both winners of a shared or top-two contest, each with a mark
const advH=g=>advW(g,c=>`${wtk(c.p,14)} ${esc(c.n)}, ${esc(ptyA(c.p))}`);
/* ---------- older stories: state names without dots ---------- */
const OLDAP={AL:'Ala.',AK:'Alaska',AZ:'Ariz.',AR:'Ark.',CA:'Calif.',CO:'Colo.',CT:'Conn.',DE:'Del.',FL:'Fla.',GA:'Ga.',IL:'Ill.',IN:'Ind.',KS:'Kan.',KY:'Ky.',LA:'La.',MD:'Md.',MA:'Mass.',MI:'Mich.',MN:'Minn.',MS:'Miss.',MO:'Mo.',MT:'Mont.',NE:'Neb.',NV:'Nev.',OK:'Okla.',OR:'Ore.',PA:'Pa.',TN:'Tenn.',TX:'Texas',VT:'Vt.',VA:'Va.',WA:'Wash.',WV:'W.Va.',WI:'Wis.',WY:'Wyo.'};
const apRx=O1('aprx',()=>new RegExp('\\b('+Object.values(OLDAP).map(z=>z.replace(/\./g,'\\.')).join('|')+'|[A-Z]\\.[A-Z]\\.)(?= (?:House|Senate|Legislative) (?:District|,)| (?:District \\d|At-Large District|U\\.S\\. House,))','g')),apB=Object.fromEntries(Object.entries(OLDAP).map(([k,v])=>[v,k])),apFix=t=>typeof t=='string'&&/\./.test(t)||/^(Alaska|Texas) /.test(t)?t.replace(apRx,(m,a)=>apB[a]||a.replace(/\./g,'')):t;
const apWalk=o=>{if(Array.isArray(o)){for(let i=0;i<o.length;i++)typeof o[i]=='string'?o[i]=apFix(o[i]):o[i]&&typeof o[i]=='object'&&apWalk(o[i])}else if(o&&typeof o=='object')for(const k in o)typeof o[k]=='string'?o[k]=apFix(o[k]):o[k]&&typeof o[k]=='object'&&apWalk(o[k])};
WEEKLY.push(()=>{if(!G.ap23){G.ap23=1;apWalk(G.bbn);apWalk(G.news);apWalk(G.hist)}});
