import { ref } from "./sources.js";

// The long-term picture: five ways the next five years (fall 2027 to fall 2031, FY28 to FY32) could go, chosen by this
// site from the whole public record as of December 3, 2026: what the board can vote on January 6, what the district
// projects for FY29, and what board members, the administration, and residents have said about buildings, bonds, and
// grades. None is a district plan, and the order is not a ranking. The district has projected nothing past FY29, so
// anything later is this site's reading of the record. Next-fall counts (students changing schools, students attending
// five or more schools) come from the model in js/pages/long-term.js; budget figures from data/budget.js.

const M = (loc) => ref("meeting1202", loc);
const H = (loc) => ref("meeting1203", loc);

// Facts every outcome starts from.
export const STARTING_POINTS = [
  {
    head: "Next year is covered with one closure or two; the year after only with two.",
    text: "By the district's figures, closing one valley school (grades 5-6 kept in the valley) or two (grades 5-6 to Crossett Brook), with Crossett Brook's 7th and 8th graders moving to Harwood, both keep the FY28 budget under the state limit. For FY29 the district projects that one closure would need about $2.84 million more in cuts, or pay a penalty of about $2.68 million; two closures would stay under. The finance director repeated this at the December 3 hearing and called the FY29 figures assumptions.",
    refs: [M("budget update, 2:11-2:45"), ref("deck1201", "slides 10 and 13"), H("0:18:58")],
  },
  {
    head: "The state limit keeps tightening, unless the state replaces it.",
    text: "As a share of the state's spending base, the threshold falls each year through FY32 (115.5% to 112.5%). The new statewide funding formula in Act 73 is scheduled for July 1, 2029 (FY30); the superintendent said that if it takes effect, the threshold goes away and budgets would no longer go to a public vote. Two board members said they do not expect the Legislature to change the threshold much; at the December 2 meeting a newly elected state representative from outside the district said several legislators have committed to revisiting it.",
    refs: [ref("deck", "slides 7 and 38"), M("2:20-2:29"), M("2:46:32"), M("4:01-4:12"), M("public comment")],
  },
  {
    head: "New bonds count against the limit.",
    text: "Payments on debt taken on through FY26 can reduce a penalty; payments on any new bond count in full. The finance director said about half of the district's current debt comes off the books in FY29 and FY30, which frees room in the budget but does not remove the penalty on new borrowing.",
    refs: [ref("deck1201", "slide 7"), M("4:05-4:11"), H("0:18:58")],
  },
  {
    head: "Every building plan waits on the buildings themselves.",
    text: "Brookside has about $16.7 million of deferred maintenance (a Waterbury board member said it was built in the early 1900s as a high school); Crossett Brook about $10.2 million. A Moretown board member said Harwood needs a bond whatever happens. The superintendent said a renovation takes a year and a half to three years or more from planning to finish, and that emptying Crossett Brook now to renovate it, with no bond in place, would be \"closing it on hope.\"",
    refs: [ref("deck", "slide 25"), ref("truexEval", "Crossett Brook"), M("3:39:28"), M("3:53:37"), M("3:02-3:06")],
  },
  {
    head: "Every closure, including Brookside's, takes the same steps.",
    text: "Three public hearings, at least one in the school's town, ten days' notice, then two-thirds of the board's weighted vote. The board votes on each school separately, and on January 6 it can vote only on Moretown and Fayston, the two schools it advanced on November 18. Moving Crossett Brook's 7th and 8th graders to Harwood is a separate board decision.",
    refs: [ref("aoa", "Article 6(E)"), ref("meeting1118", "action items, 4:50-4:57"), M("1:19:24"), M("3:44:06")],
  },
  {
    head: "No long-term plan has been adopted.",
    text: "On December 2 several board members called for a master plan, and a Fayston board member proposed that the Building Use & Visioning Committee draft a scope for architects: what it would cost to ready Crossett Brook for Brookside's children (Pre-K to 6), and whether a new valley school or an expanded Waitsfield would cost more. The chair made no motion and asked the committee to come back with a clearer proposal. At the December 3 hearing the board member running it said the committee would continue the discussion on December 7 (4:30 PM, on Zoom only). Many residents at both hearings asked for a long-term plan before a closure vote.",
    refs: [M("4:16-4:40"), H("3:15:54"), H("public comment"), ref("meeting1201", "public comment")],
  },
];

