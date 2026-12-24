// THE BALLOT BOX: options that came with 1.8, and older saves brought up to date.
Object.assign(OPT0,{nbf:'n',cst:'a',avt:'k',ldi:'n',inc:'n',apx:'n',apl:'n',apr:'n',clp:0,arc:'1',ecd:'n',gdg:'2',ssl:1,mcl:1,mdl:1,mxl:1});
OPTR.push(['Lawmaking',[
 ['nbf','New Bills From Other Members','How often they write one',[['r','Rare'],['n','Normal'],['f','Frequent'],['v','Very Frequent']]],
 ['ldi','Pull of Party and Caucus Leaders','How far members follow them',[['o','None'],['l','Light'],['n','Normal'],['h','Strong']]],
 ['inc','Trust It Takes to Win a Vote','The price of a sure yes or no',[['l','Low'],['n','Normal'],['h','High']]],
 ['cst','Your Committee Work','Votes and hearings in committees you sit on',[['a','Ask Me'],['s','Staff Decide']]],
 ['avt','When You Have Taken a Position','Your own floor votes',[['k','Still Ask Me'],['a','Vote That Way']]],
 ['clp','Filibusters on Bills You Oppose','As a Senator',[[0,'Keep Talking'],[1,'Let It Have a Vote']]],
 ['arc','Keep Decided Bills For','Your own are kept forever',[['0.5','6 Months'],['1','1 Year'],['4','4 Years'],['99','Forever']]]]],
 ['How Voters Judge Big Votes',[
 ['apx','Presidents, Governors and Mayors','When a major bill is signed or dies',[['o','Off'],['l','Small'],['n','Normal'],['h','Large']]],
 ['apl','Party Leaders','When they vote on it',[['o','Off'],['l','Small'],['n','Normal'],['h','Large']]],
 ['apr','Everyone Else','When they vote on it',[['o','Off'],['l','Small'],['n','Normal'],['h','Large']]]]],
 ['The Economy',[
 ['ecd','Economic Difficulty','Easy means faster growth and debt that does less harm',[['e','Easy'],['n','Normal']]],
 ['gdg','Long-Run Growth','How fast the whole economy grows in a normal year',[['1','1%'],['1.5','1.5%'],['2','2%'],['2.5','2.5%'],['3','3%'],['4','4%']]],
 ['ssl','Social Security','',ONOFF],['mcl','Medicare','',ONOFF],['mdl','Medicaid','',ONOFF],['mxl','Medicaid Expansion','',ONOFF]]]);
optUI=(o=>function(){const f=G?!!G.fil:SET.fil0!==0;return o().replace('<section class="card "><h2>Lawmaking</h2>',m=>m+orow('Senate Filibusters','On means '+(G&&typeof cloN=='function'?cloN():60)+' votes to end debate. Off means a simple majority',osg('fil',f?1:0,ONOFF,'optfil'))+orow('Watch Roll Calls Live','Names called one by one. You can always skip',osg('rtv',SET.rtv===0?0:1,ONOFF,'opts')))})(optUI);
A.optfil=(k,v)=>{SET.fil0=v;setSave();if(G){G.fil=v;if(v&&G.law.f.clo&&G.law.f.clo<=51)delete G.law.f.clo;save()}Snd.fx('tab');optRe()};
newGame=(o=>function(c){const r=o(c);if(SET.fil0===0&&c.fil==null)G.fil=0;return r})(newGame);
A.cmtgo=t=>{V.ly={...V.ly,wl:OFF[t].l,cmc:t};go('law','cmt');draw()};
/* ---------- older saves ---------- */
function up18(){G.cmt??={};G.cld??={};G.drf??=[];for(const b of G.bills){if(b.done||b.map)continue;if(b.st=='committee'&&b.log.length==0)b.tries=0}
 // Bills already moving find their committee the next time they are due
 for(const t of CTL())if(!G.cmt[t]&&chm(t).length)cmtSeat(t);for(const t of CTL())if(!G.cld[t]&&chm(t).length)cauFill(t);cmtSync()}
mig=(o=>function(){o();up18();if(typeof mig18=='function')mig18()})(mig);newGame=(o=>function(c){const r=o(c);up18();if(typeof mig18=='function')mig18();return r})(newGame);
