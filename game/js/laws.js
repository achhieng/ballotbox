// THE BALLOT BOX: the policy catalog, laws that stay in force, linked conditions, vetoes and overrides, the courts, and ballot access. No DOM access.
/* ---------- three more conditions: business growth, population growth, public trust ---------- */
Object.assign(MET,{biz:'Business Growth',pop:'Population Growth',trust:'Public Trust'});
Object.assign(LINK,{biz:[['econ',.24],['infra',.12],['edu',.1],['crime',.06],['trust',.04]],pop:[['jobs',.2],['afford',.24],['crime',.1],['edu',.08],['health',.05],['env',.05]],trust:[['bal',.12],['econ',.1],['crime',.1],['health',.06]]});
LINK.econ.push(['biz',.15],['pop',.05]);LINK.jobs.push(['biz',.16]);LINK.afford.push(['pop',-.08]);LINK.infra.push(['pop',-.06]);LINK.bal.push(['pop',.05]);LINK.crime.push(['trust',.05]);
const CATS={econ:'Economy & Business',tax:'Taxes',labor:'Labor',wel:'Welfare & Retirement',health:'Health',edu:'Education & Culture',crime:'Law & Order',gun:'Firearms',env:'Energy & Environment',infra:'Transport & Infrastructure',tech:'Science & Technology',hous:'Housing',imm:'Immigration & World',vote:'Elections & Ethics'};
/* ---------- the catalog ---------- */
// name|issue|shelf in the catalog|left-right|levels|yearly fiscal effect|what it moves|r = budget rules apply|rule it changes
{const L=`Business Rate Relief|econ|econ|38|c|-2|biz 5,jobs 2
Enterprise Zones|econ|econ|26|csf|-2|biz 5,jobs 3|r
Startup Fund|econ|econ|4|csf|-1|biz 4,jobs 1|r
One-Stop Business Licensing|econ|econ|20|csf|0|biz 3,trust 1
Tourism Campaign|econ|econ|6|csf|-1|biz 3,jobs 1,pop 1|r
Relocation Grants for New Residents|econ|econ|-2|cs|-2|pop 5,econ 1
Trade Promotion Council|econ|econ|14|sf|-1|biz 2,econ 1|r
Tariffs on Imports|econ|econ|32|f|3|jobs 2,afford -4,biz -1|r
Free Trade Agreement|econ|econ|12|f|0|econ 3,afford 2,jobs -1
Foreign Investment Incentives|econ|econ|24|sf|-1|biz 3,jobs 2|r
Farm Subsidies|econ|econ|16|sf|-3|econ 1,afford 1,biz 1|r
Rural Development Fund|econ|econ|4|sf|-2|infra 2,jobs 2,pop 2|r
Consumer Protection Agency|econ|econ|-34|sf|-1|afford 2,trust 2,biz -1
Right to Repair|econ|econ|-20|sf|0|afford 1,env 1,biz -1
Public Bank|econ|econ|-58|cs|-2|afford 2,biz 1
Professional License Recognition|econ|econ|26|s|0|jobs 2,pop 2,biz 1
Legal Sports Betting and Casinos|econ|econ|16|s|3|biz 2,jobs 1,health -1
Later Bar and Restaurant Hours|econ|econ|18|cs|1|biz 2,health -1,crime -1
Flat Income Tax|tax|tax|58|sf|-2|biz 3,econ 2,afford -2|r
Capital Gains Tax|tax|tax|-44|sf|4|biz -3,econ -1|r
Wealth Tax|tax|tax|-66|f|6|econ -2,biz -3|r
Financial Transaction Tax|tax|tax|-56|f|3|econ -1,biz -2|r
Digital Asset Tax|tax|tax|-10|f|1|biz -1,trust 1|r
Payroll Tax Cut|tax|tax|34|f|-5|jobs 4,afford 2|r
Marriage Tax Relief|tax|tax|28|sf|-1|afford 1,pop 1|r
Mortgage Interest Deduction|tax|tax|12|f|-2|afford 2,pop 1|r
Research and Development Credit|tax|tax|18|sf|-2|biz 3,econ 2|r
Automation Tax|tax|tax|-52|sf|2|jobs 2,biz -3|r
Luxury Goods Tax|tax|tax|-38|sf|1|biz -1|r
Mansion Tax|tax|tax|-42|cs|2|afford 1,pop -1
Hotel and Tourism Tax|tax|tax|-4|cs|2|biz -1
Alcohol Tax|tax|tax|-14|sf|1|health 2,afford -1|r
Tobacco and Vaping Tax|tax|tax|-18|csf|1|health 3,afford -1|r
Soda Tax|tax|tax|-36|cs|1|health 2,afford -1,biz -1
Grocery Tax Repeal|tax|tax|-12|cs|-2|afford 3
Fuel Tax|tax|tax|-20|sf|3|infra 2,env 2,afford -3|r
Airline Ticket Tax|tax|tax|-22|f|1|env 1,infra 1,afford -1|r
Food Stamp Benefits|econ|wel|-42|sf|-3|afford 4,health 1|r
Unemployment Insurance Expansion|labor|wel|-36|sf|-2|afford 2,jobs -1|r
Work Requirements for Benefits|labor|wel|46|sf|2|jobs 2,afford -2|r
Child Care Subsidies|labor|wel|-34|csf|-3|afford 3,jobs 2,pop 1|r
Disability Benefit Increase|health|wel|-32|sf|-2|afford 2,health 2|r
Social Security Benefit Increase|econ|wel|-38|f|-5|afford 4
Raise the Retirement Age|econ|wel|36|f|5|afford -3,jobs 1
Raise the Medicare Age|health|wel|38|f|4|health -3,afford -2
Universal Basic Income Pilot|econ|wel|-62|csf|-5|afford 5,jobs -2|r
Home Heating Assistance|econ|wel|-28|sf|-1|afford 2,health 1|r
Benefit Fraud Task Force|econ|wel|30|sf|1|trust 2,afford -1
Long-Term Care for Seniors|health|wel|-24|sf|-3|health 3,afford 3|r
Veterans Care and Housing|health|wel|2|sf|-2|health 2,afford 2|r
Parenting Classes|edu|wel|-12|csf|-1|edu 1,health 1
Community Health Clinics|health|health|-28|csf|-2|health 4,afford 1|r
Nurse and Doctor Training|health|health|-12|sf|-2|health 4,jobs 2|r
Telehealth Coverage|health|health|2|sf|-1|health 2,afford 1
Dental and Vision Benefits|health|health|-36|f|-3|health 3,afford 2|r
Organ Donation by Default|health|health|-12|s|0|health 2
Medical Aid in Dying|health|health|-44|s|0|trust 1
Food Safety Inspections|health|health|-14|csf|-1|health 2,biz -1
Menu Nutrition Labels|health|health|-16|csf|0|health 1,biz -1
Healthy Eating Campaign|health|health|-10|csf|-1|health 2
Needle Exchange|health|health|-40|cs|0|health 2,crime -1
Adult Education Grants|edu|edu|-14|csf|-1|edu 2,jobs 2|r
Arts and Museum Funding|edu|edu|-30|csf|-1|edu 2,biz 1,pop 1|r
Public Library Hours|edu|edu|-16|c|-1|edu 3,trust 1
University Research Grants|edu|edu|-16|sf|-2|edu 3,econ 2,biz 1|r
School Construction Bond|edu|edu|-14|csf|-3|edu 4,infra 2,jobs 1
Merit Pay for Teachers|edu|edu|30|csf|-1|edu 3
School Security Officers|edu|edu|22|cs|-1|crime 2,edu 1
Year-Round School Calendar|edu|edu|4|cs|-1|edu 3
Parental Review of Curriculum|edu|edu|40|cs|0|trust 1
Youth Clubs and Summer Jobs|edu|edu|-20|c|-1|edu 1,crime 2,jobs 1
National Service Program|edu|edu|-4|f|-2|jobs 2,trust 2|r
Police Body Cameras|crime|crime|-16|csf|-1|crime 1,trust 3
Youth Curfew|crime|crime|30|c|0|crime 2,trust -1
Death Penalty|crime|crime|58|sf|-1|crime 1
Abolish the Death Penalty|crime|crime|-52|sf|1|trust 1
Recreational Cannabis Legalization|crime|crime|-32|sf|3|biz 2,jobs 1,health -1
Speed Cameras|crime|crime|10|cs|1|crime 2,trust -1
Police Drones|crime|crime|28|csf|-1|crime 2,trust -1
Surveillance Powers|crime|crime|46|f|-1|crime 3,trust -3
Private Prisons|crime|crime|54|sf|1|crime 1,trust -2
Legal Aid Fund|crime|crime|-34|sf|-1|trust 2,crime 1
Witness Protection|crime|crime|6|sf|-1|crime 2,trust 1
Prison Education and Reentry|crime|crime|-30|sf|-1|crime 3,jobs 1
Electronic Monitoring|crime|crime|-12|cs|0|crime 1,bal 1
Gang Task Force|crime|crime|24|csf|-1|crime 3
Domestic Violence Shelters|crime|crime|-14|cs|-1|crime 2,health 1
Military Spending|crime|crime|36|f|-5|jobs 2,crime 3
Cybersecurity Agency|crime|tech|6|sf|-1|crime 2,infra 1
Solar Rooftop Rebates|env|env|-32|csf|-2|env 4,afford 1|r
Coal Plant Retirement|env|env|-56|sf|-1|env 6,jobs -2,afford -1
Offshore Wind Leases|env|env|-40|sf|-1|env 4,jobs 1
Oil and Gas Subsidies|env|env|56|sf|-2|jobs 2,env -4,afford 1|r
Fracking Limits|env|env|-50|s|0|env 4,econ -2,jobs -1
Pollution Penalties|env|env|-30|csf|1|env 4,biz -2
Carbon Capture Fund|env|env|4|sf|-2|env 3,biz 1|r
Energy Rules for New Homes|env|env|-30|csf|0|env 3,afford -1
Recycling and Composting|env|env|-24|c|-1|env 3
Plastic Bag Fee|env|env|-32|cs|0|env 2,afford -1
Reforestation|env|env|-12|sf|-1|env 3|r
Urban Tree Planting|env|env|-14|c|-1|env 3,health 1
Organic and Local Farm Grants|env|env|-22|csf|-1|env 2,health 1|r
Desalination and Water Reuse|env|env|6|sf|-3|infra 3,env 2,pop 1|r
Free Transit Passes for Seniors|infra|infra|-26|cs|-1|afford 2,infra 1,env 1|r
Electric Vehicle Incentives|env|infra|-34|sf|-2|env 4,biz 1|r
Vehicle Emission Limits|env|infra|-42|sf|0|env 5,afford -2,biz -1
Congestion Pricing|infra|infra|-34|cs|2|infra 3,env 3,afford -2
Protected Bike Lanes|infra|infra|-28|c|-1|env 2,health 2,infra 1
Bus Lanes|infra|infra|-20|c|-1|infra 2,env 1
School Bus Renewal|edu|infra|-10|cs|-1|edu 1,env 2,infra 1
Parking Reform|infra|infra|8|c|0|biz 2,afford 1,pop 1
Grid Modernization|env|infra|-6|sf|-3|infra 4,env 2,biz 1|r
Self-Driving Vehicle Rules|infra|tech|14|sf|0|infra 2,biz 2,jobs -1
Telework Incentives|labor|tech|-6|csf|-1|infra 1,env 1,pop 1
Smart Meters|env|tech|-4|cs|-1|env 2,infra 1
Public Wi-Fi|infra|tech|-16|c|-1|infra 2,edu 1,biz 1
Data Center Incentives|econ|tech|28|cs|-1|biz 3,econ 1,env -3
Robotics Grants|econ|tech|20|sf|-1|biz 3,econ 1,jobs -1|r
Artificial Intelligence Safety Rules|econ|tech|-16|sf|0|trust 2,jobs 1,biz -2
Space Program|econ|tech|6|f|-3|econ 2,edu 1,biz 1|r
Stem Cell Research Fund|health|tech|-30|sf|-1|health 2,biz 1|r
Data Privacy Rights|vote|tech|-18|sf|0|trust 3,biz -1
Social Media Limits for Children|edu|tech|6|sf|0|health 2,edu 1
Public Housing Construction|hous|hous|-50|csf|-4|afford 5,pop 2|r
Backyard Homes|hous|hous|10|cs|0|afford 3,pop 2
Office-to-Housing Conversion|hous|hous|14|c|-1|afford 3,pop 2,biz 1
Vacant Home Tax|hous|hous|-34|c|1|afford 2
Second-Home Limits|hous|hous|-36|c|0|afford 2,biz -1
Tenant Right to Counsel|hous|hous|-44|cs|-1|afford 2
Eviction Protections|hous|hous|-46|cs|0|afford 2,biz -1
Urban Growth Boundary|hous|hous|-26|cs|0|env 3,afford -2,pop -1
Homeless Shelters and Services|hous|hous|-26|cs|-2|afford 2,crime 1,health 1
Encampment Clearance|hous|hous|38|c|-1|crime 2,biz 1
Skilled Worker Visas|imm|imm|-6|f|0|biz 3,econ 2,pop 1
English and Citizenship Classes|imm|imm|-12|csf|-1|edu 1,jobs 1,pop 1
Sanctuary Policy|imm|imm|-56|cs|0|pop 1
Local Immigration Cooperation|imm|imm|50|csf|0|pop -1
Border Wall Construction|imm|imm|58|f|-3|crime 1,pop -1
Foreign Aid|imm|imm|-34|f|-2|econ 1|r
Diplomatic Corps Expansion|imm|imm|-20|f|-1|econ 1,biz 1
Job Training Accounts|labor|labor|-2|csf|-2|jobs 4,edu 1|r
Workplace Safety Inspections|labor|labor|-28|sf|-1|health 2,biz -1
Equal Pay Enforcement|labor|labor|-30|sf|0|afford 2,biz -1
Predictable Schedules|labor|labor|-40|cs|0|afford 1,biz -2
Four-Day Week Pilot|labor|labor|-42|csf|-1|health 1,pop 1,biz -1
Workers on Company Boards|labor|labor|-54|sf|0|afford 1,trust 1,biz -2
Executive Pay Ratio Tax|labor|labor|-50|sf|1|trust 1,biz -1
Prevailing Wage Repeal|labor|labor|44|cs|1|infra 1,biz 1,afford -1
Office of Inspector General|vote|vote|-4|csf|-1|trust 5
Open Records Law|vote|vote|-8|csf|0|trust 3
Lobbying Ban for Former Officials|vote|vote|-6|csf|0|trust 4
Campaign Contribution Limits|vote|vote|-26|csf|0|trust 3||clim:1
State Legislative Term Limits|vote|vote|16|s|0|trust 2||tlim:1
City Council Term Limits|vote|vote|12|c|0|trust 2||tlim:1
Signature Requirement for Minor Parties|vote|vote|14|csf|0|trust -1||sig:1
Veto Override Threshold|vote|vote|-2|cs|0|trust 1||ovr:1
Vote by Mail for All|vote|vote|-36|s|0|trust 1
Early Voting Expansion|vote|vote|-22|s|0|trust 1
Voting Rights After Prison|vote|vote|-38|s|0|trust 1
Voting at 16 in City Elections|vote|vote|-48|c|0|trust 1
Proof of Citizenship to Register|vote|vote|54|sf|0|trust 1
Supreme Court Expansion|vote|vote|-58|f|0|trust -2||crt:1`.split('\n');
 for(const r of L){const[n,iss,cat,loc,lv,cost,fx,rec,sy]=r.split('|');POL.push({i:POL.length,n,iss,cat,loc:+loc,lv,cost:+cost,fx:Object.fromEntries(fx.split(',').map(z=>{const[a,b]=z.split(' ');return[a,+b]})),rec:!!rec,...(sy?{sy:sy.split(':')}:{})})}
 for(const p of POL)p.cat??=p.iss;
 // What the older policies do to business, population and trust
 const X={'Raise the minimum wage':'biz -2','Right-to-work act':'biz 2,pop 1','Paid family leave':'biz -1,pop 1','Middle-class tax cut':'pop 1','High-earner surtax':'biz -1','Business tax relief':'biz 4','Property tax cap':'pop 1','Small-business grants':'biz 3','Regulatory sunset review':'biz 3','Technology and research hubs':'biz 3','Domestic manufacturing incentives':'biz 2','Universal pre-K':'pop 1','Community policing program':'trust 2','Sentencing reform':'trust 1','Clean energy standard':'biz -1','Border security package':'trust 1,pop -1','Legal immigration modernization':'pop 3,biz 1','Path to citizenship':'pop 2','Affordable housing bond':'pop 2','Zoning reform':'pop 3,biz 1','First-time buyer credit':'pop 1','Voter ID requirement':'trust 1','Automatic voter registration':'trust 1','Campaign finance disclosure':'trust 3','Independent redistricting commission':'trust 3','Legislative stock-trading ban':'trust 4','Road and bridge repair':'biz 1','Rural broadband':'pop 2,biz 1','Spending reduction act':'trust 1','Public campaign financing':'trust 3','Corporate income tax rate':'biz -3','Property tax levy':'biz -1,pop -1','Permitting reform':'biz 3,pop 1','Antitrust enforcement':'biz 1,trust 1','Downtown revitalization fund':'biz 3,pop 1','Stadium financing deal':'biz 2,trust -1','Hospital price transparency':'trust 1','Carbon fee and dividend':'biz -2','Child tax credit':'pop 1','Refugee resettlement':'pop 2','Workplace verification mandate':'biz -1,pop -1','Farmworker visas':'pop 1','Rent stabilization':'pop -1','Public land for housing':'pop 2','Port and airport modernization':'biz 2','Passenger rail corridor':'biz 1,pop 1','Water main replacement':'pop 1','Gig worker benefits':'biz -1','Congressional term limits':'trust 2','Supreme Court term limits':'trust 2','Election Day holiday':'trust 1','Same-day voter registration':'trust 1'};
 for(const n in X){const p=POL.find(p=>p.n==n);if(p)for(const q of X[n].split(',')){const[a,b]=q.split(' ');p.fx[a]=+b}}
 {const p=POL.find(p=>p.n=='Supreme Court term limits');if(p)p.sy=['stl','1']}
 for(const p of POL)if(p.fx.bal===0)delete p.fx.bal}
