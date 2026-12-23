import { ref } from "./sources.js";

// The long-term picture: five ways the next five years (fall 2027 to fall 2031, FY28 to FY32) could go, chosen by this
// site from the whole public record as of December 16, 2026: what the board can vote on January 6, what the district
// projects for FY29, and what board members, the administration, and residents have said about buildings, bonds, and
// grades. None is a district plan, and the order is not a ranking. The district has projected nothing past FY29, so
// anything later is this site's reading of the record. Next-fall counts (students changing schools, students attending
// five or more schools) come from the model in js/pages/long-term.js; budget figures from data/budget.js.

const M = (loc) => ref("meeting1202", loc);
const H = (loc) => ref("meeting1203", loc);
const C = (loc) => ref("meeting1207", loc);
const D = (loc) => ref("meeting1216", loc);
const S = (loc) => ref("deck1216", loc);
const B = (loc) => ref("meeting1214", loc);
const Q = (loc) => ref("qdoc", loc);

// Facts every outcome starts from.
export const STARTING_POINTS = [
  {
    head: "Next year is covered with one closure or two; the year after only with two.",
    text: "By the district's figures, closing one valley school (grades 5-6 kept in the valley) or two (grades 5-6 to Crossett Brook), with Crossett Brook's 7th and 8th graders moving to Harwood, both keep the FY28 budget under the state limit. For FY29 the district projected on December 16 that one closure would need about $2.03 million more in cuts, or pay a penalty of about $1.84 million; two closures would stay under by $56.77 per pupil, about $146,000. The finance director calls the figures a snapshot in time.",
    refs: [S("slides 7-9, 13, and 14")],
  },
  {
    head: "The state limit keeps tightening, unless the state replaces it.",
    text: "As a share of the state's spending base, the threshold falls each year through FY32 (115.5% to 112.5%). The new statewide funding formula in Act 73 is scheduled for July 1, 2029 (FY30); the superintendent said that if it takes effect, the threshold goes away and budgets would no longer go to a public vote. Two board members said they do not expect the Legislature to change the threshold much; at the December 2 meeting a newly elected state representative from outside the district said several legislators have committed to revisiting it.",
    refs: [ref("deck", "slides 7 and 38"), M("2:20-2:29"), M("2:46:32"), M("4:01-4:12"), M("public comment")],
  },
  {
    head: "New bonds count against the limit.",
    text: "Payments on debt taken on through FY26 can reduce a penalty; payments on any new bond count in full. The district's debt payments fall from about $485,000 in FY28 to about $185,000 in FY29, which frees room in the budget but does not remove the penalty on new borrowing. The board's question-and-answer document says the board is considering a bond, but not for the 2027-28 tax year.",
    refs: [ref("deck1214", "slide 6"), Q("Consolidation question 1"), M("4:05-4:11"), D("2:09-2:10")],
  },
  {
    head: "Every building plan waits on the buildings themselves.",
    text: "Brookside has about $16.7 million of deferred maintenance (a Waterbury board member said it was built in the early 1900s as a high school); Crossett Brook about $10.2 million. A Moretown board member said Harwood needs a bond whatever happens. The superintendent said a renovation takes a year and a half to three years or more from planning to finish, and that emptying Crossett Brook now to renovate it, with no bond in place, would be \"closing it on hope.\"",
    refs: [ref("deck", "slide 25"), ref("truexEval", "Crossett Brook"), M("3:39:28"), M("3:53:37"), M("3:02-3:06")],
  },
  {
    head: "Every closure, including Brookside's, takes the same steps.",
    text: "Three public hearings, at least one in the school's town, ten days' notice, then two-thirds of the board's weighted vote. The board votes on each school separately, and on January 6 it can vote only on Moretown and Fayston. Moving Crossett Brook's 7th and 8th graders to Harwood, and valley 5th and 6th graders to Crossett Brook, are separate board decisions.",
    refs: [ref("aoa", "Article 6(E)"), ref("meeting1118", "action items, 4:50-4:57"), M("1:19:24"), M("3:44:06"), D("5:20:16")],
  },
  {
    head: "No long-term plan has been adopted.",
    text: "On December 2 several board members called for a master plan, and the chair asked the Building Use & Visioning Committee for a clearer proposal. On December 7 the committee voted to recommend dropping the study of the Cabot building in Waitsfield as a single valley school, and to draft a scope for architects on readying Crossett Brook as a Pre-K to 6 school for Waterbury and Duxbury, for its next meeting; several members said nothing about valley buildings, one school or more, should be scoped before the January 6 votes. Members agreed without a vote that Crossett Brook would in the end take Brookside's children. On December 16 the board dropped the Cabot study, and the committee chair said the committee is outlining a five-year plan two ways, with and without a bond; none has been adopted. Many residents at the hearings and on December 7 asked for a long-term plan before a closure vote.",
    refs: [M("4:16-4:40"), C("0:06-0:39"), C("1:09-1:19"), D("1:16:33"), C("public comment"), H("public comment"), B("public comment"), ref("meeting1201", "public comment")],
  },
];

