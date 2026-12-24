// THE BALLOT BOX: names from more backgrounds, jobs, traits that grow or fade, ideology labels and the political compass, and family life. No DOM access.
/* ---------- names ---------- */
// key|label|parent group|men|women|surnames. Looks come from the parent group
for(const r of `irish|Irish|euro|Aidan Brendan Cormac Declan Desmond Eamon Finn Liam Niall Rory Sean Shane|Aoife Bridget Ciara Deirdre Fiona Kathleen Maeve Maureen Niamh Nora Sheila Siobhan|Boyle Brennan Callahan Cassidy Connolly Costello Cullen Daly Doherty Donovan Driscoll Dunne Fitzgerald Flanagan Flynn Foley Hennessy Keegan Lynch Maguire McCarthy McDermott Mulligan Nolan Quinlan Rafferty Riordan Shaughnessy Sheehan Tierney
italian|Italian|euro|Angelo Anthony Carmine Dominic Enzo Frank Gino Giovanni Leo Marco Matteo Nico Paul Rocco Salvatore Vincent|Angela Bianca Carla Chiara Donna Francesca Gianna Isabella Lucia Nina Paola Rosa Sofia Teresa|Amato Barone Battaglia Bellini Bianchi Caruso Colombo Conti DeLuca Esposito Ferrara Fontana Gallo Giordano Lombardi Mancini Marino Moretti Parisi Pellegrino Ricci Rinaldi Romano Russo Santoro Vitale
german|German|euro|Carl Conrad Dieter Erich Frederick Hans Karl Kurt Matthias Otto Paul Stefan Walter|Anna Christa Erika Greta Heidi Ingrid Johanna Karin Liesl Marta Monika Ursula|Albrecht Bauer Becker Brandt Dietrich Eckert Engel Fischer Hoffmann Keller Klein Koenig Kraus Lang Lehmann Meyer Neumann Reinhardt Richter Schaefer Schmidt Schneider Schreiber Vogel Wagner Weber Ziegler
polish|Polish and Slavic|euro|Adam Casimir Edmund Jan Joseph Leon Marek Peter Roman Stanley Stefan Thaddeus Victor|Agnes Anna Barbara Danuta Eva Halina Irena Joanna Krystyna Magda Natalia Vera|Baranski Dombrowski Dvorak Gorski Jankowski Kaminski Kovac Kowalczyk Lewandowski Majewski Marek Novak Nowicki Olszewski Pavlik Petrov Sadowski Sikorski Sokolov Walczak Wojcik Wysocki Zielinski
nordic|Scandinavian|euro|Anders Bjorn Carl Einar Erik Gunnar Harald Jens Lars Leif Magnus Nels Olaf Soren|Annika Astrid Britta Elin Freya Greta Inga Karin Kirsten Linnea Sigrid Solveig|Andersen Berg Bergstrom Carlson Christensen Dahl Eklund Engstrom Gustafson Halvorsen Hansen Holmberg Iverson Jorgensen Knutson Larsen Lindgren Lund Nilsson Nygaard Olson Pedersen Rasmussen Sorensen Strand Swenson Thorson
jewish|Jewish|euro|Aaron Abraham Adam Ari Benjamin Daniel David Eli Ezra Jacob Jonah Joshua Noah Reuben Samuel Saul|Abigail Deborah Esther Hannah Judith Leah Miriam Naomi Rachel Rebecca Ruth Sarah Shira Tamar|Abrams Adler Bernstein Blum Cohen Epstein Feldman Fischman Friedman Glazer Goldberg Gottlieb Greenberg Horowitz Kagan Kaplan Katz Klein Lieberman Mandel Rosenthal Roth Rubin Schwartz Segal Shapiro Silver Stein Weiss Zucker
greek|Greek|euro|Alexander Andreas Christos Constantine Dimitri George Nikos Peter Stavros Theo Yannis|Alexandra Christina Despina Eleni Helen Irene Katerina Maria Sophia Vasiliki|Alexakis Anagnos Callas Christakis Demas Economou Galanis Kostas Lambros Manos Nikolaidis Pappas Petrakis Poulos Stavros Vlahos
french|French and Cajun|euro|Andre Antoine Beau Claude Etienne Guy Jacques Jean Julien Lucien Marcel Remy Rene|Celeste Claudette Colette Elise Genevieve Josephine Margot Mireille Odette Renee Simone Yvette|Arceneaux Babineaux Benoit Bergeron Boudreaux Broussard Comeaux Duplessis Fontenot Gaudet Guidry Hebert Landry Leblanc Leger Melancon Robichaux Savoie Thibodeaux Trahan
scots|Scottish|euro|Alasdair Angus Bruce Callum Craig Duncan Ewan Gordon Graham Ian Malcolm Neil Ross Stuart|Ailsa Catriona Elspeth Fiona Flora Heather Isla Kirsty Lorna Mairi Morag Shona|Armstrong Buchanan Cameron Campbell Drummond Ferguson Forbes Fraser Galbraith Kerr Lindsay MacDonald MacGregor MacKenzie MacLeod Maxwell Munro Ogilvie Ramsay Sinclair Sutherland Wallace
port|Portuguese|euro|Antonio Carlos Duarte Francisco Jorge Jose Luis Manuel Miguel Nuno Paulo Rui|Ana Beatriz Catarina Fatima Helena Ines Lidia Luisa Margarida Teresa|Almeida Andrade Barros Cabral Carvalho Correia Costa Cunha Ferreira Furtado Medeiros Mendes Moniz Pacheco Pereira Pimentel Raposo Silva Sousa Tavares
arm|Armenian|mena|Ara Aram Armen Hagop Haig Levon Raffi Sarkis Tigran Vahe Vartan|Ani Anahit Arpi Karine Lusine Mariam Nairi Seta Sona Talin|Avakian Bagdasarian Boyajian Demirjian Gregorian Hagopian Hovnanian Kasparian Kazarian Krikorian Manoogian Nalbandian Petrosian Sarkisian Terzian
mexican|Mexican|hisp|Alejandro Arturo Carlos Cesar Eduardo Enrique Francisco Gerardo Gustavo Javier Jesus Jorge Manuel Pedro Raul Roberto Salvador|Adriana Alma Blanca Claudia Esperanza Gloria Guadalupe Leticia Lourdes Marisela Norma Patricia Rocio Silvia Veronica|Aguilar Barrera Camacho Cardenas Cervantes Escobar Estrada Galindo Gallegos Huerta Juarez Lara Leal Macias Maldonado Mejia Munoz Ochoa Palacios Ponce Robles Rosales Saldana Serrano Tellez Uribe Valencia Villanueva Zepeda
cuban|Cuban|hisp|Alberto Armando Carlos Ernesto Felix Fidelio Gustavo Humberto Ignacio Jorge Lazaro Mario Orlando Osvaldo Ramiro|Barbara Caridad Dolores Ileana Juana Lissette Magaly Marta Mercedes Odalys Raquel Yolanda|Acosta Alfonso Arguelles Bacardi Batista Betancourt Borrego Carbonell Casanova Diaz Gimenez Lopez Machado Menendez Milian Montero Perdomo Portillo Prieto Rojas Suarez Valdes
boricua|Puerto Rican and Dominican|hisp|Angel Edwin Efrain Felix Hector Ismael Jose Luis Nelson Orlando Pedro Rafael Ruben Willie|Awilda Carmen Damaris Evelyn Ivette Luz Maritza Migdalia Milagros Nydia Sonia Wanda Yadira|Agosto Almonte Burgos Colon Cruz Encarnacion Feliciano Figueroa Matos Melendez Mercado Negron Nieves Ortiz Pagan Polanco Quinones Rosado Santana Santiago Tirado Velez
chinese|Chinese|asian|Alan Albert Bo David Eric George Henry Jun Kenneth Ming Philip Wei William Xavier Yong|Amy Cindy Connie Fang Helen Hui Iris Jade Jing Lily Ling Mei Pearl Wendy Xiu|Chao Cheng Chiang Chiu Fong Gao Guo Han Hsu Jiang Kwan Leung Li Lin Luo Ma Ng Shen Sun Tang Wang Wu Xu Yee Yu Zhang Zhao Zhou
japanese|Japanese|asian|Akira Daniel Glenn Hideo Hiroshi Kazuo Ken Makoto Masao Norman Satoshi Takeshi Tomio|Akiko Aya Emi Fumiko Hana Keiko Kiyomi Mariko Michiko Naomi Reiko Sachiko Yumi|Endo Fujita Hamada Hayashi Honda Inouye Ishikawa Ito Kato Kimura Kobayashi Matsui Mori Morita Nishimura Ogawa Okada Saito Sato Shimada Suzuki Takahashi Tanaka Watanabe Yamamoto Yoshida
korean|Korean|asian|Andrew Brian Chang Daniel Dong Edward Hyun Jae Jin Joon Min Peter Sang Sung Young|Eun Grace Hana Hye Jiyoung Joo Julie Minji Soo Sora Sunhee Yoona Yuri|Ahn Bae Chang Cho Choe Chung Han Hong Jang Jeon Jeong Jung Kwon Lee Min Moon Noh Oh Paik Rhee Ryu Seo Shin Song Suh Yim Yoo
viet|Vietnamese|asian|Anh Bao Binh Cuong Duc Dung Hai Hung Khoa Long Minh Nam Quan Son Thanh Tri Tuan|Anh Bich Chau Diep Hanh Hoa Hong Huong Kim Lan Linh Loan Mai Ngoc Phuong Thao Trinh Tuyet|Cao Chau Dinh Do Doan Ho Hoang Huynh Le Luong Luu Ly Mai Ngo Phan Phung Quach Ta Thai To Trinh Truong Vo Vu
filipino|Filipino|asian|Benigno Carlo Dennis Ernesto Francis Gabriel Jericho Joel Jose Manny Marco Ramon Rey Rodel|Analyn Charito Corazon Divina Imelda Jocelyn Liza Luz Marites Marivic Rowena Tala Teresita|Aquino Bautista Castro Dela Cruz Domingo Garcia Ilagan Macaraeg Magsaysay Manalo Mercado Ocampo Pangilinan Ramos Reyes Salonga Santos Soriano Tolentino Villanueva
hmong|Hmong and Lao|asian|Bee Cha Chue Kou Long Pao Tou Vang Xang Yee|Bao Kao Mai Mee Pa See Sheng Yer Youa|Chang Cha Fang Hang Her Kue Lee Lor Lo Moua Phommasack Saephan Thao Vang Vue Xiong Yang
indian|Indian|south|Ajay Amit Arvind Ashok Deepak Gautam Gopal Harish Krishna Manish Mohan Naveen Pranav Rajesh Suresh Vijay|Aarti Anita Deepa Gita Indira Kamala Lakshmi Neha Padma Pooja Rekha Shanti Smita Swati Uma Vidya|Agarwal Bhat Chatterjee Das Deshpande Dutta Ganesh Ghosh Gopalan Kulkarni Kumar Menon Mishra Mukherjee Murthy Narayan Pillai Prasad Raman Saxena Shah Srinivasan Subramanian Trivedi Venkatesh Vyas
punjabi|Punjabi Sikh|south|Amar Baljit Daljit Gurpreet Harjit Harpreet Jaspal Karan Manjit Navdeep Ranjit Sukhdev|Amrit Gurleen Harleen Jasmeet Kiran Manpreet Navneet Preet Rupinder Simran Sukhmani|Bains Brar Chahal Dhaliwal Dhillon Gill Grewal Johal Kang Mann Pannu Randhawa Sandhu Sidhu Sohal
pakistani|Pakistani and Bengali|south|Adnan Ali Asif Faisal Farhan Hamid Hasan Imran Junaid Kamran Nasir Rashid Tariq Usman Zahid|Aisha Amina Ayesha Fatima Hina Maryam Nadia Noor Rabia Saima Sana Shazia Zara|Akhtar Ali Anwar Aslam Baig Butt Chowdhury Hossain Hussain Islam Karim Malik Mirza Qureshi Raza Sheikh Siddiqui Syed Uddin
arab|Arab|mena|Adel Ahmad Bashar Fadi Faris Hani Hassan Ibrahim Jamal Khaled Mahmoud Marwan Mustafa Rami Sami Walid Zaid|Amal Amira Aya Farah Fatima Hanan Huda Jumana Lina Maha Nour Rasha Reem Salma Zeina|Abdallah Assaf Awad Barakat Bishara Fayad Hamdan Hammoud Hijazi Jaber Kanaan Karam Khalil Maalouf Najjar Nassar Odeh Qasim Salameh Sayegh Shadid Taha Tawil Yaqub
persian|Iranian|mena|Amir Arash Babak Behrouz Cyrus Dariush Farhad Kamran Kaveh Mehdi Navid Ramin Reza Shahin|Azadeh Darya Fereshteh Golnaz Laleh Mahnaz Mina Nasrin Parisa Roya Shirin Soraya Yasaman|Ansari Azizi Bahrami Davoudi Ebrahimi Farahani Ghorbani Hosseini Jafari Kazemi Moradi Nazari Pahlevan Rostami Sadeghi Shirazi Tabrizi Yazdani Zand
african|West African|black|Ade Chidi Chinedu Emeka Femi Ibrahim Ikenna Kofi Kwame Kwesi Nnamdi Obinna Olu Segun Tunde Uche|Abena Adaeze Ama Amaka Chioma Efua Folake Ifeoma Ngozi Nkechi Oluchi Temitope Yaa Zainab|Achebe Adebayo Adeyemi Agyeman Akande Asante Balogun Boateng Eze Igwe Mensah Nwosu Obi Ogunleye Okeke Okonkwo Okoro Onyeka Owusu Oyelaran Sarpong Toure
eastaf|East African|black|Abdi Abel Biniam Dawit Elias Farah Hassan Isaias Mohamed Omar Samuel Tesfaye Yonas Yusuf|Almaz Amina Asha Bethlehem Fowsia Hibaq Hodan Ifrah Liya Mihret Rahma Sahra Selam Tsion|Abdullahi Abebe Ahmed Ali Bekele Farah Gebre Haile Hirsi Jama Kebede Mohamud Nur Omar Osman Tadesse Tekle Tesfay Warsame Woldu Yusuf Zewde
carib|Caribbean|black|Clive Delroy Desmond Errol Fitzroy Garfield Leroy Marlon Neville Orville Rohan Trevor Winston|Beverley Claudette Cordelia Elaine Juliet Lorna Marcia Nadine Paulette Sharon Shirley Yvonne|Baptiste Beckford Blake Campbell Clarke Desrosiers Dorval Francois Gordon Grant Henriques Jean Joseph Laurent Morrison Palmer Pierre Reid Samuels Thelwell Toussaint
alaska|Alaska Native|native|Aaron Charlie Edwin George John Leonard Moses Oscar Peter Raymond Walter|Agnes Alice Bertha Edna Emma Lucy Marie Mary Nora Sophie Tillie|Ahgeak Akpik Attla Beans Carlo Demientieff Ivanoff Joule Kookesh Mallott Nageak Olanna Peltola Pitka Sampson Tetpon Tooyak
brit|English and Welsh|euro|Alfred Arthur Benedict Clive Dylan Edmund Geoffrey Gareth Hugh Jasper Lewis Nigel Oliver Owen Percy Rhys Rupert Simon Tristan|Alice Beatrix Bronwyn Cecily Daphne Edith Florence Gemma Gwen Harriet Imogen Jemima Phoebe Rosalind Rowena Tabitha|Ashcroft Bancroft Bevan Blackwood Bradshaw Chadwick Cromwell Evans Fairfax Griffiths Harcourt Hughes Lancaster Llewellyn Marlowe Morgan Nash Pemberton Powell Prescott Radcliffe Rees Shelby Thackeray Thornton Vaughan Wentworth Whitaker Winslow Yates`.split('\n')){const[k,n,pa,m,f,s]=r.split('|'),q=ANC[pa];ANC[k]={n,pa,sk:q.sk,h:q.h,m:m.split(' '),f:f.split(' '),s:s.replace('Dela Cruz','Dela_Cruz').split(' ').map(z=>z.replace('_',' '))}}
Object.assign(ANC.euro,{n:'European American'});Object.assign(ANC.black,{n:'Black American'});Object.assign(ANC.hisp,{n:'Hispanic, Other'});Object.assign(ANC.asian,{n:'Asian American'});Object.assign(ANC.south,{n:'South Asian, Other'});Object.assign(ANC.mena,{n:'Middle Eastern, Other'});
const ancG=a=>ANC[a]&&ANC[a].pa||a;
// Which families of names are common where. The number is how often, against 10 for the general list
const SUBW={euro:{irish:['MA RI NH NY NJ PA IL CT',5,2],italian:['NY NJ RI CT PA MA',5,1.2],german:['WI ND SD NE IA MN PA OH KS MO IN',5,1.8],polish:['IL MI WI PA NY NJ OH',2.6,.7],nordic:['MN ND SD WI IA WA UT',5,.6],jewish:['NY NJ MA CT MD FL CA',2.6,.7],greek:['MA NH NY IL',1,.3],french:['LA ME VT NH',7,.5],scots:['NC TN WV KY VT WY MT',2.4,1.3],port:['RI MA HI',2.4,.15],brit:['UT VA GA SC AL MS TN VT ME ID',3,1.8]},hisp:{mexican:['TX CA AZ NM NV CO IL',14,4],cuban:['FL',16,.8],boricua:['NY NJ CT MA PA FL RI',10,1.4]},asian:{chinese:['CA NY WA MA HI',8,6],japanese:['HI CA WA',7,2],korean:['CA NJ VA GA WA',6,4],viet:['TX CA LA WA VA',7,4],filipino:['HI CA NV AK',8,3.4],hmong:['MN WI CA',7,.4]},south:{indian:['NJ IL TX CA GA',10,8],punjabi:['CA NY WA',6,2.4],pakistani:['NY MI TX IL VA',6,3.6]},mena:{arab:['MI OH IL NJ',12,7],persian:['CA',10,3],arm:['CA MA',7,1.4]},black:{african:['MD TX NY MN GA',3,1],eastaf:['MN WA OH VA',3.4,.6],carib:['NY FL NJ MA CT',4,.7]},native:{alaska:['AK',60,0]}};
ancOf=(o=>function(st){const a=o(st),W=SUBW[a];if(!W)return a;const l=[[a,a=='native'&&st=='AK'?2:10],...Object.entries(W).map(([k,[S,h,z]])=>[k,S.split(' ').includes(st)?h:z])];let q=rnd()*sum(l.map(z=>z[1]));for(const[k,w]of l)if((q-=w)<=0)return k;return a})(ancOf);
if(typeof traits=='function')traits=(o=>p=>o(p&&ANC[p.anc]&&ANC[p.anc].pa&&!['asian','south','mena'].includes(p.anc)?{...p,anc:ANC[p.anc].pa}:p))(traits);
/* ---------- work before politics ---------- */
// name, what it does for you, group. The extra effects cover name recognition (fame), party friends (party), approval (ap) and groups of voters (bloc)
const JOBG={law:'Law & Government',pub:'Public Service',biz:'Business',med:'Health',edu:'Education',art:'Media & Arts',lab:'Trades & Labor',tec:'Science & Tech',com:'Community'};
{const J=`accountant|Accountant|biz|int:5,integ:4
actor|Actor|art|cha:9,fame:5,integ:-2
architect|Architect|biz|int:5,cha:2
reserve|Army Reservist|pub|integ:5,sta:5,ap:1
athlete|Athlete|art|sta:9,fame:6,int:-2
auto|Auto Worker|lab|sta:4,org:4,bloc:5 2
banker|Banker|biz|money:5,int:4,integ:-3
biologist|Biologist|tec|int:8,bloc:4 1
carpenter|Carpenter|lab|sta:6,integ:3,bloc:5 2
chef|Chef|biz|cha:5,sta:4
childcare|Child Care Worker|edu|integ:6,cha:3,bloc:5 1
clergy|Clergy Member|com|cha:5,integ:7,bloc:3 1
coach|Coach|edu|cha:6,sta:4,org:3
comedian|Comedian|art|cha:10,fame:4,integ:-3
mover|Community Volunteer|com|org:8,integ:4
consultant|Consultant|biz|int:5,pc:4,integ:-1
construct|Construction Worker|lab|sta:7,bloc:5 2
corrections|Corrections Officer|pub|sta:5,integ:3,bloc:2 1
dentist|Dentist|med|int:6,money:3
diplomat|Diplomat|pub|int:7,cha:4,pc:2
economist|Economist|tec|int:9,cha:-1
electrician|Electrician|lab|sta:5,integ:3,bloc:5 2
engineer|Engineer|tec|int:8,integ:2
factory|Factory Worker|lab|sta:5,org:3,bloc:5 3
firefighter|Firefighter|pub|integ:7,sta:6,ap:1
influencer|Influencer|art|cha:7,fame:5,bloc:4 2,integ:-3
judge|Judge|law|int:7,integ:7,cha:-2
librarian|Librarian|edu|int:6,integ:5
lobbyist|Lobbyist|law|pc:12,party:12,money:3,integ:-9
mechanic|Mechanic|lab|sta:5,integ:3,bloc:5 2
miner|Miner|lab|sta:7,bloc:2 2
musician|Musician|art|cha:8,fame:3,bloc:4 1
nonprofit|Nonprofit Director|com|org:7,integ:5
novelist|Novelist|art|int:6,cha:3,fame:1
nurse|Nurse|med|integ:8,sta:4,ap:1
paramedic|Paramedic|med|integ:6,sta:7
pharmacist|Pharmacist|med|int:6,integ:4
pilot|Pilot|tec|int:4,sta:4,integ:3
police|Police Officer|pub|integ:4,sta:5,bloc:3 2
principal|School Principal|edu|int:4,org:4,integ:4
professor|Professor|edu|int:9,bloc:4 1,cha:-1
prosecutor|Prosecutor|law|int:6,cha:3,fame:1
defender|Public Defender|law|int:6,integ:5,bloc:0 2
radio|Radio Host|art|cha:9,fame:4,integ:-2
rancher|Rancher|lab|sta:6,integ:3,bloc:2 3
realtor|Real Estate Agent|biz|cha:5,money:4
restaurant|Restaurant Owner|biz|cha:4,money:2,org:3
retail|Retail Worker|lab|cha:3,sta:3,bloc:5 3
scientist|Scientist|tec|int:10,cha:-1
sheriff|Sheriff’s Deputy|pub|integ:4,sta:5,bloc:2 2
social|Social Worker|com|integ:8,org:3
software|Software Developer|tec|int:7,money:3,bloc:4 1
trucker|Truck Driver|lab|sta:7,bloc:2 2
organizerU|Union Organizer|lab|org:11,cha:2,bloc:5 2,party:3
worker|Warehouse Worker|lab|sta:5,bloc:5 3`.split('\n');for(const l of J){const[k,n,g,e]=l.split('|');BG[k]=[n,Object.fromEntries(e.split(',').map(z=>{const[a,b]=z.split(':');return[a,a=='bloc'?b.split(' ').map(Number):+b]})),g]}
 Object.assign(BG,{attorney:['Lawyer',BG.attorney[1],'law'],business:['Business Owner',{...BG.business[1],bloc:[1,1]},'biz'],teacher:['Teacher',{...BG.teacher[1],bloc:[1,1]},'edu'],veteran:['Military Veteran',{...BG.veteran[1],ap:1},'pub'],organizer:['Community Organizer',BG.organizer[1],'com'],doctor:['Doctor',BG.doctor[1],'med'],farmer:['Farmer',{...BG.farmer[1],bloc:[2,2]},'lab'],union:['Union Representative',BG.union[1],'lab'],journalist:['Journalist',{...BG.journalist[1],int:3,fame:2},'art'],staffer:['Legislative Aide',BG.staffer[1],'law']})}
