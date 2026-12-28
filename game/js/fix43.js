// THE BALLOT BOX, round 43: pictures that open in every drawing program, one state election day, and small repairs
/* ---------- SVG files ---------- */
// Many programs only read the older way of pointing at a shape, and some paint an outline over its own letters. The map itself is written where it stands, close-ups carry the shapes they show, and outlined letters are written twice
function svgFx(s){if(!/<svg/.test(s))return s;s=s.replace(/<use href="#/g,'<use xlink:href="#').replace(/(<use )href="#/g,'$1xlink:href="#');if(!/xmlns:xlink/.test(s))s=s.replace('<svg ','<svg xmlns:xlink="http://www.w3.org/1999/xlink" ');
 const a=s.indexOf('<defs>'),b=s.indexOf('</defs>');if(a>=0&&b>a){let D=s.slice(a,b),R=s.slice(b);const re=/<g id="([a-z0-9]+)"[^>]*>/g,L=[];let m;while(m=re.exec(D)){let i=re.lastIndex,n=1;const t=/<\/?g\b[^>]*>/g;t.lastIndex=i;let z;while(n&&(z=t.exec(D))){if(z[0][1]=='/')n--;else if(!/\/>$/.test(z[0]))n++;i=t.lastIndex}L.push([m[1],m.index,i]);re.lastIndex=i}
  const G0={};for(const[id,p,q]of L)G0[id]=D.slice(p,q);const used=new Set;
  // a close-up only takes the shapes it can show
  const bx=d=>{const n=d.match(/-?\d*\.?\d+/g)||[];let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(let i=0;i+1<n.length;i+=2){const x=+n[i],y=+n[i+1];if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}return[x0,y0,x1,y1]},hit=(b,c)=>b[0]<=c[2]&&b[2]>=c[0]&&b[1]<=c[3]&&b[3]>=c[1],
  cut=(g,c)=>g.replace(/<path\b([^>]*?) ?\bd="([^"]*)"([^>]*?)(\/>|>[\s\S]*?<\/path>)/g,(z,u,d,v,e)=>{const l=d.split(/(?=M)/).filter(q=>q.trim());if(/fill="none"/.test(g.slice(0,g.indexOf('>')))){const k=l.filter(q=>hit(bx(q),c));return k.length?`<path${u} d="${k.join('')}"${v}${e}`:''}return hit(bx(d),c)?z:''}).replace(/ id="[^"]*"/g,'');
  R=R.replace(/(<g clip-path="url\(#[^)]+\)"[^>]*>\s*(?:<rect x="([-\d.]+)" y="([-\d.]+)" width="([\d.]+)" height="([\d.]+)"[^>]*\/>)?\s*<g transform="translate\(([-\d.]+)[ ,]([-\d.]+)\) scale\(([\d.]+)\)"[^>]*>)([\s\S]*?)(<\/g>)/g,(z,h,X,Y,w0,h0,tx,ty,k,m,e)=>{if(X==null)return z;const c=[(X-tx)/k,(Y-ty)/k,(+X+ +w0-tx)/k,(+Y+ +h0-ty)/k];return h+m.replace(/<use xlink:href="#([^"]+)"([^>]*?)\/>/g,(u,id,w)=>{if(!G0[id])return u;used.add(id);return`<g${w}>${cut(G0[id],c)}</g>`})+e});
  R=R.replace(/<use xlink:href="#([^"]+)"([^>]*?)\/>/g,(u,id,w)=>{if(!G0[id])return u;used.add(id);return`<g${w}>${G0[id].replace(/ id="[^"]*"/,'')}</g>`});
  for(const[id,p,q]of L.reverse())if(used.has(id))D=D.slice(0,p)+D.slice(q);s=s.slice(0,a)+D+R}
 s=s.replace(/<text([^>]*?) paint-order="stroke"([^>]*)>([\s\S]*?)<\/text>/g,(z,x_,y,t)=>`<text${x_}${y}>${t}</text><text${(x_+y).replace(/ stroke(-width|-linejoin|-opacity)?="[^"]*"/g,'')}>${t.replace(/<title>[\s\S]*?<\/title>/,'')}</text>`);
 return s.replace(/(<use [^>]*?)xlink:href="#([^"]+)"/g,'$1href="#$2" xlink:href="#$2"')}
saveFile=(o=>async function(n,b,...r){if(/\.svg$/i.test(n)&&b)try{b=new Blob([svgFx(typeof b=='string'?b:await b.text())],{type:'image/svg+xml'})}catch(e){console.error(e)}return o(n,b,...r)})(saveFile);
/* ---------- only races that happened ---------- */
// The player's own primary belongs to the year it was held in. An old one must not come back at the next primary
const pmMy43=y=>{const W=NX.W,s=W.my&&W.my.sr,m=nMe();if(!s||!s.pm||!m||s.y!=null&&s.y!=y)return null;const z=(((W.pmr||{})[y]||{})[s.k+'|'+s.u]||{})[m.p];return z&&z.c.some(c=>c[5]===0)?s:null};
// A primary is only made up for an office that is on the ballot that year
pmR=(o=>function(k,u,p,y){const W=NX.W;if(!((((W.pmr||{})[y]||{})[k+'|'+u])||{})[p]&&!nDueY(k=='gv'?'gv':k,y)&&!vqL(k,y).length&&!W.el.some(e=>e.y==y&&(e.k==k||k=='gv'&&e.k=='gv'+u)))return{c:[],m:1};return o.apply(this,arguments)})(pmR);