// The dates that decide which outcome happens, and which outcomes each one separates.
export const DECISION_POINTS = [
  {
    when: "January 6, 2027",
    what: "Closure votes on Moretown and Fayston, each needing two-thirds of the board's weighted vote.",
    splits: "Both close: outcome 1 or 2. Fayston only: outcome 3 or 4. Neither: outcome 5. (Moretown alone is possible too; see below the outcomes.)",
    refs: [ref("meeting1118", "5:09"), ref("aoa", "Article 6(E)")],
  },
  {
    when: "March 2, 2027",
    what: "Voters decide the FY28 budget. If it fails, the board can warn a new vote in 30 to 40 days; layoff notices are due by March 15; after June 30 the district can spend only up to 87% of this year's budget until a budget passes.",
    splits: "Any outcome. Some residents at both hearings said they would vote against a budget that closes two schools; others urged passing the budget. What a failed budget would mean for a closure already voted has not been spelled out on the record.",
    refs: [M("1:28-1:47"), H("public comment"), ref("meeting1201", "public comment")],
  },
  {
    when: "Fall 2027 to March 2028",
    what: "The FY29 budget is built and goes to Town Meeting.",
    splits: "With one closure, this is where the board finds about $2.84 million more in cuts (outcome 3), starts a second closure (outcome 4), or accepts a penalty.",
    refs: [ref("deck1201", "slide 10")],
  },
  {
    when: "Any time after a building study",
    what: "Bond votes for Crossett Brook, valley additions, or a new valley school.",
    splits: "A bond that passes and is built separates outcome 2 from outcome 1. None has been scoped or priced.",
    refs: [M("4:16-4:40")],
  },
  {
    when: "July 1, 2029",
    what: "Act 73's new statewide funding formula is scheduled to take effect.",
    splits: "Any outcome: if it takes effect, the superintendent said, the threshold goes away; if it does not, the threshold keeps falling.",
    refs: [M("2:46:32")],
  },
];

// Step kinds, shown as a word and a color.
export const STEP_KINDS = {
  close: "Closure",
  build: "Bond and construction",
  law: "Budget or state law",
  move: "Children move",
};

// Town groups for the "what it means for your child" table.
export const TOWN_GROUPS = [
  { id: "fayston", name: "Fayston" },
  { id: "moretown", name: "Moretown" },
  { id: "waitsfield", name: "Waitsfield" },
  { id: "warren", name: "Warren" },
  { id: "wd", name: "Waterbury and Duxbury" },
];