Object.assign(PRM,Object.fromEntries(`Business Rate Relief: Cut in the Business Rate,%,5,100,5,25,-4,1,18; Years in Effect,yr,1,15,1,5,-1,.2,6
Enterprise Zones: Zones,n,1,40,1,8,-2.4,.8,4; Years Tax Free,yr,1,15,1,5,-1.8,.4,10
Startup Fund: Fund Size per Resident,$,1,60,1,10,-2.6,.9,-4
Relocation Grants for New Residents: Grant per Household,$,500,20000,500,5000,-3,.9,-4; Years They Must Stay,yr,1,10,1,3,.6,.2,2
Tariffs on Imports: Tariff Rate,%,1,60,1,10,5,.9,16
Flat Income Tax: Single Rate,%,2,30,.5,15,6,-.2,-8
Capital Gains Tax: Rate,%,2,45,1,20,5,.6,-22; Years Held to Qualify,yr,1,10,1,1,-1,.1,4
Wealth Tax: Rate,%,.25,8,.25,2,8,.9,-20; Net Worth Threshold ($ Millions),$1,5,500,5,50,-4,-.4,16
Payroll Tax Cut: Rate Cut,pt,.5,6,.5,1.5,-7,1,14
Research and Development Credit: Credit Rate,%,2,40,1,10,-3,.8,6
Mansion Tax: Home Value Threshold ($ Millions),$1,.5,10,.5,2,-1.5,-.4,16; Rate,%,.25,6,.25,1,3,.7,-14
Hotel and Tourism Tax: Rate,%,1,20,.5,6,3,.6,-6
Alcohol Tax: Added Tax per Drink,$2,.02,1,.02,.1,1.8,.8,-10
Tobacco and Vaping Tax: Tax per Pack,$2,.25,8,.25,2,2,.8,-10
Soda Tax: Tax per Ounce (Cents),n,.5,4,.25,1,1.6,.8,-10
Grocery Tax Repeal: Share of the Tax Removed,%,10,100,10,100,0,0,0
Fuel Tax: Tax per Gallon,$2,.05,1.5,.05,.25,5,.9,-18
Food Stamp Benefits: Monthly Benefit per Person,$,120,600,10,200,-5,1,-18; Income Limit (% of Poverty),%,100,300,5,130,-3,.4,-12
Unemployment Insurance Expansion: Weeks Covered,wk,12,60,1,26,-3,.7,-14; Share of Pay Replaced,%,30,90,5,50,-2,.5,-10
Work Requirements for Benefits: Hours a Week,n,5,40,1,20,1.4,.6,20
Child Care Subsidies: Family Income Limit,$K,40,300,10,120,-3.4,.7,-12; Most a Family Pays (% of Income),%,0,20,1,7,1.8,-.3,8
Social Security Benefit Increase: Benefit Increase,%,1,30,1,5,-9,1.2,-16
Raise the Retirement Age: Full Retirement Age,age,67,72,1,69,5,.7,20
Raise the Medicare Age: Eligibility Age,age,65,72,1,67,4,.8,20
Universal Basic Income Pilot: Monthly Payment,$,100,2000,50,500,-9,1,-20; Residents Enrolled,%,1,100,1,10,-9,1,-14
Home Heating Assistance: Largest Bill Credit,$,50,2000,50,400,-2,.8,-8
School Construction Bond: Schools Rebuilt,%,1,50,1,10,-5,1,-6
Merit Pay for Teachers: Largest Bonus,$,500,20000,500,4000,-2,.7,8
Year-Round School Calendar: Added School Days,day,5,60,5,20,-2,.6,-4
Youth Curfew: Curfew Hour (P.M.),n,8,12,1,11,0,-.4,-10; Age Limit,age,13,18,1,17,0,.3,8
Recreational Cannabis Legalization: Sales Tax,%,0,40,1,15,3,-.2,-6; Possession Limit (Ounces),n,.5,10,.5,2,0,.2,-12
Military Spending: Increase,%,1,30,1,5,-9,1.2,18
Coal Plant Retirement: Last Coal Plant Closes,year,2027,2050,1,2035,1,-.5,22
Vehicle Emission Limits: Fleet Average (Miles per Gallon),n,30,120,2,50,0,.8,-20
Plastic Bag Fee: Fee per Bag,$2,.02,1,.01,.1,.4,.5,-8
Electric Vehicle Incentives: Rebate per Vehicle,$,500,15000,500,5000,-4,.9,-12
Congestion Pricing: Daily Charge,$2,1,30,.5,9,3,.8,-14
Solar Rooftop Rebates: Share of Cost Covered,%,5,80,5,30,-4,.9,-12
Public Housing Construction: Homes per 100000 People,n,20,1500,20,250,-6,1,-16
Vacant Home Tax: Rate (% of Value),%,.25,10,.25,2,1.4,.7,-12
Eviction Protections: Notice Before Eviction,day,10,180,5,60,0,.6,-16
Skilled Worker Visas: Visas Added a Year (Thousands),n,5,500,5,65,.4,.8,-14
Border Wall Construction: Miles Built,mi,10,1500,10,300,-6,.8,12
Foreign Aid: Share of the Federal Budget,%,.1,4,.1,1,-5,.8,-14
Four-Day Week Pilot: Hours a Week,hr,28,38,1,32,1,-.4,12
Executive Pay Ratio Tax: Pay Ratio That Triggers It,n,20,500,10,100,-1,-.5,18
Campaign Contribution Limits: Limit per Donor,$,100,10000,100,1000,0,-.5,14
State Legislative Term Limits: Years Allowed,yr,4,24,2,12,0,-.4,-8
City Council Term Limits: Years Allowed,yr,4,24,4,8,0,-.4,-8
Signature Requirement for Minor Parties: Share of Voters Who Must Sign,%,0,10,.25,2,0,0,22
Veto Override Threshold: Votes Needed in Each Chamber,%,50,75,1,60,0,0,4
Supreme Court Expansion: Number of Justices,n,9,15,2,13,0,.4,-16
Supreme Court term limits: Years,yr,8,30,1,18,0,0,14`.split('\n').map(l=>{const k=l.indexOf(':');return[l.slice(0,k),l.slice(k+1).split(';').map(p=>{const[n,u,a,b,st,d,c,f,o]=p.trim().split(',');return{n:n.replace('100000','100,000'),u,a:+a,b:+b,st:+st,d:+d,c:+c,f:+f,l:+o}})]})));
{const fund={n:'Funding per Resident',u:'$',a:1,b:120,st:1,d:20,c:-3,f:1,l:-6},start={n:'Months Until It Takes Effect',u:'mo',a:0,b:36,st:1,d:6,c:0,f:-.3,l:0},pen={n:'Largest Fine',u:'$K',a:1,b:250,st:1,d:25,c:0,f:.3,l:0};for(const p of POL)if(!p.map&&!PRM[p.n])PRM[p.n]=p.cost<0?[fund,start]:p.sy?[start]:[start,pen]}
/* ---------- business taxes in every budget ---------- */
BD.c.rev.push(['Business License Tax',0,'$ per $1,000 of Sales',0,4,.05,0,'biz',85]);BD.s.rev[2][7]='biz';BD.f.rev[2][7]='biz';BD.s.exp[10][2]='biz';
revAt=(o=>function(l,i,rate){if(G.bud[l].rt[i]==null){G.bud[l].rt[i]=0;G.bud[l].rv[i]=0}return o(l,i,rate)*(1+(G.M[l].biz-50)*.0003+(G.M[l].pop-50)*.0002)})(revAt);
/* ---------- laws that stay on the books ---------- */
// Each law keeps pulling its conditions for years, a little less each year. Many small laws add up, but with limits
const infL=l=>(G.inf??={c:[],s:[],f:[]})[l],inForce=(l,pol)=>infL(l).find(z=>z.p===pol);
// People also get used to better services, so passing laws everywhere at once does less than choosing priorities
function lawPull(l,k){const q=infL(l),key=l+G.w+'|'+q.length+'|'+(q[0]?q[0].b:'');if(lawPull.k!==G||!lawPull.m||lawPull.m[l]?.[0]!==key){if(lawPull.k!==G){lawPull.k=G;lawPull.m={}}const o={};let a=0;for(const m in MET){let s=0;for(const z of q){const f=POL[z.p]&&POL[z.p].fx[m];if(f)s+=f*z.k*Math.pow(.82,(G.w-z.w)/52)*.34}o[m]=9*Math.tanh(s/9);a+=o[m]}a/=Object.keys(MET).length;for(const m in o)o[m]-=a*.72;lawPull.m[l]=[key,o]}return lawPull.m[l][1][k]}
condPull=(o=>(l,k)=>{const v=lawPull(l,k),r=o(l,k);if(Math.abs(v)>.05)r.push(['Laws in Force',v]);return r})(condPull);
// Business and population conditions move the real head count, which feeds the census, turnout and the tax base
const GRW0=grow;grow=function(f){return GRW0(f)*(G&&G.gcy&&f==G.county?Math.exp(G.gcy*yrs()):1)};
{const o=condTick;condTick=function(){o();if(G.w%4==0){const S=G.st;G.gsh[S]=clamp((G.gsh[S]||0)+(G.M.s.pop-50)*1.1e-6,-.008,.008);G.gcy=clamp((G.gcy||0)*.995+(G.M.c.pop-50)*2.2e-6,-.006,.006)}}}
/* ---------- what the public thinks of a bill ---------- */
const cenL=l=>{const L=l=='c'?G.lean.my||0:l=='s'?LEAN[G.st]:G.env*.4;return clamp(-L*2.2,-46,46)};
function lawPop(b){if(b.map)return clamp(50-Math.abs(b.tilt)*4,28,56);const p=POL[b.pol],L=bloc_(b),d=Math.abs(L-cenL(b.l)),t=sum(Object.values(p.fx)),tax=p.iss=='tax'&&p.cost>0?-5:0;return clamp(57-d*.27+needB(b)*34+((sal(b.l)[p.iss]||8)-8)*.5+clamp(t*bmul(b)*.9,-6,8)+tax+(b.rid||[]).includes('oversight')*2,12,86)}
/* ---------- how members make up their minds ---------- */
const isMyB=b=>b.sp===0||!!b.mine||!!b.push;
const aiR=(p,q)=>{if(!p||!q||!p.id||!q.id||p===q)return 0;const a=p.id<q.id?[p,q]:[q,p],c=cauOf(p),d=cauOf(q);return clamp((hsh(a[0].n+a[1].n)-.5)*1.5+(c&&d&&p.p==q.p&&c[0]==d[0]?.35:0)+(p.p==q.p?.12:-.12),-1,1)};
// How exposed a member is at home. 0 in a safe seat, 1 or more when the voters lean the other way
const swing=p=>{if(!p||!p.o||!isMaj(p.p))return .3;const L=(G.lean[p.o]||0)*(p.p=='D'?1:-1);return clamp((7-L)/8,0,1.4)},isMaj=k=>k=='D'||k=='R';
// Every reason behind a vote, so the screen can say why
function voteX(p,b){const ex=P(G.seats[execSeat(b.l)]);if(b.map){const g=(p.p=='D'?1:-1)*b.tilt,o=[['The map',.1+g*.75]];if(b.ctl)o.push(['Party line',p.p==b.ctl?1.5:-.9]);o.push(['Lobbying',b.whip*.03]);if(isMyB(b))o.push(['Trust in you',p.r*.006]);if(b.st=='override')o.push(['Vote to override',ex&&p.p==ex.p?-.5:.35]);return o}
 const loc=bloc_(b),sp=P(b.sp),al=Math.abs(loc),o=[['Fit with their views',1.25-Math.abs(p.ideo-loc)/42]],sw=swing(p),cross=sp&&isMaj(sp.p)&&isMaj(p.p)&&sp.p!=p.p,m=clamp(1-al/46,0,1);
 if(sp){let v=sp.p==p.p?.55:isM(sp.p)||isM(p.p)?-.2:-.55;const a=cauOf(sp),z=cauOf(p);if(a&&z&&sp.p==p.p)v+=a[0]==z[0]?.18:-.06;o.push([sp.p==p.p?'Their party’s bill':'The other party’s bill',v])}
 // Members from close districts reach across for moderate bills, and keep away from their own side’s boldest ones
 if(sw>.15&&!b.rep){if(cross&&m>0)o.push(['Swing seat, open to moderates',sw*.8*m]);if(al>38&&Math.sign(loc)==(p.p=='D'?-1:1))o.push(['Swing seat, wary of bold bills',-sw*.6*Math.min(1,(al-38)/34)]);const L=G.lean[p.o]||0,fit=1-Math.abs(loc-clamp(-L*2.2,-50,50))/44;o.push(['Voters back home',clamp(sw*.3*fit,-.35,.3)])}
 if(isMyB(b))o.push(['Trust in you',p.r*.012]);else if(sp)o.push(['Ties to the sponsor',aiR(p,sp)*.2]);
 // The governor, mayor or president leans on members of the same party, and popularity helps
 if(ex&&b.st!='override'){const w=ex.id===0?(b.sp===0||b.push?1:0):Math.abs(ex.ideo-loc)<34?1:Math.abs(ex.ideo-loc)>80?-1:0;if(w)o.push([ex.id===0?'Your standing':'Pressure from '+last(ex),w*((p.p==ex.p?.16:0)+((ex.ap??50)-50)*.006*(ex.id===0?1.5:1))])}
 if(b.whip)o.push(['Lobbying',b.whip*.045]);const rd=rsum(b,3)*2+FUND[b.fund||'general'][3]*2+sum((b.rid||[]).map(k=>RIDER[k][6]==p.p?.12:0));if(rd)o.push(['Provisions and funding',rd]);
 if(b.sp===0&&has('wonk'))o.push(['Your command of policy',.15]);if((b.pw||{})[p.id])o.push(['A promise to you',1.6]);const n=needB(b);if(Math.abs(n)>.02)o.push(['Conditions right now',n]);
 if(b.st=='override')o.push([ex&&p.p==ex.p?'Loyalty to '+(ex.id===0?'you':last(ex)):'Vote to override',ex&&p.p==ex.p?-.85-((ex.ap??50)-50)*.01:.2]);return o}
