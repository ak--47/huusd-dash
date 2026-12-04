import { ref } from "./sources.js";

// FY28 = the 2027-28 school year. FY27 = 2026-27 (this year).
//
// The district's figures as of the December 2, 2026 board meeting (meeting1202), on top of the December 1 closure
// hearing's (deck1201). December 1 brought new student weights, actual salaries of the staff who would be cut, the
// 2.5% health insurance rate, and the debt exclusion. On December 2 the finance director gave newer state numbers
// (version 4 of the weighted pupils, released at 4:10 PM on December 1: 2,610.11; the FY28 threshold raised from
// $16,562 to $16,746 by the December 1 tax letter) and restated the three budgets against them. The budgets and the
// savings did not change. Her December 2 slides were posted with the agenda; this site has only what was said aloud.
// She called the figures "a snapshot in time": the yield, the final student weights (January), and the threshold can
// still move them.
export const BUDGET = {
  fy27: 51884847, // printed as the "Level Funded (Cap EST)" budget at 0% year over year
  threshold: 16746, // FY28 excess spending threshold, dollars per pupil, as of December 2 (was $16,562)
  thresholdSrc: ref("meeting1202", "budget update, 1:48-1:51"),
  firstCut: 3339273, // the cut the district gave from October 14 to November 18 (deck slide 10); history only
  slide4Cut: 3039273, // December 1 slide 4, which the finance director called the original September snapshot, updated for health care
  pupils: 2610.11, // weighted pupils, version 4 (meeting1202, 2:13); 2,604.45 on December 1
  pupilsSrc: ref("meeting1202", "budget update, 2:13"),
  exclusionPerPupil: 193, // "debt exclusion of $193 per pupil" (deck1201 slide 9)
  exclusionSrc: ref("deck1201", "slides 7 and 9"),
  yield: 10613, // "Updated Yield released today" (deck1201 slide 6)
  src: ref("meeting1202", "budget update, 3:11-3:13"),
  // December 1 (deck1201 slides 6, 9, 12, 14), before the newer weights and threshold.
  december1: { threshold: 16562, pupils: 2604.45, levelOver: 697.36, penalty: 1816235, oneUnder: 121.79, twoUnder: 527.62, src: ref("deck1201", "slides 6, 9, 12, and 14") },
  // The three budgets the district priced on December 1 (slide 14, with slides 9 and 12 for the closures), measured
  // against the limit on December 2. The level-service penalty, said as "$1.2 million", is our arithmetic:
  // $475.93 x 2,610.11 = $1,242,230. On December 2 the one- and two-closure figures appear not to take off the debt
  // exclusion, while the no-closure figure does (as on December 1): see the Budget page.
  scenarios: [
    {
      id: "level-service",
      name: "No school closures",
      plain: "Keep every school open and every program and position (level service)",
      budget: 54924120,
      growth: 0.05858,
      perPupil: 17221.93,
      perPupilVsThreshold: 475.93,
      penalty: 1242230,
      fte: 0,
      src: ref("meeting1202", "budget update, 3:11-3:13"),
    },
    {
      id: "one-closure",
      name: "1 school closure",
      plain: "Close one valley school, keep grades 5-6 in the valley, merge the middle schools",
      budget: 52790680,
      growth: 0.01746, // printed with a downward arrow on December 1; the finance director corrected it to an increase
      perPupil: 16633.66, // as said on December 2: spending divided by the older count (about 2,605), as a board member noted; with 2,610.11 it is about $16,597.59, $148.41 under
      perPupilVsThreshold: -148.41,
      penalty: 0,
      fte: 21,
      src: ref("meeting1202", "budget update, 2:11-2:12"),
    },
    {
      id: "two-closures",
      name: "2 school closures (Path B)",
      plain: "Close two valley schools, move grades 5-6 to Crossett Brook, merge the middle schools",
      budget: 51229883,
      growth: -0.01262,
      perPupil: 15999.61, // our arithmetic: $16,746 less $746.39 (said as "$16,000")
      perPupilVsThreshold: -746.39,
      penalty: 0,
      fte: 31,
      src: ref("meeting1202", "budget update, 2:43-2:45"),
    },
  ],
  // FY29 (2028-29), the district's projections on December 1. The threshold rises to $16,843.
  fy29: {
    threshold: 16843,
    oneClosure: { budget: 55630819, growth: 0.0538, perPupilVsThreshold: 1044.06, penalty: 2681125, cutsNeeded: 2840139, src: ref("deck1201", "slide 10") },
    twoClosures: { budget: 52254481, growth: 0.02, perPupil: 16587, perPupilVsThreshold: -255.71, penalty: 0, src: ref("deck1201", "slide 13") },
  },
  // The October 14-28 cards (deck slide 10), before the health insurance update and the new student weights.
  october: [
    { id: "level-service", name: "Level service", budget: 55224120, growth: 0.06436, perPupilVsThreshold: 1081, penalty: 2773267 },
    { id: "inflation", name: "Projected inflation", budget: 53285738, growth: 0.027, perPupilVsThreshold: 172, penalty: 445340 },
    { id: "level-funded", name: "Level funded (at the threshold)", budget: 51884847, growth: 0, cut: 3339273, perPupilVsThreshold: -25.67, penalty: 0 },
    { id: "consolidation", name: "Consolidation (Path B)", budget: 51294651, growth: -0.01138, perPupilVsThreshold: -255.76, penalty: 0 },
  ],
  octoberSrc: ref("deck", "slides 10 and 20"),
};

