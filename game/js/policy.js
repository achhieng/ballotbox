// THE BALLOT BOX: more legislation, the numbers inside each bill, and itemized budgets for city, state and nation.
{const more=`Ranked-choice voting|vote|-20|csf|0|bal 0|||g:rcv
Majority runoff elections|vote|14|csf|0|bal 0|||g:ro
Plurality elections|vote|20|csf|0|bal 0|||g:fptp
Multi-member districts|vote|-26|csf|0|bal 0|||ch:mmd
Proportional representation|vote|-42|csf|0|bal 0|||ch:pr
Single-member districts|vote|18|csf|0|bal 0|||ch:smd
Open primaries|vote|-6|s|0|bal 0|||prim:o
Closed primaries|vote|24|s|0|bal 0|||prim:c
Top-two primary|vote|-2|s|0|bal 0|||prim:t
Top-four primary|vote|-9|s|0|bal 0|||prim:f
Ballot access for minor parties|vote|-10|sf|0|bal 0|||acc:1
Public campaign financing|vote|-46|csf|-1|bal 0
Same-day voter registration|vote|-38|s|0|bal 0|||reg:1
Election Day holiday|vote|-24|sf|0|econ -1
Supreme Court term limits|vote|-32|f|0|bal 0
Congressional term limits|vote|22|f|0|bal 0
Child tax credit|tax|-28|sf|-4|afford 5|r
Corporate income tax rate|tax|-35|sf|4|econ -2|r
Estate tax reform|tax|-42|f|2|econ -1|r
Sales tax holiday|tax|22|s|-1|afford 2,econ 1|r
Property tax levy|tax|-30|c|4|afford -3
Permitting reform|econ|24|csf|0|econ 3,infra 1,env -1
Antitrust enforcement|econ|-30|f|0|afford 2,econ 1
Downtown revitalization fund|econ|-6|c|-2|econ 4,jobs 2
Stadium financing deal|econ|18|c|-2|econ 1,jobs 2,afford -1
Medicaid eligibility expansion|health|-44|s|-3|health 6
Opioid treatment and recovery|health|-12|csf|-1|health 3,crime 2|r
Hospital price transparency|health|8|sf|0|afford 2,health 1
Reproductive health protections|health|-55|sf|0|health 1
Abortion limits|health|62|sf|0|health -1
Free school meals|edu|-34|csf|-1|edu 2,afford 2|r
Community college tuition|edu|-38|sf|-2|edu 4,jobs 1|r
Charter school expansion|edu|42|csf|-1|edu 2
Student loan relief|edu|-54|f|-4|afford 3|r
Classroom phone limits|edu|4|csf|0|edu 2
Cash bail reform|crime|-44|s|1|crime -1,bal 1
Fentanyl trafficking penalties|crime|38|sf|-1|crime 3,health 1
Drug court expansion|crime|-18|cs|-1|crime 2,health 1
Carbon fee and dividend|env|-58|f|3|env 8,afford -3,econ -1|r
Nuclear power incentives|env|22|sf|-2|env 4,jobs 1|r
Parks and wildlife fund|env|-10|csf|-1|env 3
Workplace verification mandate|imm|44|sf|0|jobs 1,econ -1
Farmworker visas|imm|-4|f|0|econ 2,afford 1
Refugee resettlement|imm|-46|sf|-1|econ 1
Rent stabilization|hous|-58|cs|0|afford 4,econ -2
Public land for housing|hous|-14|csf|0|afford 4
Short-term rental limits|hous|-22|c|0|afford 2,econ -1
Red flag law|gun|-40|sf|0|crime 2
Assault weapons ban|gun|-58|sf|0|crime 2
Safe storage requirement|gun|-30|csf|0|crime 1
Passenger rail corridor|infra|-36|sf|-4|infra 4,env 3,jobs 2|r
Water main replacement|infra|-6|c|-3|infra 5,env 2
Port and airport modernization|infra|10|sf|-2|infra 4,econ 2|r
Overtime pay expansion|labor|-36|sf|0|afford 2,jobs -1
Apprenticeship grants|labor|-4|csf|-1|jobs 4|r
Gig worker benefits|labor|-44|csf|0|afford 2,econ -1`.split('\n');
for(const r of more){const[n,iss,loc,lv,cost,fx,rec,,sy]=r.split('|');POL.push({i:POL.length,n,iss,loc:+loc,lv,cost:+cost,fx:Object.fromEntries(fx.split(',').map(x=>{const[a,b]=x.split(' ');return[a,+b]})),rec:!!rec,...(sy?{sy:sy.split(':')}:{})})}}
// The numbers inside a bill. Each: label, unit, lowest, highest, step, default, then the change from default to highest in cost points, effect and ideology.
const PRM=Object.fromEntries(`Raise the minimum wage: Hourly Wage,$2,9,25,.25,15,0,.7,-28; Phase-In,yr,0,6,1,3,0,-.35,14; Tipped Wage,%,30,100,5,60,0,.2,-10
Right-to-work act: Union Notice Period,day,0,90,5,30,0,.1,-8
Paid family leave: Weeks of Leave,wk,2,26,1,12,-3,.7,-18; Wage Replacement,%,30,100,5,66,-2,.35,-12; Smallest Employer Covered,emp,1,100,1,25,.8,-.3,12
Public-sector union protections: Contract Length,yr,1,6,1,3,0,.2,-6
Middle-class tax cut: Rate Cut,pt,.25,5,.25,1.5,-6,.9,14; Income Ceiling,$K,50,400,10,150,-2.5,.3,12
High-earner surtax: Surtax Rate,pt,.5,12,.5,3,7,.6,-24; Income Threshold,$K,200,2000,50,500,-3,-.4,16
Business tax relief: Rate Cut,pt,.25,8,.25,2,-5,.9,18; Years in Effect,yr,1,15,1,5,-1,.2,6
Property tax cap: Yearly Increase Limit,%,0,8,.5,3,1.5,-.6,-22
Small-business grants: Largest Grant,$K,5,250,5,50,-1,.4,-4; Businesses Helped per 100000 People,n,5,300,5,60,-2,.8,-8
Regulatory sunset review: Review Cycle,yr,2,20,1,10,0,-.4,-14
Technology and research hubs: Hubs Funded,n,1,30,1,8,-3,.9,-8; Matching Share From Industry,%,0,75,5,30,1.4,-.2,12
Domestic manufacturing incentives: Tax Credit per Job,$,1000,25000,500,7500,-3,.8,0; Domestic Content Rule,%,20,100,5,55,0,.25,10
Public health insurance option: Premium Set Below Market,%,0,40,5,10,-3,.5,-14; Eligibility Age,age,0,65,5,0,2,-.6,20
Prescription price limits: Drugs Negotiated a Year,n,5,250,5,50,1.4,.8,-16; Monthly Insulin Cap,$,0,150,5,35,0,-.25,8
Rural hospital fund: Hospitals Supported per State,n,1,60,1,18,-2.4,.8,-4
Mental health crisis teams: Teams per 100000 People,n,1,12,1,3,-1.8,.8,-8
Health savings account expansion: Contribution Limit,$,2000,20000,500,8000,-2,.6,14
Universal pre-K: Youngest Age,age,2,4,1,4,1,-.1,6; Hours a Day,hr,2.5,10,.5,6,-2.4,.5,-10; Children per Teacher,n,6,24,1,12,1.5,-.4,10
School choice vouchers: Voucher Amount,$,1000,15000,250,6500,-2.6,.8,14; Family Income Limit,$K,40,500,10,150,-1.8,.3,16
Teacher pay raise: Raise,%,1,25,1,8,-4,1,-14; Starting Salary Floor,$K,35,85,1,50,-1.6,.35,-8
Career and technical education: Students Served,%,2,40,1,12,-1.8,.9,-4
Community policing program: Officers per 100000 People,n,5,120,5,30,-2.4,.9,0
Hire more police officers: New Officers per 100000 People,n,5,150,5,40,-3.4,1,14; Signing Bonus,$,0,40000,1000,8000,-.8,.2,6
Sentencing reform: Largest Sentence Reduction,%,5,75,5,25,1.2,.6,-22
Mandatory minimum sentences: Minimum Term,yr,1,25,1,5,-1.6,.5,20
Clean energy standard: Clean Power Required,%,20,100,5,60,-2,.8,-20; Deadline,year,2028,2055,1,2035,1,-.5,18
Drilling and pipeline permits: Acres Opened (Thousands),n,10,2000,10,300,1.6,.9,18; Review Limit,day,30,720,30,180,0,-.3,-12
Clean water infrastructure: Lead Pipes Replaced a Year,%,2,34,1,10,-3,1,-6
Flood and wildfire resilience: Funding per Resident,$,2,150,2,28,-3.4,1,-6
Border security package: New Agents,n,500,25000,500,5000,-2.6,.7,16; Miles of New Barrier,mi,0,1200,25,150,-2.2,.3,20
Legal immigration modernization: Visas Added a Year (Thousands),n,10,1200,10,150,1.2,.9,-24
Path to citizenship: Waiting Period,yr,2,20,1,10,0,-.3,22; Years Already Here,yr,1,20,1,5,0,-.4,18
Affordable housing bond: Homes per 100000 People,n,20,1200,20,220,-3.4,1,-14; Share for Lowest Incomes,%,10,100,5,40,-.8,.2,-12
Zoning reform: Homes Allowed per Lot,n,2,20,1,4,0,.8,4; Distance From Transit (Miles),n1,.1,3,.1,.5,0,.4,-4
First-time buyer credit: Credit Amount,$,1000,40000,500,10000,-3.6,1,-6; Income Limit,$K,50,300,10,140,-1.4,.3,6
Universal background checks: Waiting Period,day,0,30,1,3,0,.3,-14
Permitless carry: Minimum Age,age,18,25,1,21,0,-.2,-8
Voter ID requirement: Accepted Forms of ID,n,1,20,1,8,0,-.2,-30
Campaign finance disclosure: Reporting Threshold,$,50,5000,50,500,0,-.4,14
Independent redistricting commission: Commissioners,n,5,21,2,11,0,0,-2
Legislative stock-trading ban: Fine,$K,1,500,1,50,0,.2,-4
Road and bridge repair: Miles Resurfaced per 100000 People,n,2,150,2,30,-4.2,1,-2; Bridges Repaired,%,1,40,1,8,-2,.4,0
Transit expansion: New Route Miles per 100000 People,n,1,40,1,8,-4.6,1,-10; Fare,$2,0,5,.25,1.75,1.6,-.2,14
Rural broadband: Minimum Speed (Mbps),n,25,1000,25,100,-1.4,.6,-4; Households Reached,%,10,100,5,55,-1.6,.6,-4
Public-private highway program: Toll per Mile,$2,.02,.6,.02,.12,1.8,-.2,12
Spending reduction act: Across-the-Board Cut,%,.5,12,.5,3,9,1.2,24; Programs Protected,n,0,12,1,4,-2,-.4,-14
Ranked-choice voting: Most Choices Ranked,n,3,10,1,5,0,0,-2; First Election,year,2024,2036,1,2026,0,0,4
Majority runoff elections: Weeks Until Runoff,wk,3,10,1,4,0,0,-2
Multi-member districts: Seats per District,n,2,7,1,3,0,0,-10
Proportional representation: Threshold,%,1,10,.5,5,0,0,12
Public campaign financing: Match per Dollar,n,1,9,1,4,-2,0,-14
Congressional term limits: House Terms,n,2,12,1,6,0,0,-10; Senate Terms,n,1,6,1,2,0,0,-8
Supreme Court term limits: Years,yr,8,30,1,18,0,0,14
Child tax credit: Credit per Child,$,500,6000,100,2000,-5.4,1,-20; Income Limit,$K,75,500,25,200,-1.4,.2,12; Refundable Share,%,0,100,10,50,-1.4,.4,-12
Corporate income tax rate: Rate,%,2,35,.5,21,6,.8,-26
Estate tax reform: Exemption ($ Millions),$1,1,25,.5,12,-1.8,-.6,22; Top Rate,%,20,65,5,40,1.6,.5,-16
Sales tax holiday: Days a Year,day,1,30,1,3,-2.4,1,8
Property tax levy: Added Mills,n1,.25,8,.25,1.5,5,1,-20; Years,yr,1,20,1,5,.8,.2,-4
Medicaid eligibility expansion: Income Limit (% of Poverty),%,100,300,1,138,-3.2,.6,-16; Work Requirement (Hours a Week),n,0,30,5,0,1.4,-.35,30
Reproductive health protections: Weeks Protected,wk,12,40,1,24,0,.2,-22
Abortion limits: Week Limit,wk,0,24,1,12,0,-.3,-34
Free school meals: Family Income Limit (% of Poverty),%,130,1000,10,300,-2,.8,-10
Community college tuition: Share of Tuition Paid,%,10,100,5,70,-1.8,.6,-10; Years Covered,yr,1,4,1,2,-1.4,.5,-8
Charter school expansion: New Schools Allowed,n,2,200,2,30,-1.6,.9,14
Student loan relief: Relief per Borrower,$,1000,50000,1000,10000,-7,1.1,-20; Income Limit,$K,40,300,5,125,-1.6,.2,-8
Carbon fee and dividend: Fee per Ton,$,5,200,5,45,6,1.1,-18; Share Returned as Dividend,%,0,100,5,80,-3.4,-.1,6
Rent stabilization: Yearly Increase Limit,%,1,12,.5,5,0,-.6,24; Exempt Buildings Newer Than,yr,0,30,1,15,0,-.2,10
Assault weapons ban: Magazine Limit (Rounds),n,5,30,1,10,0,-.3,16
Red flag law: Order Length,day,14,365,7,90,0,.3,-10
Passenger rail corridor: Top Speed (mph),n,79,220,1,125,-4.4,.8,-8; Federal or Partner Share,%,0,80,5,40,3.6,0,-4
Fentanyl trafficking penalties: Grams for Felony,n,1,40,1,8,0,-.4,-14
Apprenticeship grants: Places per 100000 People,n,10,600,10,120,-2.4,1,-4
Overtime pay expansion: Salary Threshold,$K,36,120,1,58,0,.7,-16`.split('\n').map(l=>{const k=l.indexOf(':');return[l.slice(0,k),l.slice(k+1).split(';').map(p=>{const[n,u,a,b,st,d,c,f,o]=p.trim().split(',');return{n:n.replace('100000','100,000'),u,a:+a,b:+b,st:+st,d:+d,c:+c,f:+f,l:+o}})]}));
{// policies without a list of their own get a funding or start-date line
 const fund={n:'Funding per Resident',u:'$',a:1,b:120,st:1,d:20,c:-3,f:1,l:-6},start={n:'Months Until It Takes Effect',u:'mo',a:0,b:36,st:1,d:6,c:0,f:-.3,l:0},pen={n:'Largest Fine',u:'$K',a:1,b:250,st:1,d:25,c:0,f:.3,l:0};
 for(const p of POL)if(!PRM[p.n])PRM[p.n]=p.cost<0?[fund,start]:p.sy?[start]:[start,pen]}