voteP=function(p,b){return sig(sum(voteX(p,b).map(z=>z[1]))*2)};
/* ---------- overriding a veto ---------- */
// Share of members each legislature needs: a simple majority in 6 states, three fifths in 7, two thirds in the rest (Ballotpedia, 2024)
const OVR={AL:.5,AR:.5,IN:.5,KY:.5,TN:.5,WV:.5,DE:.6,IL:.6,MD:.6,NE:.6,NC:.6,OH:.6,RI:.6};
const ovrT=l=>{const w=(G.law[l]||{}).ovr;return w?w/100:l=='s'?OVR[G.st]||2/3:2/3},ovrN=(l,n)=>ovrT(l)<=.5?Math.floor(n/2)+1:Math.ceil(n*ovrT(l)-1e-9),ovrW=l=>{const t=ovrT(l);return t<=.5?'a simple majority':Math.abs(t-2/3)<.01?'two thirds':Math.abs(t-.6)<.001?'three fifths':Math.round(t*100)+'%'};
// Legislatures whose maps never reach the governor’s desk
const NOVETO={h:['NC','CT'],sh:['NC','CT','FL','MD','MS'],ss:['NC','CT','FL','MD','MS']},noVeto=b=>!!b.map&&b.mk!='cc'&&(NOVETO[b.mk]||[]).includes(G.st);
need=(o=>(b,t,n)=>b.st=='override'?ovrN(b.l,n):o(b,t,n))(need);
const legO=l=>{const o=myOff();return o&&OFF[o].l==l&&OFF[o].k=='leg'?o:null},hot=b=>isMyB(b)||!!legO(b.l)||G.seats[execSeat(b.l)]===0;
const bEv=(b,k,x={})=>{(b.hs??=[]).push([G.w,k,x.n||'']);if(isMyB(b)||x.f)G.q.push({t:'bo',b:b.id,k,...x})};
kill=(o=>function(b,t,quiet){const c=b.st=='committee';o(b,t);(b.hs??=[]).push([G.w,'dead',t]);if(c&&isMyB(b)&&!quiet)G.q.push({t:'bo',b:b.id,k:'cmte'});if(isMyB(b))accNote(b,'fail',t)})(kill);
stepBill=function(b,my){if(b.done)return;const ch=order(b),t=ch[b.ch];
 if(b.st=='committee'){const m=majority(t),sp=P(b.sp),pty=sp?sp.p:'D',n=sum(Object.values(m));let c=.34+((m[pty]||0)>n/2?.3:-.05)+b.whip*.012-(Math.abs(bloc_(b))-30)*.003+(lawPop(b)-50)*.004;if(b.sp===0&&G.lead.chair&&myOff()==t)c+=.25;const L=(G.ldr||{})[t],ml=L&&L.ml!=null&&P(L.ml);if(L&&sp&&(L.sp===sp.id||L.ml===sp.id))c+=.22;else if(ml){c-=Math.max(0,Math.abs(ml.ideo-bloc_(b))-70)*.003;c+=isMyB(b)?ml.r*.002:sp?aiR(ml,sp)*.06:0}
  if(rnd()<clamp(c,.06,.96)){b.st='floor';b.w=G.w+2;(b.hs??=[]).push([G.w,'out',t]);if(b.sp===0)say('Committee clears your '+bnA(b)+'.','law')}else if((b.tries=(b.tries||0)+1)>=3)kill(b,'Died in Committee');else b.w=G.w+3;return}
 if(b.st=='floor'||b.st=='override'){const ov=b.st=='override',o=myOff();if(o==t&&my===undefined){G.q.push({t:'vote',b:b.id});return}
  const v=countVote(b,t,my),y=v.filter(z=>z[2]===1).length,n=v.filter(z=>z[2]===0).length,nd=need(b,t,v.length),ok=ov?y>=nd:t=='s'&&nd==60?y>=60:y>n||(y==n&&t=='s'&&P(G.seats.vp)&&P(G.seats.vp).p==(P(b.sp)||{}).p);
  b.log.push({t,y,n,ok,w:G.w,...(ov?{ov:1}:{})});(b.hs??=[]).push([G.w,ov?'ov':'vote',t,y,n,ok?1:0]);if(isMyB(b)||o==t){(b.vr??={})[t+(ov?'!':'')]=v.map(z=>[z[0],z[1],z[2]]);let k=0;for(const q of G.bills)if(q.vr&&q!==b&&++k>7)delete q.vr}
  if(o==t||isMyB(b)||(ov&&G.seats[execSeat(b.l)]===0))G.q.push({t:'roll',b:b.id,ch:t,v,y,n,nd,ok,...(ov?{ov:1}:{})});
  if(!ok){if(ov){b.vt=b.vt||'';if(b.map&&b.ctl)return board(b,'veto');return kill(b,'Veto Sustained in the '+chName(b.l,t),1)}if(b.ctl&&b.map)return board(b,t);return kill(b,'Defeated in the '+chName(b.l,t))}
  if(b.ch<ch.length-1){b.ch++;b.tries=0;if(ov)b.w=G.w+1;else{b.st='committee';b.w=G.w+3;if(b.map){b.st='floor';b.w=G.w+2}}return}
  if(ov)return enact(b,'Passed Over a Veto');
  if(noVeto(b))return enact(b,'Adopted by the Legislature');
  b.st='executive';b.w=G.w+1;if(G.seats[execSeat(b.l)]===0)G.q.push({t:'sign',b:b.id});return}
 if(b.st=='executive'){const e=P(G.seats[execSeat(b.l)]);if(!e)return enact(b);if(e.id===0){if(!G.q.some(z=>z.t=='sign'&&z.b==b.id))G.q.push({t:'sign',b:b.id});return}
  if(rnd()<signP(b,e))enact(b);else veto(b,e)}};
