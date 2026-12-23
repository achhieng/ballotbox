# 1.7 Block by Block

![Version 1.7: Block by Block](https://raw.githubusercontent.com/achhieng/ballotbox/main/game/art/notes/17-hero.jpg)

The game has been updated to **Version 1.7**. This update focuses primarily on the redistricting tool, adding precincts that split along Census block group lines, straighter maps that follow highways and rivers, and tools that test a map, and adding more: official maps in every report, a seat picker for protégés, editable values and positions, and savings that stay with you.

| **182,000** | **111,000** | **1,500** | **12** |
| :---: | :---: | :---: | :---: |
| precincts, now with 2020 census people | of them can split into smaller parts | neutral maps to compare yours with | issues you can now edit for anyone |

## Highlights

| | |
| --- | --- |
| **Split Precincts** | Cut along block group lines |
| **Follow the Land** | Highways and rivers become borders |
| **Smooth My Map** | Straightens every edge at once |
| **Is It Fair?** | Compare with neutral maps |
| **Official Maps** | Added once a plan is law |
| **Seat Picker** | Incumbent, margin and odds together |
| **Edit Anyone** | Values, money and positions |
| **Your Money** | Savings carry into every race |

## Precincts Now Split

![Precincts Now Split](https://raw.githubusercontent.com/achhieng/ballotbox/main/game/art/notes/17-split.jpg)

A precinct used to be the smallest piece of a map. Now most of them can split along Census block group lines, which follow streets, highways and water. Pick the Split tool and select a precinct, or paint with the new Block Group brush and only the part under it changes hands.

- Dashed lines preview the cut before you make it
- Every part keeps its own people, votes, race and income
- Older maps, saved drafts and laws keep their lines

## Lines That Follow the Land

![Lines That Follow the Land](https://raw.githubusercontent.com/achhieng/ballotbox/main/game/art/notes/17-smooth.jpg)

Smooth My Map takes any map and moves its edges onto straight streets, highways and rivers. It splits only the precincts it needs, keeps the same winners, and evens out the population on the way.

- Highways and rivers can be shown on the map
- A slider sets how strongly borders follow them
- Fix Precincts in Pieces separates precincts that lie in more than one place
- Keep Improving searches on from your own map for up to a minute

## Test a Map Before a Judge Does

![Test a Map Before a Judge Does](https://raw.githubusercontent.com/achhieng/ballotbox/main/game/art/notes/17-analyze.jpg)

The new Analyze tab shows the chance to win each seat, the seats each party can expect and the points a judge would raise. Draw Neutral Maps makes hundreds of maps that never look at votes and shows where yours falls among them.

- A table of every district with race, margin and shape
- Goals for Black, Hispanic or all minority districts
- Partisan maps can be Plausible or have No Limits
- Open and save maps as GeoJSON files

## Official Maps

![Official Maps](https://raw.githubusercontent.com/achhieng/ballotbox/main/game/art/notes/17-official.jpg)

When a plan becomes law, its report gains an appendix of official maps: one for the whole state and one for each district or region, with counties, highways, rivers, towns, a grid and a scale. Every report also has maps colored by partisan lean, before and after.

- Every district is fully closed, along state borders and the coast
- A sheet list with page numbers
- Long tables move to a new page and never run into the text below
- Print or save the whole report as a PDF

## Choose a Seat for a Protégé

![Choose a Seat for a Protégé](https://raw.githubusercontent.com/achhieng/ballotbox/main/game/art/notes/17-seats.jpg)

Every seat your protégé could run for is now in one list. Select one to see who holds it, whether they are running again, the last margin, the margin today, who else is in the race and the odds in both rounds.

- Search, sort and filter by level or open seats
- A map of the seat beside its numbers
- Send them with or without your endorsement

## Edit Values and Positions

![Edit Values and Positions](https://raw.githubusercontent.com/achhieng/ballotbox/main/game/art/notes/17-edit.jpg)

Edit Character has two new tabs. Values changes skills, approval, name recognition, political capital and money. Positions changes where you stand on all twelve issues, for yourself or for anyone else.

- Open it from your picture, then Edit Character
- Works on spouses, children, protégés and rivals

### Added (14)

**Redistricting**

- Block Group brush and Split tool
- Refine and Analyze tabs
- Highway and block group layers
- Colors by income, and race by precinct instead of by county
- Goals for minority representation
- Safe Margin for partisan maps

**Reports**

- Partisan lean maps before and after
- The vote in every precinct under the new lines
- Official maps for each district or region

**People**

- Seat picker with incumbent, margins and odds
- Values and Positions in the character editor
- Held By, margins and See Every Seat when a protégé asks to move up

**Campaigns**

- Choose how much of your savings to put in when you file
- Put more in or take it back under Campaign, Money

### Changed (6)

**Redistricting**

- Precinct populations come from the 2020 census, so districts start close to equal
- Maps with small districts split the largest precincts first
- A smaller hover card while you paint
- Drawing starts faster in large states

**Updates**

- Versions count 1.0, 1.1, 1.2 and so on. 1.3.1 is now 1.4, 1.3.2 is 1.5 and 1.3.3 is 1.6
- Every update has its own page with pictures

### Fixed (7)

**Screens**

- Pages and pop-ups stay where they are when you select something, instead of jumping back to the top

**Money**

- Starting money no longer disappears when you file for a race
- Winners get back all of their own unspent money

**Reports**

- Text and tables no longer overlap at the bottom of a page

**People**

- Name recognition set at the start stays where you put it
- One lost local race no longer makes you famous across the country

**Maps**

- Districts already in several pieces are joined when you smooth a map

Careers from 1.0 and later keep working.

## Installing

The installers are not signed, so your computer will warn you the first time.

- **Windows:** run the `.exe`. If SmartScreen appears, choose **More info**, then **Run anyway**.
- **Mac:** open the `.dmg` and drag the game to Applications. Open it once, then go to System Settings, Privacy & Security, and choose **Open Anyway**.