const pfmt=(q,v)=>{const u=q.u,n=v=>(+v).toLocaleString('en-US',{maximumFractionDigits:2});return u=='$'||u=='$1'?'$'+n(v):u=='$2'?'$'+(+v).toFixed(2):u=='$K'?'$'+n(v)+'K':u=='%'?n(v)+'%':u=='pt'?n(v)+' points':u=='year'?String(v):u=='age'?'age '+v:n(v)+({wk:v==1?' week':' weeks',yr:v==1?' year':' years',day:v==1?' day':' days',mo:v==1?' month':' months',hr:' hours',mi:' miles',emp:' employees'}[u]||'')};
const pdef=pol=>PRM[POL[pol].n].map(q=>q.d);
const pT=(q,v)=>v>=q.d?(v-q.d)/((q.b-q.d)||1):(v-q.d)/((q.d-q.a)||1);
const psum=(pol,val,k)=>{const Q=PRM[POL[pol].n];return val?Q.reduce((a,q,i)=>a+(val[i]==null?0:q[k]*pT(q,val[i])),0):0};
/* ---------- budgets ---------- */
// Revenue: name, rate, unit, lowest, highest, step, dollars per person at that rate, condition it presses on
// Spending: name, dollars per person, condition, 'm' when set by law rather than by the yearly vote
const BD={c:{n:'City Budget',rev:[['Property Tax',1.10,'% of Value',.2,3,.01,900,'afford'],['Sales Tax',1.00,'% of Sales',0,4,.05,520,'afford'],['Income Tax',0,'% of Income',0,4,.05,0,'econ',310],['Fees and Permits',100,'% of Cost',40,200,1,260,'econ'],['State Aid',0,'',0,0,0,310,'']],
 exp:[['Police Department',470,'crime'],['Fire Department',280,'crime'],['Corrections',95,'crime'],['Transportation',255,'infra'],['Public Works',225,'infra'],['Water and Sanitation',150,'env'],['Building and Housing',110,'afford'],['Social Services',120,'health'],['Parks and Recreation',95,'edu'],['Libraries',45,'edu'],['City Attorney and Courts',50,'crime'],['Human Resources and Finance',75,''],['Debt Service',95,'','m']]},
s:{n:'State Budget',rev:[['Income Tax',4.50,'% Top Rate',0,14,.05,1500,'econ'],['Sales Tax',5.60,'% of Sales',0,10,.05,1350,'afford'],['Business Tax',6.00,'% of Profit',0,13,.1,330,'jobs'],['Fuel and Vehicle Taxes',.30,'$ per Gallon',0,.9,.01,190,'infra'],['Federal Grants',0,'',0,0,0,2900,'']],
 exp:[['Public Schools',1750,'edu'],['Universities and Colleges',620,'edu'],['Medicaid',1650,'health','m'],['Public Health and Hospitals',480,'health'],['Highways and Transit',560,'infra'],['State Police',90,'crime'],['Prisons and Courts',240,'crime'],['Environment and Parks',130,'env'],['Aid to Families',210,'afford'],['Housing',80,'afford'],['Economic Development',95,'jobs'],['Pensions and Debt',360,'','m']]},
f:{n:'Federal Budget',rev:[['Individual Income Tax',37,'% Top Rate',10,70,.5,6600,'econ'],['Payroll Taxes',15.3,'% of Wages',8,22,.1,4900,'jobs'],['Corporate Income Tax',21,'% of Profit',5,40,.5,1250,'econ'],['Tariffs',3,'% Average',0,30,.5,290,'afford'],['Excise and Other',100,'% of Current',50,200,1,560,'afford']],
 exp:[['Social Security',4050,'afford','m'],['Medicare',2500,'health','m'],['Medicaid and Health Coverage',1850,'health','m'],['Aid to Families and Veterans',1650,'afford','m'],['National Defense',2450,'crime'],['Homeland Security and Justice',330,'crime'],['Education',250,'edu'],['Science and Research',240,'econ'],['Transportation',330,'infra'],['Energy and Environment',190,'env'],['Housing and Urban Development',210,'afford'],['Foreign Affairs',190,'econ'],['Other Agencies',420,''],['Interest on the Debt',2050,'','m']]}};
