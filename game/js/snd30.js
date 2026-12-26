// THE BALLOT BOX: colors that stay with a candidate all season, a pen that scratches, and quieter campaign weeks.
/* ---------- one color for each candidate, on the map, in the charts and on the piece ---------- */
// A color is picked the first time a candidate shows up in a contested primary. It is remembered for the cycle, so a rival who joins or drops out never repaints the others
const pcCy=()=>Math.ceil(year()/2)*2,pcFar=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]);
function pcTrim(M,n){const k=Object.keys(M);if(k.length>n)for(const z of k.sort((a,b)=>M[a][1]-M[b][1]).slice(0,k.length-Math.round(n*.7)))delete M[z]}
primCols=(o=>ns=>{if(!G)return o(ns);const M=G.pcx??={},y=pcCy(),n=PRIMC.length,u=[...new Set(ns)],us=[],out={},near=u.length>9?1:38;
 const l=u.sort((a,b)=>{const A=M[a],B=M[b],x=A&&A[1]==y?A[2]:1e9,z=B&&B[1]==y?B[2]:1e9;return x-z||hsh(a+'pc')-hsh(b+'pc')});
 for(const k of l){const m=M[k];let i=-1;if(m&&us.every(b=>b!=m[0]&&pcFar(PRIMC[m[0]],PRIMC[b])>=near))i=m[0];
  if(i<0){const s=Math.floor(hsh(k+'cc')*Math.min(n,Math.max(10,u.length)));for(const d of[88,70,52,38,1]){for(let q=0;q<n&&i<0;q++){const c=(s+q)%n;if(us.every(b=>pcFar(PRIMC[c],PRIMC[b])>=d))i=c}if(i>=0)break}if(i<0)i=s}
  us.push(i);if(!m||m[0]!=i||m[1]!=y)M[k]=[i,y,m&&m[1]==y?m[2]:G.pcn=(G.pcn||0)+1];
  out[k]=isDark()?mixc(PRIMC[i],[255,255,255],.06):mixc(PRIMC[i],[40,34,20],.09)}
 pcTrim(M,1600);return out})(primCols);
// A ballot open to everyone: each party keeps its own hue, and its candidates are lighter and darker shades of it
const raceCols=r=>{const o={},ps=[...new Set(r.c.map(c=>c.p))],open_=jungle(r.s)||r.stage=='general'||r.stage=='done';for(const p of ps){const l=r.c.filter(c=>c.p==p&&(r.stage!='general'||!c.out)),nm=l.map(c=>(P(c.id)||{n:'x'+c.id}).n);const s=l.length<2?{[nm[0]]:solid(p)}:open_&&'DR'.includes(p)?ptyShades(nm,p):open_?shades(l.map((c,i)=>({id:c.id,n:nm[i],p}))):pCols(nm,p);l.forEach((c,i)=>o[c.id]=s[nm[i]]||solid(p))}for(const c of r.c)o[c.id]??=solid(c.p);return o},
 raceCol=r=>O1(['rcl',r.id,r.stage,isDark(),G.w,r.c.length,r.c.map(c=>c.id+c.p+(c.out?1:0)).join('')].join(),()=>raceCols(r));
rShade=(o=>function(r,k,pm){if(!r||!r.c)return o(r,k,pm);const open_=!pm&&(jungle(r.s)||r.stage=='general');if(k=='x'||open_){const C=raceCol(r);return Object.fromEntries(r.c.filter(c=>k=='x'||c.p==k).map(c=>[c.id,C[c.id]||solid(c.p)]))}
 const l=r.c.filter(c=>c.p==k);if(!l.length)return{};const nm=l.map(c=>(P(c.id)||{n:'x'+c.id}).n),s=pCols(nm,k);return Object.fromEntries(l.map((c,i)=>[c.id,s[nm[i]]||solid(k)]))})(rShade);
