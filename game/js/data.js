// THE LONG BALLOT: static game data. Edit freely; the engine reads everything from here.
// State row: code|name|US House seats|partisan lean (D positive, points, approximate)|population M|state house|state senate|primary month|rules|rural share|cities
// rules: c closed, o open, s semi-closed, t top-two, f top-four; r = runoff if nobody reaches 50%, q = runoff below 30%
const STATE_ROWS=`AL|Alabama|7|-15|5.2|105|35|5|or|.42|Birmingham,Huntsville,Montgomery,Mobile
AK|Alaska|1|-6|.74|40|20|8|f|.35|Anchorage,Fairbanks,Juneau
AZ|Arizona|9|-2|7.6|60|30|7|s|.11|Phoenix,Tucson,Mesa,Flagstaff
AR|Arkansas|4|-15|3.1|100|35|3|or|.44|Little Rock,Fayetteville,Fort Smith
CA|California|52|12|39.4|80|40|6|t|.06|Los Angeles,San Diego,San Jose,Sacramento,Fresno,Oakland
CO|Colorado|8|6|6|65|35|6|s|.14|Denver,Colorado Springs,Aurora,Fort Collins
CT|Connecticut|5|8|3.7|151|36|8|c|.14|Bridgeport,New Haven,Hartford,Stamford
DE|Delaware|1|8|1.05|41|21|9|c|.17|Wilmington,Dover,Newark
FL|Florida|28|-5|23.4|120|40|8|c|.09|Miami,Tampa,Orlando,Jacksonville,Tallahassee
GA|Georgia|14|-1|11.2|180|56|5|or|.26|Atlanta,Savannah,Augusta,Columbus,Macon
HI|Hawaii|2|13|1.45|51|25|8|o|.14|Honolulu,Hilo,Kailua
ID|Idaho|2|-18|2|70|35|5|c|.31|Boise,Meridian,Idaho Falls
IL|Illinois|17|6|12.7|118|59|3|o|.13|Chicago,Springfield,Peoria,Rockford,Naperville
IN|Indiana|9|-9|6.9|100|50|5|o|.29|Indianapolis,Fort Wayne,Evansville,South Bend
IA|Iowa|4|-6|3.2|100|50|6|s|.37|Des Moines,Cedar Rapids,Davenport,Sioux City
KS|Kansas|4|-8|3|125|40|8|c|.28|Wichita,Topeka,Overland Park,Lawrence
KY|Kentucky|6|-15|4.6|100|38|5|c|.41|Louisville,Lexington,Bowling Green
LA|Louisiana|6|-11|4.6|105|39|4|cr|.28|New Orleans,Baton Rouge,Shreveport,Lafayette
ME|Maine|2|4|1.4|151|35|6|s|.61|Portland,Bangor,Augusta,Lewiston
MD|Maryland|8|15|6.3|141|47|6|c|.14|Baltimore,Annapolis,Frederick,Rockville
MA|Massachusetts|9|14|7.1|160|40|9|s|.09|Boston,Worcester,Springfield,Lowell
MI|Michigan|13|0|10.1|110|38|8|o|.27|Detroit,Grand Rapids,Lansing,Flint,Ann Arbor
MN|Minnesota|8|3|5.8|134|67|8|o|.28|Minneapolis,Saint Paul,Duluth,Rochester
MS|Mississippi|4|-11|2.9|122|52|3|or|.54|Jackson,Gulfport,Hattiesburg,Tupelo
MO|Missouri|8|-9|6.2|163|34|8|o|.31|Kansas City,Saint Louis,Springfield,Columbia
MT|Montana|2|-10|1.14|100|50|6|o|.47|Billings,Missoula,Bozeman,Helena
NE|Nebraska|3|-10|2|0|49|5|s|.27|Omaha,Lincoln,Grand Island
NV|Nevada|4|-1|3.3|42|21|6|c|.06|Las Vegas,Reno,Henderson,Carson City
NH|New Hampshire|2|2|1.4|400|24|9|s|.42|Manchester,Nashua,Concord
NJ|New Jersey|12|4|9.5|80|40|6|s|.06|Newark,Jersey City,Trenton,Camden,Edison
NM|New Mexico|3|4|2.1|70|42|6|s|.25|Albuquerque,Santa Fe,Las Cruces
NY|New York|26|8|19.9|150|63|6|c|.13|New York City,Buffalo,Rochester,Albany,Syracuse
NC|North Carolina|14|-1|11|120|50|3|sq|.33|Charlotte,Raleigh,Greensboro,Durham,Asheville
ND|North Dakota|1|-18|.8|94|47|6|o|.39|Fargo,Bismarck,Grand Forks
OH|Ohio|15|-5|11.9|99|33|5|s|.24|Columbus,Cleveland,Cincinnati,Toledo,Akron
OK|Oklahoma|5|-17|4.1|101|48|6|cr|.35|Oklahoma City,Tulsa,Norman
OR|Oregon|6|8|4.3|60|30|5|c|.2|Portland,Salem,Eugene,Bend
PA|Pennsylvania|17|-1|13.1|203|50|5|c|.23|Philadelphia,Pittsburgh,Harrisburg,Allentown,Erie,Scranton
RI|Rhode Island|2|8|1.1|75|38|9|s|.09|Providence,Warwick,Cranston
SC|South Carolina|7|-8|5.5|124|46|6|or|.32|Columbia,Charleston,Greenville
SD|South Dakota|1|-15|.92|70|35|6|cq|.43|Sioux Falls,Rapid City,Pierre
TN|Tennessee|9|-14|7.2|99|33|8|o|.34|Nashville,Memphis,Knoxville,Chattanooga
TX|Texas|38|-6|31.3|150|31|3|or|.16|Houston,Dallas,Austin,San Antonio,El Paso,Fort Worth
UT|Utah|4|-11|3.5|75|29|6|c|.1|Salt Lake City,Provo,Ogden,Saint George
VT|Vermont|1|17|.65|150|30|8|o|.65|Burlington,Montpelier,Rutland
VA|Virginia|11|3|8.8|100|40|6|o|.24|Richmond,Virginia Beach,Norfolk,Arlington,Roanoke
WA|Washington|10|10|8|98|49|8|t|.17|Seattle,Spokane,Tacoma,Olympia
WV|West Virginia|2|-21|1.77|100|34|5|s|.55|Charleston,Huntington,Morgantown
WI|Wisconsin|8|0|6|99|33|8|o|.33|Milwaukee,Madison,Green Bay,Eau Claire
WY|Wyoming|1|-23|.59|62|31|8|c|.38|Cheyenne,Casper,Laramie`;
const ST={};for(const r of STATE_ROWS.split('\n')){const[a,n,h,l,p,sh,ss,m,ru,rr,c]=r.split('|');ST[a]={a,n,h:+h,lean:+l,pop:+p,sh:+sh,ss:+ss,pm:+m,ru,rural:+rr,ci:c.split(','),ev:+h+2}}
const EVS={...Object.fromEntries(Object.values(ST).map(s=>[s.a,s.ev])),DC:3};
const LEAN={...Object.fromEntries(Object.values(ST).map(s=>[s.a,s.lean])),DC:43};
const SNAME={...Object.fromEntries(Object.values(ST).map(s=>[s.a,s.n])),DC:'District of Columbia'};
const SEN={1:'AZ CA CT DE FL HI IN ME MD MA MI MN MS MO MT NE NV NJ NM NY ND OH PA RI TN TX UT VT VA WA WV WI WY',2:'AL AK AR CO DE GA ID IL IA KS KY LA ME MA MI MN MS MT NE NH NJ NM NC OK OR RI SC SD TN TX VA WV WY',3:'AL AK AZ AR CA CO CT FL GA HI ID IL IN IA KS KY LA MD MO NV NH NY NC ND OH OK OR PA SC SD UT VT WA WI'};
for(const k in SEN)SEN[k]=SEN[k].split(' ');
const GOVP='DE IN MO MT NC ND UT WA WV'.split(' '),GOV2=['NH','VT'],GOV3=['KY','LA','MS'],GOV1=['NJ','VA'],ODDLEG=['LA','MS','NJ','VA'];
// Presidential nominating calendar, modelled on the 2024 cycle: [month, day, states]
const PCAL=[[1,15,'IA'],[1,23,'NH'],[2,6,'NV'],[2,20,'SC'],[2,27,'MI'],[3,5,'AL AR CA CO ME MA MN NC OK TN TX UT VT VA AK'],[3,12,'GA HI MS WA'],[3,19,'AZ FL IL KS OH'],[3,26,'LA MO ND'],[4,2,'CT DE NY RI WI'],[4,23,'PA WY'],[5,7,'IN'],[5,14,'MD NE WV'],[5,21,'KY OR ID'],[6,4,'MT NJ NM SD DC']];
// f = fame needed for half the voters to know you, K = typical weekly campaign budget unit in dollars, z = how far a handshake goes
const OFF={cc:{n:'City Council',ti:'Councilmember',t:2,min:18,f:5,K:700,z:1,l:'c',k:'leg'},my:{n:'Mayor',ti:'Mayor',t:4,min:21,f:15,K:5000,z:.75,l:'c',k:'ex'},mc:{n:'Mayor',ti:'Mayor',t:4,min:21,f:15,K:5000,z:.75,l:'s',k:'ex'},sh:{n:'State House',ti:'State Rep.',t:2,min:21,f:10,K:2500,z:.9,l:'s',k:'leg'},ss:{n:'State Senate',ti:'State Sen.',t:4,min:25,f:16,K:6500,z:.7,l:'s',k:'leg'},tr:{n:'State Treasurer',ti:'Treasurer',t:4,min:25,f:24,K:3e4,z:.35,l:'s',k:'st'},sos:{n:'Secretary of State',ti:'Secretary',t:4,min:25,f:24,K:3e4,z:.35,l:'s',k:'st'},ag:{n:'Attorney General',ti:'Attorney General',t:4,min:27,f:30,K:6e4,z:.35,l:'s',k:'st'},h:{n:'U.S. House',ti:'Rep.',t:2,min:25,f:26,K:55e3,z:.5,l:'f',k:'leg'},g:{n:'Governor',ti:'Gov.',t:4,min:30,f:42,K:3e5,z:.3,l:'s',k:'ex'},s:{n:'U.S. Senate',ti:'Sen.',t:6,min:30,f:44,K:35e4,z:.3,l:'f',k:'leg'},p:{n:'President',ti:'President',t:4,min:35,f:62,K:4e6,z:.12,l:'f',k:'ex'},vp:{n:'Vice President',ti:'Vice President',t:4,min:35,f:60,K:1,z:.1,l:'f',k:'st'}};
const ORDER=['cc','my','sh','ss','tr','sos','ag','h','g','s','p'];
const BLOC=['Urban','Suburban','Rural','Seniors','Young voters','Working class'],BOFF=[16,1,-18,-4,9,-4];
const ISS={econ:'Economy',tax:'Taxes',health:'Health Care',edu:'Education',crime:'Public Safety',env:'Energy & Climate',imm:'Immigration',hous:'Housing',gun:'Firearms',vote:'Elections & Ethics',infra:'Infrastructure',labor:'Labor'};
const STANCE={econ:['Expand public investment','Free-market growth'],tax:['Raise taxes on high earners','Cut taxes broadly'],health:['Universal public coverage','Private competition'],edu:['Fund public schools','Expand school choice'],crime:['Reform and prevention','More police and prosecution'],env:['Rapid clean-energy shift','Expand domestic drilling'],imm:['Broader legal pathways','Stricter enforcement'],hous:['Public and affordable housing','Cut zoning and permits'],gun:['Tighter gun laws','Protect gun rights'],vote:['Expand ballot access','Tighter ballot security'],infra:['Transit and public works','Roads and private partners'],labor:['Strengthen unions','Employer flexibility']};
const MET={econ:'Economy',jobs:'Employment',crime:'Public Safety',edu:'Education',health:'Health',env:'Environment',infra:'Infrastructure',afford:'Affordability',bal:'Fiscal balance'};
// Policy row: name|issue|ideological location (-100 left, 100 right)|levels|annual fiscal effect|metric effects|r = budget-related, passes the US Senate with 51
const POL=`Raise the minimum wage|labor|-45|csf|0|afford 3,jobs -2
Right-to-work act|labor|60|sf|0|jobs 2,afford -2
Paid family leave|labor|-40|sf|-2|health 2,afford 2
Public-sector union protections|labor|-55|csf|-1|edu 1,infra 1
Middle-class tax cut|tax|20|sf|-4|afford 4,econ 1|r
High-earner surtax|tax|-55|sf|5|econ -1|r
Business tax relief|tax|50|csf|-3|econ 3,jobs 2|r
Property tax cap|tax|40|cs|-3|afford 4,edu -2
Small-business grants|econ|-5|csf|-1|econ 2,jobs 2|r
Regulatory sunset review|econ|50|sf|0|econ 3,env -2
Technology and research hubs|econ|-8|sf|-2|econ 3,edu 1
Domestic manufacturing incentives|econ|10|sf|-2|jobs 4,econ 1|r
Public health insurance option|health|-60|sf|-4|health 6,afford 2
Prescription price limits|health|-30|sf|1|health 2,afford 3|r
Rural hospital fund|health|0|sf|-2|health 4|r
Mental health crisis teams|health|-22|cs|-1|health 3,crime 2
Health savings account expansion|health|45|f|-2|afford 2,health -1|r
Universal pre-K|edu|-40|csf|-3|edu 6
School choice vouchers|edu|62|sf|-2|edu 1,afford 1
Teacher pay raise|edu|-20|csf|-2|edu 5
Career and technical education|edu|5|csf|-1|edu 2,jobs 3
Community policing program|crime|-15|csf|-1|crime 4
Hire more police officers|crime|25|csf|-2|crime 5
Sentencing reform|crime|-35|sf|1|crime 1,bal 1
Mandatory minimum sentences|crime|55|sf|-1|crime 2,bal -1
Clean energy standard|env|-50|sf|-1|env 7,afford -2
Drilling and pipeline permits|env|60|sf|1|econ 3,env -5,afford 2
Clean water infrastructure|env|-12|csf|-2|env 5,infra 2|r
Flood and wildfire resilience|env|-5|csf|-2|env 3,infra 3
Border security package|imm|50|f|-2|crime 2
Legal immigration modernization|imm|-20|f|1|econ 3,jobs 1
Path to citizenship|imm|-55|f|0|econ 3,crime -1
Affordable housing bond|hous|-35|cs|-2|afford 5
Zoning reform|hous|12|cs|0|afford 5,econ 1
First-time buyer credit|hous|-8|sf|-2|afford 3|r
Universal background checks|gun|-35|sf|0|crime 2
Permitless carry|gun|70|s|0|crime -1
National concealed-carry reciprocity|gun|65|f|0|crime -1
Voter ID requirement|vote|50|s|0|bal 0
Automatic voter registration|vote|-45|s|0|bal 0
Campaign finance disclosure|vote|-28|csf|0|bal 1
Independent redistricting commission|vote|-15|sf|0|bal 0
Legislative stock-trading ban|vote|-5|sf|0|bal 1
Road and bridge repair|infra|2|csf|-3|infra 6,jobs 2|r
Transit expansion|infra|-40|csf|-3|infra 4,env 3,afford 1
Rural broadband|infra|-5|sf|-1|infra 3,econ 1
Public-private highway program|infra|40|sf|1|infra 3,afford -1
Spending reduction act|econ|55|csf|6|edu -2,health -2,infra -2|r`.split('\n').map((r,i)=>{const[n,iss,loc,lv,cost,fx,rec]=r.split('|');return{i,n,iss,loc:+loc,lv,cost:+cost,fx:Object.fromEntries(fx.split(',').map(x=>{const[a,b]=x.split(' ');return[a,+b]})),rec:!!rec}});
// Fictional interest groups. loc: where they sit; iss: what they watch; m: money multiple
const PACS=[['bld','United Builders & Trades PAC','labor',-45,['labor','infra'],1.5],['mfg','American Makers Alliance','trade group',35,['econ','tax'],1.6],['grn','Clean Horizon Fund','environment',-55,['env'],1.2],['nrg','Heartland Energy Council','energy',55,['env','econ'],1.8],['tch','Classroom First PAC','teachers',-45,['edu','labor'],1.3],['par','Parents for Choice','education',55,['edu'],1],['cop','Sworn Officers League','police',35,['crime'],1],['jus','Second Chance Network','justice reform',-45,['crime','vote'],.8],['gun','Liberty & Range Association','gun rights',65,['gun'],1.3],['saf','Safe Streets Project','gun safety',-45,['gun','crime'],1.1],['med','Physicians & Hospitals Forum','health',-5,['health'],1.5],['bnk','Main Street Finance Group','banking',28,['tax','econ','hous'],1.9],['tek','Open Networks Coalition','technology',-15,['econ','imm'],1.7],['frm','Farm & Ranch Action','agriculture',30,['env','infra','imm'],1.1],['sen','Silver Voters League','seniors',-12,['health','tax'],1.1],['eth','Clean Ballot Citizens','ethics',-10,['vote'],.6]].map(([id,n,t,loc,iss,m])=>({id,n,t,loc,iss,m}));
const BG={attorney:['Attorney',{int:8,cha:3}],business:['Business owner',{money:3,cha:2}],teacher:['Teacher',{int:4,integ:6}],veteran:['Military veteran',{integ:6,sta:6}],organizer:['Community organizer',{cha:5,org:12}],doctor:['Physician',{int:8,integ:3}],farmer:['Farmer',{sta:6,integ:4}],union:['Union representative',{org:9,sta:3}],journalist:['Broadcast journalist',{cha:9}],staffer:['Legislative aide',{int:5,pc:8}]};
const FN={m:'James Robert Michael David William Thomas Daniel Marcus Anthony Kevin Brian Carlos Luis Miguel Andre Darnell Terrence Jamal Victor Samuel Isaac Nathan Peter Paul Walter Henry George Frank Raymond Wei Hiroshi Raj Arjun Omar Elias Nico Trevor Scott Craig Douglas Wesley Clayton Hank Reid Grant Owen Caleb Julian Mateo Rafael Theodore Malcolm Desmond Curtis Leon'.split(' '),f:'Mary Patricia Jennifer Linda Susan Karen Lisa Nancy Angela Denise Monica Yolanda Tamika Keisha Maria Elena Rosa Lucia Carmen Sofia Priya Mei Grace Hannah Rachel Leah Ruth Joan Diane Carol Marcia Teresa Valerie Vanessa Erin Megan Allison Claire Julia Naomi Simone Renee Colleen Bridget Heather Tara Abigail Eleanor Beatrice Camille Ingrid Paige'.split(' ')};
const LN='Abbott Alvarez Archer Baptiste Barlow Beckett Bishop Boone Brandt Briggs Calloway Carver Castillo Chandra Chen Choi Coleman Corbin Cortland Crane Dalton Delacroix Delgado Dempsey Dillard Donnelly Dorsey Drummond Easton Ellison Espinoza Farrow Fenwick Figueroa Finch Fontaine Fairbanks Gallagher Garner Gentry Goldberg Goodwin Grayson Guerrero Hale Halloran Hargrove Hathaway Hendricks Herrera Holloway Huang Ibarra Ingram Iverson Jarvis Jennings Kaplan Kearney Keller Kim Kirkland Knox Kowalski Lancaster Langley Larkin Lindqvist Lockhart Lopez Maddox Marchetti Marlow Mathis McAllister McBride Mercer Merritt Montoya Moreau Nakamura Navarro Nguyen Novak Oakley Okafor Olsen Ortega Osei Pace Park Patel Pemberton Pike Pruitt Quinn Ramsey Rao Redmond Reyes Rhodes Riordan Rosen Rourke Salazar Sawyer Schaefer Sheridan Sinclair Sloane Solis Sterling Strickland Sutter Tate Thibodeaux Thornton Tolliver Tran Underhill Valdez Vance-Hill Vaughn Vega Wagner Walsh Washburn Weatherby Webb Whitaker Whitlock Winslow Woodruff Yamada Yates York Zamora Zeller'.split(' ');
// Random events. c: condition; o: [label, effects, outcome text]. Effects: ap approval, fame, pc capital, m campaign money (in K units), st stress, mom momentum, integ, party (relationship with own party), bloc:[index, points], scandal risk sc
const EVENTS=[
{id:'flood',t:'Storm damage back home',d:'A severe storm has flooded several neighborhoods. Local reporters are already on the scene.',o:[['Go and fill sandbags',{ap:3,fame:2,st:8,mom:1.5},'The photo of you in borrowed waders runs everywhere.'],['Push officials for faster aid',{ap:2,pc:-3},'Aid trucks arrive two days sooner than expected.'],['Issue a statement',{ap:-2},'Residents notice who came and who did not.']]},
{id:'donor',t:'A generous offer',d:'A developer offers to bring in a large bundle of donations. He mentions, twice, a permit he is waiting on.',o:[['Decline politely',{integ:4,ap:1},'He is surprised, then gives to your rival.'],['Take the money, promise nothing',{m:5,integ:-6,sc:18},'The checks clear. So does the paper trail.'],['Report the approach',{integ:6,fame:2,pc:-2,ap:2},'Investigators thank you. Some colleagues do not.']]},
{id:'heckler',t:'Heckled at a town hall',d:'A man stands up and shouts that politicians never listen. Phones come out.',o:[['Hand him the microphone',{ap:2,mom:2,fame:1},'He has a point about the bus route. You promise to look into it.'],['Answer with a joke',{mom:1,ap:-1,fame:1},'The room laughs. The clip divides people.'],['Ask staff to step in',{ap:-3,mom:-2},'The video of him being walked out is the only one that matters.']]},
{id:'plant',t:'Plant closure',d:'A major employer announces it will close, with several hundred jobs lost.',o:[['Call for retraining money',{bloc:[5,2],ap:1,pc:-2},'It helps some families. Others wanted the plant.'],['Negotiate with the company',{st:8,ap:2,pc:-4,bloc:[5,3]},'They agree to keep one line open.'],['Blame the other party',{party:4,ap:-2,mom:1},'Your base cheers. The workers change the channel.']]},
{id:'oldtweet',t:'Old posts resurface',d:'A reporter has found careless posts you wrote fifteen years ago.',o:[['Apologize plainly',{ap:-1,integ:2},'The story lasts a day.'],['Say they are out of context',{ap:-3,sc:5},'The context is published. It does not help.'],['Refuse to comment',{ap:-2,mom:-1},'It is mentioned in every article for a month.']]},
{id:'colleague',t:'Colleague in trouble',d:'A member of your own party is accused of misusing public funds.',o:[['Call for a full investigation',{integ:3,ap:2,party:-6},'Party leaders are cool to you for a while.'],['Stand by them',{party:7,ap:-2,sc:4},'Loyalty noted. So is the clip.'],['Wait for the facts',{ap:0},'Nobody is thrilled. Nobody is angry.']]},
{id:'viral',t:'A speech goes viral',d:'Ninety seconds of a routine speech has been watched four million times.',o:[['Book national interviews',{fame:6,st:10,m:2},'You are suddenly someone people recognize at airports.'],['Turn it into a fundraising push',{fame:3,m:6},'Small donors flood in.'],['Get back to work',{fame:3,ap:2},'Voters like that you did not chase it.']]},
{id:'family',t:'A family matter',d:'Your family has not seen you at dinner in three weeks, and someone at home needs you.',o:[['Clear the calendar',{st:-25,mom:-1},'It was the right call.'],['Try to do both',{st:8},'You manage both, badly.'],['Keep working',{st:15,mom:1,integ:-2},'You send flowers.']]},
{id:'debatebill',t:'Party leaders want discipline',d:'Leadership asks for your public backing on a plan your constituents dislike.',o:[['Back the party',{party:8,ap:-3,pc:4},'You are owed a favor.'],['Oppose it openly',{party:-8,ap:3,fame:2},'You are called a maverick, in both tones of voice.'],['Negotiate changes',{pc:-3,ap:1,party:2},'You get two lines changed and a thank-you.']]},
{id:'union',t:'Strike on the picket line',d:'Transit workers are on strike. Both sides want you to speak up.',o:[['Join the picket line',{bloc:[5,4],ap:-1,mom:1},'Workers remember it.'],['Offer to mediate',{pc:-3,ap:3},'A deal is reached on day nine.'],['Back management',{bloc:[1,2],m:2},'Business donors call to say thanks.']]},
{id:'profile',t:'Magazine profile',d:'A national magazine wants to spend a week following you.',o:[['Give full access',{fame:4,ap:1,sc:3,st:5},'Mostly flattering, with one brutal paragraph.'],['Offer a single interview',{fame:2},'A tidy, forgettable page.'],['Decline',{ap:0,st:-3},'They profile your rival.']]},
{id:'ethics',t:'Ethics complaint',d:'An opponent has filed an ethics complaint about your expense reports.',o:[['Publish every receipt',{integ:4,ap:1,st:5},'The complaint is dismissed. The parking total is memorable.'],['Fight it with lawyers',{m:-3,ap:-1},'You win on procedure.'],['Counter-file',{mom:1,ap:-2,st:4},'Now there are two complaints.']]},
{id:'school',t:'School visit',d:'A fourth-grader asks why grown-ups in politics are always angry.',o:[['Answer honestly',{ap:2,integ:1,mom:1},'Her teacher posts it. It is the best press of your month.'],['Talk about your record',{ap:-1},'The class is very quiet.']]},
{id:'hack',t:'Emails leaked',d:'Internal messages from your team are posted online. Most are dull. One mocks a mayor.',o:[['Call the mayor yourself',{ap:1,st:4,integ:2},'She laughs, eventually.'],['Fire the staffer',{ap:0,mom:-1,party:-2},'Morale dips.'],['Say they may be fake',{sc:12,ap:-1},'They are not fake.']]},
{id:'recession',t:'Markets slide',d:'Stocks have dropped sharply and layoffs are rising. Voters want to know what you would do.',o:[['Call for stimulus',{bloc:[5,2],party:1},'Economists disagree with each other as usual.'],['Call for spending restraint',{bloc:[3,2]},'Seniors nod along.'],['Host a jobs fair',{ap:2,st:4,pc:-2},'Two hundred people leave with interviews.']]},
{id:'rival',t:'A rival reaches out',d:'Someone from the other party proposes a joint bill on something small and useful.',o:[['Work together',{ap:3,party:-4,pc:3},'It passes with barely a headline.'],['Decline',{party:2},'Your side approves.']]}];
const DEBATE=[['Your opponent says you have no plan for the economy.','econ'],['A voter asks why her health bills keep rising.','health'],['The moderator asks what you would cut from the budget.','tax'],['You are asked about safety on public transport.','crime'],['A student asks about rent and buying a first home.','hous'],['You are pressed on immigration.','imm'],['A teacher asks what you would change in schools.','edu'],['You are asked about energy prices and climate.','env'],['Your opponent questions your ethics.','vote']];