const JOBL=()=>Object.keys(BG).sort((a,b)=>BG[a][0].localeCompare(BG[b][0]));
// What people in office did before: mostly law, business and public service
const JW=['attorney','attorney','attorney','attorney','business','business','business','teacher','teacher','veteran','staffer','staffer','organizer','doctor','farmer','realtor','nurse','police','prosecutor','prosecutor','engineer','accountant','banker','professor','nonprofit','union','journalist','consultant','principal','firefighter','reserve','judge','clergy','rancher','construct','restaurant','software','lobbyist','economist','social','coach','radio','electrician','pharmacist','defender','sheriff'];
const jobOf=p=>p.bg&&BG[p.bg]?p.bg:JW[(p.f||p.id*7919||0)%JW.length],jobN=p=>BG[jobOf(p)][0];
newGame=(o=>function(c){const r=o(c),e=(BG[c.bg]||BG.attorney)[1],m=me();if(e.fame)m.fame+=e.fame;if(e.party)G.party+=e.party;if(e.ap)m.ap+=e.ap;if(e.bloc)m.blb[e.bloc[0]]+=e.bloc[1];if(e.money&&!(c.cash!=null&&c.cash!=='')&&e.money!=3)G.cash=800+e.money*730;return r})(newGame);
/* ---------- traits ---------- */
// name, description, good or bad, effects. q: points with voters, ap: weekly approval, st: weekly stress, sc: trouble with scandals, vote: colleagues’ votes, party: weekly party standing, m: multipliers on campaign work
const TR2={wit:['Quick Wit','Crowds laugh with you. Rallies and town halls go 12% further',1,{q:.4,m:{rally:1.12,town:1.12}}],empath:['Empathetic','People feel heard. Approval edges up, and town halls work better',1,{q:.4,ap:.05,m:{town:1.2}}],wise:['Wise','Fewer mistakes, and colleagues ask your advice',1,{q:.3,vote:.06}],optim:['Optimistic','Volunteers stay longer. Stress falls faster',1,{q:.2,st:-1.2,m:{vol:1.15}}],humble:['Humble','Attacks look mean when aimed at you',1,{q:.3,ap:.04}],bright:['Brilliant','Speeches land, and your bills are harder to pick apart',1,{q:.2,vote:.08,m:{speech:1.25}}],friendly:['Friendly','Colleagues warm to you quickly',1,{q:.3,vote:.08,rel:1.4}],logical:['Logical','Steady under questions, and good with numbers',1,{q:.1,vote:.06,m:{speech:1.1}}],faith:['Person of Faith','Seniors and rural voters see one of their own',1,{q:.2,bl:[-.3,0,.8,.8,-.3,.1]}],discip:['Disciplined','You rarely stray from the message',1,{q:.3,sc:-.4,st:-.6}],listener:['Good Listener','Earned by showing up. Town halls and door knocking work better',1,{q:.4,m:{town:1.2,doors:1.12}}],maker:['Proven Lawmaker','Earned by passing bills. Members trust your drafts',1,{q:.3,vote:.12}],trusted:['Kept Promises','Earned by doing what you said',1,{q:.6,ap:.06}],bridge:['Bridge Builder','Members of other parties give you a hearing',1,{q:.3,cross:.22}],story:['Storyteller','Ads and speeches stay with people',1,{q:.3,m:{ads:1.1,speech:1.12}}],photo:['Photogenic','Cameras like you. Ads go a little further',1,{q:.3,m:{ads:1.12}}],street:['Door Knocker','You are at your best on a front porch',1,{q:.2,m:{doors:1.25}}],loyal:['Loyal','The party remembers who stood by it',1,{q:.1,party:.14,vote:.05}],night:['Night Owl','Long days wear you down less',1,{st:-1.4}],strateg:['Strategist','Money goes further on the air',1,{q:.2,m:{ads:1.08,calls:1.08}}],
 arrog:['Arrogant','You stopped listening, and people can tell',0,{q:-.7,ap:-.06,vote:-.08}],angry:['Angry','Short-tempered in public. The base likes it, others do not',0,{q:-.5,ap:-.04,m:{rally:1.06,town:.85}}],liar:['Dishonest','Your words and your votes do not match',0,{q:-.9,ap:-.07,sc:.5}],corrupt:['Corrupt','Favors for friends. Trouble follows',0,{q:-1,ap:-.08,sc:1.1,m:{dinner:1.15,calls:1.08}}],narc:['Narcissistic','Every story is about you',0,{q:-.6,ap:-.04,vote:-.08}],scand:['Scandalous','Reporters keep a file with your name on it',0,{q:-.7,ap:-.05,sc:.9}],incomp:['Incompetent','Simple things go wrong under you',0,{q:-.8,ap:-.07,vote:-.1}],foolish:['Foolish','You speak first and check later',0,{q:-.5,sc:.3,m:{speech:.8}}],author:['Authoritarian','You prefer orders to votes',0,{q:-.4,vote:-.14,party:.05}],pessim:['Pessimistic','Hope is not your strong suit',0,{q:-.3,m:{rally:.88}}],mean:['Mean','Known for low blows',0,{q:-.6,ap:-.04,rel:.7}],dull:['Dull','Reporters struggle to quote you',0,{q:-.4,m:{rally:.85,speech:.9}}],stubborn:['Stubborn','You hold your ground, even when it costs you',0,{q:-.1,vote:-.08,ap:.02}],lazy:['Lazy','Empty chairs where you should be',0,{q:-.6,ap:-.05,m:{doors:.85,calls:.9}}],odd:['Odd','Nobody is sure what you will say next',0,{q:-.2,m:{town:.95}}],flip:['Flip-Flopper','Positions change with the wind',0,{q:-.6,ap:-.03}],extreme:['Out of Touch','Voters say you no longer sound like them',0,{q:-.6,ap:-.05}],spend:['Big Spender','Money slips through your fingers',0,{q:-.1,m:{calls:.93}}],para:['Paranoid','You trust nobody, and it shows',0,{q:-.3,rel:.75,st:.8}]};
