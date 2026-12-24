// THE BALLOT BOX: policies added in 1.8. Each has numbers of its own, and each number moves its cost, its strength and who likes it.
// name|issue|shelf|left-right|levels|yearly cost|what it moves|r = about money|numbers: name,unit,lowest,highest,step,usual,cost,strength,lean
{const L=`Universal Basic Income|econ|wel|-56|f|-95|afford 6,econ 1,jobs -1,trust 1|r|Monthly Payment,$,100,3000,50,500,0,1.4,-22;Starts at Age,age,18,65,1,18,0,-.5,10;Income Limit,$K,30,1000,10,150,0,.4,-12
Negative Income Tax|tax|tax|-34|f|-20|afford 4,jobs 1,trust 1|r|Guaranteed Income,$K,4,40,1,14,0,1.2,-22;Phase-Out Rate,%,20,90,5,50,0,-.4,14
Earned Income Credit|tax|tax|-18|sf|-3|afford 2,jobs 2|r|Largest Credit,$,200,12000,100,3000,-5,1,-14;Income Limit,$K,15,90,1,45,-2,.5,-8
Standard Deduction|tax|tax|-4|f|-4|afford 2|r|Deduction per Filer,$K,5,40,.05,13.85,-9,1,-4
State and Local Tax Deduction Cap|tax|tax|22|f|2|bal 1,afford -1|r|Largest Deduction,$K,0,100,1,10,-4,-.8,-14
Charitable Giving Deduction|tax|tax|8|sf|-1|trust 1,edu 1|r|Share of Income Allowed,%,10,100,5,60,-2,.6,6
Tip Income Exemption|tax|tax|14|sf|-1|afford 1,jobs 1|r|Most Tips Exempt,$K,1,100,1,25,-2,.7,4
Overtime Pay Exemption|tax|tax|18|sf|-2|afford 1,jobs 1|r|Most Overtime Exempt,$K,1,60,1,12,-3,.7,6
Saver’s Credit|tax|tax|-10|f|-1|afford 1,econ 1|r|Match on Savings,%,10,100,5,50,-2,.8,-10
Equipment Expensing Deduction|tax|tax|30|sf|-3|biz 4,jobs 1,econ 1|r|Share Deducted in Year One,%,20,100,5,80,-3,.9,10
Domestic Production Deduction|tax|tax|20|sf|-2|biz 3,jobs 2|r|Deduction (% of Profit),%,1,30,1,9,-4,1,8
Employee Training Deduction|tax|tax|2|sf|-1|jobs 2,edu 1,biz 1|r|Deduction per Worker,$,250,10000,250,2500,-2,.8,-2
Stock Option Deduction Limit|tax|tax|-32|f|1|bal 1,biz -1|r|Most a Company May Deduct,$K,100,5000,100,1000,-1,-.6,10
Minimum Corporate Tax|tax|tax|-40|f|2|bal 2,biz -2|r|Minimum Rate,%,1,30,1,15,3,1,-16
Premium Tax Credits|health|health|-30|f|-4|health 3,afford 3|r|Most a Family Pays (% of Income),%,1,15,.5,8.5,4,-.9,14;Income Limit (% of Poverty Line),%,200,1000,25,400,-3,.6,-10
Medicare Drug Price Negotiation|health|health|-34|f|2|health 2,afford 3,biz -1|r|Drugs Negotiated a Year,n,5,250,5,20,2,.9,-16
Medicare Dental, Vision and Hearing|health|health|-36|f|-4|health 4,afford 2|r|Share of Bills Covered,%,20,100,5,60,-4,.9,-12
Medicare Prescription Out-of-Pocket Cap|health|health|-24|f|-2|health 2,afford 2|r|Yearly Limit,$,500,10000,100,2000,2,-.8,10
Medicare Premium Level|health|health|16|f|2|bal 2,afford -1|r|Premium (% of Program Cost),%,10,60,1,25,4,1,16
Lower the Medicare Age|health|health|-48|f|-7|health 4,afford 2,bal -2|r|Eligibility Age,age,18,64,1,60,9,-1,22
Social Security Payroll Cap|wel|wel|-38|f|4|bal 4,biz -1|r|Earnings Taxed Up To,$K,160,2000,10,400,4,.9,-14
Social Security Cost-of-Living Rule|wel|wel|-14|f|-2|afford 2|r|Yearly Raise (% of Inflation),%,50,150,5,100,-6,1,-14
Social Security Minimum Benefit|wel|wel|-32|f|-2|afford 2,trust 1|r|Smallest Monthly Check,$,600,3000,50,1300,-5,1,-14
Private Retirement Accounts|wel|wel|46|f|-3|econ 1,biz 2,trust -1|r|Share of Payroll Tax Moved,%,1,60,1,15,-6,1,18
Social Security Benefit Means Test|wel|wel|20|f|3|bal 3,trust -1|r|Cuts Start at Income,$K,50,500,10,150,-3,-.8,-8
National Paid Sick Leave|labor|labor|-34|csf|0|health 3,biz -1,trust 1||Days a Year,day,1,30,1,7,0,1,-14;Smallest Employer Covered,emp,1,500,1,15,0,-.5,14
Noncompete Contract Ban|labor|labor|-14|sf|0|jobs 2,biz 1,trust 1||Exempt Above Salary,$K,0,500,10,150,0,.4,-8;Largest Fine,$K,1,500,1,50,0,.4,-4
Strike Fund Protections|labor|labor|-48|sf|-1|afford 2,biz -2||Weeks Before Benefits Start,wk,0,12,1,2,1,-.8,12
Heat Safety Standard|labor|labor|-26|csf|0|health 2,biz -1||Paid Breaks Start At (°F),n,75,110,1,90,0,-.7,14
Bank Overdraft Fee Limit|econ|econ|-28|sf|0|afford 2,biz -1||Largest Fee,$,0,40,1,8,0,-.8,12
Credit Card Interest Cap|econ|econ|-24|sf|0|afford 3,biz -2||Highest Rate,%,8,36,1,18,0,-1,14
Junk Fee Ban|econ|econ|-16|sf|0|afford 2,trust 2,biz -1||Largest Fine,$K,1,1000,1,50,0,.5,-6
Critical Minerals Reserve|econ|econ|16|f|-2|biz 2,jobs 1,env -1|r|Months of Supply,mo,1,36,1,12,-3,.9,6
Semiconductor Factory Grants|econ|tech|-2|sf|-3|jobs 3,econ 2,biz 2|r|Share of Building Costs Paid,%,5,60,5,25,-4,1,2
Quantum Research Program|econ|tech|-4|f|-1|econ 1,edu 2,biz 1|r|Yearly Grants ($ Billions),$,1,50,1,4,-4,1,-2
Broadband Price Cap for Families|infra|tech|-30|csf|-1|afford 2,edu 1|r|Highest Monthly Price,$,10,80,5,30,1,-.8,12
Medical Debt Relief|health|health|-30|csf|-2|afford 3,trust 2|r|Debt Forgiven per Person,$,500,20000,500,5000,-4,.9,-12;Income Limit,$K,20,200,5,80,-2,.5,-8
Insulin Price Cap|health|health|-18|sf|0|health 2,afford 2||Monthly Price,$,10,200,5,35,0,-.8,10
Maternal Health Program|health|health|-16|csf|-1|health 3|r|Months of Care After Birth,mo,2,24,1,12,-2,.9,-8
Hospital Merger Review|health|health|-22|sf|0|health 1,afford 2,biz -1||Reviews Start At ($ Millions),n,5,1000,5,100,0,-.6,10
Class Size Limits|edu|edu|-26|csf|-4|edu 4,jobs 1|r|Most Students per Class,n,12,35,1,22,5,-1,16
Early Reading Program|edu|edu|2|csf|-1|edu 3|r|Tutoring Hours a Week,hr,1,15,1,3,-3,1,0
Teacher Loan Forgiveness|edu|edu|-24|sf|-2|edu 3|r|Years of Teaching Needed,yr,1,15,1,5,2,-.8,12
Free College for Needed Jobs|edu|edu|-28|sf|-3|edu 3,jobs 2|r|Income Limit,$K,30,400,10,100,-4,.7,-10
Civics Education Requirement|edu|edu|6|cs|0|edu 1,trust 2||Semesters Required,n,1,8,1,2,0,.9,4
Violence Interruption Program|crime|crime|-30|csf|-1|crime 3,trust 1|r|Outreach Workers per 100,000,n,1,60,1,10,-3,1,-10
Emergency Response Time Standard|crime|crime|8|cs|-2|crime 3,trust 1|r|Longest Average Wait (Minutes),n,3,20,1,8,4,-1,-4
Police Use-of-Force Standard|crime|crime|-34|csf|0|trust 3,crime -1||Months to Finish an Investigation,mo,1,24,1,6,0,-.6,10
Retail Theft Penalties|crime|crime|32|cs|-1|crime 2,biz 2||Felony Starts At,$,100,3000,50,950,1,-.8,-14
Cold Case Unit|crime|crime|4|csf|-1|crime 2,trust 2|r|Detectives per Million Residents,n,1,60,1,12,-3,1,2
Ammunition Background Checks|gun|gun|-46|sf|0|crime 2||Days to Complete a Check,day,0,14,1,2,0,.5,-8
Handgun Waiting Period|gun|gun|-36|sf|0|crime 2||Days,day,1,30,1,7,0,.9,-14
School Marksmanship Programs|gun|gun|38|sf|-1|edu 1|r|Grant per School,$K,1,100,1,10,-2,.9,8
Methane Leak Rules|env|env|-38|sf|0|env 3,biz -1||Fee per Ton,$,50,5000,50,900,1,.8,-14
Building Energy Retrofits|env|env|-28|csf|-2|env 3,jobs 2,afford 1|r|Homes a Year (Thousands),n,1,500,1,50,-5,1,-8
Geothermal Drilling Grants|env|env|-4|sf|-1|env 2,jobs 1,biz 1|r|Share of Cost Covered,%,5,70,5,30,-3,.9,-2
Lead Pipe Replacement|infra|infra|-20|csf|-3|health 3,env 1,jobs 1|r|Years to Finish,yr,2,25,1,10,4,-1,10
Permit Shot Clock for Housing|hous|hous|18|cs|0|afford 3,biz 2,env -1||Days to Decide,day,15,365,5,90,0,-1,-12
Down Payment Grants|hous|hous|-24|csf|-3|afford 2,pop 1|r|Grant per Buyer,$K,1,100,1,15,-5,1,-10;Income Limit,$K,40,300,5,110,-2,.4,-6
Corporate Landlord Limits|hous|hous|-36|csf|0|afford 3,biz -2||Most Houses One Firm May Own,n,10,5000,10,500,0,-.8,14
Guest Worker Visas|imm|imm|14|f|0|biz 3,jobs 1,pop 1||Visas a Year (Thousands),n,20,1000,10,150,0,.9,-6
Immigration Judges|imm|imm|2|f|-1|trust 2,crime 1|r|New Judges,n,50,3000,50,400,-3,1,-4
Border Technology Upgrade|imm|imm|18|f|-1|crime 2,trust 1|r|Miles Covered,mi,50,1950,50,600,-3,1,8
Election Security Grants|vote|vote|-6|csf|-1|trust 4|r|Funding per Voter,$,.5,30,.5,3,-3,.9,-4
Nonpartisan Election Boards|vote|vote|-12|cs|0|trust 4||Members,n,3,15,2,7,0,.3,0
Digital Ad Disclosure|vote|vote|-16|csf|0|trust 3||Applies Above,$,50,10000,50,500,0,-.5,8
Citizens’ Assembly|vote|vote|-18|csf|-1|trust 4|r|Members,n,20,500,10,100,-2,.6,-6
Vote Count Deadline|vote|vote|22|s|0|trust 1||Days After Election Day,day,0,28,1,7,0,-.6,-14
Community Land Trusts|hous|hous|-38|cs|-1|afford 3|r|Homes a Year,n,10,5000,10,200,-3,1,-10
Night Buses|infra|infra|-22|c|-1|infra 2,jobs 1,crime 1|r|Minutes Between Buses,n,10,60,5,30,2,-.9,10
Street Tree and Shade Plan|env|env|-14|c|-1|env 2,health 1|r|Trees a Year,n,100,50000,100,2500,-2,.9,-4
Vacant Lot Cleanup|crime|crime|4|c|-1|crime 2,biz 1,trust 1|r|Lots a Year,n,10,5000,10,250,-2,1,0
Snow and Storm Response Fund|infra|infra|8|cs|-1|infra 2,trust 2|r|Reserve per Resident,$,1,150,1,18,-3,.9,2`.split('\n');
 for(const r of L){const[n,iss,cat,loc,lv,cost,fx,rec,pr]=r.split('|');if(POL.some(p=>p.n==n))continue;POL.push({i:POL.length,n,iss,cat,loc:+loc,lv,cost:+cost,fx:Object.fromEntries(fx.split(',').filter(Boolean).map(z=>{const[a,b]=z.split(' ');return[a,+b]})),rec:!!rec});PRM[n]=pr.split(';').map(q=>{const m=q.match(/^(.*?),(\$2|\$K|\$|%|n|age|yr|mo|day|wk|hr|mi|emp),(.+)$/),v=m[3].split(',').map(Number);return{n:m[1],u:m[2],a:v[0],b:v[1],st:v[2],d:v[3],c:v[4],f:v[5],l:v[6]}})}}
POL.push({i:POL.length,n:'Senate Debate Rule',iss:'vote',loc:0,lv:'f',cost:0,fx:{},rec:false,cat:'vote',sr:1});
PRM['Senate Debate Rule']=[{n:'Votes to End Debate',u:'n',a:51,b:67,st:1,d:51,c:0,f:0,l:0}];
// Two programs whose cost follows the people they reach
{const at=n=>POL.find(p=>p.n==n);at('Universal Basic Income').cf=v=>-(v[0]*12*335e6*clamp(.775-(v[1]-18)*.0123,.12,.78)*(1-Math.exp(-v[2]/72)))/(G&&G.bud?costPt('f'):13.6e9);at('Negative Income Tax').cf=v=>{if(!G||!G.ec||!G.bud)return-20;const med=G.ec.f.inc,g=v[0]*1e3,r=v[1]/100;return-sum(IGM.map((m,i)=>Math.max(0,g-med*m*r)*lvPop('f')/2.5*IGP[i]))/costPt('f')}}
