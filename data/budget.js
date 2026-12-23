import { ref } from "./sources.js";

// FY28 = the 2027-28 school year. FY27 = 2026-27 (this year).
//
// The district's figures as of the December 16, 2026 board meeting (deck1216, read from the recording's shared screen):
// a line-by-line level-service budget, version 5 of the state's weighted pupils (2,602.35), and new FY29 projections
// against a higher FY29 threshold ($17,053). The savings are still December 1's (deck1201). The finance director
// called the figures "a snapshot in time": the yield, the final student weights (January), and the threshold can
// still move them.
export const BUDGET = {
  fy27: 51884847, // printed as the "Level Funded (Cap EST)" budget at 0% year over year
  threshold: 16746, // FY28 excess spending threshold, dollars per pupil, since December 2 (was $16,562)
  thresholdSrc: ref("deck1216", "slide 7"),
  firstCut: 3339273, // the cut the district gave from October 14 to November 18 (deck slide 10); history only
  slide4Cut: 3039273, // December 1 slide 4, which the finance director called the original September snapshot, updated for health care
  pupils: 2602.35, // weighted pupils, version 5 (deck1216 slide 7); 2,610.11 on December 2, 2,604.45 on December 1
  pupilsSrc: ref("deck1216", "slide 7"),
  exclusionTotal: 484908, // "Total Debt Exclusions" (deck1216 slide 7), printed as $186 per pupil
  exclusionPerPupil: 484908 / 2602.35, // $186.33
  exclusionSrc: ref("deck1216", "slide 7"),
  yield: 10613, // the state's December 1 letter, used for both years on December 16
  src: ref("deck1216", "slides 7-9"),
  // Earlier versions, before the newer weights, threshold, and line-by-line budget.
  december1: { threshold: 16562, pupils: 2604.45, levelOver: 697.36, penalty: 1816235, oneUnder: 121.79, twoUnder: 527.62, src: ref("deck1201", "slides 6, 9, 12, and 14") },
  december2: { pupils: 2610.11, levelService: 54924120, levelOver: 475.93, penalty: 1242230, oneUnder: 148.41, twoUnder: 746.39, src: ref("meeting1202", "budget update, 2:11-3:13") },
  // The three budgets on December 16. The no-closure figure takes off the debt exclusion; two closures' does not.
  // One closure is printed both ways: $245.96 under on slide 8, with $425,455 of debt taken off (not slide 7's
  // $484,908), and $82.47 under on slide 13, with none. perPupilVsThreshold uses slide 13's, the same count as
  // two closures; printedOver is slide 8's.
  scenarios: [
    {
      id: "level-service",
      name: "No school closures",
      plain: "Keep every school open and every program and position (level service)",
      budget: 55049348,
      growth: 0.0610,
      perPupil: 17327.75,
      perPupilVsThreshold: 581.75,
      penalty: 1513923,
      fte: 0,
      src: ref("deck1216", "slide 7"),
    },
    {
      id: "one-closure",
      name: "1 school closure",
      plain: "Close one valley school, keep grades 5-6 in the valley, merge the middle schools",
      budget: 52835908,
      growth: 52835908 / 51884847 - 1,
      perPupil: 16663.53,
      perPupilVsThreshold: -82.47,
      printedOver: -245.96,
      penalty: 0,
      fte: 21,
      src: ref("deck1216", "slides 8 and 13"),
    },
    {
      id: "two-closures",
      name: "2 school closures (Path B)",
      plain: "Close two valley schools, move grades 5-6 to Crossett Brook, merge the middle schools",
      budget: 51355111,
      growth: 51355111 / 51884847 - 1,
      perPupil: 16094.51,
      perPupilVsThreshold: -651.49,
      penalty: 0,
      fte: 31,
      src: ref("deck1216", "slide 9"),
    },
  ],
  // FY29 (2028-29), the district's projections on December 16: 2,576 weighted pupils (1% fewer) and a threshold of
  // $17,053. growth is our arithmetic from the printed budgets (the finance director said she would recheck the
  // slides' percent changes). cutsNeeded is as she said it, "$2 million, $30,000"; it brings spending under with the
  // $185,489 of debt still counted. The two-closure figure takes no debt off either.
  fy29: {
    threshold: 17053,
    pupils: 2576,
    exclusionTotal: 185489,
    oneClosure: { budget: 55617184, growth: 55617184 / 52835908 - 1, perPupilVsThreshold: 715.13, penalty: 1842171, cutsNeeded: 2030000, src: ref("deck1216", "slide 13"), saidSrc: ref("meeting1216", "1:33-1:36") },
    twoClosures: { budget: 53443271, growth: 53443271 / 51355111 - 1, perPupil: 16996.23, perPupilVsThreshold: -56.77, penalty: 0, src: ref("deck1216", "slide 14") },
    december1: { threshold: 16843, oneOver: 1044.06, onePenalty: 2681125, oneCuts: 2840139, twoUnder: 255.71, src: ref("deck1201", "slides 10 and 13") },
  },
  // Closing two schools at once against one a year apart, if both reach the same FY29 budget (deck1214 slide 13). The
  // slide uses the December 1 one-closure budget, which was $80,000 lower than its savings imply.
  staggered: { twoYearExtra: 1560797, together: [51229883, 52254481], phased: [52790680, 52254481], src: ref("deck1214", "slide 13") },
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

// FY28 homestead tax rates by town, per $100 of assessed value, before state credits (deck1216 slides 10-12): this
// year's rate, then next year's with no closure, one, and two. per250 is the slides' yearly change on a $250,000 home.
// They assume the $10,613 yield and the towns' December 1 appraisal ratios, both of which can change.
export const TAX_1216 = {
  src: ref("deck1216", "slides 10-12"),
  equalized: { fy27: 1.6576, none: 1.6342, one: 1.509, two: 1.4018 },
  towns: [
    { town: "Duxbury", fy27: 2.0572, none: 2.3125, one: 2.1354, two: 1.9836, per250: { none: 638, one: 196, two: -184 } },
    { town: "Fayston", fy27: 2.4757, none: 2.6644, one: 2.4603, two: 2.2855, per250: { none: 472, one: -38, two: -475 } },
    { town: "Moretown", fy27: 1.2439, none: 1.3468, one: 1.2437, two: 1.1553, per250: { none: 257, one: -1, two: -222 } },
    { town: "Waitsfield", fy27: 2.3405, none: 2.4513, one: 2.2635, two: 2.1027, per250: { none: 277, one: -192, two: -595 } },
    { town: "Warren", fy27: 1.1658, none: 1.2016, one: 1.1096, two: 1.0307, per250: { none: 90, one: -141, two: -338 } },
    { town: "Waterbury", fy27: 2.2681, none: 2.5013, one: 2.3097, two: 2.1456, per250: { none: 583, one: 104, two: -306 } },
  ],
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
// than the slide 8 savings; the December 16 budget ($52,835,908) matches the savings. Slide 10: in FY29 a level-service budget would be $1,044.06
// per pupil over, a $2,681,125 penalty, so about $2,840,139 more would have to be cut
// (replaced on December 16; see BUDGET.fy29).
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
