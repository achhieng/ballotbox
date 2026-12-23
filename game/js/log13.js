// THE BALLOT BOX: the change log. Hover or select the version number to see what each update changed.
// Each entry: version, date, focus, what it adds, what else it adds, then blocks of short items
const LOG=[['1.3.3','December 2026','state polls, archive maps and district changes that wait their turn','a page for every state primary, bigger maps, and new districts that start with the next election','redistricting reports and place names for city wards, and even spacing on every screen',[
 ['State Polls',['Select a state on the primary map to open its own page','Polls, an average, a trend graph and a table for each state primary','A projected map by county, precinct and district, and the chance to win','Projected maps on the page of every contested primary']],
 ['Results',['Maps for every primary in the archive, with hover cards and map modes','The expand button opens a large map you can move around, with the same modes','Show the leader, or how strong each candidate is','Primary colors are easier to tell apart and the same in every state','Portraits in old results fit the person']],
 ['Redistricting',['A new map waits until candidates file for the next election','Seats that are cut stay until January after that election, and new seats open then','City wards get the full redistricting report','Wards can use names instead of numbers, taken from the area, streets or land around them','Names follow the lines when you redraw']],
 ['Fixes',['Hover cards in primaries stay straight, still and in front of everything','Even space between text and the edge of its background on every screen','Candidates who share a last name show an initial']]]],
['1.3.2','December 2026','fixes, fairer fights and a proper newspaper','The Elected Times, smarter rivals and a House vote when nobody reaches 270','new White House and Capitol art, ticket signs and redrawing right after a census',[
 ['Fixes',['Hover cards on primary and campaign maps stay still and straight','TV and web results show who won a ranked-choice count, and why','Independents get their own color and are never counted with a party','The Capitol is drawn whole everywhere']],
 ['Campaigns',['Rivals change plans, answer your ads, visit your best areas and slip up','Independents who lost a primary choose a running mate and a sign','Governors choose a running mate where the law puts both on one ticket','Two-way primaries use a dark and a light shade of the party color','Nominees switch to party colors and white lettering']],
 ['Signs',['Presidential, Governor and Ticket presets with both names the same size']],
 ['Election Night',['Candidate cards fill up with their share of the vote','A White House ring for President and a Capitol ring for each chamber','White party logos']],
 ['Contingent Election',['The House votes by state when nobody reaches 270, and the Senate picks the Vice President','Win over state delegations, then watch the roll call']],
 ['The Elected Times',['A new front page and masthead','Search, tags and sections','Cleaner grammar and capital letters']],
 ['Redistricting',['New seat counts apply the week the census comes out','Clear All starts with the right number of districts','Reports signed by Democratic, Republican and Independent representatives']],
 ['Look',['The full logo at the top left goes to the title screen and offers to save','Convention roll calls in bold and color','A wide view of Inauguration Day','A new preview picture for shared links']]]],
['1.3.1','December 2026','voters and parties that change over time','party registration that moves, and platforms that shift to compete','a swearing-in for every office, primary results in the archive, and a How-To',[
 ['Voters',['People join, leave and switch parties each month','Every county and state has its own registration','Drives you can fund','Independents shown in grey']],
 ['Parties',['A party that keeps losing somewhere moves to the center there','City, state and national platforms move on their own','An agenda that follows what voters care about','Steer your party, or push an issue']],
 ['Results',['General, Democratic and Republican views for every past race','Hover cards that fit long names','Place names can be turned off']],
 ['Ceremonies',['Take the oath line by line, given by the right official for each office','Choose the book, and swear or affirm','First words that count']],
 ['Art',['New figures at podiums, with hands, flags and a real crowd','Used at rallies, speeches, conventions and in the news']],
 ['Redistricting',['Hover shows the full proposed district: people, enrolled, race, income, poverty, registration and vote']],
 ['How-To',['A guided tour for new players','A short guide to every tab, with search']],
 ['Fixes',['Ad sounds stop when you close them and never overlap','A smaller change log']]]],
['1.3','December 2026','the people, money and moments of politics','deep character and family options, a working state economy, conventions, speeches and Ballot Box News','clearer results, ranked-choice counts and district maps with full reports',[
 ['Characters',['More faces, hair, outfits and body types','65 jobs, a political compass and ideology labels','Traits that can turn against you','Edit any politician']],
 ['Family',['A spouse from the start, who can be your protégé','Children who grow up and run']],
 ['Money',['The Economy Desk shows what moves each number','State debt, bonds, credit rating and reserves','A wealth fund you set up by law']],
 ['Elections',['Ranked-choice counts with a flow diagram','Independent and write-in runs after a lost primary','Term limits, delegate rules and required voting, all changed by law']],
 ['Results',['A soft color for each primary candidate','The Capitol in a ring of electoral votes','Full tables with turnout and spoiled ballots']],
 ['Big Moments',['Running mate news and new signs','Conventions with a roll call','Victory and concession speeches','Leadership votes, member by member']],
 ['News',['Ballot Box News, with quotes, pictures and links']],
 ['Redistricting',['Straighter, more compact maps','Commissions that draw three maps','One bill for all three maps','A report for every plan']],
 ['Fixes',['2023 governor races, turnout and low-funded programs']]]],
['1.2','December 2026','laws and the fights over them','266 policies, vetoes, overrides and court rulings','redistricting at any time, and new race and poll pages',[
 ['Government',['Policies that keep working after they pass','Pop-ups for votes, vetoes, overrides and rulings','A yearly summary']],
 ['Elections',['Web results by Local, State and Federal, with district zoom','Ballot access laws','One ballot for mayor and council']],
 ['Redistricting',['Redraw from any job when your party holds two of three powers']],
 ['People',['News when someone retires, falls ill or resigns','Protégés ask to move up']]]],
['1.1','December 2026','real results and a country that keeps changing','the real 2024 and 2026 results','yearly voter shifts and TV maps for legislatures and city councils',[
 ['Elections',['2024 and 2026 follow the real results, with fictional names','Two ticks on top-two ballots','Party primaries for most mayors']],
 ['Maps',['Compare any two elections, down to the precinct','A Shift Editor','Campaign maps of growing support']]]],
['1.0','December 2026','a full career, from city council to the White House','campaigns, debates, ads, primaries and election nights','Windows, Mac and web versions',[
 ['First Release',['Real states, counties, precincts and districts','Campaigns by hand, by team or on Autopilot','Bills, budgets, redistricting and leadership races']]]]];
