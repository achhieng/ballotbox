// THE BALLOT BOX 1.9: laws and ordinances added with the government update. Same columns as 1.8:
// name|issue|shelf|left-right|levels|yearly cost|what it moves|r = about money|numbers: name,unit,lowest,highest,step,usual,cost,strength,lean
{const L=`Violent Crime Sentences|crime|crime|22|sf|0|crime 3,trust 1||Average Years Served,yr,2,40,1,11,-3,.9,18;Earliest Parole (Share of Sentence),%,20,100,5,60,-1,.4,12
Property Crime Sentences|crime|crime|20|sf|0|crime 2||Average Years Served,yr,1,20,1,4,-2,.8,16;Largest Fine,$K,1,250,1,10,1,.3,4
Drug Crime Sentences|crime|crime|26|sf|0|crime 1,health -1||Average Years Served,yr,1,25,1,5,-2,.7,18;Treatment Instead of Prison Up To,yr,0,5,1,1,0,-.2,-10
Public Order Sentences|crime|crime|24|cs|0|crime 1||Longest Jail Term (Months),mo,1,24,1,6,-1,.7,14;Largest Fine,$,100,10000,100,1000,1,.4,4
Jail Rehabilitation Programs|crime|crime|-24|csf|-1|crime 2,trust 1|r|Funding per Inmate,$K,1,40,1,6,-3,1,-6;Early Release Earned,day,0,240,5,45,1,.3,-12
Vocational Training in Prison|crime|crime|-14|csf|-1|crime 2,jobs 1|r|Places per 100 Inmates,n,5,100,5,25,-3,1,-6
High School Equivalency in Prison|crime|crime|-12|csf|-1|crime 1,edu 1|r|Places per 100 Inmates,n,5,100,5,30,-2,1,-6
Decriminalize Drug Possession|crime|crime|-52|sf|1|health 2,crime -1,trust 1||Largest Personal Amount (Days of Use),n,1,30,1,3,0,.6,-14;Civil Fine,$,0,500,25,100,1,-.2,8
Juvenile Diversion|crime|crime|-26|csf|-1|crime 2,edu 1|r|Highest Age Covered,age,14,24,1,17,-2,.8,-12;Mentors per 1,000 Youth,n,1,50,1,8,-2,.7,-4
Second Chance Hiring|crime|crime|-20|csf|-1|jobs 2,crime 1|r|Credit per Hire,$K,.5,15,.5,2.4,-3,1,-4
Civil Asset Forfeiture Limits|crime|crime|-8|sf|0|trust 3||Conviction Needed Above,$K,0,100,1,0,0,-.6,10
End Qualified Immunity|crime|crime|-48|sf|0|trust 2,crime -1||Most an Officer Pays,$K,0,250,5,25,0,.5,-10
Police De-escalation Training|crime|crime|-14|csf|-1|trust 3,crime 1|r|Hours a Year,hr,4,120,4,24,-2,1,-6
Ban on Racial Profiling|crime|crime|-34|csf|0|trust 3||Stops Reviewed by Outsiders,%,0,100,5,25,-1,.6,-10
Income-Based Fines|crime|crime|-32|cs|1|afford 1,trust 1||Lowest Share of the Usual Fine,%,10,100,5,40,0,-.6,10
Unexplained Wealth Orders|crime|crime|-10|sf|1|crime 2,trust 1||Applies Above,$K,50,5000,50,500,0,-.5,8
Handgun Sales Ban|gun|gun|-72|csf|0|crime 2,trust -1||Largest Fine,$K,1,250,1,20,0,.4,-8
License to Buy a Gun|gun|gun|-50|sf|0|crime 2||Training Hours,hr,1,40,1,8,0,.7,-12;License Lasts,yr,1,10,1,5,0,-.3,8
Ammunition Limits|gun|gun|-54|sf|0|crime 1||Most Rounds a Month,n,20,5000,20,500,0,-.7,14
One Handgun a Month|gun|gun|-36|sf|0|crime 1||Handguns a Year,n,1,24,1,12,0,-.7,12
Concealed Carry License Standard|gun|gun|-44|sf|0|crime 1||Training Hours,hr,0,40,1,16,0,.6,-12
Hunting and Sporting License|gun|gun|-10|s|1|env 1,crime 1||Safety Course Hours,hr,1,30,1,8,0,.5,-8;Yearly Fee,$,0,250,5,35,1,-.1,-2
Recall Elections|vote|vote|6|cs|0|trust 2||Signatures Needed,%,5,40,1,20,0,-.6,-2
Government Ethics Office|vote|vote|-6|csf|-1|trust 3|r|Investigators,n,2,300,2,20,-2,.9,0
Whistleblower Protections|vote|vote|-10|csf|0|trust 3||Reward (Share of Money Recovered),%,0,40,1,15,0,.5,0
Voter Turnout Campaign|vote|vote|-18|csf|-1|trust 1|r|Spending per Voter,$,.1,10,.1,1,-2,.9,-4
Voting by Phone and Internet|vote|vote|-24|s|0|trust -1,afford 1||Who May Use It (Share of Voters),%,1,100,1,10,-1,.6,-8
Online Petitions|vote|vote|-10|csf|0|trust 2||Signatures for a Hearing,$K,.5,250,.5,25,0,-.5,2
Youth Council|vote|vote|-12|csf|0|trust 1,edu 1||Members,n,7,75,2,21,0,.5,0
Candidate Tax Returns|vote|vote|-26|sf|0|trust 3||Years of Returns,yr,1,15,1,5,0,.6,-4
Foster Care Standards|health|wel|-12|sf|-1|health 1,trust 2|r|Monthly Payment per Child,$,300,2500,50,700,-3,1,-4;Highest Age Covered,age,17,24,1,18,-1,.5,-6
Diaper and Formula Aid|labor|wel|-24|csf|-1|afford 2,health 1|r|Monthly Help per Baby,$,20,250,5,80,-2,1,-6
Rapid Rehousing|hous|hous|-22|csf|-1|afford 2,crime 1|r|Months of Help,mo,1,36,1,9,-3,1,-6
Permanent Housing for the Homeless|hous|hous|-28|csf|-2|afford 2,crime 1,health 1|r|Homes per 1,000 Homeless People,n,10,1000,10,250,-5,1,-6
Universal Housing Vouchers|hous|hous|-44|sf|-7|afford 5|r|Share of Rent Covered,%,20,90,5,65,-5,1,-10;Income Limit (Share of Median),%,20,100,5,50,-4,.7,-8
Manufactured Homes Allowed|hous|hous|12|cs|0|afford 2,biz 1||Share of Lots Open to Them,%,5,100,5,40,0,.8,2
Affordable Housing Tax Credit|hous|hous|-14|sf|-1|afford 3,biz 1|r|Homes a Year (Thousands),n,1,300,1,20,-3,1,-4;Years Rents Stay Low,yr,10,60,5,30,0,.5,-6
Emergency Rental Assistance|hous|hous|-26|csf|-1|afford 2|r|Largest Grant,$K,1,25,.5,5,-3,1,-6
Weatherization Grants|hous|hous|-16|csf|-1|afford 1,env 1|r|Homes a Year (Thousands),n,.5,200,.5,10,-2,1,-4
Federal Job Guarantee|labor|labor|-58|f|-28|jobs 7,econ 1,biz -2|r|Hourly Pay,$2,7.25,30,.25,15,-7,1,-12;Hours a Week,hr,20,40,5,35,-3,.6,-4
Worker Profit Sharing|labor|labor|-38|sf|0|afford 2,biz -2||Share of Profits,%,1,40,1,8,0,1,-14;Firms With at Least,emp,10,5000,10,250,0,-.4,8
Supplier Diversity Goals|econ|econ|-36|csf|0|jobs 1,biz -1||Share of Contracts,%,2,50,1,15,0,.8,-12
Young Entrepreneurs Fund|econ|econ|4|csf|-1|biz 2,jobs 1|r|Largest Grant,$K,1,100,1,15,-2,1,0;Highest Age,age,18,40,1,29,-1,.4,0
Sunday Sales Rules|econ|econ|30|cs|0|trust 1,biz -1||Shops May Open At,n,0,23,1,12,0,.6,10
Public Power Authority|econ|econ|-46|cs|-2|afford 2,env 1,biz -2|r|Share of Power It Sells,%,5,100,5,30,-3,1,-12
Public Broadband Company|econ|econ|-34|cs|-2|infra 2,afford 1,biz -1|r|Homes Connected (Thousands),n,5,5000,5,100,-3,1,-6
National Investment Bank|econ|econ|-32|f|-4|econ 2,infra 2|r|Lending a Year (Billions),n,10,1000,10,100,-3,1,-6
Public Savings Bonds|econ|econ|-2|sf|0|bal 1,afford 1||Interest Rate,%,.5,10,.1,3.5,-1,.6,-2
Limits on Moving Money Abroad|econ|econ|-50|f|0|econ -2,bal 1||Yearly Limit per Person,$K,5,1000,5,50,0,-.7,14
Offshore Tax Shelter Crackdown|tax|tax|-34|f|2|bal 2,trust 1||Tax on Profits Kept Abroad,%,1,40,1,15,3,.8,-10
Tax Fraud Investigators|tax|tax|-14|csf|1|bal 2,trust 1||New Investigators per Million Residents,n,1,200,1,20,2,.8,-6
Hemp Farming and Products|econ|econ|-14|sf|1|jobs 1,biz 1,env 1||Largest THC Share,%,.1,2,.1,.3,0,.6,-6
Digital Dollar|econ|econ|-26|f|0|econ 1,trust -1||Most a Person May Hold,$K,1,250,1,10,0,.6,-4
Moon Base|econ|sci|2|f|-4|econ 1,edu 1,trust 1|r|Crew,n,2,60,1,4,-6,1,0;Years to Finish,yr,4,30,1,12,3,-.6,0
Mars Program|econ|sci|0|f|-6|econ 1,edu 2,trust 1|r|Years to First Landing,yr,8,40,1,18,5,-.8,0
Aircraft and Space Industry Aid|econ|econ|12|sf|-2|jobs 2,biz 1|r|Share of Research Covered,%,5,60,5,20,-3,1,4
City Farms|env|env|-22|c|-1|health 1,env 1|r|Acres,n,1,500,1,20,-2,1,-4
Livestock Antibiotic Limits|health|health|-24|sf|0|health 2,biz -1||Allowed Use (Share of Today),%,0,100,5,50,0,-.8,12
Single-Payer Health Care|health|health|-64|sf|-60|health 7,afford 5,biz -2|r|Share of Costs Covered,%,60,100,1,92,-9,1,-12;Years to Phase In,yr,1,12,1,4,2,-.4,6
Statewide Mental Health System|health|health|-18|s|-3|health 3,crime 1|r|Beds per 100,000 Residents,n,5,120,1,30,-4,1,-4
Psychedelic Therapy|health|health|-26|sf|0|health 1||Licensed Clinics,n,1,500,1,20,0,.7,-8
Free Eye and Hearing Tests|health|health|-28|csf|-1|health 2|r|Covered From Age,age,0,75,5,60,2,-.7,8
Litter Cleanup Campaign|env|env|-4|csf|-1|env 1,trust 1|r|Fine for Littering,$,25,5000,25,250,1,.6,4
Water Meters for Every Home|env|env|-6|c|1|env 2,afford -1||Homes a Year,$K,.5,100,.5,8,-1,.9,0
Lead and Mercury Limits for Industry|env|env|-34|sf|0|health 2,env 2,biz -2||Allowed Output (Share of Today),%,0,100,5,35,0,-.9,12
Cyberbullying Prevention|edu|edu|-8|csf|0|edu 1,health 1|r|Counselors per 1,000 Students,n,.5,15,.5,2,-2,1,-2
Daily Physical Education|edu|edu|0|csf|-1|health 2,edu 1|r|Minutes a Day,n,10,90,5,30,-2,.9,0
Foreign Language Requirement|edu|edu|-18|cs|-1|edu 2|r|Years Required,yr,1,8,1,2,-2,.9,-4
Life Skills and Money Classes|edu|edu|2|csf|0|edu 1,afford 1||Hours a Year,hr,10,180,10,45,-1,.9,0
Computer Classes for Seniors|edu|edu|-6|cs|0|edu 1,trust 1|r|Places a Year (Thousands),n,.5,100,.5,5,-2,1,0
Free Tax Preparation|tax|tax|-20|csf|0|afford 1|r|Income Limit,$K,20,250,5,67,-1,.8,-4
School Tax Credits|tax|tax|34|s|-1|edu 1|r|Largest Credit,$,100,15000,100,1500,-4,.9,10
Pledge of Allegiance in Schools|edu|edu|32|cs|0|trust 1||Days a Week,n,1,5,1,5,0,.5,8
Quiet Time for Prayer in Schools|edu|edu|46|cs|0|trust 1||Minutes a Day,n,1,15,1,1,0,.5,8
Income-Based College Repayment|edu|edu|-30|f|-3|edu 2,afford 2|r|Share of Income Repaid,%,2,20,1,8,3,-.8,10;Years Until Forgiven,yr,5,30,1,20,3,-.5,10
Bans on Alcohol Sales|crime|crime|44|cs|0|crime 1,biz -2,health 1||Hours a Day Sales Are Barred,hr,1,24,1,8,0,.9,12
Main Street Flags and Banners|vote|vote|14|c|0|trust 1|r|Flags,n,10,5000,10,200,-1,.8,2
National ID Card|vote|vote|18|f|-1|trust -1,crime 1|r|Fee,$,0,150,5,20,1,-.3,4
Bicycle and E-Bike Rebates|infra|infra|-28|csf|-1|env 1,health 1|r|Rebate,$,50,2500,50,400,-2,1,-6
Bus Fare Subsidy|infra|infra|-26|cs|-1|afford 2,env 1|r|Fare,$2,0,5,.25,1.5,3,-.9,10
Carpool Lanes|infra|infra|-8|cs|0|infra 1,env 1||People Needed in a Car,n,2,4,1,2,0,.6,-4;Miles of Lanes,mi,5,1000,5,60,-1,.7,-2
Clean Fuel Standard|env|env|-34|sf|0|env 3,afford -1||Cut in Carbon,%,2,60,1,15,0,1,-12
Fuel Efficiency Standards|env|env|-30|f|0|env 3,afford -1,biz -1||Fleet Average (Miles per Gallon),mi,28,90,1,49,0,1,-14
High-Speed Rail Fund|infra|infra|-34|sf|-4|infra 3,env 1,jobs 1|r|Share of Building Costs Covered,%,10,90,5,50,-5,1,-6
Trade-In Bonus for Old Cars|env|env|-8|f|-2|env 1,jobs 1,biz 1|r|Bonus,$K,.5,12,.5,4,-4,1,-2
Public Rail Operator|infra|infra|-36|sf|-3|infra 2,env 1|r|Trains a Day,n,2,500,2,40,-4,1,-6
Toll Roads|infra|infra|16|s|2|infra 1,afford -1||Cents per Mile,n,1,60,1,12,4,.6,6
Mileage-Based Road Fee|infra|infra|-14|s|2|infra 1,env 1,afford -1||Cents per Mile,n,.5,15,.5,2,4,.6,-4
Car-Free Downtown|infra|infra|-38|c|0|env 2,biz -1,health 1||Blocks Closed to Cars,n,2,200,2,16,0,.9,-10
Payments From Tax-Exempt Property|tax|tax|-20|c|1|bal 1||Share of the Usual Bill,%,5,100,5,25,3,.7,-8
Big Store Impact Fee|tax|tax|-30|c|1|biz -1,bal 1||Fee per Square Foot,$2,.1,10,.1,1,3,.7,-8
Land Value Tax for the City|tax|tax|-24|c|1|afford 1,bal 1||Share Moved From Buildings to Land,%,5,100,5,40,1,.9,-8
Junk Food Tax|tax|tax|-28|cs|1|health 2,afford -1||Rate,%,.5,25,.5,5,3,.8,-6
Packaging Tax|tax|tax|-24|cs|1|env 2,afford -1||Cents per Item,n,1,50,1,5,2,.8,-6
Frequent Flyer Tax|tax|tax|-32|f|1|env 2||Tax per Extra Flight,$,5,400,5,40,3,.8,-6;Flights Before It Starts,n,0,12,1,2,-1,-.4,6
Digital Safety Rules for Children|health|health|-6|sf|0|health 1,trust 1||Largest Fine per Violation,$K,1,250,1,25,0,.7,-4`.split('\n');
 for(const r of L){const[n,iss,cat,loc,lv,cost,fx,rec,pr]=r.split('|');if(POL.some(p=>p.n==n))continue;POL.push({i:POL.length,n,iss,cat,loc:+loc,lv,cost:+cost,fx:Object.fromEntries(fx.split(',').filter(Boolean).map(z=>{const[a,b]=z.split(' ');return[a,+b]})),rec:!!rec,v19:1});PRM[n]=pr.split(';').map(q=>{const m=q.match(/^(.*?),(\$2|\$K|\$|%|n|age|yr|mo|day|wk|hr|mi|emp),(.+)$/),v=m[3].split(',').map(Number);return{n:m[1],u:m[2],a:v[0],b:v[1],st:v[2],d:v[3],c:v[4],f:v[5],l:v[6]}})}}
// What some of them do in plain words, for the law page
const PTX29={'Violent Crime Sentences':'Longer terms keep more people off the street and cost more every year.','Handgun Sales Ban':'Courts have struck down laws like this one. Expect a lawsuit.','Quiet Time for Prayer in Schools':'It has to be voluntary, and a court will check.','Limits on Moving Money Abroad':'Keeps savings at home and scares off investors.','Single-Payer Health Care':'One public plan pays the bills for everyone.','Federal Job Guarantee':'A public job at a set wage for anyone who wants one.','Second Chance Hiring':'Employers get a credit for hiring people who served their time.','Payments From Tax-Exempt Property':'Universities, hospitals and others pay part of what they would owe.','Recall Elections':'Voters can end a term early with enough signatures.','Income-Based Fines':'A ticket costs less for people who earn less.'};