supCol=r=>{const C=raceCol(r);return supMeta(r).cs.map(c=>C[c.id]||solid(c.p))};
supFill=(r,v)=>{const q=supMeta(r),col=supCol(r);let a=0,b=-1;v.forEach((x,i)=>{if(x>v[a])a=i});v.forEach((x,i)=>{if(i!=a&&(b<0||x>v[b]))b=i});const m=b<0?60:v[a]-v[b],p=q.cs[a].p;if(q.two&&'DR'.includes(p)&&q.cs.filter(c=>c.p==p).length<2)return mar((p=='D'?1:-1)*Math.max(.2,m));return mixc(none(),col[a],v.length==2?clamp(.7+m/70,.7,1):clamp(.46+m/36,.46,1))};
/* ---------- the pen ---------- */
// Seven strokes on paper. The hiss follows the speed of the nib, and a dot lands at the end
Snd.ext(({tone,noise,raw})=>({pen(t){const{C,out}=raw(),S=C.sampleRate,K=[[0,.09,.7],[.1,.13,1],[.25,.07,.65],[.33,.16,1],[.52,.08,.7],[.61,.1,.85],[.74,.34,.95]],D=1.2,b=C.createBuffer(1,S*D|0,S),a=b.getChannelData(0);let l1=0,l2=0,h1=0,g=0;
 for(const[s,d,v]of K){const w=2+Math.random()*2.5,n=S*d|0,i0=S*s|0;for(let i=0;i<n;i++){const u=i/n,sp=Math.pow(Math.sin(Math.PI*u),.55)*v*(.62+.38*Math.abs(Math.sin(Math.PI*w*u))),x=Math.random()*2-1,c=.2+.36*sp;l1+=c*(x-l1);l2+=c*(l1-l2);h1+=.075*(l2-h1);g=Math.random()<.02?.5+Math.random():g*.988;a[i0+i]+=(l2-h1)*sp*(.75+g*.5)}}
 let m=0;for(const z of a)m=Math.max(m,Math.abs(z));for(let i=0;i<a.length;i++)a[i]/=m||1;const s=C.createBufferSource(),e=C.createGain(),p=C.createBiquadFilter(),q=C.createBiquadFilter();s.buffer=b;p.type='peaking';p.frequency.value=3100;p.gain.value=6;p.Q.value=.9;q.type='lowshelf';q.frequency.value=320;q.gain.value=5;e.gain.value=.34;s.connect(p);p.connect(q);q.connect(e);e.connect(out);s.start(t);noise(t,.02,{g:.14,f:700,type:'lowpass'});noise(t+1.16,.018,{g:.3,f:900,type:'lowpass'});noise(t+1.16,.012,{g:.1,f:3600})}}));
A.sign=(o=>function(y){if(y)Snd.fx('pen');return o(y)})(A.sign);
/* ---------- the campaign trail makes each sound once a week ---------- */
// Five barnstorms sound like one. The switch is under Settings, Options and on the campaign map
const CPSN=/^(ev|bus$|phone$)/;let cpHd={};const cpOn=()=>Snd.set.cp!==0;
Snd.fx=(o=>function(n){if(CPSN.test(n||'')&&G){if(!cpOn())return;if(cpHd.w!==G.w||cpHd.g!==G.pols)cpHd={w:G.w,g:G.pols};if(cpHd[n])return;cpHd[n]=1}return o.call(Snd,n)})(Snd.fx);
A.cpsn=v=>{Snd.set.cp=v==null?cpOn()?0:1:+v;Snd.keep();if(cpOn()){cpHd={};Snd.fx('evspeech')}if(dlg.open&&dlg.querySelector('.opg'))optDlg();else draw();if(v==null)toast(cpOn()?'Campaign sounds are on. Each kind plays once a week.':'Campaign sounds are off.')};
const cpBt=()=>`<button class="raw cps_" ${x('cpsn')} aria-pressed="${cpOn()}" title="Campaign Sounds ${cpOn()?'On':'Off'}" aria-label="Campaign Sounds">${ico(cpOn()?'snd':'mute')}</button>`;
VIEW.menu=(o=>function(){const h=o();return sub()=='set'?h.replace('<label class="c"><input type="checkbox" id="mus"',`<label class="c"><input type="checkbox" id="cps" ${cpOn()?'checked':''} data-a="cpsc" data-c="1">Campaign trail sounds, each kind once a week</label>$&`):h})(VIEW.menu);
A.cpsc=()=>A.cpsn(cpOn()?0:1);
optUI=(o=>function(){return o()+card('Sound',orow('Sound Effects','',osg('snd_s',Snd.set.s?1:0,ONOFF,'optsn'))+orow('Campaign Trail Sounds','Rallies, doors, town halls and the bus. Each kind plays once a week',osg('snd_cp',cpOn()?1:0,ONOFF,'optsn'))+orow('Election Night Music','',osg('snd_m',Snd.set.m?1:0,ONOFF,'optsn')))})(optUI);
A.optsn=(k,v)=>{if(k=='snd_cp')Snd.set.cp=v;else{const z=k.slice(4);if(!!Snd.set[z]!=!!v)Snd.toggle(z)}Snd.keep();if(k=='snd_cp')cpHd={};if(v)Snd.fx(k=='snd_cp'?'evspeech':'tab');optRe()};