// Will the governor, mayor or president sign? Views, party, your relationship and what the public thinks all count
const signP=(b,e)=>b.map?sig(.7+(e.p=='D'?1:-1)*b.tilt*1.8+(b.sp===0?e.r*.02:0)):sig((1.6-Math.abs(e.ideo-bloc_(b))/40+(P(b.sp)&&P(b.sp).p==e.p?.3:-.25)+(isMyB(b)?e.r*.015:aiR(P(b.sp),e)*.2)+(lawPop(b)-50)*.018)*2);
veto=function(b,e){const nm=e.id===0?'you':(title(e)+' '+e.n).trim();b.vt=e.id===0?'you':e.n;b.vi=e.id;say((e.id===0?'You veto':e.n+' vetoes')+' the '+bnA(b)+'.','law');(b.hs??=[]).push([G.w,'veto',nm]);const n0=b.log.length;
 // Leaders call the vote when it is close enough to try
 b.st='override';b.ch=0;const E=order(b).map(t=>[t,expect(b,t)]),near=E.every(([,q])=>q.y>=q.need-(b.map&&b.ctl?0:Math.max(1.5,q.n*(isMyB(b)?.3:.09))));
 if(isMyB(b)&&e.id!==0&&!(!near&&b.map&&b.ctl))G.q.push({t:'bo',b:b.id,k:'veto',near:near?1:0});
 if(!near&&b.map&&b.ctl)return board(b,'veto');
 if(!near){b.st='executive';return kill(b,'Vetoed by '+(e.id===0?'You':last(e)),1)}
 if(hot(b)){b.w=G.w+2;return}
 for(const t of order(b)){const v=countVote(b,t),y=v.filter(z=>z[2]===1).length,nd=need(b,t,v.length);b.log.push({t,y,n:v.length-y,ok:y>=nd,w:G.w,ov:1});if(y<nd)return b.map&&b.ctl?board(b,'veto'):kill(b,'Vetoed by '+last(e))}
 say('Lawmakers override the veto of the '+bnA(b)+'.','law');enact(b,'Passed Over a Veto')};
