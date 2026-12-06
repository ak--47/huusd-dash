// Earlier HUUSD decisions on buildings and budgets, as reported in local news and district records.
// Each entry links to the report it comes from.

export const HISTORY = [
  {
    when: "June 2016",
    what: "Six towns vote to form HUUSD",
    detail: "The Act 46 merger takes effect July 1, 2017. The Articles of Agreement barred closing a school without the town's consent for the first four years.",
    source: "Articles of Agreement",
    url: "https://drive.google.com/file/d/1kLO__EbjGspdLndF3-_DeDhrJwZarjpG/view",
  },
  {
    when: "March 2020",
    what: "A budget that merged middle school students at Crossett Brook fails",
    detail: "The FY21 budget, which included $315,000 for temporary classrooms at Crossett Brook, failed 3,048 to 2,254. A version without the merger passed in June 2020.",
    source: "Valley Reporter via Waterbury Roundabout",
    url: "https://waterburyroundabout.org/education/oyx4q5mvz53xwx9sma55d5rtg14myq",
  },
  {
    when: "November 2021",
    what: "A $59.5 million bond for Harwood and a Crossett Brook wing fails",
    detail: "Voters rejected it 2,599 to 975. The wing would have let the middle schools merge at Crossett Brook.",
    source: "Waterbury Roundabout",
    url: "https://waterburyroundabout.org/education/tdftzfys9ncqdk5c0bksdifclhbjkk",
  },
  {
    when: "June 2023",
    what: "The board drops the middle school merger from bond planning",
    detail: "The vote to keep 7th and 8th graders at both Harwood and Crossett Brook passed unanimously, with four members absent. The merger under discussion, like those in 2020 and 2021, would have combined them at Crossett Brook; Path B would combine them at Harwood.",
    source: "Valley Reporter",
    url: "https://valleyreporter.com/index.php/news/local-news/18022-no-middle-school-merger-in-bond-talks",
  },
  {
    when: "March 2025",
    what: "A planning consultant presents building options",
    detail: "TruexCullins drew up several district layouts, and their costs were modeled over 30 years; each required building additions. In a November 2025 update it wrote that the options' savings, including the status quo with a bond, were \"tightly grouped\" because \"the existing schools are currently close to capacity and each option require additions,\" so \"there was not significant savings compared to the status quo.\" Path B, as presented in October 2026, includes no building additions.",
    source: "TruexCullins update, November 20, 2025",
    url: "https://drive.google.com/file/d/1GfZsknL0ChNGqI3oatn58oSRFoCnn9Do/view",
  },
  {
    when: "June 18, 2026",
    what: "Vermont enacts Acts 169 and 170",
    detail: "Act 169 lowers the excess spending threshold each year from FY28 to FY32. Act 170 sets up district merger study committees and a possible new state funding formula from 2029.",
    source: "Act 169 of 2026",
    url: "https://legislature.vermont.gov/Documents/2026/Docs/ACTS/ACT169/ACT169%20As%20Enacted.pdf",
  },
  {
    when: "September 2026",
    what: "The district studies one central valley school",
    detail: "A request for proposals asks for a feasibility study of combining Fayston, Moretown, Waitsfield, and Warren into one Pre-K to 6 school at 193 Home Farm Way, Waitsfield. Proposals are due October 30, 2026.",
    source: "HUUSD feasibility study RFP",
    url: "https://docs.google.com/document/d/1FYPSMr9oWSv-nol1rTo5CtaPnTgG7Tua/edit",
  },
  {
    when: "October 14 and 28, 2026",
    what: "The FY28 budget presentations: Path A or Path B",
    detail: "The administration presents program cuts or closing two valley schools and merging the middle schools.",
    source: "October 28 presentation",
    url: "https://docs.google.com/presentation/d/1VJZfSHPb14bRDszD6VOgEPk5_JnaCY52p4DesVwItTk/edit",
  },
  {
    when: "October 28, 2026",
    what: "A straw poll to keep developing Path B",
    detail: "By a show of hands, not a formal vote, the board agreed to keep working on Path B. No schools were chosen. A board member asked to see a version that keeps valley 5th and 6th graders in temporary classrooms in the valley, and the administration said it would bring one.",
    source: "Board meeting recording",
    url: "https://www.youtube.com/watch?v=nIYZIJAZqPk",
  },
];