// Each outcome: `plan` names the fall 2027 plan the page evaluates with the model ("two" = Moretown and Fayston close,
// Waitsfield + Warren Pre-K to 4; "one" = Fayston closes, three valley schools K-6; "none" = no closure).
export const OUTCOMES = [
  {
    id: "two-hold",
    n: 1,
    name: "Two valley schools, grades 5-6 at Crossett Brook",
    short: "The board closes Moretown and Fayston on January 6. Waitsfield and Warren teach Pre-K to 4, every 5th and 6th grader goes to Crossett Brook, and every 7th and 8th grader to Harwood. No building project is finished in five years, so that setup holds through fall 2031.",
    why: "This is the plan the board advanced on November 18 and the administration and every principal recommend. A renovation takes a year and a half to three years or more from planning, no study has been scoped yet, and any new bond counts against the limit, so five years could pass with no new building.",
    plan: "two",
    years: [
      { kind: "close", when: "Fall 2027 (FY28)", text: "Moretown and Fayston close. The district's count by home address puts about 180 children at Waitsfield, 117 at Warren, and 380 at Brookside (some northern Moretown addresses are nearer Brookside). Valley 5th and 6th graders and Crossett Brook's 7th and 8th graders change buildings. 31 positions are cut, and the budget is $746.39 per pupil under the limit." },
      { kind: "law", when: "Fall 2028 (FY29)", text: "Still under the limit by the district's projection, with a 2% budget increase." },
      { kind: "law", when: "2029 to 2031 (FY30-FY32)", text: "Act 73's formula is scheduled for July 2029; without it, the threshold keeps falling, and the district has not projected these years. Brookside and Harwood still need work, and any bond for them counts against the limit." },
    ],
    end: [
      ["Waitsfield and Warren", "Pre-K to 4"],
      ["Brookside", "Pre-K to 4"],
      ["Crossett Brook", "5-6 (every 5th and 6th grader in the district)"],
      ["Harwood Middle and High", "7-8 and 9-12"],
    ],
    towns: {
      fayston: "Pre-K to 4 at Waitsfield (the nearest open school), 5-6 at Crossett Brook, then Harwood. Changes schools once because of a closure.",
      moretown: "Pre-K to 4 at Waitsfield, or Brookside for some northern addresses; 5-6 at Crossett Brook, then Harwood. Once.",
      waitsfield: "Pre-K to 4 at home; 5-6 at Crossett Brook instead of Waitsfield; then Harwood.",
      warren: "Pre-K to 4 at home; 5-6 at Crossett Brook instead of Warren; then Harwood.",
      wd: "Brookside, then Crossett Brook for 5-6; 7th and 8th grade at Harwood instead of Crossett Brook.",
    },
    for: [
      "The only outcome the district shows staying under the limit in both FY28 and FY29.",
      "Full-time nurses at both valley schools and at Crossett Brook, and every 5th and 6th grader in the district in one school; the administration and every principal recommend Pre-K to 4, 5-6, and 7-12.",
      "Children whose school closes change schools once. Fayston parents asked for exactly that at the December 3 hearing: close once, and send their children to a school likely to stay open.",
    ],
    against: [
      "The most students changing schools next fall, and the most attending five or more different schools (see the table).",
      "Valley 5th and 6th graders ride to Duxbury on the Harwood buses; routes and ride times are not modeled yet. A Moretown board member said rides from the edge of Moretown could pass an hour, and December 3 speakers raised after-school activities and child care.",
      "Two towns lose their schools. The superintendent called two closures \"a larger change to families and students, the schools they're attending and the travel time.\"",
      "Waitsfield's about 180 is over the consultant's classroom capacity (174), though within the district's own classroom count; December 3 speakers asked whether nurses and specialists would be shared evenly between a larger Waitsfield and a smaller Warren.",
    ],
    risks: [
      "Each closure needs two-thirds of the weighted vote. On November 18 Moretown was advanced 11 to 2 (80 of 100 weighted points) and Fayston 13 to 0, but advancing took only a majority.",
      "The March 2 budget vote, if residents who pledged to vote no follow through.",
      "Enrollment keeps falling (about 500 fewer students since 2009-10); a December 3 speaker asked whether a shrinking Warren would lead to redrawn lines and another move.",
    ],
    signs: "Both closures pass on January 6, the budget passes on March 2, and no building study is set.",
    refs: [ref("deck1118", "slide 7"), ref("deck1201", "slides 11-14"), ref("meeting1104", "principals' letter"), M("2:34:41"), M("2:00-2:05"), ref("meeting1118", "2:44:52"), ref("forum1116", "1:04:07"), H("0:00:00"), H("public comment")],
  },
  {
    id: "two-rebuild",
    n: 2,
    name: "Two valley schools, then Brookside moves and grades 5-6 come back",
    short: "The same start as outcome 1. Then voters approve bonds: Crossett Brook is renovated for Waterbury and Duxbury's Pre-K to 6, Brookside closes, and valley 5th and 6th graders return to larger Waitsfield and Warren buildings. A single new valley school would come later, if at all.",
    why: "This is the sequence board members described on December 2 as the reason for putting grades 5-6 at Crossett Brook: renovate it to take Brookside, and, in a Waitsfield member's words, \"We want our five sixers back in the valley.\" It needs a study, bonds, and Brookside's own closure vote, so it fits in five years only if a bond passes by about 2028 (our reading of the superintendent's 18-months-to-three-years estimate).",
    plan: "two",
    years: [
      { kind: "close", when: "Fall 2027 (FY28)", text: "Moretown and Fayston close, as in outcome 1." },
      { kind: "build", when: "2027 to 2028", text: "A study of the buildings, then bond votes. Readying Crossett Brook for Brookside's children is work but \"not a major bond,\" the finance director said; a wing or floor could be closed off and renovated with 5th and 6th graders in the building. The chair said Warren may have room for its 5th and 6th graders without construction (\"undetermined right now\"); adding on to Waitsfield has not been priced." },
      { kind: "close", when: "When Crossett Brook is ready", text: "Brookside's hearings and a two-thirds vote. Brookside closes; Crossett Brook teaches Waterbury and Duxbury's Pre-K to 6." },
      { kind: "move", when: "When the valley schools are ready", text: "Valley 5th and 6th graders come back to Waitsfield and Warren, now Pre-K to 6." },
      { kind: "build", when: "Beyond five years", text: "Harwood's renovation, and possibly one new valley school (about $60 million, a Waitsfield board member said)." },
    ],
    end: [
      ["Waitsfield and Warren (expanded)", "Pre-K to 6"],
      ["Crossett Brook (renovated)", "Pre-K to 6"],
      ["Harwood Middle and High", "7-8 and 9-12"],
    ],
    towns: {
      fayston: "As in outcome 1, then grades 5-6 back at Waitsfield once it is expanded. A child can move to Crossett Brook for 5th grade and back to the valley for 6th.",
      moretown: "As in outcome 1, then grades 5-6 back in the valley (or at Crossett Brook for addresses that go to Brookside today).",
      waitsfield: "Grades 5-6 at Crossett Brook for a few years, then back at Waitsfield.",
      warren: "Grades 5-6 at Crossett Brook for a few years, then back at Warren.",
      wd: "Brookside children move to Crossett Brook when it is ready (Pre-K to 6 there); 7-8 at Harwood.",
    },
    for: [
      "Ends with every elementary school Pre-K to 6, every 7th to 12th grader at Harwood, and three fewer buildings than today; Brookside's $16.7 million of deferred maintenance leaves service.",
      "Keeps outcome 1's budget position while the work is planned. A Duxbury board member said two valley schools leave the district better able to afford a bond once older debt is paid off (about half of it comes off in FY29 and FY30).",
      "A Waitsfield board member said two schools give the district \"a fallback\" if a single new valley school never comes.",
    ],
    against: [
      "Valley 5th and 6th graders move out to Crossett Brook and, a few years later, back. A Warren parent at the December 3 hearing asked why the district would move them out of the valley only to move them back.",
      "The most construction of any outcome, none of it studied or priced, and every new bond adds to spending per pupil under the limit.",
      "Brookside families would go through their own closure, hearings, and vote; a Waterbury board member said Brookside families would prefer programming and educational quality over the building.",
    ],
    risks: [
      "If a bond fails or is delayed, this becomes outcome 1 for longer.",
      "The two-closure risks under outcome 1 apply first.",
      "The order matters: Crossett Brook would be renovated while it holds every 5th and 6th grader.",
    ],
    variation: {
      name: "A variation: put part of the savings back into services, and time the bond",
      short: "The same buildings and moves as above, with two choices added. This site sketched it from the district's figures and Act 169; no board member or the administration has proposed it, and the district has not priced it.",
      items: [
        { kind: "derived", head: "Room under the limit.", text: "Two closures leave the FY28 budget $746.39 per pupil under the limit, about $1.95 million, and the FY29 projection $255.71 per pupil under, about $670,000 at this year's pupil count (our arithmetic). With one closure or none there is no such room in FY29." },
        { kind: "estimate", head: "Spend some of it on services, sized to FY29.", text: "FY29 is the tighter year, and the threshold falls another point in FY30 (about $145 per pupil) unless the state replaces it, so a lasting add-back of about $400,000 to $500,000 a year would stay under the limit with a cushion. Items already raised on the record: activity buses so valley 5th to 8th graders can get home after school ($87,000 a year per added bus, a board member said); world language for grades 5-6; and intervention or specialist staff. Two closures save about $119,000 per position cut, so that is roughly three or four of the 31 positions back. Full-time nurses are already in the two-closure plan." },
        { kind: "estimate", head: "Closed buildings as Pre-K and child care hubs.", text: "Run with the town, as two board members suggested on December 2, so a closed building keeps serving families without the district paying to operate it." },
        { kind: "estimate", head: "Time the bond.", text: "Payments on a new bond count against the limit, but Act 169 repeals the threshold on June 30, 2029. A bond whose first payments fall in FY30 or later might never count against it, and about half the district's current debt comes off in FY29 and FY30, so new payments could replace old ones and keep the tax rate roughly level." },
      ],
      against: [
        "The bond timing only helps if the Legislature passes the follow-up laws for Act 73's formula; if not, new payments count against a threshold of 113% to 112.5%.",
        "The FY29 margin is the district's projection on a 2% budget increase, called an assumption; anything added back may have to be cut again if it shrinks.",
        "Everything in outcome 1's and outcome 2's case against still applies: two towns lose their schools, and the most students change schools next fall.",
      ],
      refs: [M("budget update, 2:11-2:45"), ref("deck1201", "slide 13"), ref("forum1116", "0:49:39"), H("public comment"), M("3:34-3:37"), M("4:05-4:11"), ref("act169", "Secs. 2, 7, 12, 16")],
    },
    signs: "The Building Use & Visioning Committee sets a study scope, and a bond question goes on a ballot.",
    refs: [M("3:44:06"), M("4:18:53"), M("4:09:33"), M("4:05-4:11"), M("3:39:28"), M("3:06-3:10"), M("3:57:22"), M("4:32-4:34"), ref("deck", "slide 25"), H("public comment")],
  },
  {
    id: "three-valley",
    n: 3,
    name: "Three valley schools, one closure",
    short: "The board closes Fayston on January 6 but not Moretown. Moretown, Waitsfield, and Warren teach through grade 6, so grades 5-6 stay in the valley; Crossett Brook's 7th and 8th graders move to Harwood. Each year after, the district finds more cuts to stay under a falling limit, or pays a penalty.",
    why: "This is the residents' \"Option C,\" which many speakers asked for at both hearings and the December 2 meeting. The district priced it on December 1, and the superintendent said that if only one school closes, educationally all three should stay K-6. Fayston was advanced unanimously; a one-closure outcome needs Moretown to fall short of two-thirds.",
    plan: "one",
    years: [
      { kind: "close", when: "Fall 2027 (FY28)", text: "Fayston closes; its children go to Waitsfield, the nearest open school. 21 positions are cut, and the budget is $148.41 per pupil under the limit. Crossett Brook keeps only Waterbury and Duxbury's 5th and 6th graders (about 121 to 130 students)." },
      { kind: "law", when: "Fall 2028 (FY29)", text: "The district projects $1,044.06 per pupil over the limit: about $2.84 million more to cut, a penalty of about $2.68 million, or a change in state law. The finance director: \"In fiscal year 29, we have a cliff with one school closure.\"" },
      { kind: "law", when: "2029 to 2031 (FY30-FY32)", text: "Act 73's formula is scheduled for July 2029; without it, more cuts each year. A partly empty Crossett Brook could be renovated for Brookside's children, a Waterbury board member suggested." },
    ],
    end: [
      ["Moretown, Waitsfield, and Warren", "Pre-K or K to 6"],
      ["Brookside", "Pre-K to 4"],
      ["Crossett Brook", "5-6 (Waterbury and Duxbury)"],
      ["Harwood Middle and High", "7-8 and 9-12"],
    ],
    towns: {
      fayston: "K-6 at Waitsfield (the nearest open school), then Harwood. Changes schools once.",
      moretown: "No change: Moretown through grade 6, then Harwood.",
      waitsfield: "No change: Waitsfield through grade 6, then Harwood.",
      warren: "No change: Warren through grade 6, then Harwood.",
      wd: "Brookside, Crossett Brook for 5-6, then Harwood from 7th grade instead of Crossett Brook.",
    },
    for: [
      "Of the outcomes that close a school, the fewest children change schools, and no current student would attend five or more schools (our count); valley 5th and 6th graders stay in the valley.",
      "Under the limit in FY28 with 10 fewer positions cut than two closures (21 against 31), and no valley construction; a Moretown board member called that \"easier bond selling.\"",
      "Many residents at both hearings said they would back a budget with one closure.",
    ],
    against: [
      "The FY29 gap of about $2.84 million, by the district's projection, and the board dropped Path A's list of program cuts on November 4.",
      "Specialists stay shared: a half-time nurse, music teacher, and librarian per valley school. A retired teacher at the December 3 hearing pointed to the many quarter- and half-time positions in the three-school staffing charts.",
      "Crossett Brook runs at about half its size, with its heating and staff costs.",
      "Fayston parents at the December 3 hearing worried their children could move again if a second school closes later (outcome 4).",
    ],
    risks: [
      "The FY29 gap could turn this into outcome 4.",
      "The March 2 budget vote.",
      "On December 2 a Fayston board member asked whether one closure would be \"kicking the can down the road\" and lead to the same meetings next year.",
    ],
    signs: "On January 6 Fayston closes and Moretown falls short of two-thirds; in fall 2027 the FY29 budget finds the cuts without another closure.",
    refs: [ref("deck1201", "slides 8-10"), M("2:55:48"), M("2:00-2:05"), M("3:53:37"), M("3:58:47"), H("0:18:58"), ref("meeting1201", "public comment"), H("public comment"), ref("meeting1104", "Path A straw poll")],
  },
  {
    id: "one-then-two",
    n: 4,
    name: "One closure now, a second a year later",
    short: "Fayston closes in fall 2027, as in outcome 3. Facing the FY29 gap, the board starts a new closure process and closes a second valley school for fall 2028, and grades 5-6 move to Crossett Brook. From there, outcome 1 or 2.",
    why: "Board members raised this on December 2, and a Fayston parent at the December 3 hearing called a second closure the most likely result of keeping three schools. It follows if the FY29 gap is closed neither by cuts nor by the Legislature.",
    plan: "one",
    years: [
      { kind: "close", when: "Fall 2027 (FY28)", text: "Fayston closes, as in outcome 3." },
      { kind: "close", when: "Fall 2027 to winter 2028", text: "Three new hearings and a two-thirds vote on a second school. Any valley school could be proposed; so far only Moretown has been advanced besides Fayston." },
      { kind: "move", when: "Fall 2028 (FY29)", text: "The second school closes, and valley 5th and 6th graders move to Crossett Brook. The FY29 budget would then look like two closures' (under the limit by the district's projection)." },
      { kind: "law", when: "2029 to 2031", text: "As in outcome 1 or 2." },
    ],
    end: [["Then as in outcome 1 or 2", ""]],
    towns: {
      fayston: "Waitsfield in fall 2027; if Waitsfield stays open, no second move, but grades 5-6 go to Crossett Brook from fall 2028. A child entering 5th grade in fall 2027 would attend Waitsfield, Crossett Brook, and Harwood in three straight years.",
      moretown: "Moretown one more year; if Moretown is the second closure, then Waitsfield or Brookside, and Crossett Brook for 5-6.",
      waitsfield: "Waitsfield through grade 6 for one more year, then 5-6 at Crossett Brook.",
      warren: "Warren through grade 6 for one more year, then 5-6 at Crossett Brook.",
      wd: "As in outcome 3 in fall 2027; as in outcome 1 or 2 after.",
    },
    for: [
      "A year to plan bus routes, see what the Legislature does, and price the buildings before the second closure.",
      "If the threshold is eased for FY29, the second closure may not be needed (outcome 3).",
      "Under the limit in FY28.",
    ],
    against: [
      "Some children change schools two years running. A Waterbury board member: \"If we close another school next year, we're adding an additional move.\"",
      "Two rounds of hearings and staff reductions, in two school years.",
      "Several December 3 speakers asked the board not to close their children's school twice.",
    ],
    risks: [
      "A second closure process has to start soon after January 6 to take effect in fall 2028: three hearings, ten days' notice, and a two-thirds vote (our reading of the Articles' steps).",
      "The FY29 budget is built while the second closure is still undecided.",
    ],
    signs: "Fayston alone closes on January 6, and the FY29 budget talks in fall 2027 turn to another closure.",
    refs: [M("4:14:36"), M("3:58:47"), ref("aoa", "Article 6(E)"), ref("deck1201", "slides 10 and 13"), H("public comment")],
  },
  {
    id: "none",
    n: 5,
    name: "No school closes on January 6",
    short: "Neither Moretown nor Fayston gets two-thirds of the board's weighted vote. All four valley schools stay open in fall 2027, and the board has to close a gap of about $1.24 million with other cuts, pay a penalty, or both. Merging the middle schools is a separate decision and could still go ahead.",
    why: "Each closure needs two-thirds of the weighted vote, a higher bar than the majority that advanced them. On November 16 the chair said that if the closures do not happen, the board has to \"revert to option A\", the program cuts it dropped on November 4.",
    plan: "none",
    years: [
      { kind: "law", when: "Fall 2027 (FY28)", text: "$475.93 per pupil over the limit: a penalty of about $1.24 million, or cuts of that size from Path A's list (busing, special programming, Pre-K, staff, athletics, electives). By our arithmetic, merging the middle schools alone would save about $1.23 million, about $17,000 short, using the district's merger figure with grades 5-6 in the valley; the district priced that figure alongside one closure, not on its own." },
      { kind: "law", when: "Fall 2028 (FY29)", text: "Not projected by the district. With one closure the gap is about $2.84 million, so with none it would be larger." },
      { kind: "close", when: "2028 to 2031", text: "Closures would likely come back to the board; any closure needs new hearings and a two-thirds vote." },
    ],
    end: [
      ["Fayston, Moretown, Waitsfield, and Warren", "Pre-K or K to 6"],
      ["Brookside", "Pre-K to 4"],
      ["Crossett Brook", "5-8, or 5-6 if the middle schools merge"],
      ["Harwood Middle and High", "7-8 and 9-12"],
    ],
    towns: {
      fayston: "No change in fall 2027.",
      moretown: "No change in fall 2027.",
      waitsfield: "No change in fall 2027.",
      warren: "No change in fall 2027.",
      wd: "No change, unless the middle schools merge: then 7th and 8th grade at Harwood.",
    },
    for: [
      "No child changes schools because of a closure next fall, and no town loses its school.",
      "Time for a long-term plan, bus routes, and the Legislature, which many residents at both hearings asked for.",
    ],
    against: [
      "A penalty of about $1.24 million or cuts of that size in FY28, and a larger gap in FY29; the board voted unanimously on November 4 not to pursue Path A's cuts.",
      "The highest spending growth: a level-service budget is 5.86% over this year's.",
      "Closures would likely return, so children could still change schools a year or two later.",
    ],
    risks: [
      "Program and staff cuts land in a few months: layoff notices are due by March 15.",
      "The March 2 budget vote, with a penalty in the tax rate.",
    ],
    signs: "Neither closure reaches two-thirds on January 6.",
    refs: [ref("forum1116", "1:38:11"), ref("meeting1104", "Path A straw poll"), M("budget update, 3:11-3:13"), M("1:28-1:47"), ref("deck1201", "slides 8 and 14")],
  },
];