// Path A: the "high impact reductions" (deck slide 13). They add up to the October target, $3,339,273, exactly.
// The board dropped Path A on November 4.
export const PATH_A_CUTS = {
  src: ref("deck", "slide 13"),
  total: 3339273,
  items: [
    {
      id: "transport",
      name: "Transportation and bus routes",
      amount: 1360000,
      detail: "Daily routes, field trip travel, and transportation to the technical school",
    },
    {
      id: "special",
      name: "Special programming",
      amount: 583516,
      detail: "Farm to School, outdoor education, and learning center supports",
    },
    {
      id: "prek",
      name: "Pre-K tuition-only model",
      amount: 517000,
      detail: "Ends Pre-K classes in district schools; families get public tuition for private programs, and the district says the change \"limits capacity\"",
    },
    {
      id: "staff",
      name: "Academic and behavioral support staff",
      amount: 456000,
      detail: "Fewer intervention teachers and classroom aides, and less extra help for students who are behind or need behavior support",
    },
    {
      id: "athletics",
      name: "Athletics and activities like theater, music, and clubs (70% cut)",
      amount: 312757,
      detail: "Coaches, officials, theater, music, and student clubs",
    },
    {
      id: "electives",
      name: "Electives and technology",
      amount: 110000,
      detail: "Fewer course offerings, software, and hardware",
    },
  ],
  // The deck's own words (slide 13, under "DEVASTATING IMPACT ON STUDENTS & COMMUNITIES").
  impact: [
    "Access and equity: \"severe transportation & Pre-K barriers\" that \"disproportionately affect vulnerable families.\"",
    "Student development: \"widespread loss of sports, arts, electives, hands-on learning, and intervention support.\"",
    "School community: \"eroded support structures, strained classroom environments, and loss of shared traditions.\"",
  ],
};

// Path B: the two consolidations. December 1 deck, slide 11, "using actual salaries" of the staff who would be cut
// (the finance director: "very similar to what we projected"). Grades 5-6 from the valley go to Crossett Brook.
export const PATH_B_SAVINGS = {
  src: ref("deck1201", "slide 11"),
  valley: { amount: 1754875, fte: 13, src: ref("deck1201", "slide 11") },
  middle: { amount: 1939361, fte: 18, src: ref("deck1201", "slide 11") },
  total: 3694236,
  fteTotal: 31,
  // October 28 to November 18 (deck slides 17-19), with average salaries.
  before: { valley: 1826527, valleyFte: 16, middle: 2102942, middleFte: 16.5, total: 3929469, fte: 32.5, src: ref("deck", "slides 17-19") },
};

// The November 2 health insurance update: next year's increase came in at about 2.5% (one plan 2.9%), "roughly a
// $300,000 savings in our level service." From November 4 the district's level-service budget includes it
// ($54,924,120). It is in every December 1 figure, so the site no longer offers it as a separate choice.
export const HEALTH_UPDATE = {
  amount: 300000,
  perPupilBefore: 1081,
  perPupilAfter: 962.81,
  levelService: 54924120,
  src: ref("meeting1102", "health insurance update"),
  deckSrc: ref("deck1104", "slide 3"),
};

// One valley closure, with valley 5th and 6th graders kept in the valley and the middle schools merged (Crossett
// Brook keeps only its own 5th and 6th graders). December 1 deck, slide 8: $988,158 and 8 positions for the
// elementary consolidation, $1,225,282 and 13 for the merger, about $2,213,440 and 21 in all. The finance director
// described Fayston closing (Moretown and Warren Pre-K to 6, Waitsfield K-6). Slide 9: FY28 budget $52,790,680
// (+1.746%), no penalty counting the debt exclusion. That budget is $2,133,440 below level service, $80,000 less
// than the slide 8 savings; the deck does not say why. Slide 10: in FY29 a level-service budget would be $1,044.06
// per pupil over, a $2,681,125 penalty, so about $2,840,139 more would have to be cut.
// Earlier: $2.3 million said on November 2 (21 positions); $2,304,281 on November 4 and 18 (about 24 positions).
export const ONE_CLOSURE = {
  amount: 2213440,
  fte: 21,
  valley: { amount: 988158, fte: 8 },
  middle: { amount: 1225282, fte: 13 },
  src: ref("deck1201", "slide 8"),
  before: { amount: 2304281, fte: 24, src: ref("deck1104", "slide 10") },
};

// The excess spending threshold: a percent of the FY25 statewide spending per pupil, adjusted
// for inflation (deck slides 7 and 38, citing Act 169 of 2026).
export const THRESHOLD_SCHEDULE = {
  src: ref("deck", "slides 7 and 38"),
  law: ref("act169", "sections 6-7"),
  rows: [
    { fy: "FY27", pct: 1.18 },
    { fy: "FY28", pct: 1.155 },
    { fy: "FY29", pct: 1.145 },
    { fy: "FY30", pct: 1.135 },
    { fy: "FY31", pct: 1.13 },
    { fy: "FY32+", pct: 1.125 },
  ],
  note: "The steps from FY30 on apply only if the planned new funding formula has not replaced the threshold by then.",
};

// Portable classrooms, as costed by the district (deck slide 26).
export const MODULAR = {
  src: ref("deck", "slide 26"),
  low: 600000,
  high: 700000,
  units: 2,
  classroomsPerUnit: 2,
  note: "~$600K-$700K for two units at two locations (2 classrooms per unit). At the October 28 meeting this was described as the best preliminary quote, covering a two-year period, with site preparation the largest cost.",
};