// The dates that decide which outcome happens, and which outcomes each one separates.
export const DECISION_POINTS = [
  {
    when: "January 6, 2027",
    what: "Closure votes on Fayston for fall 2027, Moretown for fall 2027, and, as a fallback, Moretown for fall 2028, each needing two-thirds of the board's weighted vote.",
    splits: "Both close in fall 2027: outcome 1 or 2. Fayston in 2027 and Moretown in 2028: outcome 4. Fayston only: outcome 3, or 4 later. Neither: outcome 5. (Moretown alone is possible too; see below the outcomes.)",
    refs: [D("5:00-5:25"), ref("aoa", "Article 6(E)")],
  },
  {
    when: "March 2, 2027",
    what: "Voters decide the FY28 budget. If it fails, the board can warn a new vote in 30 to 40 days; layoff notices are due by March 15; after June 30 the district can spend only up to 87% of this year's budget until a budget passes.",
    splits: "Any outcome. Some residents at the hearings said they would vote against a budget that closes two schools; others urged passing the budget. What a failed budget would mean for a closure already voted has not been spelled out on the record.",
    refs: [M("1:28-1:47"), H("public comment"), ref("meeting1201", "public comment")],
  },
  {
    when: "Fall 2027 to March 2028",
    what: "The FY29 budget is built and goes to Town Meeting.",
    splits: "With one closure, this is where the board finds about $2.03 million more in cuts (outcome 3), starts a second closure (outcome 4), or accepts a penalty.",
    refs: [S("slide 13")],
  },
  {
    when: "Any time after a building study",
    what: "Bond votes for Crossett Brook, valley additions, or a new valley school.",
    splits: "A bond that passes and is built separates outcome 2 from outcome 1. None has been priced. On December 7 the Building Use & Visioning Committee began drafting a scope for Crossett Brook (for its next meeting, then the full board); the valley buildings come next, and Harwood in a later round. On December 16 several members said a bond for Harwood should come first and that they want to avoid one in the valley.",
    refs: [M("4:16-4:40"), C("0:11-0:39"), D("1:16:33 and 2:52-2:56")],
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
      { kind: "close", when: "Fall 2027 (FY28)", text: "Moretown and Fayston close. The district's count by home address puts about 180 children at Waitsfield, 117 at Warren, and 380 at Brookside (some northern Moretown addresses are nearer Brookside). Valley 5th and 6th graders and Crossett Brook's 7th and 8th graders change buildings. 31 positions are cut, and the budget is $651.49 per pupil under the limit." },
      { kind: "law", when: "Fall 2028 (FY29)", text: "Under the limit by $56.77 per pupil in the district's projection, about $146,000, once the cost of running the closed buildings ends." },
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
      "The only outcome the district shows staying under the limit in both FY28 and FY29, though FY29 by $56.77 per pupil.",
      "Full-time nurses at both valley schools and at Crossett Brook, and every 5th and 6th grader in the district in one school; the administration and every principal recommend Pre-K to 4, 5-6, and 7-12.",
      "Children whose school closes change schools once. Fayston parents asked for exactly that at the December 3 hearing: close once, and send their children to a school likely to stay open.",
    ],
    against: [
      "The most students changing schools next fall, and the most attending five or more different schools (see the table).",
      "Valley 5th and 6th graders ride to Duxbury on the Harwood buses; routes and ride times are still to come, though the bus company said next year would cost no more. A Moretown board member said rides from the edge of Moretown could pass an hour, and December 3 speakers raised after-school activities and child care.",
      "Two towns lose their schools. The superintendent called two closures \"a larger change to families and students, the schools they're attending and the travel time.\"",
      "Waitsfield's about 180 is over the consultant's classroom capacity (174), though within the district's own classroom count; December 3 speakers asked whether nurses and specialists would be shared evenly between a larger Waitsfield and a smaller Warren.",
      "Moretown is one of the district's Pre-K sites, and a private provider runs wraparound child care in the building. On December 7 the committee had no plan yet for Moretown's Pre-K children; an administrator said Brookside had no Pre-K wait list this year, for the first time in 20 years, and the local providers say they are ready to adjust.",
    ],
    risks: [
      "Each closure needs two-thirds of the weighted vote. On December 16 notice of the votes passed 11 to 2 for Moretown and 11 to 0 for Fayston with 2 abstaining (80 of 100 weighted points each), but notice took only a majority, and two members who voted for it said they were undecided or open on Moretown.",
      "The Moretown select board said the town would pursue every legal path to stop a closure made without community support, and has no current interest in taking over the building.",
      "The March 2 budget vote, if residents who pledged to vote no follow through.",
      "The FY29 margin is thin: a lower pupil count or a cost increase of about $146,000 would erase it.",
      "Every 5th and 6th grader at Crossett Brook takes its own board vote, and a Warren member said on December 16 he does not support it.",
      "Enrollment keeps falling (about 500 fewer students since 2009-10); a December 3 speaker asked whether a shrinking Warren would lead to redrawn lines and another move.",
    ],
    signs: "Both closures pass on January 6, the budget passes on March 2, and no building study is set.",
    refs: [ref("deck1118", "slide 7"), S("slides 3, 9, and 14"), D("1:20:57"), D("5:00-5:25"), D("public comment"), ref("meeting1104", "principals' letter"), M("2:34:41"), M("2:00-2:05"), ref("meeting1118", "2:44:52"), ref("forum1116", "1:04:07"), H("0:00:00"), H("public comment"), C("1:51-2:06"), C("public comment")],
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
      { kind: "build", when: "2027 to 2028", text: "A study of the buildings, then bond votes. Readying Crossett Brook for Brookside's children is work but \"not a major bond,\" the finance director said; a wing or floor could be closed off and renovated with 5th and 6th graders in the building. The Building Use & Visioning Committee began drafting that scope on December 7 and asked about a phased approach; a firm could not be hired until well after January 6, its chair said. He put Crossett Brook as a Pre-K to 6 school at about 535 students, about 605 with staff, against a wastewater limit of 621 (his own figures, not confirmed; an administrator said enrollment will be lower by then). On December 2 the board chair said Warren may have room for its 5th and 6th graders without construction (\"undetermined right now\"); adding on to a valley school has not been priced." },
      { kind: "close", when: "When Crossett Brook is ready", text: "Brookside's hearings and a two-thirds vote. Brookside closes; Crossett Brook teaches Waterbury and Duxbury's Pre-K to 6." },
      { kind: "move", when: "When the valley schools are ready", text: "Valley 5th and 6th graders come back to Waitsfield and Warren, now Pre-K to 6. That needs construction and probably a bond; the board's question-and-answer document says fall 2029 \"would seem like a fairly quick turnaround.\"" },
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
      "Valley 5th and 6th graders move out to Crossett Brook and, a few years later, back. A Warren parent at the December 3 hearing asked why the district would move them out of the valley only to move them back; on December 7 a Moretown board member called it \"maybe not the best pedagogy,\" while the board chair described it as a step of \"two years possibly\" and the administration said it would plan the transitions.",
      "The most construction of any outcome, none of it studied or priced, and every new bond adds to spending per pupil under the limit.",
      "Brookside families would go through their own closure, hearings, and vote; a Waterbury board member said Brookside families would prefer programming and educational quality over the building.",
    ],
    risks: [
      "If a bond fails or is delayed, this becomes outcome 1 for longer. On December 16 several members said they want no valley bond; without construction, how grades 5-6 come back is open.",
      "The two-closure risks under outcome 1 apply first.",
      "The order matters: Crossett Brook would be renovated while it holds every 5th and 6th grader.",
    ],
    variation: {
      name: "A variation: put part of the savings back into services, and time the bond",
      short: "The same buildings and moves as above, with two choices added. This site sketched it from the district's figures and Act 169; no board member or the administration has proposed it, and the district has not priced it.",
      items: [
        { kind: "derived", head: "Room under the limit.", text: "Two closures leave the FY28 budget $651.49 per pupil under the limit, about $1.70 million, and the FY29 projection $56.77 per pupil under, about $146,000, or about $332,000 with older debt left out as state law allows (our arithmetic). With one closure or none there is no such room in FY29." },
        { kind: "estimate", head: "Spend some of it on services, sized to FY29.", text: "FY29 is the tighter year, and the threshold falls another point in FY30 (about $145 per pupil) unless the state replaces it, so a lasting add-back could be only about $100,000 to $150,000 a year. (Before the December 16 projections this site put it at $400,000 to $500,000.) FY28's larger room could be used once instead: the finance director said savings could go into a reserve for buildings or programs. Items already raised on the record: activity buses so valley 5th to 8th graders can get home after school ($87,000 a year per added bus, a board member said); world language for grades 5-6; and intervention or specialist staff. Two closures save about $119,000 per position cut, so that is roughly one of the 31 positions back, or one bus. Full-time nurses are already in the two-closure plan." },
        { kind: "estimate", head: "Closed buildings as Pre-K and child care hubs.", text: "Run with the town, as two board members suggested on December 2, so a closed building keeps serving families without the district paying to operate it." },
        { kind: "estimate", head: "Time the bond.", text: "Payments on a new bond count against the limit, but Act 169 repeals the threshold on June 30, 2029. A bond whose first payments fall in FY30 or later might never count against it, and about half the district's current debt comes off in FY29 and FY30, so new payments could replace old ones and keep the tax rate roughly level." },
      ],
      against: [
        "The bond timing only helps if the Legislature passes the follow-up laws for Act 73's formula; if not, new payments count against a threshold of 113% to 112.5%.",
        "The FY29 margin is a projection and has already shrunk once, from $255.71 to $56.77 per pupil; anything added back may have to be cut again if it shrinks further.",
        "Everything in outcome 1's and outcome 2's case against still applies: two towns lose their schools, and the most students change schools next fall.",
      ],
      refs: [S("slides 9 and 14"), D("2:42-2:43"), ref("forum1116", "0:49:39"), H("public comment"), M("3:34-3:37"), M("4:05-4:11"), ref("act169", "Secs. 2, 7, 12, 16")],
    },
    signs: "The Crossett Brook scope the committee began drafting on December 7 goes to architects, and a bond question goes on a ballot.",
    refs: [C("0:25:07"), C("1:17:38"), C("1:22:49"), C("1:31:00"), C("1:31:57"), M("3:44:06"), M("4:18:53"), M("4:09:33"), M("4:05-4:11"), M("3:39:28"), M("3:06-3:10"), M("3:57:22"), M("4:32-4:34"), ref("deck", "slide 25"), H("public comment")],
  },
  {
    id: "three-valley",
    n: 3,
    name: "Three valley schools, one closure",
    short: "The board closes Fayston on January 6 but not Moretown. Moretown, Waitsfield, and Warren teach through grade 6, so grades 5-6 stay in the valley; Crossett Brook's 7th and 8th graders move to Harwood. Each year after, the district finds more cuts to stay under a falling limit, or pays a penalty.",
    why: "This is the residents' \"Option C,\" which many speakers asked for at the hearings and the December 2 meeting. The district priced it on December 1, and the superintendent said that if only one school closes, educationally all three should stay K-6. Fayston was advanced unanimously; a one-closure outcome needs Moretown to fall short of two-thirds.",
    plan: "one",
    years: [
      { kind: "close", when: "Fall 2027 (FY28)", text: "Fayston closes; its children go to Waitsfield, the nearest open school. 21 positions are cut, and the budget is $82.47 per pupil under the limit ($245.96 with older debt left out, by the district's slide). Crossett Brook keeps only Waterbury and Duxbury's 5th and 6th graders (about 121 to 130 students)." },
      { kind: "law", when: "Fall 2028 (FY29)", text: "The district projects $715.13 per pupil over the limit: about $2.03 million more to cut, a penalty of about $1.84 million, or a change in state law. The finance director on December 2: \"In fiscal year 29, we have a cliff with one school closure.\"" },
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
      "Many residents at the hearings and on December 16 said they would back a budget with one closure.",
    ],
    against: [
      "The FY29 gap of about $2.03 million, by the district's projection, and the board dropped Path A's list of program cuts on November 4.",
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
    refs: [ref("deck1201", "slides 8-10"), S("slides 8 and 13"), D("public comment"), M("2:55:48"), M("2:00-2:05"), M("3:53:37"), M("3:58:47"), H("0:18:58"), ref("meeting1201", "public comment"), H("public comment"), ref("meeting1104", "Path A straw poll")],
  },
  {
    id: "one-then-two",
    n: 4,
    name: "One closure now, a second a year later",
    short: "Fayston closes in fall 2027, as in outcome 3, and a second valley school in fall 2028, when grades 5-6 move to Crossett Brook. The board can decide both on January 6: if closing Moretown in fall 2027 falls short, a fallback vote would close it a year later. Or it could start a new closure process next year. From there, outcome 1 or 2.",
    why: "Board members raised this on December 2, and a Fayston parent at the December 3 hearing called a second closure the most likely result of keeping three schools. On December 7 a Moretown board member described it as a plan of its own, closing Fayston next fall and Moretown the year after, to buy time; he asked for the cost of going from three valley schools to two a year later and said he would back it only if the numbers come in well. On December 16 a Waterbury board member moved the fallback vote on Moretown for fall 2028, and all 13 members called agreed to put it on the January 6 agenda; several said they worry about its cost. It also follows if the FY29 gap is closed neither by cuts nor by the Legislature.",
    plan: "one",
    years: [
      { kind: "close", when: "Fall 2027 (FY28)", text: "Fayston closes, as in outcome 3." },
      { kind: "close", when: "January 6, or fall 2027 to winter 2028", text: "If the fallback vote passes on January 6, Moretown's closure for fall 2028 is already decided. If not: three new hearings and a two-thirds vote on a second school. Any valley school could be proposed then." },
      { kind: "move", when: "Fall 2028 (FY29)", text: "The second school closes, and valley 5th and 6th graders move to Crossett Brook. The FY29 budget would then look more like two closures', plus moving costs and another year of running the building; the district has not published a figure." },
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
      "With the fallback vote, families would know the second closure 18 months ahead, and the board would have a year to plan it.",
    ],
    against: [
      "It costs more than closing two at once: $1,560,797 more over two years on the district's December 14 slides, before moving costs. On December 16 the finance director said about $1.4 million less is saved in FY28 and put the full cost, with the FY29 gap and moving costs, at almost $4 million; members asked for it on paper on January 6.",
      "Some children change schools two years running. A Waterbury board member: \"If we close another school next year, we're adding an additional move.\"",
      "Two rounds of hearings and staff reductions, in two school years.",
      "Several December 3 speakers asked the board not to close their children's school twice.",
    ],
    risks: [
      "Without the fallback vote, a second closure process has to start soon after January 6 to take effect in fall 2028: three hearings, ten days' notice, and a two-thirds vote (our reading of the Articles' steps).",
      "Without the fallback vote, the FY29 budget is built while the second closure is still undecided.",
      "With it, a member said, there will be a concerted effort to reverse it during the extra year.",
    ],
    signs: "On January 6 Fayston closes for fall 2027 and the fallback vote on Moretown passes; or Fayston alone closes, and the FY29 budget talks in fall 2027 turn to another closure.",
    refs: [ref("deck1214", "slides 13-14"), D("5:12-5:25"), D("2:39-2:41"), D("5:18:16"), S("slides 4 and 13-15"), C("1:11:31"), C("1:12:15"), M("4:14:36"), M("3:58:47"), ref("aoa", "Article 6(E)"), H("public comment")],
  },
  {
    id: "none",
    n: 5,
    name: "No school closes on January 6",
    short: "Neither Moretown nor Fayston gets two-thirds of the board's weighted vote. All four valley schools stay open in fall 2027, and the board has to close a gap of about $1.51 million with other cuts, pay a penalty, or both. Merging the middle schools is a separate decision and could still go ahead.",
    why: "Each closure needs two-thirds of the weighted vote, a higher bar than the majority that advanced them. On November 16 the chair said that if the closures do not happen, the board has to \"revert to option A\", the program cuts it dropped on November 4.",
    plan: "none",
    years: [
      { kind: "law", when: "Fall 2027 (FY28)", text: "$581.75 per pupil over the limit: a penalty of about $1.51 million, or cuts of that size from Path A's list (busing, special programming, Pre-K, staff, athletics, electives). By our arithmetic, merging the middle schools alone would save about $1.23 million, about $289,000 short, using the district's merger figure with grades 5-6 in the valley; the district priced that figure alongside one closure, not on its own." },
      { kind: "law", when: "Fall 2028 (FY29)", text: "Not projected by the district. With one closure the gap is about $2.03 million, so with none it would be larger." },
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
      "Time for a long-term plan, bus routes, and the Legislature, which many residents at the hearings asked for.",
    ],
    against: [
      "A penalty of about $1.51 million or cuts of that size in FY28, and a larger gap in FY29; the board voted unanimously on November 4 not to pursue Path A's cuts.",
      "The highest spending growth: a level-service budget is 6.10% over this year's.",
      "Closures would likely return, so children could still change schools a year or two later.",
    ],
    risks: [
      "Program and staff cuts land in a few months: layoff notices are due by March 15.",
      "The March 2 budget vote, with a penalty in the tax rate: the district estimates $90 to $638 more a year on a $250,000 home, depending on the town.",
    ],
    signs: "No closure vote reaches two-thirds on January 6.",
    refs: [ref("forum1116", "1:38:11"), ref("meeting1104", "Path A straw poll"), S("slides 5, 7, and 10"), M("1:28-1:47"), ref("deck1201", "slide 8")],
  },
];