const lgIn=v=>{const L=LOG.find(z=>z[0]==v)||LOG[0];return`<p class="lgl">The game has been updated to <b>Version ${L[0]}</b>. This update focuses primarily on ${L[2]}, adding ${L[3]}, and adding more: ${L[4]}.</p>`};
const lgBody=v=>{const L=LOG.find(z=>z[0]==v)||LOG[0];return`<div class="clg">${L[5].map(([t,l])=>`<section><h3>${t}</h3><p>${l.map(s=>`<span>${s}</span>`).join(' ')}</p></section>`).join('')}</div>`};
const lgOne=z=>`<section class="clv"><div class="clh"><b>${z[0]}</b><small>${z[1]}</small></div>${lgIn(z[0])}${lgBody(z[0])}</section>`;
A.vlog=v=>{SET.sv=VERSION;setSave();const c=v||VERSION;open(`<div class="bvw clw"><div class="row sp"><h2>Change Log</h2><div class="row"><div class="seg" role="group" aria-label="Version">${LOG.map(z=>`<button aria-pressed="${z[0]==c}" ${x('vlog',z[0])}>${z[0]}</button>`).join('')}</div>${btn('Close','vlx',[],'q')}</div></div>${lgOne(LOG.find(z=>z[0]==c)||LOG[0])}</div>`,'wide bvd');document.querySelectorAll('.vnew').forEach(e=>e.remove())};
A.vlx=()=>shut();
const vTag=()=>`<span class="vtg"><button class="raw ver" ${x('vlog')} aria-describedby="vpp">Version ${VERSION}${SET.sv!==VERSION?'<i class="vnew">New</i>':''}</button><span class="vpp" id="vpp" role="tooltip">${lgIn(VERSION)}<span class="s">Select the version number to read the change log.</span></span></span>`;
// The same log lives in the menu
NAV.menu[1].push(['log','Change Log']);
VIEW.menu=(o=>()=>sub()=='log'?H1('Change Log')+card('',`<div class="clw">${LOG.map(lgOne).join('')}</div>`):o())(VIEW.menu);
vStart=(o=>function(){return o().replace(/<p class="ver">[^<]*<\/p>/,`<div class="vwr">${vTag()}</div>`)})(vStart);