/* ---------- who holds the state ---------- */
// The governor, the State House and the State Senate. Nebraska’s single chamber counts for both
function ctl3(p=me().p){const g=P(G.seats['g-'+G.st]),l=[['Governor',!!g&&g.p==p,g?g.p:'']];for(const t of['sh','ss'])if(t=='ss'||ST[G.st].sh){const m=majP(t);l.push([G.st=='NE'?'Legislature':t=='sh'?'State House':'State Senate',m==p,m])}if(l.length<3)l.push(l[1]);return{l,n:l.filter(z=>z[1]).length}}
const ctlC=(p=me().p)=>{const y=P(G.seats.my);return!!y&&y.p==p&&majP('cc')==p};
canDraw=function(k='h'){if(!redOpen())return redWhy();if(G.bills.some(b=>b.map&&!b.done&&(b.l=='c')==(k=='cc')))return'A map is already up for a vote.';
 if(k=='cc'){if((G.nSq||{}).cc)return'A new council size already takes effect in January.';return['cc','my'].includes(myOff())||ctlC()?'':'You need a city office, or your party must hold both the mayor’s office and the council.'}
 if(k=='h'&&ST[G.st].h<2)return SNAME[G.st]+' has a single House seat, so there is nothing to draw.';const c=ctl3();if(c.n>=2)return'';if(['sh','ss','g'].includes(myOff()))return'';return`Your party holds ${c.n} of 3: governor, State House and State Senate. It needs 2 to pass a map.`};
submitMap=(o=>function(a,k='h',nm=null,n_=0){if(k=='cc'){const z=o(a,k,nm,n_);if(!z.e&&!['cc','my'].includes(myOff())){const b=G.bills[0];b.ctl=me().p;b.mine=1}return z}
 const e=canDraw(k);if(e)return{e};const two=ctl3().n>=2,s=G.st;if(!two)return o(a,k,nm,n_);
 n_=n_&&k!='h'&&n_!=nDist(s,k)?n_:0;const m=dstats(PRE[s],a,n_||nDist(s,k),preT(PRE[s],s));if(!okMap(m,k))return{e:'The map is not legal yet. Every precinct needs a district, every district must be connected, and populations must be within '+(k=='h'?'2':'5')+'%.'};if(G.pc<12)return{e:'You need 12 political capital.'};G.pc-=12;
 const sp=carrier('s'),b=mkBill(RED,1,sp&&sp.a?sp.a.id:0,'s');b.mine=1;b.ctl=me().p;mapBill(b,a,m,k,nm,n_);say('Your new '+({h:'U.S. House',ss:'State Senate',sh:'State House'}[k])+' map for '+SNAME[s]+' is filed.','law');return{m:'Filed. '+(noVeto(b)?'Both chambers vote. The governor has no veto over maps here.':'Both chambers vote, then the governor decides.')}})(submitMap);
function mapBill(b,a,m,k,nm,n_){const s=G.st;b.map=Array.from(a);b.n=n_;b.ti={h:'U.S. House Map',ss:chName('s','ss').replace(SNAME[s],'State')+' Map',sh:chName('s','sh').replace(SNAME[s],'State')+' Map'}[k]+(n_?', '+n_+' Seats':'');b.mk=k;b.nm=nm;b.tilt=k=='h'?m.tilt:m.tilt*ST[s].h/nDist(s,k)*2.2;b.loc=clamp(-m.tilt/nDist(s,k)*260,-90,90);b.cp=m.cp;b.st='floor';b.order=chambers('s');const o=myOff();if(b.order.indexOf(o)==1)b.order=[b.order[1],b.order[0]];b.w=G.w+1}
// When a chamber or the governor blocks a map, the redistricting board settles it: governor, speaker and senate president, one vote each
function board(b,by){const c=b.mk=='cc'?{l:[],n:ctlC(b.ctl)?2:0}:ctl3(b.ctl);(b.hs??=[]).push([G.w,'board',c.n+' to '+(3-c.n)]);if(c.n>=2){b.brd=c.l.map(z=>[z[0],z[1]?1:0]);say('The redistricting board adopts the '+b.ti+', '+c.n+' to '+(3-c.n)+'.','law');b.st='executive';enact(b,'Adopted by the Redistricting Board');return}kill(b,by=='veto'?'Vetoed by '+(b.vi===0?'You':last(P(b.vi)||{n:'the Governor'})):'Defeated in the '+chName(b.l,by),0)}
/* ---------- becoming law ---------- */
const lawFx=b=>{const o={};if(b.map)return o;const p=POL[b.pol],k=bmul(b)*(b.rep?-.8:1);for(const m in p.fx)if(p.fx[m])o[m]=Math.round(p.fx[m]*k*10)/10;const c=bcost(b)*(b.rep?-1:1);if(c)o.bal=Math.round((c+(o.bal||0))*10)/10;return o};
enact=function(b,how='Signed Into Law'){b.done='law';b.st=how;b.end=G.w;const L=b.l,mine_=isMyB(b),pop=lawPop(b),p=POL[b.pol],k=bmul(b);b.pp=Math.round(pop);
 if(b.map){b.prv=mapNow(b.mk);enactMap(b.map,how.includes('Board')?'the redistricting board':b.vt?'the legislature, over a veto':'the legislature',null,b.mk,b.nm,b.n)}
 else if(b.rep){const z=inForce(L,b.pol);if(z){G.inf[L]=infL(L).filter(q=>q!==z);for(const m in p.fx)if(p.fx[m])G.fx.push({l:L,k:m,d:-p.fx[m]*z.k*1.1/26,n:26,b:b.id});if(p.sy)unSy(L,p)}if(G.bud&&G.bud[L])G.bud[L].law=(G.bud[L].law||0)+bDollars(b)}
 else{applySy(b);if(G.bud&&G.bud[L])G.bud[L].law=(G.bud[L].law||0)-bDollars(b);for(const m in p.fx)if(p.fx[m])G.fx.push({l:L,k:m,d:p.fx[m]*k*(mine_?1.3:.7)/26,n:26,b:b.id});const bc=bcost(b);if(bc)G.fx.push({l:L,k:'bal',d:bc*.9/26,n:26,b:b.id});G.inf[L]=[{p:b.pol,k:Math.round(k*100)/100,w:G.w,v:b.val,b:b.id,by:b.sp},...infL(L).filter(z=>z.p!==b.pol)].slice(0,70)}
 if(mine_&&(G.plat||[]).includes(b.pol)&&!b.rep){G.pc+=6;me().ap+=3;G.kept=(G.kept||0)+1;b.kp=1;say('Promise kept: '+p.n+' was in your platform.','you')}
 // Credit goes to the sponsor and to whoever signs it. Popular laws lift them, unpopular ones cost them
 const cr=clamp((pop-45)*.12+(b.sc||0)*.25,-3,3.6),ex=P(G.seats[execSeat(L)]),sp=P(b.sp);b.cr=Math.round(cr*10)/10;
 if(mine_){G.stats.laws++;G.pc+=3+(b.sc||0)*3;me().fame+=OFF[myOff()||'cc'].f*.05+.4;me().ap=clamp(me().ap+cr,5,95);say('The '+bnA(b)+' becomes law.','law')}else if(ex&&ex.id===0){me().ap=clamp(me().ap+(b.vt?-1:cr*.5),5,95)}
 for(const q of[sp,b.vt?null:ex])if(q&&q.id)q.ac=clamp((q.ac||0)+cr*(q===sp?.8:.5),-6,8);
 if(!mine_&&!b.map&&(L=='f'||rnd()<.6))say((L=='f'?'Congress':L=='s'?SNAME[G.st]:G.city)+(how.includes('Over')?' overrides a veto to pass the ':' passes the ')+bnA(b)+'.','nation');
 (b.hs??=[]).push([G.w,'law',how]);if(mine_)G.q.push({t:'bo',b:b.id,k:'law'});accNote(b,'law',how);courtFile(b)};
