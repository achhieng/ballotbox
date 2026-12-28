// THE BALLOT BOX: flags for the Midwest Republic and Appalachia, and for the new states along the mountains
const A4FL={
 // three equal stripes: white, blue and gold
 mw:{r:1.6667,l:(w,h)=>[f9B(0,0,w,h/3+.6,'#ffffff'),f9B(0,h/3,w,h/3+.6,'#0052a5'),f9B(0,h*2/3,w,h/3,'#ffcc00')],s:{em:'wht',fr:'gold',c:['#0052a5','#ffcc00','#fbf7ea']}},
 // gold peaks hang from the top, green ones stand along the bottom, and a star cut from straight lines sits on navy between them
 app:{r:1.6667,l:(w,h)=>{const zz=(a,b)=>{const p=[];for(let i=0;i<=10;i++)p.push([i/10,i%2?b:a]);return p},st=[[586,200],[666,280],[746,200],[746,320],[866,320],[786,400],[866,480],[746,480],[746,600],[666,520],[586,600],[586,480],[466,480],[546,400],[466,320],[586,320]];return[f9B(0,0,w,h,'#102050'),f9T(0,0,w,h/4,'#ffd000',[[0,0],[1,0],...zz(1/3,1).reverse()]),f9T(0,h*3/4,w,h/4,'#579b4a',[[0,1],[1,1],...zz(2/3,0).reverse()]),f9T(w*466/1333,h/4,w*400/1333,h/2,'#ede8d5',st.map(([a,b])=>[(a-466)/400,(b-200)/400]))]},s:{em:'mtn',fr:'gold',c:['#102050','#ffd000','#ede8d5']}}};
const a4Dc=(k,t)=>{const q=A4FL[k];return t=='seal'?s9Mk(NPRE[k].n,q.s):{k:'flag',w:Math.round(400*q.r),h:400,bg:'#ffffff',l:q.l(Math.round(400*q.r),400)}};
nNew=(o=>function(k){const q=o(k);if(A4FL[k]){NX.fld=a4Dc(k,'flag');NX.fl=fxSvg(NX.fld);NX.sed=a4Dc(k,'seal');NX.se=fxSvg(NX.sed)}return q})(nNew);
nAutoF=(o=>q=>{const k=Object.keys(A4FL).find(z=>NPRE[z]===q);if(!k)return o(q);const s=nAutoF[k]??=fxSvg(a4Dc(k,'flag'));return`<img class="nfl" src="${esc(nUri(s))}" alt="Flag of ${esc(q.n)}">`})(nAutoF);
/* ---------- the states ---------- */
Object.assign(F9ST,{
 Allegheny:[(w,h)=>[f9B(0,0,w,h,'#23303f'),f9T(0,0,w,h,'#e0ae35',[[0,.62],[.2,.4],[.36,.56],[.56,.26],[.76,.52],[.88,.4],[1,.54],[1,.68],[.88,.54],[.76,.66],[.56,.4],[.36,.7],[.2,.54],[0,.76]]),f9B(0,h*.86,w,h*.14,'#8c2f2a')],{em:'fac',fr:'mill',c:['#23303f','#e0ae35','#f4efe2']}],
 'Ohio Valley':[(w,h)=>[...f9H(w,h,[['#2f6b46',1],['#f4efe2',.16],['#2a5f9e',.7],['#f4efe2',.16],['#2f6b46',1]]),f9N('leaf',w/2,h/2,h*.5,'#f4efe2')],{em:'brg',fr:'bead',c:['#2f6b46','#d2a441','#f6f1e2']}],
 Franklin:[(w,h)=>[f9B(0,0,w,h,'#8e2331'),f9T(0,0,w,h,'#f6f1e2',[[0,0],[.5,.5],[0,1]]),f9T(0,0,w,h,'#17264a',[[0,.1],[.4,.5],[0,.9]]),f9N('star5',w*.135,h*.5,h*.24,'#f6f1e2')],{em:'oak',fr:'rope',c:['#8e2331','#d9b25a','#f6f1e2']}],
 'Blue Ridge':[(w,h)=>[f9B(0,0,w,h,'#cfe0ea'),f9T(0,0,w,h,'#7fa6c4',[[0,.5],[.18,.34],[.34,.46],[.52,.28],[.7,.44],[.86,.32],[1,.42],[1,1],[0,1]]),f9T(0,0,w,h,'#3f6f9c',[[0,.66],[.22,.52],[.42,.64],[.62,.48],[.8,.62],[1,.52],[1,1],[0,1]]),f9T(0,0,w,h,'#173a63',[[0,.84],[.2,.72],[.46,.84],[.68,.7],[1,.82],[1,1],[0,1]])],{em:'mtn',fr:'rope',c:['#173a63','#c9a24a','#f3f6f4']}],
 Coosa:[(w,h)=>[f9B(0,0,w,h,'#f4efe2'),f9T(0,0,w,h,'#1f6f78',[[0,.7],[1,.02],[1,.3],[0,.98]]),f9T(0,0,w,h,'#b4532a',[[0,0],[.42,0],[0,.29*1]])],{em:'pin',fr:'bead',c:['#1f6f78','#d2a441','#f6f1e2']}]});