// Other ways things could go, and ideas raised in public, not drawn as outcomes.
export const OTHER_IDEAS = [
  { text: "Moretown closes and Fayston does not (Fayston, Waitsfield, and Warren K-6). Possible on January 6, but Fayston was advanced unanimously and most one-closure proposals, including Option C, close Fayston. It would look like outcome 3, with more children changing schools.", refs: [ref("meeting1118", "action items, 4:50-4:57")], link: "#/build?o=FWR&t=6&m=1" },
  { text: "\"Option C\" (Harwood Sustainable Schools Alliance): close one valley school, keep three Pre-K to 6, and look later at bringing Waterbury's elementary school into Crossett Brook. This is outcome 3, with a later Crossett Brook project.", refs: [ref("meeting1201", "public comment")] },
  { text: "Asking the state for a good-cause exemption from the penalty (a December 3 speaker, citing S.220). S.220 would have let the Secretary of Education waive a penalty for good cause or causes beyond a district's control, and lowered the threshold to 112%. It passed the Senate but stalled in the House Ways and Means Committee and did not become law. Act 169, the law passed instead, has no good-cause exemption: it lowers the threshold step by step (115.5% of the base in FY28 to 112.5% in FY32) and leaves out payments only on bonds voters approved before July 1, 2026. On December 7 a resident said, from legislators' emails, that S.220 is being discussed again and that a state senator plans to introduce a bill when the session opens on January 6, the day of the closure votes; nothing is on the record yet.", refs: [H("public comment"), C("public comment"), ref("s220", "Sec. 2, 32 V.S.A. § 5401(12)(C)(iii); bill status"), ref("act169", "Secs. 2, 7, 16")] },
  { text: "Waitsfield as a grades 4-6 school, with the other valley schools Pre-K to 3 (a resident, December 2; on December 7 the same idea with Warren as Pre-K to 3 and Moretown and Fayston closed).", refs: [M("public comment"), C("public comment")] },
  { text: "Grades 5-6 split between Crossett Brook and Warren, with Brookside's children moved into Crossett Brook within two years without a bond: seven buildings down to four (Macon Phillips, a Warren board member, on December 7, as his own plan and \"a starting point\"; he said it leaves Warren's children unmoved, \"a giant equity issue\").", refs: [C("1:00:15")] },
  { text: "Crossett Brook's 5th and 6th graders to Brookside for one year, so Crossett Brook can be renovated empty and then take Brookside's Pre-K to 6, with three valley schools kept (a resident, December 7). Or, with one valley closure, moving Brookside into a largely empty Crossett Brook for FY29 (another resident, December 7).", refs: [C("public comment")] },
  { text: "One Pre-K-4 school at Crossett Brook and one in the valley, with Harwood as a grades 5-12 campus (a resident, December 2).", refs: [M("public comment")] },
  { text: "A closed building as a Pre-K and child care hub run with the town, as some other Vermont towns have done (two board members, December 2).", refs: [M("3:34-3:37")] },
  { text: "A valley building as a grades 5-6 center for the whole district: see the Options page.", link: "#/options?at=option-center56", refs: [] },
];