const mapNow=k=>k=='h'?(G.map[G.st]?rle0(G.map[G.st]):0):k=='cc'?(G.cw||0):(G.map2[k]?rle0(G.map2[k]):0);
applySy=(o=>function(b){const p=POL[b.pol];if(!p.sy)return;const k=p.sy[0],v=b.val&&b.val[0]!=null?b.val[0]:pdef(b.pol)[0],W=G.law[b.l],w=b.l=='c'?G.city:b.l=='s'?SNAME[G.st]:'The country';if(!['sig','ovr','tlim','clim','stl','crt'].includes(k)){o(b);if(k=='acc')W.sig=.25;return}W[k]=v;if(k=='sig')delete W.acc;if(k=='crt')crtSize(v);say(w+' changes its rules: '+p.n.toLowerCase()+', '+pfmt(PRM[p.n][0],v)+'.','law')})(applySy);
function unSy(l,p){const k=p.sy[0];delete G.law[l][k];if(k=='crt')crtSize(9)}
/* ---------- the courts ---------- */
// Nine justices nationally and seven in the state, each with a point of view. Invented people
const mkJ=(c,s)=>{const g=rnd()<.55?'m':'f';return{n:mkName(g,ancOf(s||pick(Object.keys(ST)))),g,i:Math.round(clamp(c+gs(0,9),-85,85)),y:RI(2004,2022)}};
const crt=l=>{const C=G.crt??={};return C[l]??={j:(l=='f'?[-60,-52,-46,18,26,40,50,62,72]:[...Array(7)].map((_,i)=>clamp(-LEAN[G.st]*2+(i-3)*17,-75,75))).map(i=>mkJ(i,l=='f'?0:G.st))}};
function crtSize(n){const C=crt('f'),p=P(G.seats.p);while(C.j.length>n)C.j.pop();while(C.j.length<n)C.j.push({...mkJ(p?p.ideo*.9:0),y:year()})}
const HOTI={gun:.2,vote:.16,imm:.15,health:.08,crime:.07,env:.07,labor:.06,hous:.06,tax:.05,econ:.05,edu:.05,infra:.02};
function courtP(b){if(b.map)return b.ctl||b.sp===0?clamp((Math.abs(b.tilt)-.8)*.2,.05,.6):.2;const L=Math.abs(bloc_(b)),p=POL[b.pol];return clamp((HOTI[p.iss]||.05)+Math.max(0,L-42)*.006+(/Abortion|Reproductive|Death Penalty|Surveillance|Wealth Tax|Supreme Court/.test(p.n)?.22:0)+(b.sc==2?.05:0),.02,.62)*(b.rep?.4:1)}
function courtFile(b){if((G.cas||[]).some(c=>c.b==b.id)||!hot(b)&&rnd()<.6)return;if(rnd()>=courtP(b))return;const lv=b.l=='f'||['gun','imm','vote'].includes(POL[b.pol].iss)&&!b.map&&rnd()<.5?'f':'s';(G.cas??=[]).push({b:b.id,w:G.w+RI(9,20),lv,f:G.w+RI(1,3)})}
const crtN=l=>l=='f'?'U.S. Supreme Court':SNAME[G.st]+' Supreme Court';
// How likely one justice is to let the law stand
const jP=(j,b)=>b.map?(z=>sig(1.5-Math.max(0,Math.abs(b.tilt)-1)*(z?.15:.75)-(b.cp<.22?.6:0)))(Math.sign(b.tilt)==(j.i<0?1:-1)):sig((1.22-Math.abs(j.i-bloc_(b))/52)*1.7);
const crtO=(b,l)=>{const J=crt(l).j;let y=0;for(const j of J)y+=jP(j,b);return{y,n:J.length}};
function courtWeek(){for(const c of[...G.cas||[]]){const b=G.bills.find(q=>q.id==c.b);if(!b||b.done!='law'){G.cas=G.cas.filter(q=>q!==c);continue}
  if(c.f<=G.w&&!c.o){c.o=1;(b.hs??=[]).push([G.w,'suit',crtN(c.lv)]);b.ct={lv:c.lv,w:c.w};if(isMyB(b))G.q.push({t:'bo',b:b.id,k:'suit'});say('Opponents take the '+bnA(b)+' to the '+crtN(c.lv)+'.','law')}
  if(c.w<=G.w){G.cas=G.cas.filter(q=>q!==c);const J=crt(c.lv).j,v=J.map(j=>rnd()<jP(j,b)?1:0),y=sum(v),ok=y>J.length/2;b.ct={lv:c.lv,v:J.map((j,i)=>[j.n,j.i,v[i],j.g]),ok:ok?1:0,w:G.w};(b.hs??=[]).push([G.w,ok?'up':'blk',(ok?y:J.length-y)+' to '+(ok?J.length-y:y)]);say('The '+crtN(c.lv)+(ok?' upholds the ':' strikes down the ')+bnA(b)+', '+(ok?y:J.length-y)+' to '+(ok?J.length-y:y)+'.','law');if(!ok)strike(b);if(isMyB(b))G.q.push({t:'bo',b:b.id,k:ok?'up':'blk'});}}}
function strike(b){b.done='dead';b.st='Struck Down by the '+crtN(b.ct.lv);G.fx=G.fx.filter(f=>f.b!==b.id);if(b.map)return mapBack(b);const L=b.l,p=POL[b.pol];if(!b.rep){G.inf[L]=infL(L).filter(z=>z.b!==b.id);if(p.sy)unSy(L,p)}for(const m in p.fx)if(p.fx[m])G.fx.push({l:L,k:m,d:-p.fx[m]*bmul(b)*(b.rep?-1:1)*clamp((G.w-b.end)/26,0,1)*1.1/14,n:14});if(isMyB(b)){me().ap=clamp(me().ap-1.5,5,95);G.stats.laws=Math.max(0,G.stats.laws-1);const A_=(G.acc||{})[year()];if(A_)A_.l=A_.l.filter(z=>z.b!==b.id);accNote(b,'fail',b.st)}}
// The old lines come back
function mapBack(b){const k=b.mk,s=G.st;if(isMyB(b)){me().ap=clamp(me().ap-1.5,5,95);accNote(b,'fail',b.st)}if((G.nSq||{})[k]){delete G.nSq[k];return}if((G.mpq||[]).some(q=>q.b==b.id)){G.mpq=G.mpq.filter(q=>q.b!=b.id);return}if(b.n)return;if(b.prv){const D=PRE[s];if(!D){(G.mpq??=[]).push({r:b.prv,k,b:-1});return}return enactMap(Array.from(unrle0(b.prv,D.n_)),'the court',null,k)}
 if(k=='cc'){G.cw=null;G.cwn=null;const l=wLean0(G.county);if(l)G.wL=G.wL.map((v,i)=>l[i]??v);G.wv=(G.wv||0)+1}else if(k=='h'){delete G.map[s];delete G.mapx[s]}else{delete G.map2[k];delete G.mapx2[k]}G.mv=(G.mv||0)+1;applyTrend();for(const r of Object.values(G.races))if(r.stage!='done'&&typ(r.s)==k)r.lean=G.lean[r.s];say('The old districts are back in use.','law')}