for(const k in TR2)TRAIT[k]=[TR2[k][0],TR2[k][1]];
const NEGT=new Set([...Object.keys(TR2).filter(k=>!TR2[k][2]),'thin','gaffe']),STARTT=Object.keys(TRAIT).filter(k=>!['listener','maker','trusted'].includes(k));
// Everyone in politics has a few. They come with the person and can be added to
const TRP=Object.keys(TR2).filter(k=>TR2[k][2]&&!['maker','trusted','listener'].includes(k)).concat(['magnetic','wonk','honest','tireless','fundraiser','cool','dealmaker','firebrand','media']),TRNG=Object.keys(TR2).filter(k=>!TR2[k][2]).concat(['thin','gaffe']);
const trOf=p=>{if(!p)return[];if(p.id===0)return p.tr||[];const s=p.f||1,o=[TRP[s%TRP.length]],b=TRP[Math.floor(s/97)%TRP.length];if(b!=o[0]&&s%3)o.push(b);const g=(p.integ??55)<40?.75:.3;if(hsh('tn'+s)<g)o.push((p.integ??55)<36&&hsh('tc'+s)<.4?'corrupt':TRNG[Math.floor(s/7)%TRNG.length]);return[...new Set([...o.filter(k=>!(p.tx_||[]).includes(k)),...(p.tx||[])])]};
const trS=(p,k)=>{let v=0;for(const t of trOf(p)){const e=TR2[t];if(e&&typeof e[3][k]=='number')v+=e[3][k]}return v},trMul=(p,k)=>{let v=1;for(const t of trOf(p)){const e=TR2[t];if(e&&e[3].m&&e[3].m[k])v*=e[3].m[k]}return v},trR=p=>{let v=1;for(const t of trOf(p)){const e=TR2[t];if(e&&e[3].rel)v*=e[3].rel}return v};
for(const k of['doors','rally','town','calls','dinner','ads','speech','vol'])ACT[k].fx=(o=>function(c,m,...r){return o.call(this,c,m*(c&&c.id===0?trMul(me(),k):1),...r)})(ACT[k].fx);
// qual is a constant, so the points arrive through each candidate’s own field work
coEff=(o=>function(c,s){const p=P(c.id);return o(c,s)+(p?clamp(trS(p,'q'),-2.4,2)*(typ(s)=='p'?.6:1):0)})(coEff);
voteX=(o=>function(p,b){const r=o(p,b);if(b.map)return r;const sp=P(b.sp);if(sp){const v=clamp(trS(sp,'vote'),-.25,.3)+(sp.p!=p.p?trS(sp,'cross'):0);if(Math.abs(v)>.02)r.push([sp.id===0?'Your reputation':'The sponsor’s reputation',v])}return r})(voteX);
meetPol=(o=>function(id){const p=P(id),a=p.r,r=o(id);if(!r.e)p.r=clamp(a+(p.r-a)*trR(me()),-100,100);return r})(meetPol);
function addTr(p,k,why){if(!TRAIT[k])return;if(p.id===0){p.tr??=[];if(p.tr.includes(k))return;p.tr.push(k);(G.trh??=[]).push([G.w,k,1]);G.q.push({t:'trait',k,why,on:1});say('People have started to call you '+TRAIT[k][0].toLowerCase()+'.','you')}else{p.tx=[...(p.tx||[]).filter(z=>z!=k),k].slice(-3)}}
function dropTr(k,why){const m=me();if(!(m.tr||[]).includes(k))return;m.tr=m.tr.filter(z=>z!=k);(G.trh??=[]).push([G.w,k,0]);G.q.push({t:'trait',k,why,on:0})}
// What you do adds up. Each habit is a running total that fades over about two years
const BEH={liar:['Your votes and your promises keep pointing in different directions.',10],corrupt:['The favors have been noticed, and so have the friends who got them.',10],mean:['Months of attack ads have become part of your name.',11],angry:['Long weeks and short answers. The clips are everywhere.',11],arrog:['Years of applause have changed how you talk to people.',12],lazy:['The calendar has been empty for a long time.',12],author:['One order after another, and few of them put to a vote.',9],extreme:['Your record has moved a long way from the voters who sent you.',12],incomp:['Conditions have slipped badly on your watch.',12],scand:['One story might fade. This is not one story.',9],flip:['Your positions have changed more often than voters can follow.',8],listener:['Town after town, you stayed until the last question.',11],maker:['Bill after bill has your name on it.',10],trusted:['You said what you would do, and you did it.',8],bridge:['Members of both parties now return your calls.',11]};
const beh=(k,v)=>{const B=G.beh??={};B[k]=Math.max(0,(B[k]||0)+v)};
WEEKLY.push(()=>{const m=me(),B=G.beh??={},o=myOff(),r=myRace(),n0=G.bh0??={};for(const k in B)B[k]*=.99;
 m.ap=clamp(m.ap+trS(m,'ap')*.6,5,95);G.stress=clamp(G.stress+trS(m,'st'),0,100);G.party=clamp(G.party+trS(m,'party'),-50,100);const sc=trS(m,'sc');if(sc>0&&rnd()<.012*sc)G.scandal=(G.scandal||0)+4;
 if(m.integ<38)beh(m.integ<26?'corrupt':'liar',.3);if(G.stress>78)beh('angry',.35);if(m.ap>70&&m.fame>45)beh('arrog',.16);const rp=G.rep&&G.rep[G.rep.length-1];if(rp&&!(rp.a||[]).length)beh('lazy',.16);else B.lazy=(B.lazy||0)*.93;
 if(r){const t=mine(r)&&r.tly;if(t){const a=(t.n||{}).neg||0,b=((t.n||{}).town||0)+((t.n||{}).doors||0)*.5;beh('mean',Math.max(0,a-(n0.a||0))*1.1);beh('listener',Math.max(0,b-(n0.b||0))*.22);n0.a=a;n0.b=b}}else{n0.a=0;n0.b=0}
 if(o&&G.lean[seatOf(0)]!=null&&typ(seatOf(0))!='p'){const c=clamp(-G.lean[seatOf(0)]*2.2,-60,60);if(Math.abs(m.ideo-c)>74)beh('extreme',.13)}if(o&&OFF[o].k=='ex'){const a=avgM(OFF[o].l);if(a<43)beh('incomp',.3)}
 const w=G.stats.laws;if(w>(n0.l??w))beh('maker',(w-n0.l)*1.5);n0.l=w;const kp=G.kept||0;if(kp>(n0.k??kp))beh('trusted',(kp-n0.k)*2.4);n0.k=kp;if(G.hist.length>(n0.h??G.hist.length))for(const h of G.hist.slice(n0.h))if(/scandal|ethics/i.test(h.t))beh('scand',3);n0.h=G.hist.length;
 if(G.w>20)for(const k in BEH)if((B[k]||0)>=BEH[k][1]&&!(m.tr||[]).includes(k)&&(!G.trn||G.w-G.trn>12)){B[k]=0;G.trn=G.w;addTr(m,k,BEH[k][0]);break}
 // A bad name fades when the habit stops for long enough
 if(G.w%13==4)for(const k of(m.tr||[]))if(NEGT.has(k)&&BEH[k]&&(B[k]||0)<1.5){const h=(G.trh||[]).filter(z=>z[1]==k&&z[2]).pop();if(h&&G.w-h[0]>104&&rnd()<.25){dropTr(k,'It has been a long time since anyone had a reason to say it.');break}}
 // Others change too
 if(G.w%26==11){const l=Object.values(G.seats).map(P).filter(p=>p&&p.id&&(stOf(p.o)==G.st||['s','g','p'].includes(typ(p.o||'cc'))));for(let i=0;i<3&&l.length;i++){const p=pick(l);if(rnd()<.35)addTr(p,rnd()<(p.integ<45?.75:.4)?pick(TRNG):pick(['maker','trusted','listener','bridge','wise']))}}});
