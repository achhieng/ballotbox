// THE BALLOT BOX, round 46: a story stays where you are reading it. A redraw behind the page no longer rebuilds a story that has not changed, and leaving a story remembers the place
const NW46={h:null,m:null,at:new Map},nw46M=()=>document.querySelector('.nma')||document.getElementById('main'),nw46K=()=>(NX&&V.v!='nation'||bgIs()?'n'+(NX&&NX.id):'g')+(V.art||'front'),nw46F=s=>s.replace(/(id="|url\(#|href="#)[^")]*/g,'$1');
vBbn=(o=>function(){const h=o.apply(this,arguments);NW46.n=nw46F(h)+nw46K();return h})(vBbn);
draw=(o=>function(){
 const was=NW46.h!=null&&NW46.m&&NW46.m.isConnected?NW46.m:null,y=was?was.scrollTop:0,h0=NW46.h,k0=NW46.k;if(was&&k0)NW46.at.set(k0,y);NW46.n=null;const r=o.apply(this,arguments),h=NW46.n,m=h!=null?nw46M():null;NW46.h=h;NW46.k=h!=null?nw46K():null;
 // The same story again: the page that was on screen goes back as it was, with its pictures and its place
 if(m&&was&&h===h0&&m!==was&&!was.isConnected&&m.className.replace(' kp46','')==was.className.replace(' kp46','')&&!m.querySelector('input:focus')){was.classList.add('kp46');m.replaceWith(was);was.scrollTop=y;NW46.m=was}else NW46.m=m;
 if(NW46.at.size>80)NW46.at.delete(NW46.at.keys().next().value);return r})(draw);
// Back to the front page, or back to a story, at the line you left
const nw46Y=()=>{const y=NW46.at.get(nw46K()),m=nw46M();if(m)m.scrollTop=y||0};
A.bbx=(o=>function(){const a=V.art;o.apply(this,arguments);if(a)nw46Y()})(A.bbx);
A.bbk_=(o=>function(){o.apply(this,arguments);nw46Y()})(A.bbk_);
