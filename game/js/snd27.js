// THE BALLOT BOX: the sounds of a campaign stop. A knock at a door, a till, and the points chime when support goes up, all synthesised here.
let EVL=1;
Snd.ext(({tone,noise})=>{
 const R_=(a,b)=>a+Math.random()*(b-a);
 const knock=(t,g=1,n=3)=>{for(let i=0;i<n;i++){const s=t+i*.17+R_(0,.015);noise(s,.045,{g:.5*g,f:520,type:'lowpass'});noise(s,.018,{g:.16*g,f:1900,q:1.2});tone(172,s,.085,{g:.3*g,to:96});tone(318,s,.05,{g:.12*g,to:240,type:'triangle'})}};
 const coin=(t,g=.05)=>[R_(3900,4700),R_(5600,6900),R_(7800,8800)].forEach((f,i)=>tone(f,t,.16-i*.035,{g:g/(i+1)}));
 return{
  // the points chime: support is up
  evpts(t){[784,1175].forEach((f,i)=>tone(f,t+i*.09,.34,{g:.11}))},
  evdoors(t){knock(t,1,3);if(EVL>.7){tone(659,t+.78,.7,{g:.1});tone(1318,t+.78,.35,{g:.03});tone(523,t+1.08,.95,{g:.1});tone(1046,t+1.08,.45,{g:.03});knock(t+2,.55,2)}else knock(t+.72,.6,2)},
  evfund(t){noise(t,.05,{g:.22,f:900,type:'lowpass'});noise(t+.02,.09,{g:.12,f:3000,q:.6});[[2093,.1],[2637,.075],[4186,.05],[5274,.03]].forEach(([f,g])=>{tone(f,t+.09,1.05,{g,a:.002});tone(f*1.004,t+.09,.8,{g:g*.5,a:.002})});noise(t+.16,.16,{g:.16,f:420,type:'lowpass'});const n=Math.round(11*EVL)+3;for(let i=0;i<n;i++)coin(t+.34+i*.075*R_(.7,1.3),R_(.022,.05));if(EVL>.7)[[3100,1.35],[3350,1.42]].forEach(([f,x])=>{tone(f,t+x,.5,{g:.035,a:.001});tone(f*1.52,t+x,.3,{g:.018,a:.001})})}}});
// What each kind of campaign time sounds like, and the moment on the map when it happens
const EVSN={storm:'evpts',rally:'evpts',town:'evpts',doors:'evdoors',greet:'evpts',speech:'evpts',vol:'evpts',tv:'evpts',fund:'evfund',dinner:'evfund'},evSn=k=>{k=String(k||'').replace(/^[!+]/,'');return EVSN[k]||(typeof ASND!='undefined'&&ASND[k])||''};
const evFx=(n,l=1)=>{EVL=l;try{Snd.fx(n)}finally{EVL=1}};
// Called as the traveling piece plans its week: the sound starts as it pulls up to the stop
function evAt(R,i,t){const n=evSn(R.ks&&R.ks[i]);if(!n||n=='evpts'&&R.pt_)return;if(n=='evpts')R.pt_=1;const gap=(R.ms[i]||900)+R.st;setTimeout(()=>{const m=trM();if(V.v=='camp'&&!document.hidden&&m&&m.el.isConnected)evFx(n,clamp(gap/2300,.42,.8))},Math.max(0,t-40))}