/* ---------- the political compass ---------- */
// Across: public on the left, market on the right. Up: order. Down: personal freedom
const posXY=pos=>{const v=k=>(pos||{})[k]||0,x=(v('econ')*1.4+v('tax')*1.3+v('health')*1.1+v('labor')*1.1+v('hous')*.8+v('infra')*.6+v('env')*.7+v('edu')*.6)/7.6/3*100,y=(v('crime')*1.4+v('imm')*1.3+v('vote')*.9-v('gun')*.45-v('labor')*.15+v('edu')*.25-v('econ')*.2)/3.6/3*100;return[Math.round(posC(clamp(x,-100,100),0)),Math.round(posC(clamp(y,-100,100),1))]};
// Ordinary platforms sit well inside the square. Only a full set of extreme views reaches the edge
const posC=(v,a)=>{const p=Math.abs(v)/100;return v*(a?.55+.45*p**6:.68+.32*p**4)};
const cmpOf=p=>p.id===0||p.pos?posXY(p.pos):[Math.round(clamp(p.ideo*1.05+(hsh('cx'+p.f)-.5)*24,-98,98)),Math.round(clamp((p.p=='L'?-48:p.p=='G'?-26:p.ideo*.42)+(hsh('cy'+p.f)-.5)*46,-98,98))];
// key|label|across|up|small pull with urban, suburban, rural, seniors, young, working-class voters
const IDL=Object.fromEntries(`marx|Marxist-Leninist|-96|70|0 -1.4 -1.2 -1 .6 .4
ancom|Libertarian Socialist|-86|-72|.5 -.8 -.8 -.8 1 .1
eco|Eco-Socialist|-82|-34|.8 -.4 -.9 -.4 1.2 0
demsoc|Democratic Socialist|-78|-18|.9 -.5 -.7 -.4 1.3 .5
state|State Socialist|-88|36|.2 -.9 -.6 -.2 .2 .7
leftpop|Left Populist|-68|8|.4 -.4 .2 0 .6 1
labour|Labor Democrat|-58|12|.4 -.1 .1 .2 .1 1.2
csoc|Christian Socialist|-60|24|.3 -.2 .2 .5 0 .6
socdem|Social Democrat|-56|-10|.6 .1 -.4 .1 .6 .5
green|Green|-62|-44|.6 -.1 -.6 -.3 1.1 -.2
prog|Progressive|-66|-26|.8 -.1 -.7 -.3 1.1 .2
modlib|Modern Liberal|-44|-14|.6 .4 -.5 .1 .4 .1
soclib|Social Liberal|-28|-38|.5 .4 -.4 -.1 .6 -.1
southpop|Southern Populist|-28|34|-.2 -.1 .9 .5 -.2 .9
agrar|Agrarian|-14|22|-.6 -.2 1.5 .3 -.2 .4
region|Regionalist|0|0|0 0 .5 .3 0 .3
digi|Digital Libertarian|10|-62|.3 .3 -.2 -.5 1.1 -.1
leftlib|Left-Libertarian|-46|-66|.4 0 -.2 -.4 .9 .1
blue|Blue Dog|-10|20|-.3 .4 .8 .4 -.2 .4
third|Third Way|-15|0|.2 .8 -.1 .2 0 0
cent|Centrist|0|4|.1 .7 .1 .3 0 .1
radcent|Radical Centrist|2|-14|.2 .6 -.1 0 .3 0
techno|Technocrat|6|12|.3 .7 -.3 .1 .1 -.2
commu|Communitarian|-18|46|.1 .3 .4 .6 -.2 .3
georg|Georgist|-6|-30|.4 .3 0 0 .4 0
authdem|Authoritarian Democrat|-34|58|.1 -.2 .1 .4 -.4 .3
chrdem|Christian Democrat|8|32|0 .4 .5 .7 -.2 .2
onena|One-Nation Conservative|18|22|.1 .7 .3 .5 -.1 .2
rocke|Rockefeller Republican|26|-6|.4 1 -.2 .3 .1 -.1
main|Mainstream Conservative|48|20|-.3 .5 .6 .4 -.2 .1
fisc|Fiscal Conservative|58|2|-.1 .8 .3 .3 0 -.2
classic|Classical Liberal|52|-32|.1 .7 .1 0 .3 -.2
ordo|Ordoliberal|34|8|.1 .7 0 .2 0 -.1
libcon|Libertarian Conservative|66|-24|-.2 .4 .7 0 .3 -.1
libert|Libertarian|74|-58|0 .3 .4 -.3 .8 -.3
paleolib|Paleolibertarian|80|-34|-.4 0 .9 .1 .2 0
ancap|Anarcho-Capitalist|96|-88|-.3 -.6 .2 -.8 .7 -.6
trad|Traditional Conservative|44|42|-.5 .1 .9 .8 -.5 .2
relig|Religious Conservative|40|58|-.6 -.1 1.1 .9 -.6 .3
neocon|Neoconservative|42|50|-.3 .3 .3 .6 -.4 0
natcon|National Conservative|34|64|-.7 -.2 1.1 .5 -.4 .7
paleo|Paleoconservative|52|68|-.8 -.4 1.3 .5 -.5 .5
rpop|Right-Wing Populist|30|56|-.7 -.2 1.2 .4 -.2 1
authnat|Authoritarian Nationalist|38|88|-1 -1.1 1.1 .3 -.7 .7
theo|Theocratic Conservative|48|90|-1.1 -1 1.2 .8 -1 .3`.split('\n').map(l=>{const[k,n,x,y,b]=l.split('|');return[k,{n,x:+x,y:+y,b:b.split(' ').map(Number)}]}));
const idNear=(c,n=6)=>Object.keys(IDL).map(k=>[k,Math.hypot(IDL[k].x-c[0],(IDL[k].y-c[1])*.8)]).sort((a,b)=>a[1]-b[1]).slice(0,n).map(z=>z[0]);
const idOf=p=>{if(p.il&&IDL[p.il])return p.il;const c=cmpOf(p);let l=idNear(c,3);if(p.id!==0){if(p.p=='G')return'green';if(p.p=='D'){const S='AL AR GA KY LA MS NC OK SC TN TX WV'.split(' ').includes(p.st);if(S&&p.ideo>-34)return hsh('dl'+p.f)<.6?'blue':'southpop';l=l.filter(k=>IDL[k].x<14)}if(p.p=='R')l=l.filter(k=>IDL[k].x>4);return l[Math.floor(hsh('il'+p.f)*Math.min(2,l.length))]||(p.p=='D'?'modlib':p.p=='R'?'main':'cent')}if((p.p=='D'||p.p=='R')&&p.cau){const d=k=>Math.hypot(IDL[k].x-c[0],(IDL[k].y-c[1])*.8),q=idNear(c,99).find(k=>ilCau(p.p,k)==p.cau);if(q&&d(q)-d(l[0])<12)return q}return l[0]};
const idName=p=>IDL[idOf(p)].n;
cand=(o=>function(p,s){const c=o(p,s),b=IDL[idOf(p)].b,t=c.bl;for(let i=0;i<6;i++)t[i]+=b[i]*.7;for(const k of trOf(p)){const e=TR2[k];if(e&&e[3].bl)e[3].bl.forEach((v,i)=>t[i]+=v)}return c})(cand);
/* ---------- family ---------- */
// G.kin: sp the spouse, kids, a partner you are seeing, and a baby on the way
const kin=()=>G.kin??={sp:null,kids:[],dt:null,due:null,hp:60},kAge=k=>Math.floor((G.w-k.b)/52.18),KIDN=g=>g=='m'?'son':'daughter';
const mixLook=(a,b,f)=>{const A=traits({...a,look:a.look||{}}),B=traits({...b,look:b.look||{}}),o={};['skin','hair','eye','nose','jaw','wide','shape','brow','eys'].forEach((k,i)=>{o[k]=hsh('mx'+f+k)<.5?A[k]:B[k]});const l=[A.skin,B.skin];o.skin=l[Math.floor(hsh('ms'+f)*2)];return o};
function newKid(g,n,wk,x={}){const K=kin(),m=me(),f=Math.floor(rnd()*1e9),sp=K.sp&&(K.sp.id!=null&&P(K.sp.id)||K.sp);const k={n:(n||pick(ANC[hsh('ka'+f)<.6||!sp?m.anc:sp.anc][g=='m'?'m':'f']))+' '+last(m),g,b:wk,f,anc:sp&&hsh('kb'+f)<.4?sp.anc:m.anc,...x};if(typeof traits=='function'&&typeof SKIN!='undefined')try{k.look=mixLook(m,sp||m,f)}catch(e){}K.kids.push(k);return k}
const newSp=(o={})=>{const g=o.g||(me().g=='m'?'f':'m'),anc=o.anc||(rnd()<.62?me().anc:ancOf(G.st));return{n:pick(ANC[anc][g])+' '+pick(ANC[anc].s),g,anc,age:clamp(me().age+RI(-6,5),21,80),f:Math.floor(rnd()*1e9),bg:pick(JOBL()),tr:[pick(TRP),pick(TRP)].filter((v,i,a)=>a.indexOf(v)==i),cha:RI(40,78),int:RI(42,80),integ:RI(45,85),wk:G.w,...o}};
// A spouse or grown child becomes a full person in the game
function kinPol(k,o={}){if(k.id!=null&&P(k.id))return P(k.id);const m=me(),p=newPol(o.p||m.p,'cc',G.st,{n:k.n,g:k.g,anc:k.anc,f:k.f,age:o.age??(k.b!=null?kAge(k):k.age),cha:k.cha??Math.round(clamp(gs((m.cha+55)/2,9),25,95)),int:k.int??Math.round(clamp(gs((m.int+55)/2,9),25,95)),integ:k.integ??Math.round(clamp(gs((m.integ+58)/2,9),20,96)),ideo:Math.round(clamp(gs(m.ideo,14),-95,95)),fame:Math.max(2,m.fame*.12),r:85});p.look=k.look||p.look;p.kin=k.b!=null?'kid':'sp';if(k.bg)p.bg=k.bg;if(k.tr)p.tx=k.tr.slice();if((G.pty[m.p]||{}).k&&m.cau)p.cau=m.cau;k.id=p.id;return p}
function kinProt(k){const p=kinPol(k);if(G.prot.some(q=>q.id===p.id))return{e:'Already a protégé.'};if(G.prot.filter(q=>!q.tk).length>=6)return{e:'You can mentor six people at a time.'};G.prot.push({id:p.id,loy:92,w:G.w,kin:1});p.r=90;say(p.n+' starts learning the work from you.','party');return{m:p.n+' is now your protégé.'}}
recruit=(o=>function(id){const l=G.prot.filter(p=>!p.kin&&!p.tk);if(l.length<5&&G.prot.length>=5){const all=G.prot;G.prot=l;const r=o(id);G.prot=[...all.filter(p=>p.kin||p.tk),...G.prot];return r}return o(id)})(recruit);
function kinWeek(){const K=kin(),m=me(),rp=G.rep&&G.rep[G.rep.length-1],home=rp&&(rp.a||[]).some(a=>a[0]=='@home')||(G.used||{}).a_home;K.hp=clamp((K.hp??60)+(home?3:-.35)-(G.stress>70?.4:0)-(myRace()?.12:0)+(K.hp<50?.12:0),0,100);if(K.sp||K.kids.length){G.stress=clamp(G.stress+(K.hp>65?-.7:K.hp<25?1:0),0,100);if(G.w%4==0)m.ap=clamp(m.ap+(K.hp>65?.18:K.hp<20?-.2:0),5,95)}
 if(K.sp){const a=K.sp.id!=null&&P(K.sp.id)?P(K.sp.id).age:K.sp.age,w=m.g=='f'?m.age:K.sp.g=='f'?a:99;if(K.due==null&&w<44&&w>19&&K.kids.length<6&&K.sp.g!=m.g&&rnd()<(K.try?.022:.0011)*(K.hp>45?1.2:.6)){K.due=G.w+39;G.q.push({t:'baby',k:'due'})}
  if(K.hp<8&&G.w-(K.sp.wk||0)>104&&rnd()<.015){G.q.push({t:'baby',k:'split',n:K.sp.n});(K.ex??=[]).push(K.sp.n);if(K.sp.id!=null&&P(K.sp.id))P(K.sp.id).kin=null;K.sp=null;K.hp=40;m.ap=clamp(m.ap-2,5,95);G.stress=clamp(G.stress+18,0,100)}}
 if(K.due!=null&&G.w>=K.due){const g=rnd()<.5?'m':'f',k=newKid(g,null,G.w);K.due=null;K.try=0;K.hp=clamp(K.hp+12,0,100);m.ap=clamp(m.ap+1.5,5,95);G.q.push({t:'baby',k:'born',i:K.kids.indexOf(k)});say('You and '+(K.sp?K.sp.n:'your family')+' welcome a '+KIDN(g)+', '+k.n.split(' ')[0]+'.','you')}
 for(const[i,k]of K.kids.entries())if(!k.up&&kAge(k)>=18){k.up=1;const p=kinPol(k);p.age=18;G.q.push({t:'baby',k:'grown',i})}
 if(K.dt){K.dt.v=clamp(K.dt.v-.6,0,100);if(K.dt.v<=0)K.dt=null}}
