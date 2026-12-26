// THE BALLOT BOX 1.9: what each department spends its money on. Programs can be started, stopped, cut, capped and grown one by one
/* ---------- where a city's money comes from ---------- */
{const v=BD.c.rev;v[0][0]='Residential Property Tax';v[0][6]=560;v[3][0]='Permits and Fees';v[3][6]=95;
 v.push(['Commercial Property Tax',1.6,'% of Value',.2,5,.05,210,'biz'],['Industrial Property Tax',1.4,'% of Value',.2,5,.05,70,'biz'],['Land Tax',0,'% of Land Value',0,3,.05,0,'afford',190,1],['Water and Sewer Charges',46,'$ a Month',0,200,1,100,'afford'],['Garbage Collection Charges',21,'$ a Month',0,90,1,45,'afford'],['Electricity Charges',0,'$ a Month',0,60,1,0,'afford',2.4,1],['Fines and Penalties',100,'% of Usual',0,300,5,42,'trust'],['Parking Charges',2,'$ an Hour',0,12,.25,23,'biz'],['Hotel Tax',7,'% of the Bill',0,20,.5,18,'biz'],['Vehicle Tax',0,'$ per Vehicle a Year',0,250,5,0,'afford',.55,1],['Tobacco Tax',0,'$ per Pack',0,6,.25,0,'afford',9,1],['Alcohol Tax',0,'$ per Bottle',0,4,.1,0,'afford',16,1],['City Corporate Tax',0,'% of Profit',0,10,.25,0,'biz',26,1],['City Gas Tax',0,'$ per Gallon',0,.5,.01,0,'infra',340,1],['Property Sale Tax',0,'% of Price',0,4,.1,0,'afford',48,1],['Developer Fees',0,'$K per New Home',0,60,1,0,'afford',1.1,1]);
 for(const q of v)if(q[9])q[1]=0}
