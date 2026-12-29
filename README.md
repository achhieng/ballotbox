# The Ballot Box

[![The Ballot Box](art/link-preview.jpg)](https://achhieng.github.io/ballotbox/)

## [▶ Play now in your browser](https://achhieng.github.io/ballotbox/)

**Version 2.2.** A turn-based game of American politics. Start on a city council, or anywhere else, and work toward the White House.

- Real states, counties, precincts, districts and election rules, starting in 2023, with fictional politicians
- 2024 and 2026 end the way they really did, then every county keeps moving with policy, government and the mood of the country
- Compare any two elections on the map, down to the precinct
- Precinct-level election nights where every race moves from too early, to too close, to called
- TV coverage with a live ticker, a national exit poll, and a full-screen projection for every President, Senate, Governor and key House race
- Characters with families, traits and reputations, drawn in detail, with 58 portrait backgrounds, and yours to edit
- A working economy, with ten income groups, 36 taxes, income tax brackets, tariffs, a Federal Reserve, debt, reserves and a screen that shows what drives every number
- Voters who join, leave and switch parties, and parties that move to win them back
- A swearing-in for every office, conventions with roll calls, and speeches at the podium
- The Elected Times, a newspaper about your bills, races and rivals, with search, tags and long stories about upsets, landslides and long droughts
- 57 I Voted sticker designs for every state
- Rivals who read the race, change plans, answer your ads and make mistakes
- Polls, trends and projected county maps for every state's presidential primary
- An archive of every primary and general election, with large maps and map modes
- A House vote for President, state by state, when nobody reaches 270
- A campaign you can run by hand, share with your team, or leave on Autopilot, with 59 things that can happen on the trail
- A campaign map for helping other people: plan a week of stops and travel with the candidates you back
- 499 policies for city, state and federal government, with 748 settings for years, fines, rates and limits. Build bills in sections, change or repeal any law, and take them through committees, filibusters, live roll calls, vetoes and the courts
- Committees and caucuses you can join and lead, and executive orders for mayors, governors and presidents
- A redistricting tool that splits precincts along Census block group lines, follows highways and rivers, tests a map against hundreds of neutral ones, and prints official maps. Named drafts, Senate seats built from any House map, and one bill for every chamber
- Redraw the U.S. House, State House, State Senate or city council whenever your party has the votes, starting with the next election
- Track records: years of good governing win independents and some voters from the other party
- The U.S. House maps redrawn in 2025 and 2026, on the dates they changed, with the backlash that followed
- A treasury with exact amounts, a yearly plan that pays down debt by itself, and charts that look ahead 20 years
- A political compass with 48 schools of thought that you can drag yourself across
- An ad workshop with 126 designs and scripts for 29 places, in your campaign’s colors, logo and lettering and with your own record in the words, and a design studio where every part can be moved, restyled or replaced
- Independents who choose a caucus, earn committee seats and gavels, and can win a party's backing for re-election
- A page for every chamber election, shift maps, and results by county, district or precinct
- Yearly budgets built from 196 programs you can fund, cap or cut, run by 51 departments with people you appoint
- Taxes and charges with the usual level for every state, laws that cap them, and a Rates Notice that shows what an average household pays from July to June
- A sovereign wealth fund you steer with live sliders, or aim at a return and leave to the managers, with money at work in local business, roads and homes
- 35 kinds of major project, from highways and rail to hospitals, universities, technology parks and business parks: place them on the map, share the cost, and win the vote
- The flag, seal and coat of arms of every state, and a seal and logo made for every city
- A page for every county, and an electorate split by race, age, gender and education as well as party
- Real runoffs in the places that hold them, with a second campaign and a second election night
- Multi-member districts, the single transferable vote, mixed-member proportional and additional member systems, with thresholds, regions and full results
- Election maps for every result in the archive, ready to download as SVG or PNG
- Nations of your own, cut from the real map or painted county by county with a brush, with their own states, parties, parliament, flag and voting systems. The whole game is inside: State Houses, State Senates, councils and mayors, up to twenty years of history, primaries in June and one Election Day in November, campaigns, budgets, bills, polls, redistricting, archives and TV coverage
- Nine voting systems, chosen chamber by chamber, with first preferences and two-candidate counts that move all night
- Empty seats, special elections, leadership races you can lobby, running mates and conventions, in the main game and in your own nations
- Swing beside every vote share, a wall of every seat in a chamber, full-frame graphics you can choose from, key race alerts and exit polls, in the main game and in your own nations
- Primaries on television in nations of your own, a swing dial that starts even, a camera that flies to each seat after a call, and election charts down to the precinct
- Chambers in three dimensions on election night, with a story at the end: the previous chamber, the members who lose, and the new house taking its seats
- Every mayor in the state on one map, local elections filed together, and a chart of who held each chamber since the first election
- Parliaments with a prime minister in one house and a Senate leader in the other, elected Speakers, whips, votes of confidence and leadership contests after a defeat
- Voters who judge a government by its record and its years in power, and split their tickets for governors, mayors and state chambers
- An almanac with a page for every person, party, law, election, district and ward
- Scenarios and games you can save to a .ballotbox file and open in the browser or on the desktop
- A How-To with a guided tour for new players

[Read what each update changed](CHANGELOG.md)

## Screenshots

| | |
| --- | --- |
| ![A full-screen projection](art/steam/screenshots/09_full_screen_projection.jpg)<br>A full-screen projection | ![Election night on TV](art/steam/screenshots/01_election_night_tv.jpg)<br>Election night on TV |
| ![The campaign map](art/steam/screenshots/02_campaign_map.jpg)<br>The campaign map | ![The ad workshop](art/steam/screenshots/10_ad_workshop.jpg)<br>The ad workshop |
| ![The design studio](art/steam/screenshots/11_design_studio.jpg)<br>The design studio | ![Your portrait and its background](art/steam/screenshots/12_portrait_backgrounds.jpg)<br>Your portrait and its background |
| ![Redistricting](art/steam/screenshots/06_redistricting.jpg)<br>Redistricting | ![The political compass](art/steam/screenshots/13_political_compass.jpg)<br>The political compass |
| ![Results on the web page](art/steam/screenshots/03_results_web.jpg)<br>Results on the web page | ![The Elected Times](art/steam/screenshots/04_the_elected_times.jpg)<br>The Elected Times |

## Play

**Windows and Mac:** download the installer from [Releases](../../releases).

The installers are not signed, so your computer will warn you the first time.

- Windows: choose **More info**, then **Run anyway**.
- Mac: open the app once, then go to System Settings, Privacy & Security, and choose **Open Anyway**.

**In a browser:** open [achhieng.github.io/ballotbox](https://achhieng.github.io/ballotbox/). Nothing to install, and your career saves in that browser.

## Build it yourself

    npm install
    npm start        # play in a desktop window
    npx serve game   # play in a browser at the address it prints
    npm run win      # Windows installer in dist/, run on Windows
    npm run mac      # Mac disk image in dist/, run on a Mac

Or open the **Actions** tab, choose **Build installers** and press **Run workflow**. It builds both on GitHub. To make a new release, change the version in `package.json` and push a tag such as `v2.0.0`.

To remove the security warnings, buy a Windows code-signing certificate and an Apple Developer membership, then add the credentials that electron-builder asks for.

## How the code is laid out

The game is plain JavaScript with no build step. `game/index.html` loads the scripts in order, and later files extend earlier ones.

| Files in `game/js` | What they do |
| --- | --- |
| `data`, `content`, `policy` | Offices, bills, budgets, stories, debate questions |
| `real`, `geo`, `sld`, `units`, `districts`, `map`, `wardlean` | Real-world places, results and borders |
| `hist` | Real results for 2024 to 2026 |
| `history` | Follows the real elections, then moves every county each year. Also top-two ticks and the optional census rule for new maps |
| `engine`, `world`, `plus`, `core2` | The simulation: voters, opponents, counting, filing, delegates, conventions |
| `sim32`, `rivals32` | Independent runs and tickets, the House vote when nobody reaches 270, rival campaign plans, and census seat counts |
| `sign32`, `art32`, `oath32`, `cont32`, `home32` | Ticket signs, the White House and Capitol, party logos, seat rings, Inauguration Day, the House vote screen, and the way to the title screen |
| `times32` | The Elected Times: front page, search, tags and the copy desk |
| `next33`, `ward33` | New maps that wait for the next election, seats that end or open, ward names and ward reports |
| `spoll33`, `stp33` | State polls in presidential primaries and the page for each state |
| `big33` | Large maps, primary maps in the archive and their map modes |
| `rules` | Voter loyalty and approval, small parties and where they run, options, who runs again |
| `laws`, `people` | Policies, laws in force, vetoes and overrides, courts, signature rules, who controls new maps. Retirements, resignations and protégé requests |
| `team`, `support` | The campaign team, Autopilot, ad templates, and who leads where |
| `vote`, `field`, `stops`, `debate`, `ads`, `local`, `draw` | State election rules, endorsements, itineraries, debates, ads, wards, district drawing |
| `camp`, `trail`, `panel`, `pips` | The campaign screen and map |
| `signs`, `signlab` | Campaign signs and the sign editor |
| `studio`, `adlook` | The ad studio and its template gallery |
| `night`, `nights`, `prim`, `tv` | Ballots, election nights, primaries, TV coverage |
| `bills`, `desk`, `race` | Bill and court pop-ups, the policy catalog, news pop-ups, race and poll pages |
| `faces`, `kin13`, `make13` | Faces, hair, outfits and hats. Names, jobs, traits, ideologies and families. The character editor |
| `econ`, `eco13` | The economy model, and the Economy Desk and Treasury screens |
| `rule13`, `rul13` | Delegate rules, term limits, required voting, turnout, independent and write-in runs |
| `red13` | Commissions, combined map bills, district names in words and map reports |
| `ring13`, `arch13` | The Capitol ring, primary colors, ranked-choice diagrams, results tables and archive pages |
| `show13` | Running mates, conventions, speeches and leadership votes |
| `figs`, `oath` | Speakers, podiums, flags and crowds. Swearing-in ceremonies |
| `adapt`, `parties` | Party registration, platforms and the agenda, and their screens |
| `arch31` | General and primary views in the results archive |
| `hov31` | Place names on or off, and the redistricting hover card |
| `how` | The How-To, the guided tour and word meanings |
| `bbn` | News stories |
| `cut17`, `bg17`, `red17` | Splitting precincts along block group lines, and the Refine, Analyze and map file tools of the redistricting desk |
| `rep17` | Partisan lean maps, official maps and page layout in the boundary reports |
| `char17`, `prot17` | Your own money in campaigns, the Values and Positions editor, and the seat picker for protégés |
| `com18`, `leg18`, `cau18`, `book18` | Committees, bills with several sections, votes and filibusters, caucuses, the bill builder, the Law Book and the archive |
| `tax18`, `pol18`, `exo18` | Income groups, the tax code, the Federal Reserve and other measures, new policies, and executive orders |
| `elx18`, `face18`, `gen18`, `opt18` | Ranked-choice and multi-member rules, the redistricting commission, more face options, protégés and turnout, and options with fixes for older saves |
| `mid26`, `maps26` | The House maps redrawn in 2024, 2025 and 2026, and the swings that follow |
| `trk18` | Track records, personal brands and how long protégés stay in a seat |
| `tre18` | The treasury, the yearly plan, and the economy drawn as circles |
| `cham18`, `ord18` | The chambers side by side, and city ordinances |
| `mk18` | The four steps of creating a candidate, and the political compass |
| `chief18`, `lead18`, `prim18` | The chief of staff report, leadership stories, and primary nights |
| `fix18`, `help18`, `focus22` | Campaign areas, slates, helping other candidates, and how a week is split between the race, allies and the office |
| `mm18`, `chel22` | Districts that elect several members, and a page for every chamber election |
| `res18`, `hov23`, `hov24`, `tag23`, `case18` | Result boxes, hover cards, party tags, winner marks and capitals in labels |
| `lay23`, `cmp22`, `shf24` | Results by county, district or precinct, votes by year, and shift maps |
| `poll18`, `xp23`, `xp24` | Exit polls |
| `cnt23`, `nt23` | How votes arrive and when races are called, and a state's primaries on one board |
| `tv24`, `say24` | The TV ticker, winner strips, full-screen projections, and what the panel talks about |
| `cut23`, `ln23` | Districts that hold together, and the line tool that cuts precincts |
| `names22`, `nam24` | Names of campaigns, PACs, pollsters, wards and districts |
| `org22`, `cmt25` | Leaders, chairs, committees and the budget each January, and the committee page |
| `rev22` | Revenue that follows the economy |
| `idl24`, `cmp24` | The 48 ideologies and the political compass |
| `idp25` | Independents: caucuses, committees and party backing |
| `art24` | Election stories |
| `ads18`, `out22`, `adw25`, `aws25` | Ad scenes, sounds and scripts, where ads run, and the ad workshop |
| `dz25`, `dzt25`, `dzs25` | The design studio, its ready-made designs and its editor |
| `trv25` | The week on the road, stop by stop, on the campaign map |
| `bkd26` | Portrait backgrounds |
| `fix27`, `red28` | Stepping through what is wrong with a map, Senate seats from House districts, drafts and submissions with several maps |
| `tv27`, `pri27`, `snd27`, `web27` | Full-screen calls in rounds, primary night screens, campaign sounds, and the margin needle on the results page |
| `help28`, `evt28` | Traveling with the candidates you help, and events that follow from what you do |
| `art28`, `stk28` | Long election stories, and I Voted stickers |
| `r25` | Small fixes |
| `fix29`, `past29`, `move29`, `cen29`, `last29` | Primary results, elections from 2018 to 2022, members who change seats after new lines, new House maps after each census, and maps for other states |
| `gov29`, `prg29`, `proj29`, `pol29` | Departments and appointments, programs in the budget, major projects with the route map, and new policies |
| `elec29`, `rof29`, `sys29` | The electorate and county pages, runoffs, and voting systems that share out seats |
| `svg29`, `svgx29`, `ads29` | Outlines, election maps to download, and ads built from a campaign’s own look and record |
| `dem30`, `seal30`, `rate30`, `fund30`, `snd30` | Ideology lines and demographics for every ward, flags and city seals, rates and the Rates Notice, the wealth fund and flow-on effects, candidate colors and sounds |
| `sel31`, `apr32` | Draw by Selection, and the approval bars |
| `ballot31`, `ballot32` | Ballot papers for every voting system |
| `mapfont31`, `sheet31`, `sheetui31`, `sheet32`, `mapst32` | Election charts to save, their lettering, and the Map Studio |
| `scn1`, `scn2`, `scn3`, `scn4`, `scn5` | Nations of your own: land and districts, the simulation, the maker, the screens, and saved files |
| `flag31`, `flag32` | The Flag Studio |
| `cnt32`, `coal32`, `night32`, `page32` | Ranked counts round by round, coalition talks, election nights and pages for nations of your own |
| `elec33`, `r34` | Results for every voting system on TV, in the ticker and on the web, party lists, blocs and chamber names |
| `map35`, `play35` | Map lines, place names and district names, and the campaign, archive and redistricting desk in nations of your own |
| `world36` | State chambers, councils and mayors, years of history, primaries, the career engine inside a nation, ranked districts on election night, and leaving without saving |
| `alm37`, `page37`, `same37` | The almanac, campaign maps, registration, platforms, voter shifts and map pages inside a nation, laid out like the main game, and passing a career on |
| `cen37`, `law37` | Population that grows and moves, the census and new seat numbers, and laws that change a nation’s voting system |
| `cut37` | Split, Line Cut and city wards in the redistricting desk of a nation |
| `fix37`, `night37` | One calendar for a nation and its campaign, maps that load again after an error, state letters on maps, and election and primary nights in the main layout |
| `snd38` | Music, bells and studio sounds on election and primary nights in your own nations |
| `map38` | Close-ups on election charts: finding crowded places, naming them, free spots on the page and the lines that point back to the map |
| `siz38` | How many seats each chamber has: numbers and voting systems for single states, councils that change size, list seats by state |
| `alm38` | Names of general and state elections, results by state, and party lists as tables |
| `mix39` | How a district is won under mixed voting, how many names people rank, and tactical voting |
| `pair39` | Upper house districts made by joining lower house districts, with names by part of the state |
| `cty39` | The county lines editor: precincts that move from one county to another |
| `side39` | The first government of the New England scenario |
| `pads39` | Posters, corflutes, billboards and yard signs for a parliament, and their page |
| `eng39` | Engraved art drawn from rules: eagle, leaves, ships, knots, ropes, scrolls, pictures and cut letters |
| `flag39` | Flag and Seal Studio: the new symbols, Surprise Me, palettes, ready-made designs and city seals |
| `how39` | Guide pages for all of this |
| `desk40` | Redistricting: rename in the panel, lock all, Clear All, safe seat changes |
| `vote40` | Party colors for every name in a nation of your own |
| `sys40` | The electoral system of each chamber, line by line |
| `race40` | Votes inside a legislature: lobbying, ballots and the results page |
| `run40` | Races and leadership in a parliament, ministers from the benches |
| `how40` | Guide pages for round 40 |
| `cal41` | Council business on the right dates |
| `leg41` | Scenario maker: a legislature for every state, Move Map, the table of states |
| `night41` | Scenario nights: cards under the pointer, two-candidate counts, primary colors |
| `ro41` | Two rounds on two nights |
| `sum41` | One-page summaries of primaries and elections in a scenario |
| `pan41` | Map Studio: Move View |
| `desk41` | Scenario redistricting with every option of the main desk |
| `how41` | Guide pages for round 41 |
| `hov42` | Demographic cards on every scenario map |
| `vac42` | Vacancies, retirements, special elections and filing reminders in a scenario |
| `view42` | Map View, Color By and the results breakdown on scenario nights |
| `news42` | Scenario newspaper: stories with result cards, tables and maps |
| `off42` | Running mates, conventions, vice presidents, independents and judges in a scenario |
| `tidy42` | Precincts in one piece: parts cut off inside others join the precinct around them |
| `cos42` | The chief of staff in a scenario: reports after primaries and elections |
| `find42` | Search box for seats and candidates, map limits and the button that recenters |
| `tc42` | First preferences and two-candidate counts, live, on every map and in every table |
| `dst42` | A page in the Almanac for every district and ward |
| `chart42` | Holds and gains, held and won seats, and seat numbers of one size |
| `recog42` | Name recognition and what it does to every action |
| `brush42` | The brush that paints counties in the Scenario Maker, with undo, fill and state colors |
| `how42` | Guide pages for round 42 |
| `swg43` | Swing for candidates, parties and the last two, in both games |
| `cal43` | Closing times, early votes and the state election day |
| `par43`, `sit43` | Speakers, whips, party leaders, votes of confidence and the first sitting of a parliament |
| `con43` | Leadership contests |
| `vot43` | How voters weigh a record, years in power and moderate candidates |
| `cov43` | The election ticker for any number of parties |
| `frm43` | Full-frame graphics and the seat wall |
| `key43` | Key race alerts, their sound and the full-screen settings in your own nation |
| `xpl43` | Exit polls in your own nation |
| `res43` | Elected members chart and the facts about who lives in a district |
| `nam43` | U.S. House seats by state and number |
| `fix43` | SVG files that open everywhere, and small repairs |
| `how43` | Guide pages for round 43 |
| `make44` | One page for creating a politician, in the main game and in your own nations |
| `map44` | Map charts by precinct, county, state or district, two-party preferred styles and the round chart |
| `apl44` | Appalachia with eight states, and flags and seals for Appalachia and the Midwest Republic |
| `zoom44` | The camera flight to a seat after a full-screen call, with its music |
| `rdm44` | Margins of redrawn seats, and swing counted from them |
| `mark44` | Marks for elected, defeated and in doubt, the swing dial and the Candidates board |
| `ptv44` | Television coverage of primary nights in your own nation |
| `fix44` | Repairs for ads and the campaign page |
| `how44` | Guide pages for rounds 44 and 45 |
| `place45` | The suburb, city and county of every precinct, and the names of precincts, wards, districts and electorates made from them |
| `call45` | When a race may be called |
| `night45` | County, ward and precinct results on election television, and a full screen for every majority |
| `scn45` | The same in your own nation, with the count bar on every panel |
| `note45` | Notices for stories, primaries and other states' results in your own nation |
| `layer45` | The background map, lines and names, and the dot map in the redistricting tools |
| `pref45` | First preferences and the two-candidate count together in the stories, tables and boxes of the main game |
| `adv45` | Limits on ads for each race, ad pictures that are drawn once, and removing ads |
| `cty45` | Calls for mayors on the county that votes, with the flight there and back, and the same for governors in your own nation |
| `geo46` | Exact map projection, so district lines and state borders line up |
| `news46` | Stories that keep their place while you read |
| `house46` | The chamber in three dimensions on election television, with its cameras |
| `close46` | The full screen and countdown when polls close |
| `hall46` | City Hall and the governor’s mansion on the ticker |
| `mmp46` | The ticker for mixed-member voting, and party names that fit |
| `ally46` | Add All and automatic help for allies |
| `lead46` | Leaders’ contests in the key race choices |
| `hist46` | Chamber History: who held each chamber, election by election |
| `mus46` | The music of election night: six songs and the list to choose from |
| `mayr46` | Your own nation: every mayor in a state as one list, with maps, calls and pages |
| `omap46` | Election Maps for mayors and governors, and ward or district borders over precincts |
| `mayb46` | Main game: every mayor in the state, on the night, in the archive and under Races |
| `loc46` | Local Elections: mayor and council on one page, and the story in the paper |
| `how46` | Guide pages for round 46 |
| `cty47` | County lines you have changed, on the campaign map and in Major Projects |
| `rnd47` | Where independents stand, one turnout for elections on the same day, and protégés who run at once |
| `myr47` | Mayoral Races: every mayor on the ballot, with a map and a page for each race |
| `one47` | One Race by precinct, with first preferences and the last two candidates taking turns |
| `chh47` | Historic Composition: government and opposition for every election of a parliament |
| `ldr47` | Leaders of parties in each house and each state, and who may lead a government |
| `cst47` | The story of the chamber: previous, going out, coming in, new, and votes against seats |
| `how47` | Guide pages for round 47 |
| `lib/three.min.js` | three.js r128 (MIT license beside it), which draws the chamber |
| `snd/` | Five of the six election night songs, two files each: the beginning, then the rest. The first song is made by the game itself. These five were written for this game and are played on the public domain instruments of the VSCO 2 Community Edition (CC0) |
| `log18` | What each update brought |
| `nightmap` | Web results menu, district zoom and locator map. Loads last and starts the game |
| `moves` | Compare Elections, Voter Shifts and the Shift Editor |
| `opts` | Options, party logos, the start screen and the version number |
| `make`, `hub`, `civic`, `gov2`, `slate`, `wiki`, `dist`, `stage`, `cmap`, `gfx`, `audio`, `portraits`, `ui`, `app` | The other screens, maps, charts and sound |

`art` holds the link preview, Steam store images and wallpapers. `game/pre` holds precincts, `game/bg` holds the block group lines inside them, and `game/st` holds county and local borders, one file per state. `game/rd` holds highways and neighboring land in twelve files.

## Credits and data

- **State flags, seals and coats of arms:** public domain images from Wikimedia Commons, and [hayleox/flags](https://github.com/hayleox/flags). They identify each state in the game and do not mean that any government endorses it. Many states restrict how their seal may be used.
- **Banknote engravings:** the election night ticker uses the portraits of George Washington and Abraham Lincoln from the $1 and $5 notes, from public domain scans on Wikimedia Commons.
- **U.S. House maps of 2024 and 2026:** Census Bureau boundaries for the 119th and 120th Congress, matched to precincts, so an edge can sit a precinct away from the legal line. Dates and outcomes come from state legislatures, courts and news reports.
- **Precinct maps:** based on *Better Election Maps* by Juanma, a mod for The Political Process. That mod has no license, so check with its author before you reuse or sell those shapes.
- **County, congressional and state legislative borders:** US Census Bureau (public domain), partly through us-atlas.
- **Block groups:** borders, 2020 population, race and income from the US Census Bureau (public domain). Votes inside a split precinct are estimates.
- **Towns, townships and cities:** boundaries from the US Census Bureau and names from the Geographic Names Information System of the US Geological Survey (public domain).
- **Neighborhoods:** which neighborhood a precinct is in comes from the Zillow Neighborhood Boundaries of 2008 ([CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/)) and from city open data collected by Click That Hood. The lists of neighborhood names in `game/pre` and `game/st` are shared under the same license.
- **Street map in the redistricting tools:** [OpenFreeMap](https://openfreemap.org), [© OpenMapTiles](https://www.openmaptiles.org/), data from [OpenStreetMap](https://www.openstreetmap.org/copyright) (ODbL), loaded live while you look at it and drawn in the game's own style. Satellite pictures and terrain come live from [USGS The National Map](https://www.usgs.gov/programs/national-geospatial-program/national-map) (public domain). Choose None under Layers and nothing is loaded.
- **Highways and neighboring land:** Natural Earth (public domain).
- **State taxes and wages in 2023:** income and sales tax rates from the Tax Foundation, minimum wages from the U.S. Department of Labor and state agencies. Business and fuel taxes are rounded.
- **Violent crime by state in 2022:** the FBI’s Crime in the Nation. County figures are estimates from density and poverty.
- **Party registration:** Ballotpedia, June 2025.
- **County results:** certified presidential results, compiled by Tony McGovern and contributors, 2016 to 2024.
- **Real results for 2024 to 2026:** Wikipedia, CC BY-SA 4.0. Names of real candidates are not used.
- **House lean:** FiveThirtyEight, 2022.
- **Towns, suburbs and neighborhoods:** [GeoNames](https://www.geonames.org), CC BY 4.0. Rivers and lakes: Natural Earth (public domain).
- **Fonts:** Fontsource. SIL Open Font License 1.1, except Roboto Slab and Permanent Marker (Apache 2.0). See `game/fonts/LICENSES.txt`.
- **State laws in January 2023, veto rules, term limits and delegate rules:** compiled from public summaries, including the National Conference of State Legislatures and Ballotpedia. Simplified.

Every politician, justice, poll and budget figure is fictional. Party emblems and sign designs were drawn for this game and are not the marks of any real party or campaign.