export const VOTES = {
  rows: [
    { label: "FY21, March 2020", yes: 2254, no: 3048, pass: false },
    { label: "FY21, second vote 2020", yes: 1213, no: 728, pass: true },
    { label: "FY22", yes: 1808, no: 1180, pass: true },
    { label: "FY23", yes: 1573, no: 1065, pass: true },
    { label: "FY24", yes: 1192, no: 599, pass: true },
    { label: "FY25, March 2024", yes: 1439, no: 2640, pass: false },
    { label: "FY25, April 2024", yes: 1565, no: 1731, pass: false },
    { label: "FY25, May 2024", yes: 2429, no: 1567, pass: true },
    { label: "FY26", yes: 2119, no: 871, pass: true },
    { label: "FY27, March 2026", yes: 2104, no: 1343, pass: true },
  ],
  note: "From the district's voting record and local news reports.",
};

// Changes to this site, newest first.
export const UPDATES = [
  { date: "2026-12-06", text: "Checked S.220, the bill a December 3 speaker cited for a good-cause exemption from the penalty: it passed the Senate but not the House and is not law. Act 169, passed instead, has no good-cause exemption. The long-term picture and the Meetings page now say so." },
  { date: "2026-12-05", text: "Rewrote The long-term picture as five ways the next five years could go, chosen by this site from the whole record: two valley schools with grades 5-6 at Crossett Brook; two valley schools, then Brookside moves and grades 5-6 come back; three valley schools (one closure); one closure now and a second a year later; and no closure on January 6. A side-by-side table compares them on where children go, how many students change schools, the budget against the limit in FY28 and FY29, positions cut, nurses, bonds, and further closure votes, and a second table shows what each means for a child in each town. Each outcome has a year-by-year timeline, the case for and against it, what could change it, and the dates that decide between them. It replaces the five paths posted December 4." },
  { date: "2026-12-05", text: "Added the December 3 closure hearing in Fayston: 30 public comments, divided between closing one school or none and closing two at once so children move only once. The administration repeated the December 2 figures; one closure is now given as $16,597.59 per pupil, using the newer pupil count. Figures said aloud for FY29 ($2.3 million penalty with one closure, $294.46 per pupil under with two) differ from the December 1 slides, which the site keeps until newer slides are available. The Building Use & Visioning Committee meets December 7 at 4:30 PM on Zoom to continue the long-term planning discussion." },
  { date: "2026-12-04", text: "New page, The long-term picture: five paths board members and residents have described for the next 5 to 10 years (three valley schools; one closure now and another a year later; two valley schools with 6th grade at Harwood; two expanded valley schools; one new valley school), each with its steps, the schools at the end, who changes schools and how often, what has to happen (closure votes, bonds, state law), and the case for and against it from the record. None is a district plan." },
  { date: "2026-12-04", text: "Added the December 2 board meeting. With the state's newer numbers (2,610.11 weighted pupils, up from 2,604.45; an FY28 threshold of $16,746, up from $16,562), the cut needed to reach next year's limit is now $1,242,230 (was $1,816,235), or $1,745,981 counting older bond payments (was $2,318,894); the district put the no-closure penalty at about $1.2 million. One closure is $148.41 per pupil under the limit and two closures $746.39 under; budgets, savings, and the FY29 projections did not change. Every option's margin over the target grew by $574,005. The superintendent recommended that if only one school closes, all three valley schools stay K-6; keeping every valley 5th and 6th grader in one valley school would cut 17.5 positions instead of 21. The timeline adds the December 7 committee meeting, the December 21 Moretown select board meeting, the March 15 layoff-notice deadline, and what happens if no budget passes by June 30." },
  { date: "2026-12-02", text: "Added the December 1 closure hearing in Moretown, and the district's updated figures from it. Savings: two closures and the middle-school merger now save $3,694,236 and 31 positions (was $3,929,469 and 32.5); one closure with grades 5-6 kept in the valley, $2,213,440 and 21 positions (was $2,304,281), and the district now prices the merger with grades 5-6 kept in the valley on its own ($1,225,282). The target is now $1,816,235, the cut that brings next year's budget to the state limit by the December 1 figures (new student weights, the lower health insurance rate, and older bond payments left out of the test, as the district now counts them); it was $3,339,273. A stricter $2,318,894 target, counting those bond payments, replaces the old lower target as the alternative, and the health insurance checkbox is gone because every figure now includes it. Build a plan and Options show the district's FY29 projections: one closure would need about $2.84 million more in cuts, two closures stay under the limit. Nearly every option now meets the FY28 target, so read the FY29 line with it." },
  { date: "2026-11-19", text: "The model now uses the district's November 18 recount for Waitsfield + Warren and Moretown + Warren with grades 5-6 at Crossett Brook: this year's students moved up a grade for fall 2027 and placed by home address (Waitsfield 180, Warren 117, Brookside 380; Moretown 195, Warren 147, Brookside 335). Waitsfield + Warren is now within every wastewater limit; read as the permits are written, Moretown + Warren puts Moretown over once staff are counted (our estimate). Both Waitsfield (180) and Moretown (195) remain over the consultant's classroom capacity (174 and 165). The other ten versions keep the October 28 tables. Your child's path now shows Waitsfield + Warren first. The What we checked page and Start here's summaries of it were removed, since the board has made its choice; old links open Sources and method. The health insurance box stays off by default; the Budget page explains why." },
  { date: "2026-11-19", text: "Corrected the November 18 vote counts: Cindy Senning and Robert Dabrowski voted Yes on both motions; their answers are not clear on the recording. Moretown was advanced 11 to 2 and Fayston 13 to 0, unanimous (first published as 9 to 2 and 11 to 0, with two members not heard)." },
  { date: "2026-11-19", text: "Added the November 18 board meeting. The board voted by roll call to send Moretown (11 yes, 2 no) and Fayston (13 yes, unanimous) to closure hearings, so Waitsfield and Warren are the valley schools proposed to stay open; the hearings are December 1 (Moretown), December 3 (Fayston), and December 14 (Brookside), and the closure votes January 6. The decision page (now The board's decision) opens with each member's vote, weighted by town, and where each member stood; Meetings, Start here, the timeline, and What we checked are updated. New district figures: fall 2027 headcounts and classrooms by home address for both finalist pairs, Moretown's kitchen at $134,033, and about 24 positions for one closure (was 21). The board vote simulator notes the attorney's rule for advancing a school: a majority of the weighted votes cast. No savings figures changed." },
  { date: "2026-11-17", text: "New page, Meetings: every public board meeting and community forum since October 28 in one place, newest first, with a short summary, quotes in people's own words, and a link to each recording. Sources and method explains how the quotes are made: the district's public recordings, transcribed offline and checked word for word." },
  { date: "2026-11-17", text: "Added the November 16 Warren community forum. The Nov. 4 decision page has a new section with what the board members said: November 18 is a vote to advance closures to public hearings, not to close; the chair said the board's scores were weighed in and the outcome is open; valley 5th and 6th graders would ride the Harwood buses on to Crossett Brook and could return to the valley later if the remaining schools expand; and a Fayston member's suggestion that a closed Waitsfield school become a community center. What we checked adds the bus contract's terms as a board member described them (routes can be added, not removed; about $87,000 a year per added bus), residents' points about Waitsfield's village businesses, and that a failed closure vote would mean going back to Path A. No numbers on the site changed: the chair's split of the savings ($2.2 million and $1.7 million) differs from the district's ($2.1 million and $1.8 million), but the total is the same." },
  { date: "2026-11-14", text: "Added the November 12 Waterbury-Duxbury community forum. The Nov. 4 decision page has a new section with what the board members and staff said: two valley closures plus the middle-school merger (about $3.9 million, the same figures this site already uses), why they see one closure as not enough, and later moving Brookside to Crossett Brook. What we checked adds that next year's bus contract is signed but new routes have not been worked out, that a board member said Moretown carries flood insurance, and that whether Waitsfield's sewer grant is at risk is still unanswered. No numbers on the site changed." },
  { date: "2026-11-05", text: "Start here opens with where things stand instead of the straw poll result. What we checked adds a second table to the finding on how the capacity tables place children: the shares implied by the district's Pre-K to 4 tables (kindergarten to grade 4), next to the K-6 ones." },
  { date: "2026-11-05", text: "Added the November 4 board meeting. A new page, The Nov. 4 decision, shows the board members' own scores of the six pairs of valley schools (Waitsfield + Warren first with 248 points, Moretown + Warren second with 241), the straw poll that chose Moretown + Warren 9 to 4, how each member's answer compares with their own score sheet (three members answered for the pair they scored lower), the weighted count, the reasons given on the record, the two finalists side by side, and what happens next. Start here, the timeline, and What we checked are updated, with three new findings and their questions. The district's figure for one closure with grades 5-6 in the valley is now the exact $2,304,281 from its presentation (it was \"about $2.3 million\"), which moves the options that use it by $4,281. Options and Build a plan add a resident's plan: a grades 5-6 center for the whole district in one valley building, with Fayston closed and Crossett Brook emptied for repairs, shown with Waitsfield, Warren, or Moretown as the center (about $3.73 million to $3.75 million on our estimate)." },
  { date: "2026-11-04", text: "Added a board vote simulator. Set each of the 14 board members' votes to Yes, No, or Absent and see the weighted totals and whether a motion would pass: closing a school (two-thirds) or another motion such as choosing Path B (more than half, our assumption). It shows both readings of two-thirds, counting the whole board or only votes cast, and uses the weights the board approved in 2021. Every vote starts blank; the site does not predict how anyone will vote." },
  { date: "2026-11-03", text: "Added what was said at the board's November 2 committee meeting. Lower health insurance rates take about $300,000 off next year's budget, and Options and Build a plan now let you count that. The district gave its first figure for closing one valley school instead of two: about $2.3 million with the middle-school merger and grades 5-6 kept in the valley. The one-closure options now use that figure instead of our estimate (about $3.02 million), so they show about $1.04 million short of the district's target ($739,000 counting the health insurance update), and the option with three valley K-6 schools and a Pre-K center drops from about $2.82 million to about $2.10 million. Options adds a plan the district has not costed: close one valley school, have the other three teach Pre-K to 4, and send every 5th and 6th grader to Crossett Brook, as in Path B. It saves about $3.02 million on our estimate, about $323,000 short of the district's target ($23,000 counting the health insurance update), and is shown for each school closing. Build a plan adds it as a starting point, \"One closure, Path B's grades,\" where you pick the school. What we checked adds the November 2 figures and notes that the district corrected Brookside's 513 to 439. Start here adds quotes from the meeting." },
  { date: "2026-10-31", text: "Build a plan: for each town whose school closes, you can now set the share of its children going to each open school, to the percent, and send part of a town to more than one school. With two valley schools open, the shares start where the district's table for that pair places children (our calculation: for Waitsfield + Warren, about 95% of Fayston's children to Waitsfield and 5% to Warren, and about 86% of Moretown's to Waitsfield and 14% to Brookside and Crossett Brook). Changing a share no longer makes the counts jump by about 20 students; they move by a few. Fixed: links copied from Build a plan's address bar dropped the setting that has Brookside teach grades 5 and 6." },
  { date: "2026-10-31", text: "Options: the Pre-K center plan now shows two versions side by side, with Moretown's building as the center (as before, unchanged) and with Waitsfield's, which residents also suggested ($3.73M, 351 K-12 students changing schools, Moretown 3 over its wastewater limit on the slides). Added a plan another resident suggested: three valley K-6 schools and a Pre-K center in Waitsfield's building, keeping every building and merging the middle schools (about $2.82M, about $519,000 short of the district's target, resting on two estimates). What we checked adds a finding on how the district's capacity tables place children, with the shares each table implies, and more questions for the board (one-time costs, tax rates by town, long bus rides). The budget page adds the district's September list of what drives next year's increase." },
  { date: "2026-10-31", text: "Corrected wording, no numbers changed: the projected-inflation card's garbled required cut is described as \"almost $1.3 million,\" the figure said at the October 28 meeting; the $1 building offer now lists its conditions; 2,565 pupils is no longer called a district projection; and two source notes (Act 169, board seats) are corrected." },
  { date: "2026-10-29", text: "The Pre-K center plan on Options now sends two thirds of Fayston's children to Waitsfield and a third to Warren (it had been the reverse), as its suggester asked. Waitsfield rises to about 252 students, 22 over the slides' wastewater limit of 230 but under the 1991 permit's 300; Warren drops to about 116. Savings do not change." },
  { date: "2026-10-29", text: "The Pre-K center plan on Options no longer includes portable classrooms, as its suggester asked. Its savings do not change (portable classrooms are a one-time cost, outside the yearly savings); Brookside and Waitsfield now show as over the consultant's classroom space, and the card says about 2 portable units each would reach it. In Build a plan, each school's portable classroom count now shows its one-time cost next to it." },
  { date: "2026-10-29", text: "The Pre-K center plan on Options now follows its suggester's update: Crossett Brook's 5th and 6th graders move to Brookside (so Brookside teaches K-6 and Crossett Brook's building holds no classes), and more of Fayston's children go to Warren. Waitsfield drops to about 223 students, under the slides' 230; Brookside rises to about 461, under its occupancy of 480 counting students only. The card now includes 2 portable units each at Waitsfield and Brookside, like the other K-6 versions, and shows the version where Crossett Brook keeps its 5th and 6th graders. Build a plan adds that choice in step 4. What we checked adds a finding on Pre-K in a building of its own, which a board member asked to see on October 28, and the meeting page adds the two quotes." },
  { date: "2026-10-29", text: "Options lists a parent's idea under \"Ideas this site cannot score yet\": move Crossett Brook's 5th and 6th graders to Brookside for a year so Crossett Brook can close for renovations, with what is known about space and repairs." },
  { date: "2026-10-29", text: "Build a plan can keep a closed valley school's building open as a Pre-K center (for valley families or the whole district), split a closed town's children between two schools, and shows Brookside. Options adds a plan a resident suggested: close Fayston, make Moretown the district's Pre-K center, keep Waitsfield and Warren K-6 (two thirds of Fayston's children to Waitsfield and a third to Warren; two thirds of Moretown's to Waitsfield and a third to Brookside), and merge the middle schools." },
  { date: "2026-10-29", text: "Build a plan adds two starting points (close one school; the middle-school merger with smaller cuts) and a choice of valley grades (through grade 4, 5, or 6, with or without Pre-K). Options adds the merger-with-smaller-cuts combination. A quote about keeping grades 5-6 in the valley is now attributed to a board member, not an administrator, after checking the speaker-labeled recording transcript." },
  { date: "2026-10-29", text: "First published. Built from the October 14 and 28 presentations, the October 1 enrollment report, the October 28 meeting recording, state permits and law, and published research." },
];