// A map adopted after the primaries waits until the votes are counted
enactMap=(o=>function(a,by,S,k='h',nm,n_){const y=year(),s=S||G.st;if(s==G.st&&!G.swapNow&&!n_&&!G.mpn&&Object.values(G.races).some(r=>r.stage!='done'&&r.stage!='primary'&&typ(r.s)==k&&(k!='h'||stOf(r.s)==s))||s==G.st&&!G.swapNow&&!n_&&!G.mpn&&up(k=='h'?'h-'+s+'-1':k+'-1',y)&&G.w>=primW(k=='h'?'h-'+s+'-1':k+'-1',y)&&G.w<=elecW(y)){(G.mpq??=[]).push({r:rle0(a),k,by,nm,b:(G.bills.find(q=>q.map&&q.done=='law'&&q.end==G.w)||{}).id});say('The new '+({h:'U.S. House',ss:'State Senate',sh:'State House',cc:'council ward'}[k])+' map takes effect after the November election.','law');return}return o(a,by,S,k,nm,n_)})(enactMap);
function mapQ(){const y=year();if(!(G.mpq||[]).length||!PRE[G.st]||G.w>=weekOf(y,2,1)&&G.w<=elecW(y)+1&&!G.mpq.some(q=>q.b==-1))return;const l=G.mpq;G.mpq=[];G.mpn=1;for(const q of l)enactMap(Array.from(unrle0(q.r,PRE[G.st].n_)),q.by||'the legislature',null,q.k,q.nm);G.mpn=0}
/* ---------- the year in lawmaking ---------- */
function accNote(b,k,how){const y=year(),A_=(G.acc??={})[y]??={l:[],f:[]};if(!isMyB(b)&&!(k=='law'&&G.seats[execSeat(b.l)]===0))return;const z={b:b.id,n:bn(b),l:b.l,w:G.w,h:how};if(k=='law'){z.fx=lawFx(b);z.pp=b.pp;z.cr=b.cr;z.d=b.map?0:Math.round(bDollars(b));z.my=isMyB(b)?1:0;A_.l.push(z);G.acb=clamp((G.acb||0)+Math.max(0,b.cr||0)*(z.my?.55:.3),0,9)}else A_.f.push(z)}
function yearEnd(){const y=year();if(G.w!=weekOf(y,12,18))return;const A_=(G.acc||{})[y];for(const k in G.acc||{})if(+k<y-12)delete G.acc[k];if(!A_||!A_.l.length&&!A_.f.length){if(myOff())G.q.push({t:'yearend',y});return}const g=clamp(sum(A_.l.map(z=>Math.max(0,z.cr||0)*(z.my?.35:.2)))-A_.f.length*.15,-1,5);A_.g=Math.round(g*10)/10;me().ap=clamp(me().ap+g,5,95);G.pc=clamp(G.pc+A_.l.filter(z=>z.my).length,0,150);G.q.push({t:'yearend',y})}
/* ---------- conditions and laws move approval ---------- */
const avgM=l=>sum(Object.values(G.M[l]))/Object.keys(MET).length;
condEdge=r=>{const t=typ(r.s),v=clamp((avgM(OFF[t].l)-49)*.22,-3,3);if(['g','my','p'].includes(t))return v;if(!['cc','sh','ss','h','s'].includes(t))return v*.3;const p=P(G.seats[r.s]);return p?v*(majP(t)==p.p?.4:-.2):0};
// Someone in office is judged on conditions, on what they passed, and on the job itself
WEEKLY.push(()=>{const o=myOff(),m=me();if(o){const v=avgM(OFF[o].l)-49;m.ap=clamp(m.ap+(G.acb||0)*.035+clamp(v*(OFF[o].k=='ex'?.022:.008),-.18,.18),5,95)}G.acb=(G.acb||0)*.988;for(const s in G.seats){const p=P(G.seats[s]);if(p&&p.id&&p.ac){p.ap=clamp((p.ap??50)+p.ac*.03,10,90);p.ac=Math.abs(p.ac)<.05?0:p.ac*.985}}courtWeek();mapQ();yearEnd()});
/* ---------- term limits and donor limits ---------- */
termed=(o=>function(p,s){if(o(p,s))return true;const t=typ(s),l=t=='cc'?'c':t=='sh'||t=='ss'?'s':null,v=l&&G.law[l]&&G.law[l].tlim;return!!v&&p.o===s&&p.since!=null&&(G.w-p.since)/52>=v-.6})(termed);
/* ---------- names on the ballot: signatures ---------- */
// Share of registered voters who must sign, for anyone outside the two major parties. A party with a place on the state’s ballot skips the usual rule, but not a law that raises it
const SIG0={easy:'CO FL LA MS NJ TN UT VT WA WI IA MN HI ID NH RI'.split(' '),hard:'TX NC GA AL IN IL OK CA ND SD PA ME'.split(' ')},sigB=s=>SIG0.easy.includes(s)?.15:SIG0.hard.includes(s)?.8:.4;
const sigLaw=s=>{const t=typ(s),l=OFF[t].l,W=G.law||{},S=stOf(s),v=[];if(l=='c'&&W.c.sig!=null)v.push(W.c.sig);if(l!='c'&&S==G.st&&W.s.sig!=null)v.push(W.s.sig);if(l=='f'&&W.f.sig!=null)v.push(W.f.sig);return v.length?Math.max(...v):null};
const sigPct=(s,k)=>{if(!k||isMaj(k))return 0;const L=sigLaw(s),S=stOf(s)||G.st,q=k!='I'&&!/^[XN]/.test(k);if(L!=null)return L;return OFF[typ(s)].l=='c'?(q?0:.5):q?0:sigB(S)};
const regIn=s=>{const t=typ(s);return t=='cc'?popL()*.55*.72/nW():t=='my'?popL()*.55*.72:['h','sh','ss'].includes(t)?dInfo(s).pop*.72:t=='p'?24e7*.72:popS(stOf(s)||G.st)*.72},sigNeed=(s,k)=>Math.max(sigPct(s,k)>0?25:0,Math.ceil(regIn(s)*sigPct(s,k)/100/5)*5);
const sigDue=r=>r.sp&&r.gw-G.w<16?r.gw-7:Math.min(weekOf(r.y,8,12),r.gw-9);
// How large a share of voters a candidate can get to sign by the deadline
const sigCap=(c,r)=>{const p=P(c.id),l=OFF[typ(r.s)].l;return(.35+pstd(c.p=='I'?'L':c.p,l)*.14+(c.org||10)*.012+c.nr*.012+(p?p.cha-50:0)*.008)*(l=='c'?1.8:l=='s'?1.1:1)};
const sigOn=(c,r)=>!isMaj(c.p)&&!c.out&&!c.sgk&&sigPct(r.s,c.p)>0&&typ(r.s)!='p'&&['primary','general','runoff'].includes(r.stage);
function sigAdd(r,c,n){c.sg=Math.min(sigNeed(r.s,c.p)*1.4,(c.sg||0)+n);if(!c.sgk&&c.sg>=sigNeed(r.s,c.p)){c.sgk=1;if(c.id===0){G.q.push({t:'sig',r:r.id,k:'ok'});say('Your signatures are verified. You are on the ballot for '+seatName(r.s)+'.','you')}}}
function sigWeek(){const y=year();for(const r of Object.values(G.races)){if(r.stage=='done'||typ(r.s)=='p'||r.y!=y&&r.y!=y+1)continue;const D=sigDue(r);for(const c of r.c){if(!sigOn(c,r))continue;const nd=sigNeed(r.s,c.p),me_=c.id===0,reg=regIn(r.s);if(c.sgr==null)c.sgr=R(.7,1.35);if(!c.sgs){c.sgs=G.w;if(me_&&!(G.q||[]).some(q=>q.t=='sig'&&q.r==r.id))G.q.push({t:'sig',r:r.id,k:'new'})}
   if(me_&&G.auto=='mgr'&&(c.sg||0)<nd*(G.w-c.sgs+2)/Math.max(1,D-c.sgs)&&c.cash>nd*1.2&&r===myRace())sigWork(1);
   const left=Math.max(1,D-c.sgs);sigAdd(r,c,reg*sigCap(c,r)/100/left*c.sgr*(me_?(G.auto=='mgr'?.8:.4):1)*R(.6,1.4));
   if(me_&&!c.sgk&&G.w==D-6)G.q.push({t:'sig',r:r.id,k:'warn'});
   if(!c.sgk&&G.w>=D){c.out=1;c.sgf=1;c.sgk=2;if(me_){G.q.push({t:'sig',r:r.id,k:'no',g:Math.round(c.sg||0),nd});G.cash+=c.cash;c.cash=0;say('You miss the signature deadline and will not be on the ballot for '+seatName(r.s)+'.','you')}else if(P(c.id)&&(tracked(r.s)||G.pins.includes(r.s))){say(P(c.id).n+' ('+pty(c.p).ab+') falls short of '+nfm(nd)+' signatures and is off the ballot for '+seatName(r.s)+'.','nation');G.sgx=(G.sgx||[]).concat([[G.w,r.id,c.p,Math.round((c.sg||0)/nd*100)]]).slice(-12)}}}}}