const CRV0=6;// the first of the new city lines
{const RK=[[/Water|Garbage|Electricity/,[.25,.7,.1,.1,1]],[/Fines|Parking/,[.5,.4,.4,.6,.7]],[/Hotel/,[1.8,.7,.8,.8,.2]],[/Vehicle|Gas Tax|Tobacco|Alcohol/,[.5,.4,.5,.3,.7]],[/Land Tax|Residential|Industrial|Commercial/,[.35,.45,.15,.35,.9]],[/Property Sale|Developer/,[2.2,.8,.9,1.2,.9]]];RVK.unshift(...RK)}
revAt=(o=>function(l,i,rate){const q=BD[l].rev[i],b=G.bud[l];if(!q[9]||b.rt[i]&&b.rv[i])return o(l,i,rate);return rate?q[8]*lvPop(l)*rate*Math.exp(-rate/q[4]*.45):0})(revAt);
// Older careers split the lines they had, so the total does not move
const crvUp=()=>{const b=G&&G.bud&&G.bud.c;if(!b||b.cr9)return;b.cr9=1;if(b.rt.length>CRV0+1&&b.rt.slice(CRV0).some(v=>v>0))return;b.q4=1;const N=BD.c.rev,p0=b.rv[0]||0,f0=b.rv[3]||0;b.rv[0]=p0*.667;b.rv[3]=f0*.31;const pr=[[6,.25],[7,.083]],fr=[[9,.31],[10,.14],[12,.13],[13,.07],[14,.04]];for(let i=CRV0;i<N.length;i++){b.rt[i]=N[i][1];b.rv[i]=0}for(const[i,k]of pr)b.rv[i]=p0*k;for(const[i,k]of fr)b.rv[i]=f0*k;b.rt[6]=Math.round(b.rt[0]*1.45*20)/20;b.rt[7]=Math.round(b.rt[0]*1.25*20)/20;if(b.tk&&b.tk.df)while(b.tk.df.length<b.rv.length)b.tk.df.push(0);V.bd=null};
mig=(o=>function(){const r=o();try{crvUp()}catch(e){console.error(e)}return r})(mig);newGame=(o=>function(c){const r=o(c);try{crvUp()}catch(e){console.error(e)}return r})(newGame);
/* ---------- programs ---------- */
// key|department|budget line|name|share of the line|c = always on, d = on, o = can be started|moves|federal %|state %|what it pays for|numbers
const PGP=t=>t.split('\n').map(r=>{const[k,d,i,n,sh,f,fx,fed,st,x_,pr]=r.split('|');return{k,d,i:+i,n,sh:+sh,f,fx:fx?Object.fromEntries(fx.split(',').map(z=>{const[a,b]=z.split(' ');return[a,+b]})):{},fed:+fed||0,st:+st||0,x:x_,pr:pr?pr.split(';').map(q=>{const v=q.split(',');return{n:v[0],u:v[1],a:+v[2],b:+v[3],st:+v[4],d:+v[5],c:+(v[6]??1)}}):[]}});
const PRG={c:PGP(`pat|pol|0|Police Officers|.53|c|crime 3|2|4|Pay and equipment for officers on patrol.
adm|pol|0|Administration and Support|.11|c||0|0|Records, vehicles, payroll and front desks.
inv|pol|0|Criminal Investigations|.14|c|crime 2,trust 1|3|5|Detectives and crime scene teams who gather evidence.
lia|pol|0|Work With Prosecutors|.012|d|crime 1|0|0|Officers who prepare cases so they hold up in court.
swt|pol|0|Special Operations|.055|d|crime 1|5|0|A trained team for the calls patrol officers should not handle.
dsp|pol|0|Central Dispatch|.08|c|crime 1,health 1|0|10|Answers emergency calls and sends help.|Seconds to Answer,sec,4,60,1,15,-.35
itl|pol|0|Police Intelligence|.028|d|crime 1|8|0|Studies where crime is likely and sends patrols there first.
acd|pol|0|Academy and Recruiting|.045|c|crime 1|0|5|Trains new officers and finds the next ones.|Weeks of Training,wk,10,52,1,24,.5
cam|pol|0|Body Cameras|.018|o|trust 2|25|10|A camera on every patrol officer.
dee|pol|0|De-escalation Training|.008|o|trust 2,crime .5|15|10|Teaches officers how to slow a dangerous moment down.|Hours a Year,hr,4,80,4,16,1
cwn|pol|0|Neighborhood Watch and Youth League|.006|o|crime 1,trust 1|0|10|Block groups, sports and mentors.
crw|fir|1|Firefighters|.78|c|crime 1,health 1|0|2|Pay and training for the people on the trucks.
fiv|fir|1|Fire Investigation and Bomb Squad|.016|d|crime 1|5|5|Finds out how fires start and deals with explosives.
frc|fir|1|Recruiting and Training|.06|d|crime 1|0|5|New firefighters and yearly drills.
feq|fir|1|Trucks and Equipment|.055|c|crime 1|10|5|Engines, ladders, hoses and stations.|Years a Truck Is Used,yr,8,30,1,15,-.6
fin|fir|1|Inspections and Fire Education|.03|d|crime 1|0|5|Checks buildings and teaches people what to do.
ems|fir|1|Ambulance Service|.045|d|health 2|10|10|Paramedics and ambulances.|Longest Wait (Minutes),min,4,20,1,8,-.8
emr|saf|1|Emergency Management|.014|c|crime 1,infra .5|40|15|Plans, shelters and sirens for storms, floods and worse.
jal|cor|2|City and County Jail|.79|c|crime 2|0|8|Beds, food, guards and medical care.
dcr|cor|2|Drug Courts|.12|d|crime 1,health 1|10|48|Treatment with a judge watching, instead of a cell.
drb|cor|2|Drug Treatment in Jail|.045|d|crime 1,health 1|20|20|Counseling and medicine for inmates who need it.
hsi|cor|2|High School Equivalency for Inmates|.02|d|edu 1,crime .5|10|10|Classes that end with a diploma.
vci|cor|2|Vocational Training for Inmates|.035|o|jobs 1,crime 1|15|10|A trade to go home with.
mhj|cor|2|Mental Health Care in Jail|.04|o|health 1,crime 1|15|15|Doctors and counselors on every shift.
rdc|trn|3|Road Construction|.33|d|infra 3,jobs 1|25|20|New roads and extra lanes.
rdm|trn|3|Road Maintenance|.21|c|infra 2|10|20|Potholes, paving and paint.|Years Between Pavings,yr,5,30,1,14,-.7
sig|trn|3|Traffic Signals and Street Lights|.1|c|infra 1,crime 1|5|10|Lights that work and signals that talk to each other.
bus|trn|3|Buses and Trains|.29|d|infra 2,env 1,jobs 1|35|15|Drivers, fuel and vehicles for public transit.|Minutes Between Buses,min,5,60,5,20,-.7;Fare,$,0,5,.25,1.75,-.25
bik|trn|3|Sidewalks and Bike Lanes|.05|d|env 1,health 1|20|10|Safe ways to walk and ride.
xng|trn|3|School Crossing Guards|.02|o|crime .5,edu .5|0|5|Someone at the corner every school morning.
bld|pwk|4|City Buildings|.3|c|infra 1|0|0|Heating, roofs and repairs for everything the city owns.
gar|pwk|4|Garbage and Recycling|.42|c|env 1,health 1|0|0|Trucks, landfills and recycling.|Pickups a Week,n,1,5,1,1,.7
swp|pwk|4|Street Sweeping and Snow|.08|d|infra 1|0|5|Clean streets in summer and clear ones in winter.
drn|pwk|4|Storm Drains|.14|c|env 1,infra 1|20|10|Keeps heavy rain out of basements.
anm|saf|4|Animal Services|.05|d|health 1|0|0|Shelters, vaccines and wild animals in the wrong place.
grf|pwk|4|Graffiti Removal|.012|o|crime .5|0|0|Gone within days of a report.|Days to Clean,day,1,30,1,5,-.5
wtr|wat|5|Drinking Water|.48|c|health 1,env 1|5|5|Pumps, filters and tests.
swr|wat|5|Sewers and Treatment|.4|c|env 2|10|10|Takes waste water away and cleans it.
pip|wat|5|Pipe Replacement|.1|d|infra 2,health 1|30|15|New mains and no more lead lines.|Years to Finish,yr,3,40,1,20,-.9
wbh|wat|5|Help With Water Bills|.02|o|afford 1|20|20|Credits for homes that fall behind.|Income Limit (Share of Median),%,20,100,5,50,.8
phs|hsg|6|Public Housing|.34|d|afford 2|68|6|City apartments with rents people can pay.|Who Qualifies (Share of Median Income),%,5,60,5,15,.8;Share of Rent the City Pays,%,10,90,5,70,.9
prm|hsg|6|Permanent Homes for the Homeless|.14|o|afford 1,crime 1,health 1|40|15|A lease, a key and a caseworker.
shl|hsg|6|Emergency Shelters|.13|d|afford 1,crime 1|30|15|A bed tonight.|Beds per 10,000 Residents,n,2,80,2,14,.9
cdb|hsg|6|Neighborhood Grants|.17|d|afford 1,econ 1|45|5|Sidewalks, clinics and storefronts in poorer areas.
nrg|hsg|6|Help With Energy Bills|.08|o|afford 1|50|15|Heat in winter and cooling in summer.
ins|hsg|6|Building Inspections|.26|c|infra 1|0|0|Makes sure buildings are safe before people move in.
cde|hsg|6|Faster Permits|.03|o|econ 1,afford 1|0|0|More reviewers and a website that works.|Days to Decide,day,15,240,5,90,-.7
fos|soc|7|Foster Care|.32|c|health 1|45|20|Homes, visits and support for children who need them.
hsu|soc|7|High School Equivalency for the Unemployed|.02|o|jobs 1,edu 1|15|15|Classes and the exam fee.
voc|soc|7|Vocational Training for the Homeless|.05|o|jobs 1,afford .5|20|15|Skills for people living in city housing.
ssp|soc|7|Help for Families|.22|d|afford 2|25|20|Caseworkers, food pantries and emergency grants.
snr|soc|7|Senior Centers and Meals|.12|d|health 1|30|15|Lunch, company and a ride home.
cld|soc|7|Child Care Help|.08|o|jobs 1,afford 1|30|20|Pays part of the bill for working parents.|Income Limit (Share of Median),%,20,150,5,60,.7
cln|hlt|7|Health Clinics|.26|d|health 3|25|20|Checkups, vaccines and care without insurance.
epi|hlt|7|Disease Control|.06|c|health 1|30|20|Tests, tracing and restaurant inspections.
mha|hlt|7|Mental Health Teams|.05|o|health 1,crime 1|20|20|Counselors who answer the calls police should not.
pkm|prk|8|Parks|.62|c|env 1,health 1|0|2|Grass, trails, playgrounds and trash cans.
rec|prk|8|Recreation Centers|.26|d|edu 1,crime 1|0|5|Gyms, classes and somewhere to go after school.|Hours Open a Week,hr,20,112,4,60,.9
pol_|prk|8|Pools and Beaches|.08|d|health 1|0|0|Lifeguards and clean water.
tre|prk|8|Tree Planting|.04|d|env 1|15|10|Shade for hot blocks.
brn|lib|9|Library Branches|.78|c|edu 2|0|4|Buildings, librarians and books.|Hours Open a Week,hr,20,84,2,48,.8
dig|lib|9|Digital Library and Internet|.13|d|edu 1|10|5|E-books, computers and hot spots to borrow.
rdg|lib|9|Children’s Reading Programs|.09|d|edu 1|0|5|Story time and summer reading.
prs|law|10|Prosecutor’s Office|.18|c|crime 2|0|6|Lawyers who bring criminal cases.
pdf|law|10|Public Defender|.15|c|trust 2|0|10|A lawyer for people who cannot pay for one.|Cases per Lawyer,n,50,400,10,180,-.7
sup|law|10|Superior Court|.3|c|crime 1,trust 1|0|25|Judges and staff for trials and civil cases.
crt|law|10|Local Courts|.1|c|trust 1|0|10|Traffic, small claims and housing cases.
csc|law|10|Court Security and Services|.1|c|crime .5|0|0|Guards, clerks, records and interpreters.
frn|law|10|Crime Lab and Coroner|.07|d|crime 1,trust 1|10|10|Finds out what happened, and proves it.
aty|law|10|City Lawyers|.045|c||0|0|Advice, contracts and ordinances.
lit|law|10|Lawsuits and Settlements|.055|c||0|0|What it costs when the city is sued.
may|fin|11|Mayor’s Office|.12|c|trust .5|0|0|Staff, travel and supplies.
cnc|fin|11|City Council|.09|c|trust .5|0|0|Members, aides and offices.
ass|fin|11|Property Assessor|.17|c|bal 1|0|0|Works out what every property is worth.
ctl|fin|11|City Controller|.11|c|bal 1,trust 1|0|0|Audits the books and signs the checks.
txc|fin|11|Tax Collection|.08|c|bal 1|0|0|Sends the bills and follows up.
hrs|hr|11|Hiring and Benefits|.12|c|jobs .5|0|0|Finds people, trains them and handles their pay.
sec|hr|11|Security for City Buildings|.08|d|crime .5|0|0|Guards and cameras.
itx|hr|11|Technology|.13|c|trust .5,econ .5|0|0|Websites, computers and protection from hackers.
cit|hr|11|311 Help Line|.02|o|trust 2|0|0|One number for every problem.`),
s:PGP(`clf|edu|0|Classroom Funding|.7|c|edu 3|9|0|Teachers, buildings and books in every district.|Spending per Student,$K,6,30,.5,13,1
spd|edu|0|Special Education|.13|c|edu 1,health .5|25|0|Extra teachers and services for students who need them.
mel|edu|0|School Meals|.04|d|edu 1,afford 1|60|0|Breakfast and lunch.|Who Eats Free (Share of Students),%,10,100,5,45,.7
prk|edu|0|Pre-Kindergarten|.05|o|edu 2,jobs 1|15|0|A year of school before school.|Hours a Day,hr,2,9,1,5,.8
cte|edu|0|Career and Technical Schools|.03|d|jobs 1,edu 1|15|0|Trades, health care and technology classes.
tch|edu|0|Teacher Training and Bonuses|.05|d|edu 1|10|0|Keeps good teachers in the room.
saf|edu|0|School Safety|.02|o|crime 1|10|0|Doors, counselors and officers.
unv|uni|1|State Universities|.58|c|edu 2,econ 1|5|0|Keeps the lights on and tuition down.|Tuition a Year,$K,0,30,.5,11,-.35
ccl|uni|1|Community Colleges|.26|c|edu 1,jobs 1|5|0|Two-year degrees and job certificates.
sch|uni|1|Scholarships|.11|d|edu 1,afford 1|0|0|Grants for students from families with less.|Largest Grant,$K,.5,25,.5,5,.9
rsc|uni|1|University Research|.05|d|econ 1|30|0|Labs that turn into companies.
hsp|hlt|3|Public Hospitals|.42|c|health 2|20|0|Beds and emergency rooms in every region.
mnt|hlt|3|Mental Health System|.25|d|health 2,crime 1|25|0|Hospitals, crisis lines and clinics.
opi|hlt|3|Addiction Treatment|.11|d|health 1,crime 1|40|0|Medicine, beds and people who have been there.
rrl|hlt|3|Rural Clinics|.12|d|health 1|30|0|Care within a short drive.
epd|hlt|3|Disease Control and Vaccines|.1|c|health 1|35|0|Labs, vaccines and food inspections.
mat|hlt|3|Maternal Health|.04|o|health 1|30|0|Visits before and after a birth.|Months of Coverage After Birth,mo,2,24,1,12,.7
hwn|trn|4|New Highways and Interchanges|.28|d|infra 2,jobs 1|50|0|More lanes and new routes.
hwm|trn|4|Highway Maintenance|.33|c|infra 2|25|0|Paving, guardrails and rest stops.
brg|trn|4|Bridge Repair|.17|c|infra 2|45|0|Fixes the worst ones first.|Years to Clear the List,yr,3,30,1,12,-.8
trs|trn|4|Transit Aid to Cities|.14|d|infra 1,env 1|25|0|Buses and trains outside the capital’s budget.
rlp|trn|4|Passenger Rail|.05|o|infra 1,env 1|40|0|Trains between cities.
rur|trn|4|Rural Roads|.08|d|infra 1|20|0|Two lanes, many miles.
trp|spo|5|Highway Patrol|.62|c|crime 2|0|0|Troopers on every interstate.
lab|spo|5|State Crime Lab|.1|c|crime 1|15|0|DNA, drugs and firearms evidence.|Weeks for a Result,wk,1,40,1,10,-.6
cyb|spo|5|Cyber Crime Unit|.04|o|crime 1|20|0|Fraud, ransomware and stolen identities.
gng|spo|5|Gang and Drug Task Force|.08|d|crime 1|20|0|Works across county lines.
grd|emg|5|National Guard|.1|c|crime 1|60|0|Training, armories and call-ups.
dis|emg|5|Disaster Fund|.1|d|infra 1,crime 1|30|0|Pays for the first week after a storm or a fire.
prn|cor|6|State Prisons|.56|c|crime 2|0|0|Beds, guards and health care.
par|cor|6|Parole and Probation|.1|c|crime 1|0|0|Officers who keep track, and help.
rhb|cor|6|Drug Treatment in Prison|.035|d|crime 1,health 1|15|0|Counseling and medicine.
vcp|cor|6|Vocational Training in Prison|.02|d|jobs 1,crime 1|10|0|Welding, cooking, coding.
hsp_|cor|6|High School Equivalency in Prison|.012|d|edu 1,crime .5|10|0|Classes and exams.
juv|cor|6|Juvenile Justice|.05|d|crime 1,edu 1|10|0|Mentors, schools and supervision for young offenders.
ree|cor|6|Reentry Help|.02|o|crime 1,jobs 1|20|0|Housing and a job lead on day one.
crs|ag|6|State Courts|.17|c|trust 1,crime 1|0|0|Judges, clerks and juries.
pbd|ag|6|Public Defenders|.04|c|trust 2|0|0|A lawyer for people who cannot pay for one.
vic|ag|6|Help for Crime Victims|.013|d|trust 1|50|0|Counseling, shelter and lost wages.
prs|env|7|State Parks|.36|c|env 1,econ .5|5|0|Trails, campgrounds and rangers.
fsh|env|7|Fish and Wildlife|.14|c|env 1|30|0|Game wardens and habitat.
air|env|7|Clean Air and Water|.21|c|env 2,health 1|25|0|Permits, tests and fines.
wfr|env|7|Wildfire and Forests|.13|d|env 1,crime .5|25|0|Crews, planes and controlled burns.
clm|env|7|Climate Plan|.06|o|env 2|20|0|Solar, chargers and flood walls.
frm|agr|7|Farm Services|.16|c|econ 1|20|0|Inspections, research and disaster loans.
cas|hsv|8|Cash Help for Families|.27|c|afford 2|50|0|Monthly help for parents with very little.|Months Allowed,mo,12,120,6,60,.6;Hours of Work Expected,hr,0,40,5,30,-.2
fst|hsv|8|Foster Care and Adoption|.27|c|health 1|45|0|Homes for children who cannot stay in theirs.
chd|hsv|8|Child Care Help|.21|d|jobs 2,afford 1|45|0|Vouchers for working parents.|Income Limit (Share of Median),%,20,150,5,55,.8
fod|hsv|8|Food Help|.11|d|afford 1,health 1|60|0|Food banks and summer meals.
liq|hsv|8|Help With Energy Bills|.06|d|afford 1|75|0|Heat in winter and cooling in summer.
job|lab|8|Job Training for the Unemployed|.08|d|jobs 2|50|0|Classes, tools and someone who returns calls.
rnt|hsg|9|Rental Help|.33|d|afford 2|40|0|Pays part of the rent.|Share of Rent Covered,%,10,90,5,50,.9
hml|hsg|9|Homeless Services|.21|d|afford 1,crime 1|35|0|Shelters, outreach and leases.
bhs|hsg|9|Affordable Homes Fund|.31|d|afford 2|20|0|Loans to people who build what others can rent.|Homes a Year,$K,.5,60,.5,6,.9
fth|hsg|9|First-Home Loans|.09|d|afford 1|10|0|Help with a down payment.
wth|hsg|9|Weatherization|.06|o|env 1,afford 1|55|0|Insulation and new windows.
att|com|10|Business Attraction|.34|d|jobs 2,biz 1|0|0|Grants for companies that bring jobs.|Largest Grant per Job,$K,1,100,1,12,.8
tou|com|10|Tourism|.12|d|econ 1|0|0|Tells the rest of the country to visit.
smb|com|10|Small Business Center|.13|d|biz 2|15|0|Loans and advice for the corner store.
rdv|com|10|Rural Development|.1|d|econ 1,infra .5|20|0|Main streets, broadband and water lines.
wkf|lab|10|Apprenticeships|.24|d|jobs 2|30|0|Pays part of a wage while people learn.
flm|com|10|Film and Television Credit|.07|d|econ .5|0|0|Cameras, crews and hotel rooms.`),
f:PGP(`mil|def|4|Pay and Benefits for Service Members|.25|c|trust 1|0|0|Salaries, housing and health care for the armed forces.
ops|def|4|Operations and Training|.37|c|crime 1|0|0|Fuel, exercises and repairs.
prc|def|4|Ships, Planes and Weapons|.19|c|jobs 1|0|0|What the country buys, and where it is built.
rnd|def|4|Defense Research|.16|c|econ 1|0|0|The next generation of everything.
bas|def|4|Overseas Bases|.03|d||0|0|Places to be before something happens.
bor|hom|5|Border Security|.19|c|crime 1|0|0|Agents, ports of entry and technology.
ice|hom|5|Immigration Enforcement|.1|d|crime .5|0|0|Agents, detention and removals.|Detention Beds,$K,5,150,1,40,.7
fem|hom|5|Disaster Relief|.19|c|infra 1,trust 1|0|0|FEMA and the fund that pays when things break.
cst|hom|5|Coast Guard and Air Security|.2|c|crime 1|0|0|Cutters, checkpoints and marshals.
fbi|jus|5|FBI and Federal Agents|.15|c|crime 2|0|0|Investigates what crosses state lines.
fpr|jus|5|Federal Prisons|.09|c|crime 1|0|0|Beds, guards and programs.
cop|jus|5|Grants to Local Police|.035|d|crime 1|0|0|Helps cities hire and train.
cyb|hom|5|Cyber Defense|.035|d|crime 1,trust .5|0|0|Protects power, banks and elections.
drg|jus|5|Drug Enforcement|.03|d|crime 1|0|0|Goes after the networks, not the users.
tl1|edu|6|Schools in Poorer Areas|.2|c|edu 2|0|0|Title I money for districts that need it most.
spe|edu|6|Special Education|.16|c|edu 1|0|0|Helps states pay for services the law requires.
pel|edu|6|College Grants|.37|d|edu 1,afford 1|0|0|Pell Grants for students from families with less.|Largest Grant,$K,2,30,.25,7.4,1
hst|edu|6|Head Start|.14|d|edu 1,jobs 1|0|0|Preschool and meals for young children.
lon|edu|6|Student Loan Service|.13|c|edu .5|0|0|Runs the loans and answers the phone.
nih|sci|7|Medical Research|.46|c|health 2,econ 1|0|0|The National Institutes of Health.
nsa|sci|7|Space Exploration|.24|d|edu 1,econ 1|0|0|Rockets, telescopes and astronauts.
nsf|sci|7|Basic Science|.09|d|econ 1,edu 1|0|0|Questions whose answers pay off later.
wea|com|7|Weather and Oceans|.06|c|crime .5,econ .5|0|0|Forecasts, satellites and storm warnings.
cen|com|7|Trade, Patents and the Census|.12|c|biz 1|0|0|Counts people and protects ideas.
moo|sci|7|Moon Base|.06|o|econ .5,trust 1,edu 1|0|0|A crew that stays.
hwy|trn|8|Interstate Highways|.5|c|infra 2,jobs 1|0|0|Money for states to build and repair.
tra|trn|8|Transit Grants|.15|d|infra 1,env 1|0|0|New trains and buses for cities.
faa|trn|8|Air Traffic and Airports|.2|c|infra 1|0|0|Controllers, runways and safety.
amt|trn|8|Passenger Rail|.05|d|infra 1,env 1|0|0|Trains between cities.
hsr|trn|8|High-Speed Rail|.09|o|infra 2,env 1,jobs 1|0|0|Track where trains can pass 200 miles an hour.
prt|trn|8|Ports and Waterways|.06|d|infra 1,biz 1|0|0|Dredging, locks and docks.
epa|epa|9|Clean Air and Water|.12|c|env 2,health 1|0|0|Sets limits and enforces them.
grd|ene|9|Power Grid|.16|d|env 1,infra 1|0|0|Lines that hold when the weather does not.
cln|ene|9|Clean Energy|.24|d|env 2,jobs 1|0|0|Wind, solar, storage and nuclear.
fos|ene|9|Oil, Gas and Coal Programs|.05|d|jobs 1,env -1|0|0|Leases, research and reserves.
nks|ene|9|Nuclear Stockpile and Cleanup|.23|c|crime .5|0|0|Keeps old weapons safe and old sites clean.
npk|int|9|National Parks and Public Land|.14|c|env 1|0|0|Rangers, roads and trails.
trb|int|9|Tribal Programs|.06|c|trust 1|0|0|Schools, clinics and police on tribal land.
vch|hud|10|Housing Vouchers|.45|d|afford 2|0|0|Pays part of the rent for families, seniors and people with disabilities.|Share of Rent Covered,%,20,90,5,70,.9;Income Limit (Share of Median),%,20,100,5,50,.6
pbh|hud|10|Public Housing Repairs|.16|d|afford 1|0|0|Roofs, heat and elevators.
hls|hud|10|Homeless Grants|.06|d|afford 1,crime .5|0|0|Money for cities to house people.
cdg|hud|10|Community Grants|.06|d|econ 1|0|0|Cities decide how to use them.
fha|hud|10|Home Loan Insurance|.2|c|afford 1|0|0|Backs mortgages with small down payments.
fhm|hud|10|New Homes Fund|.07|o|afford 2,jobs 1|0|0|Loans to build where rents are highest.
emb|ste|11|Embassies and Diplomats|.31|c|econ 1,trust .5|0|0|People in 190 countries.
aid|ste|11|Foreign Aid|.45|d|trust .5,econ .5|0|0|Food, medicine and disaster relief abroad.
mla|ste|11|Military Aid to Allies|.18|d|crime .5|0|0|Equipment for countries that stand with us.
exc|ste|11|Exchanges and Broadcasting|.06|d||0|0|Scholarships, radio and libraries.
irs|tre|12|Tax Collection|.05|c|bal 2|0|0|Answers taxpayers and audits the rest.
sml|com|12|Small Business Loans|.03|d|biz 1|0|0|Guarantees for lenders who say yes.
frs|agr|12|National Forests and Farm Service|.09|c|env 1|0|0|Rangers, fire crews and county offices.
cts|jus|12|Federal Courts|.03|c|trust 1|0|0|Judges, clerks and juries.
lbr|lab|12|Workplace Safety and Job Training|.05|d|jobs 1,health .5|0|0|Inspectors and training grants.
gsa|omb|12|Everything Else|.75|c||0|0|Dozens of smaller agencies, benefits and buildings.`)};
const PGI={};for(const l in PRG){PGI[l]={};for(const q of PRG[l])(PGI[l][q.i]??=[]).push(q)}
const pgOf=(l,k,i)=>PRG[l].find(q=>q.k==k&&(i==null||q.i==i)),pgId=q=>q.i+q.k;
// A program's settings: w how much of its usual share it gets (0 = off), v the numbers, cap = most it may grow in a year
const pgS=(l,q,d)=>{const M=d&&d.pg||(G.bud[l].pg??={}),s=M[pgId(q)];return s||{w:q.f=='o'?0:1}};
// What the settings do to the request: a wider income limit or shorter wait costs more
const pgK=(q,s)=>{let k=1;q.pr.forEach((p,i)=>{const v=s.v&&s.v[i]!=null?s.v[i]:p.d;if(p.c&&v!=p.d){const r=Math.max(.02,v/p.d||.02);k*=p.c>0?1+(r-1)*p.c:1/(1+(r-1)*-p.c*.9)}});return clamp(k,.15,6)};
const pgEf=(q,s)=>{let k=1;q.pr.forEach((p,i)=>{const v=s.v&&s.v[i]!=null?s.v[i]:p.d;if(v!=p.d&&p.c)k*=Math.pow(clamp(v/p.d||.05,.1,8),p.c>0?.45:-.45)});return clamp(k,.25,2.6)};
// Every program of a budget line, with the amount it gets out of the line's total
function pgRows(l,i,d){const L=PGI[l][i]||[],T=d.ex[i],nd=needAt(l,i),base=sum(L.filter(q=>q.f!='o').map(q=>q.sh))||1,W=L.map(q=>{const s=pgS(l,q,d);return q.sh/base*(s.w??1)}),S=sum(W)||1;return L.map((q,j)=>({q,s:pgS(l,q,d),amt:T*W[j]/S,rq:nd*q.sh/base*pgK(q,pgS(l,q,d)),old:pgOld(l,q)}))}
const pgOld=(l,q)=>{const b=G.bud[l],m=b.pgo;if(m&&m[pgId(q)]!=null)return m[pgId(q)];if(q.f=='o')return 0;const L=(PGI[l][q.i]||[]).filter(z=>z.f!='o');return b.ex[q.i]*q.sh/(sum(L.map(z=>z.sh))||1)};
// Changing one program changes the department's total and leaves the other programs alone
function pgSet(l,q,d,amt){const R_=pgRows(l,q.i,d),L=PGI[l][q.i],base=sum(L.filter(z=>z.f!='o').map(z=>z.sh))||1;d.pg??=JSON.parse(JSON.stringify(G.bud[l].pg||{}));const now=Object.fromEntries(R_.map(r=>[r.q.k,r.amt]));now[q.k]=Math.max(0,amt);const T=sum(Object.values(now)),nd=needAt(l,q.i);for(const z of L){const s=d.pg[pgId(z)]??={w:z.f=='o'?0:1};s.w=Math.round(now[z.k]/(nd*z.sh/base)*1e4)/1e4}d.ex[q.i]=T}
/* ---------- what the money does ---------- */
budSum=(o=>function(l,d){const r=o(l,d),pf=typeof dpPf=='function'&&G.dep?dpPf:null;let on=0;(PRG[l]||[]).length&&BD[l].exp.forEach((e,i)=>{if(e[3]||!PGI[l][i])return;for(const w of pgRows(l,i,d)){const x_=w.rq?clamp(w.amt/w.rq-1,-1,1):0,was=w.old>0?1:0,q=w.q,n0=needAt(l,i)*q.sh,st=w.amt>0&&!was,sz=Math.sqrt(q.sh)*.9+.12;if(st)on++;const ef=pgEf(q,w.s),k=pf?.72+pf(l,q.d)/180:1,v=st?1.5*Math.min(1.3,w.amt/(n0||1))*ef:was&&!w.amt?-1.6:(x_*2.2+(ef-1)*.8)*(was?1:0);if(Math.abs(v)<.02)continue;for(const m in q.fx)r.fx[m]=(r.fx[m]||0)+clamp(v*q.fx[m]*sz*k,-4,4)}});r.nw=on;return r})(budSum);
budAdopt=(o=>function(l,d,by){const R_={};BD[l].exp.forEach((e,i)=>{if(PGI[l][i]&&!e[3])for(const w of pgRows(l,i,d))R_[pgId(w.q)]=w.amt});const was=G.bud[l].pgo||{},S0=JSON.stringify(G.bud[l].pg||{}),r=o(l,d,by),b=G.bud[l];if(d.pg)b.pg=JSON.parse(JSON.stringify(d.pg));b.pgo=Object.fromEntries(Object.entries(R_).map(([k,v])=>[k,Math.round(v)]));
 // News for programs that start or end
 const L=PRG[l].filter(q=>R_[pgId(q)]!=null),st=L.filter(q=>R_[pgId(q)]>0&&!(was[pgId(q)]??(q.f=='o'?0:1))),en=L.filter(q=>!R_[pgId(q)]&&(was[pgId(q)]??(q.f=='o'?0:1)));if(S0!=JSON.stringify(b.pg||{})){if(st.length)say(`The new ${BD[l].n.toLowerCase()} starts ${st.slice(0,3).map(q=>q.n).join(', ')}.`,'law');if(en.length)say(`The new ${BD[l].n.toLowerCase()} ends ${en.slice(0,3).map(q=>q.n).join(', ')}.`,'law')}return r})(budAdopt);
