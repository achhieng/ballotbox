// THE BALLOT BOX: clean presets for tickets and nominees. Two names always share one size and one typeface, and nominees wear their party's colors
// Elements that share an eq number are drawn at the size of the smallest one
txtSize=(o=>function(b,e){const T=o(b,e);if(e.eq&&b.els)for(const q of b.els)if(q!==e&&q.eq===e.eq&&q.k=='t'&&!q.hid){const z=o(b,q);if(z.t&&z.z<T.z)T.z=z.z}return T})(txtSize);
const DN=(x,y1,y2,s,o)=>[T_l(x,y1,s,{...o,eq:1}),T_m(x,y2,s,{...o,eq:1,...(o.c2!=null?{c:o.c2}:{})})],
 // office and year on one line, with thin rules on both sides
 OY=(y,o={})=>[T_x(300,y,25,{f:11,wt:700,c:1,tr:.16,mw:330,...o})],YR=(y,o={})=>[L_(96,y-9,146,0,1,3),T_y(300,y,30,{f:11,wt:800,c:2,tr:.14,...o}),L_(358,y-9,146,0,1,3)];
Object.assign(STN,{d:'Tickets',p:'Nominee'});
const TKP=[
 ['d','Classic Ticket','none',0,b=>[...DN(300,146,238,96,{f:11,wt:900,mw:500}),...OY(66),...YR(300)]],
 ['d','Center Rule','none',0,b=>[...DN(300,142,252,92,{f:4,wt:700,mw:500,tr:.03}),L_(80,170,196,0,1,4),S_('star',300,170,26,1),L_(324,170,196,0,1,4),...OY(302,{f:4,wt:400})]],
 ['d','Left Bar','none',0,b=>[B_(44,58,12,224,1),...DN(82,132,222,90,{f:11,wt:900,mw:470,a:'start'}),T_x(84,276,30,{f:11,wt:500,a:'start',mw:300,c:1,tr:.06}),T_y(556,276,30,{f:11,wt:800,a:'end',c:2,tr:.06})]],
 ['d','Banner Ticket','none',0,b=>[...DN(300,112,198,88,{f:13,wt:800,mw:500}),B_(0,238,600,102,1),T_x(300,303,42,{f:13,wt:700,c:0,mw:500,tr:.08})]],
 ['d','Two Bands','none',0,b=>[B_(0,170,600,170,3),...DN(300,124,268,104,{f:11,wt:900,mw:510}),B_(0,166,600,8,2),T_x(300,318,22,{f:11,wt:700,c:2,mw:400,tr:.2})]],
 ['d','Framed Ticket','none',0,b=>[F_('line',2,5,20),...DN(300,158,246,86,{f:0,wt:800,mw:470,tr:.02}),R_s(3,300,60,12,{c:1}),T_x(300,294,26,{f:0,wt:600,c:1,mw:420,tr:.18})]],
 ['d','Serif Ticket','none',0,b=>[...DN(300,142,232,86,{f:6,wt:700,mw:500,up:0}),L_(230,262,140,0,1,3),T_x(300,300,28,{f:6,wt:400,up:0,c:1,mw:380})]],
 ['d','Three Stripes','none',0,b=>[...DN(300,106,188,88,{f:13,wt:800,mw:500}),T_x(300,238,30,{f:13,wt:700,c:1,mw:420,tr:.08}),B_(0,268,600,12,1),B_(0,290,600,12,2),B_(0,312,600,12,1)]],
 ['p','Nominee Classic','none',0,b=>[T_l(300,196,150,{f:11,wt:900,mw:500}),L_(70,228,460,0,1,5),T_x(300,280,38,{f:11,wt:700,c:1,mw:460,tr:.08}),R_s(5,300,66,11,{c:1})]],
 ['p','Nominee Bar','none',0,b=>[B_(44,70,12,200,1),T_f(82,112,40,{a:'start',f:11,wt:600,mw:420,c:1}),T_l(82,208,120,{a:'start',f:11,wt:900,mw:470}),T_x(84,262,34,{a:'start',f:11,wt:600,c:1,mw:440,tr:.05})]],
 ['p','Nominee Banner','none',0,b=>[T_l(300,168,140,{f:13,wt:800,mw:510}),B_(0,216,600,124,1),T_x(300,294,46,{f:13,wt:700,c:0,mw:500,tr:.06})]],
 ['p','Nominee Seal','none',0,b=>[F_('line',2,5,20),S_('star',300,80,42,1),T_l(300,206,128,{f:4,wt:700,mw:470,tr:.02}),T_x(300,274,34,{f:4,wt:400,c:1,mw:430,tr:.12})]],
 ['p','Nominee Serif','none',0,b=>[T_l(300,190,136,{f:6,wt:700,up:0,mw:500}),L_(220,222,160,0,1,4),T_x(300,278,40,{f:6,wt:400,up:0,c:1,mw:460})]]];
// The three older two-name designs keep their places in saved games but use the new layouts
{let j=0;STPL.forEach((q,i)=>{if(q[0]=='d'&&j<3)STPL[i]=TKP[j++]});STPL.push(...TKP.slice(j))}
const hexC=c=>'#'+c.map(v=>clamp(Math.round(v),0,255).toString(16).padStart(2,'0')).join('');
// Party color, a deeper shade and a pale one. The words are always white
const nomPal=(p,v=0)=>{const c=pty(p).c,d=mixc(c,[8,12,26],.34),l=mixc(c,[255,255,255],.66),m=mixc(c,[255,255,255],.24);return[[c,l,'#ffffff',d],[d,l,'#ffffff',c],[mixc(c,[8,12,26],.16),'#ffffff','#ffffff',mixc(c,[8,12,26],.42)],[mixc(c,[8,12,26],.52),l,'#ffffff',c],[c,'#ffffff','#ffffff',m]][v%5].map(z=>typeof z=='string'?z:hexC(z))};
const NOMT=STPL.map((q,i)=>q[0]=='p'?i:-1).filter(i=>i>=0);
signOf=(o=>function(n,p,s,y,st='g',id){if(s!='p'||st!='g')return o(n,p,s,y,st,id);const k=['nom',n,p,y].join('|');if(signC.has(k))return signC.get(k);const h=hsh(n+'nom'+y),b=mkSign(NOMT[Math.floor(h*NOMT.length)],{pal:nomPal(p,Math.floor(hsh(n+'np')*4)),l:nm1(n),f:n.split(' ')[0],x:offFor(s),y,sl:'',st:G.st});signC.set(k,b);return b})(signOf);
