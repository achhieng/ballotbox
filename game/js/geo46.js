// THE BALLOT BOX 2.2: one exact way from a state's own map to the map of the country, so district lines and state borders always meet
const USP46=S=>O1('usp46'+(S=='AK'||S=='HI'?S:''),()=>S=='AK'?cone45(154,-2,58.5,55,65,455,88.4,566.3):S=='HI'?cone45(157,-3,19.9,8,18,1300,221,580.6):cone45(96,-.6,38.7,29.5,45.5,1300,487.5,305)),
// A point of the state's map, moved to the map of the country
u46=S=>O1('u46'+S,()=>{const P=pj45(S),U=USP46(S);if(P)return(x,y)=>{const q=P.b(x,y);return U.f(q[0],q[1])};const M=toUS(S);return(x,y)=>[M.a*x+M.c*y+M.e,M.b*x+M.d*y+M.f]}),
r46=v=>Math.round(v*1000)/1000,
// The same for a whole outline
w46=(S,d)=>{if(!d)return'';const f=u46(S);let s='';for(const r of nPt(d)){for(let i=0;i<r.length;i+=2){const q=f(r[i],r[i+1]);s+=(i?'L':'M')+r46(q[0])+' '+r46(q[1])}s+='Z'}return s},
// Every U.S. House district of a state on the map of the country, whichever map is in use
cdU46=s=>{const own=G&&G.map&&G.map[s],P_=cdPth(s);if(!P_)return null;return own?O1('cdu46'+s+(G.mv||0)+G.st,()=>P_.map(d=>w46(s,d))):P_},
// The outer border of a set of shapes that share their lines: every piece of line that belongs to only one of them
rim46=L=>{const m=new Map,K=(x,y)=>Math.round(x*200)+','+Math.round(y*200);for(const d of L)if(d)for(const r of nPt(d)){const n=r.length;for(let i=0;i<n;i+=2){const j=(i+2)%n,a=K(r[i],r[i+1]),b=K(r[j],r[j+1]);if(a===b)continue;const k=a<b?a+'|'+b:b+'|'+a,q=m.get(k);if(q)q[4]++;else m.set(k,[r[i],r[i+1],r[j],r[j+1],1,a,b])}}
 let bx=[1e9,1e9,-1e9,-1e9];for(const q of m.values()){bx[0]=Math.min(bx[0],q[0]);bx[1]=Math.min(bx[1],q[1]);bx[2]=Math.max(bx[2],q[0]);bx[3]=Math.max(bx[3],q[1])}const big=Math.max(bx[2]-bx[0],bx[3]-bx[1]),at=new Map,E=[...m.values()].filter(q=>q[4]%2),add=(k,q)=>{const l=at.get(k);l?l.push(q):at.set(k,[q])};for(const q of E){add(q[5],q);add(q[6],q)}let s='';
 for(const q of E){if(q.u)continue;q.u=1;const p=[[q[0],q[1]],[q[2],q[3]]];let e=q[6],g=0;while(e!==q[5]&&g++<2e4){const z=(at.get(e)||[]).find(z=>!z.u);if(!z)break;z.u=1;if(z[5]===e){p.push([z[2],z[3]]);e=z[6]}else{p.push([z[0],z[1]]);e=z[5]}}const X=p.map(z=>z[0]),Y=p.map(z=>z[1]),z_=Math.max(Math.max(...X)-Math.min(...X),Math.max(...Y)-Math.min(...Y));/* specks where two outlines miss each other by a hair */if(p.length>2&&(z_>1.2||z_>big*.02&&z_>.3)&&(e===q[5]||z_>big*.12))s+='M'+p.map(z=>r46(z[0])+' '+r46(z[1])).join('L')+(e===q[5]?'Z':'')}return s},
// The border of a state, joined from its own House districts
st46=s=>{const own=G&&G.map&&G.map[s];return O1('st46'+s+(own?(G.mv||0)+G.st:'v'+(cdOn(s)||0)),()=>{try{const L=cdU46(s);if(L&&L.length&&L.every(Boolean))return rim46(L)||MAP[s][0]}catch(e){console.warn(e)}return MAP[s][0]})},
// One precinct on the map of the country
pU46=(S,D,i)=>{D.U46??=[];if(D.U46[i])return D.U46[i];const f=u46(S),p=new Path2D;let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const Q of D.g[i])for(const R_ of Q){let st=0;for(const q of R_){const a=D.A[q<0?~q:q],m=a.length/2;for(let j=0;j<m;j++){const z=q<0?m-1-j:j;if(st&&!j)continue;const v=f(a[z*2]*10,a[z*2+1]*10);if(!st){p.moveTo(v[0],v[1]);st=1}else p.lineTo(v[0],v[1]);if(v[0]<x0)x0=v[0];if(v[0]>x1)x1=v[0];if(v[1]<y0)y0=v[1];if(v[1]>y1)y1=v[1]}}p.closePath()}return D.U46[i]={p,bb:[x0,y0,x1,y1]}};
// The borders are joined quietly before the first call needs them
{const o=A.nbegin;if(o)A.nbegin=function(){const r=o.apply(this,arguments);setTimeout(()=>{try{if(NT&&!bgIs())kzNt46()}catch(e){}},1600);return r}}