// Executives who are not you make a few choices of their own each year
budDraft=(o=>function(l,m){const d=o(l,m),b=G.bud[l];d.pg=JSON.parse(JSON.stringify(b.pg||{}));for(const q of PRG[l]){const s=d.pg[pgId(q)];if(s&&s.cap!=null&&!BD[l].exp[q.i][3]){const r=pgRows(l,q.i,d).find(z=>z.q===q),mx=pgOld(l,q)*(1+s.cap/100);if(r&&r.amt>mx)pgSet(l,q,d,mx)}}const e=P(G.seats[execSeat(l)]);if(e&&e.id!==0&&!m0_&&b.y<year()){const sg=e.p=='D'?1:-1;for(const q of PRG[l]){if(BD[l].exp[q.i][3]||q.f=='c')continue;const h=hsh('pg'+l+q.k+year()+e.id),s=pgS(l,q,d);if(q.f=='o'&&!s.w&&sg>0&&h<.05)pgSet(l,q,d,needAt(l,q.i)*q.sh*.9);else if(q.f=='o'&&s.w&&sg<0&&h<.12)pgSet(l,q,d,0)}}return d})(budDraft);let m0_=0;
/* ---------- the budget, department by department ---------- */
const pgU=(q,p,v)=>p.u=='$'?'$'+(p.st<1?(+v).toFixed(2):nf(v)):p.u=='$K'?(/^(Detention|Homes)/.test(p.n)?nf(v*1000):'$'+nf(v*1000)):p.u=='%'?v+'%':p.u=='n'?nf(v):v+' '+({yr:'years',mo:'months',wk:'weeks',day:'days',hr:'hours',min:'minutes',sec:'seconds'}[p.u]||'');
function pgCard(l,r,ed,i0){const q=r.q,s=r.s,on=r.amt>0,u=bU(l),id=pgId(q),pct=r.rq?Math.round(r.amt/r.rq*100):0,own=1-(q.fed+q.st)/100,ch=r.old?(r.amt/r.old-1)*100:null,who=l=='c'?'City':l=='s'?'State':'Federal';return`<article class="pgc ${on?'':'off_'}"><header><div><b>${esc(q.n)}</b><small>${esc(q.x)}</small></div>${q.f=='c'?'<span class="chip">Required</span>':`<div class="seg pgo_"><button ${x('pgt',id,1)} aria-pressed="${on}" ${ed?'':'disabled'}>On</button><button ${x('pgt',id,0)} aria-pressed="${!on}" ${ed?'':'disabled'}>Off</button></div>`}</header>
 <div class="pgn"><span><small>Requested</small><b class="num">${money(r.rq)}</b></span>${q.fed?`<span><small>Federal Share</small><b class="num">${money(r.rq*q.fed/100)}</b></span>`:''}${q.st?`<span><small>State Share</small><b class="num">${money(r.rq*q.st/100)}</b></span>`:''}${q.fed||q.st?`<span><small>${who} Share</small><b class="num">${money(r.rq*own)}</b></span>`:''}<span><small>Last Year</small><b class="num">${r.old?money(r.old):'$0'}</b></span><span><small>Change</small><b class="num ${ch==null?'':ch>.05?'up2':ch<-.05?'dn2':''}">${ch==null?(on?'New':'None'):(ch>=0?'+':'−')+Math.abs(ch).toFixed(1)+'%'}</b></span></div>
 ${on?`<div class="pgs">${rng('pgr-'+id,q.f=='c'?40:5,200,1,clamp(pct,q.f=='c'?40:5,200),`data-pgr="${id}" ${ed?'':'disabled'} aria-label="${esc(q.n)}, share of the request"`,'%')}<span class="nb"><small>$</small><input type="number" step="any" min="0" value="${bIn(r.amt,l)}" data-pga="${id}" ${ed?'':'disabled'} aria-label="${esc(q.n)} in ${u[1]=='B'?'billions':'millions'}"><small>${u[1]}</small></span></div>${q.pr.length?`<div class="pgp">${q.pr.map((p,i)=>{const v=s.v&&s.v[i]!=null?s.v[i]:p.d;return`<label><span>${esc(p.n)} <b class="num" data-pgv="${id}:${i}">${pgU(q,p,v)}</b></span><input type="range" min="${p.a}" max="${p.b}" step="${p.st}" value="${v}" data-pgp="${id}:${i}" ${ed?'':'disabled'}></label>`}).join('')}</div>`:''}`:''}
 <footer>${Object.entries(q.fx).map(([m,v])=>`<span class="${v>0?'up':'dn'}">${MET[m]}</span>`).join('')}<span class="grow"></span>${on&&ed?`<label class="pgcap"><input type="checkbox" data-pgc="${id}" ${s.cap!=null?'checked':''}> Cap Growth at <input type="number" min="-20" max="30" step="1" value="${s.cap??3}" data-pgcv="${id}" ${s.cap!=null?'':'disabled'} aria-label="Most growth in a year, percent">%</label>`:s.cap!=null?`<small>Capped at ${s.cap}% a year</small>`:''}</footer></article>`}
