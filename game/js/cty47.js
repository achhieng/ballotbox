// THE BALLOT BOX 2.2.1: maps and projects follow the county lines of your own nation
/* ---------- projects that lie outside your nation were drawn by an older version ---------- */
// A national project stands in your nation. One that does not is taken off the list, once
function pj47(){if(typeof bgIs!='function'||!bgIs()||!G||!G.pj29||G.pj29.k47===NX.id)return;G.pj29.k47=NX.id;const N=pjNa(),C=[];for(const s in GEO)for(const f in GEO[s].c){const c=GEO[s].c[f];C.push([c[5],c[6],f])}const at=(x,y)=>{let b=null,m=1e18;for(const c of C){const d=(c[0]-x)**2+(c[1]-y)**2;if(d<m){m=d;b=c[2]}}return b},n=G.pj29.l.length;G.pj29.l=G.pj29.l.filter(q=>q.l!='f'||(q.st_||[]).every(z=>N.all.has(at(z.x,z.y))));if(G.pj29.l.length<n)delete G.pj29.zf}
{const o=NPV['b:gov:proj'];if(o)NPV['b:gov:proj']=function(){try{pj47()}catch(e){console.error(e)}return o.apply(this,arguments)}}
/* ---------- towns follow the line ---------- */
// The county each town is in now: the one of the precinct it stands on
function ceTw(S){const D=PRE[S];return O1('cetw'+S+D.ce9,()=>(SHP[S].p||[]).map(q=>{const x_=q[1]*100,y=q[2]*100;let b=-1,m=1e18;for(let i=0;i<D.n_;i++){const e=i*4;if(D.bb&&(x_<D.bb[e]*100-400||x_>D.bb[e+2]*100+400||y<D.bb[e+1]*100-400||y>D.bb[e+3]*100+400))continue;const d=(D.x[i]-x_)**2+(D.y[i]-y)**2;if(d<m){m=d;b=i}}return b<0?q[4]:D.c[b]}))}