function kinAct(k,x){const K=kin(),m=me(),E=h=>G.energy<h/8-.01;if(k=='meet'){if(K.sp)return{e:'You are married.'};if(E(3))return{e:'Not enough hours left this week.'};G.energy-=3/8;K.opt=[0,1,2].map(()=>newSp(x?{g:x}:{}));return{m:'Friends introduce you to three people.'}}
 if(k=='pick'){K.dt={...K.opt[x],v:22};K.opt=null;return{m:'You and '+K.dt.n.split(' ')[0]+' make plans for Friday.'}}
 if(k=='date'){if(!K.dt)return{e:'You are not seeing anyone.'};if(E(4))return{e:'Not enough hours left this week.'};if((G.used.kd||0)>1)return{e:'Twice in one week is plenty.'};G.used.kd=(G.used.kd||0)+1;G.energy-=.5;G.stress=clamp(G.stress-9,0,100);K.dt.v=clamp(K.dt.v+8+m.cha*.06+R(0,5),0,100);return{m:'A good evening. No phones.'}}
 if(k=='ask'){if(!K.dt||K.dt.v<70)return{e:'It is too soon.'};K.sp={...K.dt,wk:G.w};delete K.sp.v;K.dt=null;K.hp=82;m.ap=clamp(m.ap+2,5,95);m.fam='partner';G.hist.push({w:G.w,t:'Married '+K.sp.n});G.q.push({t:'baby',k:'wed'});say('You marry '+K.sp.n+'.','you');return{m:'They say yes.'}}
 if(k=='try'){K.try=K.try?0:1;return{m:K.try?'You both hope for a child.':'You decide to wait.'}}
 if(k=='adopt'){if(G.pc<4)return{e:'You need 4 political capital, and a few free weeks.'};if(K.kids.length>=6)return{e:'Your home is full.'};if((K.ad||-99)>G.w-52)return{e:'You adopted within the past year.'};K.ad=G.w;G.pc-=4;const g=rnd()<.5?'m':'f',a=RI(0,9),kd=newKid(g,null,G.w-a*52-RI(0,40),{ad:1,anc:ancOf(G.st)});kd.look=null;K.hp=clamp(K.hp+10,0,100);G.q.push({t:'baby',k:'adopt',i:K.kids.indexOf(kd)});return{m:kd.n.split(' ')[0]+' comes home.'}}
 if(k=='time'){if(E(6))return{e:'Not enough hours left this week.'};G.energy-=.75;G.stress=clamp(G.stress-14,0,100);K.hp=clamp(K.hp+5,0,100);return{m:'An afternoon with no agenda.'}}return{e:''}}