const pgLv=()=>ly('bl',myLvl()||'c');
function pgSide(l,d,q,ed){const b=G.bud[l],o=budOdds(l,q),ex=canBud(l),done=b.y>=year();return`<div class="card"><h2 class="${q.bal>=-q.rev*.0005?'up':'dn'}">${Math.abs(q.bal)<q.rev*.0005?'Balanced':(q.bal>=0?'Surplus ':'Deficit ')+money(Math.abs(q.bal))}</h2><table>${[['Money In',money(q.rev)],['Money Out',money(q.exp)],['Set by Law',money(q.man)],['Yours to Decide',money(q.dis)],...(q.nw?[['New Programs',q.nw]]:[])].map(([a,c])=>`<tr><td>${a}</td><td class="n num"><b>${c}</b></td></tr>`).join('')}</table><h3>What It Does</h3><div class="hb">${Object.entries(q.fx).filter(e=>Math.abs(e[1])>.25).sort((a,c)=>Math.abs(c[1])-Math.abs(a[1])).slice(0,8).map(([k,v])=>`<span class="${v>0?'up':'dn'}">${MET[k]} ${v>0?'+':'−'}${Math.abs(v).toFixed(1)}</span>`).join('')||'<span>Holds steady</span>'}</div><h3>Likely Votes</h3>${o.map(v=>brow(esc(chName(l,v.c)),v.y/v.n*100,v.y>v.n/2?'bV':'bS',Math.round(v.y)+' of '+v.n)).join('')}${ex&&!done?btn('Send to the '+(l=='c'?'Council':l=='s'?'Legislature':'Congress')+' (16 Hours)','bdgo',[],'go',G.energy<2?'Not enough hours':''):''}</div>`}
function vBudDep(l,k){const dep=depOf(l+':'+k),d=budD(l),ex=canBud(l),done=G.bud[l].y>=year(),ed=!done||!ex,q=budSum(l,d),p=dpP(l,k),L=PRG[l].filter(z=>z.d==k&&!BD[l].exp[z.i][3]),rows=[...new Set(L.map(z=>z.i))].flatMap(i=>pgRows(l,i,d).filter(r=>r.q.d==k)),tot=sum(rows.map(r=>r.amt)),old=sum(rows.map(r=>r.old)),core=rows.filter(r=>r.q.f=='c'),oth=rows.filter(r=>r.q.f!='c');
 return`<div class="pgw"><aside class="pgl">${pgNav(l,k)}</aside><div class="stack"><section class="card pgh">${p?dpPic(p):''}<div><h2>${esc(dep.n)}</h2><small>${p?`${p.id===0?'You':esc(p.n)}, ${esc(dep.h)}`:esc(dep.h)+' is vacant'}</small><p>${esc(dep.d)}</p><button class="lk raw" ${x('dpop',l,k)}>Open the Department →</button></div><div class="pgt"><b class="num">${money(tot)}</b><small>This Year</small><small class="num">${old?`${tot>=old?'+':'−'}${Math.abs((tot/old-1)*100).toFixed(1)}% on last year`:''}</small></div></section>${rows.length?`${core.length?`<h3 class="pgq">Required Services</h3><div class="pgg">${core.map(r=>pgCard(l,r,ed)).join('')}</div>`:''}${oth.length?`<h3 class="pgq">Programs You Can Start, Stop or Change</h3><div class="pgg">${oth.map(r=>pgCard(l,r,ed)).join('')}</div>`:''}`:`<div class="note">${/^(tre|sos|ssa|vet|hhs|agr)$/.test(k)?'This department’s spending is set by law. Change it with a bill.':'This department has no programs of its own in the budget.'}</div>`}</div><div class="side stk">${pgSide(l,d,q,ed)}</div></div>`}