const nfm=n=>Math.round(n).toLocaleString('en-US');
WEEKLY.push(sigWeek);
// Small-party candidates for president need a line in every state. Where a law sets the bar too high, their name is missing there
stShare=(o=>function(r,s,sh,noise){const q=o(r,s,sh,noise);if(typ(r.s)!='p')return q;const L=Math.max(s==G.st&&G.law.s.sig!=null?G.law.s.sig:-1,G.law.f.sig!=null?G.law.f.sig:-1);if(L<=.3)return q;let cut=0;for(const c of live(r))if(isM(c.p)&&c.id!==0&&q[c.id]&&L>.55+pstd(c.p=='I'?'L':c.p,'s')*.14+hsh(c.p+s+r.y)*.6){cut+=q[c.id];q[c.id]=0}if(cut>0&&cut<99)for(const k in q)q[k]*=100/(100-cut);return q})(stShare);
// Campaign work on signatures: an afternoon with clipboards, or money for paid circulators
function sigWork(paid){const r=myRace(),c=r&&mine(r);if(!c||!sigOn(c,r))return{e:'You do not need signatures.'};const reg=regIn(r.s),nd=sigNeed(r.s,c.p);let n;if(paid){const k=Math.max(500,Math.min(c.cash,nd*.25*4.5));if(c.cash<k)return{e:'You need '+money(k)+' for a week of paid circulators.'};c.cash-=k;n=k/4.5}else{if(G.energy<1)return{e:'Not enough hours left this week.'};G.energy--;G.stress+=4;c.org+=.6;n=Math.max(nd*.07,Math.min(nd*.3,reg*(.0009+me().cha*.00001+c.org*.00002)))}const b=c.sg||0;sigAdd(r,c,n);return{m:nfm((c.sg||0)-b)+' more signatures. You have '+nfm(c.sg)+' of '+nfm(nd)+'.'}}
const sigSt=r=>{const c=r&&mine(r);return c&&!isMaj(c.p)&&sigPct(r.s,c.p)>0&&typ(r.s)!='p'?{c,nd:sigNeed(r.s,c.p),got:Math.round(c.sg||0),due:sigDue(r),pct:sigPct(r.s,c.p)}:null};
// Lawmakers in the two major parties raise the bar when a smaller party starts to win votes here
WEEKLY.push(()=>{if(G.w%26!=9)return;const ks=Object.keys(G.pty).filter(k=>!isMaj(k)&&k!='I'&&!G.pty[k].dead&&(G.pty[k].acc||[]).includes(G.st)),mx=Math.max(0,...ks.map(k=>pstd(k,'s')));if(mx<9||G.law.s.sig>=2||rnd()>.3+mx*.01)return;const pol=POL.findIndex(p=>p.n=='Signature Requirement for Minor Parties'),t=pick(chambers('s')),l=chSeats(t).map(s=>P(G.seats[s])).filter(p=>p&&p.id&&isMaj(p.p));if(!l.length||G.bills.some(b=>!b.done&&b.pol==pol))return;const b=mkBill(pol,1,pick(l).id,'s');b.val=[pick([1,1.5,2,3])];b.order=chambers('s').indexOf(t)>0?[t,...chambers('s').filter(z=>z!=t)]:chambers('s');say(P(b.sp).n+' files a bill to make smaller parties collect more signatures in '+SNAME[G.st]+'.','nation')});
/* ---------- repealing a law ---------- */
bloc_=(o=>b=>b.rep?clamp(-o({...b,rep:0})*.8,-90,90):o(b))(bloc_);
bn=(o=>b=>b.rep?'Repeal of '+(b.ti0||tc_(POL[b.pol].n)):o(b))(bn);bnA=(o=>b=>b.rep?bn(b):o(b))(bnA);
function repealAt(l,pol){const z=inForce(l,pol);if(!z)return{e:'That law is not in force.'};if(G.bills.some(b=>!b.done&&b.rep&&b.pol==pol&&b.l==l))return{e:'A repeal is already moving.'};const r=proposeAt(l,pol,1,{rid:[],fund:'general',val:z.v||pdef(pol)});if(r.e)return r;const b=G.bills[0];b.rep=1;delete b.ti;return{m:'The repeal is filed.'}}
/* ---------- all city offices on one ballot ---------- */
OFF.cc.t=4;
up=(o=>function(s,y){return typ(s)=='cc'?!!(G&&G.spec&&G.spec[s]==y)||y%4==3:o(s,y)})(up);
/* ---------- what is already law in 2023 ---------- */
// Compiled from public summaries of state law. Legislative term limits: National Conference of State Legislatures
const LAW0={'Right-to-work act':'AL AZ AR FL GA ID IN IA KS KY LA MI MS NE NV NC ND OK SC SD TN TX UT VA WV WI WY','Medicaid eligibility expansion':'AK AZ AR CA CO CT DE HI ID IL IN IA KY LA ME MD MA MI MN MO MT NE NV NH NJ NM NY ND OH OK OR PA RI SD UT VT VA WA WV','Death Penalty':'AL AZ AR CA FL GA ID IN KS KY LA MS MO MT NE NV NC OH OK OR PA SC SD TN TX UT WY','Recreational Cannabis Legalization':'AK AZ CA CO CT IL ME MD MA MI MO MT NV NJ NM NY OR RI VT VA WA','Voter ID requirement':'AL AR FL GA ID IN KS LA MI MS MO MT NC NE ND OH OK RI SC SD TN TX UT VA WV WI WY AZ AK CO CT DE IA KY NH WA','Same-day voter registration':'CA CO CT HI ID IL IA ME MD MI MN MT NV NH NM UT VT VA WA WI WY','Automatic voter registration':'AK CA CO CT DE GA HI IL ME MD MA MI NV NJ NM NY OR RI VT VA WA WV','Vote by Mail for All':'CA CO HI NV OR UT VT WA','State Legislative Term Limits':'AZ:8 AR:12 CA:12 CO:8 FL:8 LA:12 ME:8 MI:12 MO:8 MT:8 NE:8 NV:12 ND:8 OH:8 OK:12 SD:8','Permitless carry':'AL AK AZ AR GA ID IN IA KS KY ME MS MO MT NH ND OH OK SD TN TX UT VT WV WY','Red flag law':'CA CO CT DE FL HI IL IN MD MA NV NJ NM NY OR RI VT VA WA','Assault weapons ban':'CA CT DE HI IL MD MA NJ NY','Universal background checks':'CA CO CT DE IL MD NV NJ NM NY OR RI VT VA WA','Paid family leave':'CA CO CT DE MD MA NJ NY OR RI WA','Legal Sports Betting and Casinos':'AZ AR CO CT DE IL IN IA KS LA MD MA MI MS MT NV NH NJ NM NY ND OH OR PA RI SD TN VA WA WV WI WY','Universal pre-K':'FL GA IA NY OK VT WV WI'},LAW0F=['Corporate income tax rate','Estate tax reform','Child tax credit','Food Stamp Benefits','Farm Subsidies','Foreign Aid','Space Program','Mortgage Interest Deduction','Research and Development Credit','Prescription price limits','Electric Vehicle Incentives','Domestic manufacturing incentives','Veterans Care and Housing'],LAW0S=['Alcohol Tax','Tobacco and Vaping Tax','Fuel Tax','Open Records Law','Food Safety Inspections'],LAW0C=['Recycling and Composting','Public Library Hours','Hotel and Tourism Tax','Police Body Cameras','Community policing program','Homeless Shelters and Services','Tourism Campaign','Bus Lanes'];
function seedLaws(){const put=(l,n,v)=>{const p=POL.find(p=>p.n==n);if(!p||inForce(l,p.i))return;const q=pdef(p.i);if(v)q[0]=v;infL(l).push({p:p.i,k:.45,w:G.w-250,v:q,b:0,by:-1,o:1})};for(const n in LAW0){const h=LAW0[n].split(' ').find(z=>z.split(':')[0]==G.st);if(h){const v=+h.split(':')[1]||0;put('s',n,v);if(n=='State Legislative Term Limits'&&G.law.s.tlim==null)G.law.s.tlim=v}}if(COMMISSION.includes(G.st))put('s','Independent redistricting commission');for(const n of LAW0S)put('s',n);for(const n of LAW0F)put('f',n);for(const n of LAW0C)if(hsh(G.city+n)<.62)put('c',n)}
/* ---------- options and older saves ---------- */
OPT0.red='a';
function law12(){const f=!G.r12;G.inf??={c:[],s:[],f:[]};G.acc??={};G.cas??=[];crt('f');crt('s');for(const l of'csf'){for(const m in MET)G.M[l][m]??=Math.round(R(44,58));const b=G.bud&&G.bud[l];if(b)BD[l].rev.forEach((q,i)=>{b.rt[i]??=0;b.rv[i]??=0})}
 if(!f){if(!G.r12l){G.r12l=1;seedLaws()}return}G.r12=1;G.opt.red='a';if(typeof SET!='undefined'&&SET.opt)SET.opt.red='a';
 // Laws already passed count too
 for(const b of G.bills)if(b.done=='law'&&!b.map&&POL[b.pol]&&!inForce(b.l,b.pol))infL(b.l).push({p:b.pol,k:Math.round(bmul(b)*100)/100,w:b.end||b.w,v:b.val,b:b.id,by:b.sp});
 // Council elections now share the mayor’s year. Races for an off year are called off and those terms run on
 for(const id in G.races){const r=G.races[id];if(typ(r.s)=='cc'&&r.stage!='done'&&!r.c.some(c=>c.id===0)&&!up(r.s,r.y))delete G.races[id]}
 if(!G.r12l){G.r12l=1;seedLaws()}
 {const mr=Object.values(G.races).find(r=>r.stage!='done'&&typ(r.s)=='cc'&&r.c.some(c=>c.id===0));if(mr&&!up(mr.s,mr.y))(G.spec??={})[mr.s]=mr.y}
 for(const s in G.sh||{})if(typ(s)=='cc'&&!up(s,G.sh[s].y))delete G.sh[s]}
mig=(o=>function(){o();law12()})(mig);newGame=(o=>function(c){const r=o(c);G.r12=1;G.opt.red=typeof SET!='undefined'&&SET.opt&&SET.opt.red||'a';law12();return r})(newGame);