// Other ways things could go, and ideas raised in public, not drawn as outcomes.
export const OTHER_IDEAS = [
  { text: "Moretown closes and Fayston does not (Fayston, Waitsfield, and Warren K-6). Possible on January 6, but Fayston was advanced unanimously and most one-closure proposals, including Option C, close Fayston. It would look like outcome 3, with more children changing schools.", refs: [ref("meeting1118", "action items, 4:50-4:57")], link: "#/build?o=FWR&t=6&m=1" },
  { text: "\"Option C\" (Harwood Sustainable Schools Alliance): close one valley school, keep three Pre-K to 6, and look later at bringing Waterbury's elementary school into Crossett Brook. This is outcome 3, with a later Crossett Brook project.", refs: [ref("meeting1201", "public comment")] },
  { text: "Asking the state for a good-cause exemption from the penalty (a December 3 speaker, citing S.220). S.220 would have let the Secretary of Education waive a penalty for good cause or causes beyond a district's control, and lowered the threshold to 112%. It passed the Senate but stalled in the House Ways and Means Committee and did not become law. Act 169, the law passed instead, has no good-cause exemption: it lowers the threshold step by step (115.5% of the base in FY28 to 112.5% in FY32) and leaves out payments only on bonds voters approved before July 1, 2026.", refs: [H("public comment"), ref("s220", "Sec. 2, 32 V.S.A. § 5401(12)(C)(iii); bill status"), ref("act169", "Secs. 2, 7, 16")] },
  { text: "Waitsfield as a grades 4-6 school, with the other valley schools Pre-K to 3 (a resident, December 2).", refs: [M("public comment")] },
  { text: "One Pre-K-4 school at Crossett Brook and one in the valley, with Harwood as a grades 5-12 campus (a resident, December 2).", refs: [M("public comment")] },
  { text: "A closed building as a Pre-K and child care hub run with the town, as some other Vermont towns have done (two board members, December 2).", refs: [M("3:34-3:37")] },
  { text: "A valley building as a grades 5-6 center for the whole district: see the Options page.", link: "#/options?at=option-center56", refs: [] },
];