const pgNav=(l,k)=>`<button class="raw ${!k?'on':''}" ${x('pgd','')} aria-pressed="${!k}"><b>Whole Budget</b></button>${DEP[l].map(d=>{const L=PRG[l].filter(z=>z.d==d.k&&!BD[l].exp[z.i][3]);if(!L.length)return'';const D_=budD(l),t=sum([...new Set(L.map(z=>z.i))].flatMap(i=>pgRows(l,i,D_).filter(r=>r.q.d==d.k)).map(r=>r.amt));return`<button class="raw ${k==d.k?'on':''}" ${x('pgd',d.k)} aria-pressed="${k==d.k}"><span>${esc(d.n)}</span><small class="num">${money(t)}</small></button>`}).join('')}`;
vBud=(o=>function(){const l=pgLv(),k=V.pgd&&V.pgd[0]==l&&V.pgd[1];if(k&&depOf(l+':'+k)){const h=o(),i=h.indexOf('<div class="bg2">');return h.slice(0,i<0?h.length:i).replace(/<div class="bcp_">[\s\S]*$/,'')+vBudDep(l,k)}const h=o();return h.replace('<div class="bg2">',`<div class="card pgx"><div><b>Department by Department</b><small>Open one to fund, cut, cap or start its programs.</small></div><div class="pgxs">${DEP[l].filter(d=>PRG[l].some(z=>z.d==d.k&&!BD[l].exp[z.i][3])).map(d=>`<button class="q" ${x('pgd',d.k)}>${esc(d.n)}</button>`).join('')}</div></div><div class="bg2">`)})(vBud);
// The same list inside a department's own page
function pgDep(l,k){const L=PRG[l].filter(z=>z.d==k&&!BD[l].exp[z.i][3]);if(!L.length)return'';const b=G.bud[l],D_={ex:b.ex,pg:b.pg},rows=[...new Set(L.map(z=>z.i))].flatMap(i=>pgRows(l,i,D_).filter(r=>r.q.d==k)),on=rows.filter(r=>r.amt>0).sort((a,c)=>c.amt-a.amt),off=rows.filter(r=>!r.amt),T=sum(on.map(r=>r.amt)),mx=on.length?on[0].amt:1;return`<h3>Budget of ${money(T)}</h3><div class="pgm_">${on.map(r=>`<div><span>${esc(r.q.n)}</span><i><u style="width:${Math.max(1,r.amt/mx*100)}%"></u></i><b class="num">${money(r.amt)}</b></div>`).join('')}</div>${off.length?`<p class="s">Not funded: ${off.map(r=>esc(r.q.n)).join(', ')}.</p>`:''}${canBud(l)||true?`<div class="row">${btn(canBud(l)?'Change the Budget':'See the Budget','pgo',[l,k],'q')}</div>`:''}`}
A.pgd=k=>{V.pgd=k?[pgLv(),k]:null;draw();const m=document.querySelector('.pgw');if(m&&innerWidth<900)m.scrollIntoView()};A.pgo=(l,k)=>{shut();V.ly={...V.ly,bl:l};V.pgd=[l,k];go('gov','budget');draw()};
const pgFind=id=>{const l=pgLv();return[l,PRG[l].find(q=>pgId(q)==id)]};
A.pgt=(id,v)=>{const[l,q]=pgFind(id),d=budD(l);if(!q)return;const base=sum(PGI[l][q.i].filter(z=>z.f!='o').map(z=>z.sh))||1;pgSet(l,q,d,+v?needAt(l,q.i)*q.sh/base*pgK(q,pgS(l,q,d)):0);Snd.fx('tab');draw()};
document.addEventListener('change',e=>{const s=e.target.dataset;if(!s||!(s.pgr||s.pga||s.pgp||s.pgc||s.pgcv))return;const id=(s.pgr||s.pga||s.pgc||s.pgcv||s.pgp.split(':')[0]),[l,q]=pgFind(id);if(!q)return;const d=budD(l);d.pg??=JSON.parse(JSON.stringify(G.bud[l].pg||{}));const S=d.pg[id]??={w:q.f=='o'?0:1},r=pgRows(l,q.i,d).find(z=>z.q===q);if(s.pgr)pgSet(l,q,d,r.rq*clamp(+e.target.value||0,q.f=='c'?40:0,200)/100);else if(s.pga)pgSet(l,q,d,Math.max(q.f=='c'?r.rq*.4:0,(+e.target.value||0)*bU(l)[0]));else if(s.pgp){const i=+s.pgp.split(':')[1],k0=r.rq?r.amt/r.rq:1;S.v??=[];S.v[i]=+e.target.value;const r2=pgRows(l,q.i,d).find(z=>z.q===q);pgSet(l,q,d,r2.rq*k0)}else if(s.pgc){if(e.target.checked)S.cap=3;else delete S.cap}else S.cap=clamp(+e.target.value||0,-20,30);const y=scrollY;draw();scrollTo(0,y)});
document.addEventListener('input',e=>{const s=e.target.dataset;if(s&&s.pgp){const[id,i]=s.pgp.split(':'),[,q]=pgFind(id),b=document.querySelector(`[data-pgv="${s.pgp}"]`);if(q&&b)b.textContent=pgU(q,q.pr[+i],+e.target.value)}});