WEEKLY.push(kinWeek);
cull=(o=>function(){const K=G.kin,k=[];if(K)for(const z of[K.sp,...K.kids])if(z&&z.id!=null&&P(z.id))k.push([z.id,P(z.id)]);o();for(const[i,p]of k)G.pols[i]=p})(cull);
refreshPool=(o=>function(){const K=G.kin,k=[];if(K)for(const z of[K.sp,...K.kids])if(z&&z.id!=null&&P(z.id))k.push([z.id,P(z.id)]);const r=o();for(const[i,p]of k)G.pols[i]=p;return r})(refreshPool);
// c.kin comes from the creator: {sp:{...,prot}, kids:[{n,g,age}]}
newGame=(o=>function(c){const r=o(c),k=c.kin,K=kin();if(k){if(k.sp){const{prot,...s}=k.sp;K.sp={...newSp(),...s,wk:-300};if(prot)kinProt(K.sp)}for(const z of k.kids||[]){const q=newKid(z.g||'f',z.n||null,-Math.round((z.age||5)*52.18)-RI(0,40));if(kAge(q)>=18)q.up=1,kinPol(q)}}else if(['partner','kids'].includes(c.fam)){K.sp={...newSp(),wk:-300};if(c.fam=='kids')for(let i=0;i<RI(1,3);i++)newKid(rnd()<.5?'m':'f',null,-RI(1,Math.max(1,Math.min(17,me().age-22)))*52-RI(0,50))}else if(c.fam=='parent')newKid(rnd()<.5?'m':'f',null,-RI(2,Math.max(2,Math.min(16,me().age-20)))*52);
 if(c.il)me().il=c.il;return r})(newGame);
mig=(o=>function(){o();const K=kin(),m=me();if(!G.r13k){G.r13k=1;if(!K.sp&&!K.kids.length&&G.w>0){if(['partner','kids'].includes(m.fam)){K.sp={...newSp(),wk:-200};if(m.fam=='kids')for(let i=0;i<2;i++)newKid(i?'m':'f',null,G.w-RI(4,15)*52)}else if(m.fam=='parent')newKid('f',null,G.w-RI(4,14)*52)}G.bh0={l:G.stats.laws,k:G.kept||0,h:G.hist.length}}})(mig);
