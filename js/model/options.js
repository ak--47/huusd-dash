// Options beyond "Path A or Path B", each a complete plan the model can score the same way.
// Wording is neutral: each option says what it does and what is uncertain about it.

import { PAIRS } from "../../data/district-scenarios.js";
import { ref } from "../../data/sources.js";
import { PLAN_A, makePlan, pathB } from "./plans.js";

export const OPTIONS = [
  {
    id: "A",
    group: "district",
    name: "Path A",
    what: "Keep all seven buildings and make the full cut from programs and services.",
    plan: PLAN_A,
    notes: ["Cuts $1.36M from transportation (daily routes, field trips, and technical-school rides; the deck does not say which routes would end), ends district Pre-K classes, and cuts athletics and activities by 70%."],
  },
  {
    id: "B",
    group: "district",
    name: "Path B",
    what: "Close two of the four valley elementary schools and move Crossett Brook's 7th and 8th graders to Harwood. Twelve versions: six pairs of schools, with grades 5-6 at Crossett Brook or in the valley.",
    family: PAIRS.flatMap((pair) => [pathB(pair, 4), pathB(pair, 6)]),
    notes: ["On November 18 the board sent Moretown and Fayston to closure hearings, so Waitsfield + Warren are the schools proposed to stay open (a November 4 straw poll had chosen Moretown + Warren). The closure votes are set for January 6: Fayston for fall 2027, and Moretown for fall 2027 or, as a fallback, fall 2028."],
  },
  {
    id: "B-FW-K6",
    group: "b-variant",
    name: "Path B, grades 5-6 stay in the valley: Fayston + Warren",
    what: "Fayston and Warren stay open as K-6 schools. Waitsfield children go to Fayston; Moretown children go to Brookside and Crossett Brook in Waterbury and Duxbury. Portable classrooms at Fayston and Brookside.",
    plan: makePlan({ ...pathB(["FES", "WRN"], 6), id: "B-FW-K6", portables: { FES: 2, BPS: 1 } }),
    notes: [
      "Passes the wastewater test as the slides apply it (students only), once the slide's totals are corrected. If staff count, as they do in Fayston's permit and normally in Brookside's occupancy limit, it is over at both.",
      "Includes about 2 portable units at Fayston and 1 at Brookside, enough to reach the consultant's classroom capacity.",
    ],
    refs: [ref("deck", "slides 29 and 32"), ref("permitFES", "PDF p. 8")],
  },
  {
    id: "B-MW-K6",
    group: "b-variant",
    name: "Path B, grades 5-6 stay in the valley: Moretown + Waitsfield, if Waitsfield's limit is 300 students",
    what: "Moretown and Waitsfield stay open as K-6 schools. Fayston and Warren children go to Waitsfield. Uses the 300-student limit in Waitsfield's 1991 state permit instead of the 230 on the slides.",
    plan: makePlan({ ...pathB(["MES", "WES"], 6), id: "B-MW-K6", septicWES: true, portables: { WES: 4, MES: 1 } }),
    notes: [
      "Waitsfield would hold 297 students: under the 1991 permit's 300 if staff are not counted, about 50 over if they are. A 1996 letter in the state's permit file says 230, and the slides use 230.",
      "Includes about 4 portable units at Waitsfield and 1 at Moretown, enough to reach the consultant's classroom capacity.",
    ],
    refs: [ref("permitWES", "PDF p. 12, condition 1.2"), ref("permitWES1996", "PDF pp. 9-10"), ref("deck", "slide 23")],
  },
  {
    id: "B-center",
    group: "b-variant",
    name: "Pre-K center plan: close Fayston, turn a second valley building into the district's Pre-K center, and merge the middle schools",
    what: "Fayston closes, and one more valley school stops teaching K-6 and becomes the Pre-K center for the whole district, Brookside's Pre-K included. The two other valley schools and Brookside each teach K-6: Crossett Brook's 5th and 6th graders move to Brookside and every 7th and 8th grader goes to Harwood, so Crossett Brook's building holds no classes. Suggested by residents after the site launched, in two versions, and scored the same way as the others.",
    // the first version is the card's plan (Build's "Pre-K center plan" starting point)
    plan: makePlan({
      id: "B-center",
      open: ["WES", "WRN"],
      valleyTop: 6,
      msMerge: true,
      bpsTop: 6,
      prekCenter: { school: "MES", scope: "all" },
      split: { fayston: { WRN: 0.33 }, moretown: { BPS: 0.33 } },
    }),
    versions: [
      {
        id: "B-center",
        center: "MES",
        name: "Moretown as the Pre-K center",
        what: "Waitsfield and Warren teach K-6. About two thirds of Fayston's children go to Waitsfield and a third to Warren; about two thirds of Moretown's K-6 children go to Waitsfield and a third to Brookside.",
        notes: [
          "Savings: the district's December 1 figures for closing two valley schools ($1,754,875, an upper limit here) and for the merger with grades 5-6 kept in the valley ($1,225,282), minus Moretown's building operating costs ($185,868, not counting custodial staff). That is $1,280,366 over the target on paper.",
          "Brookside would hold about 461 students: under its occupancy of 480 counting students only, over it if staff count (about 553 with our staff estimate), and 62 over the consultant's classroom capacity of 399. Waitsfield would hold about 252: 22 over the slides' 230, under the 1991 permit's 300 (about 297 with our staff estimate, which that permit does not count), and 78 over the consultant's 174. Fitting Waitsfield under 230 would take a permit increase or sending about 22 more children to Warren, which has room. Warren (about 116) and Moretown (118 Pre-K children) are within every limit. Reaching the consultant's classroom space would take about 2 portable units each at Brookside and Waitsfield.",
          "If Crossett Brook keeps its 5th and 6th graders instead (a choice in Build a plan): Brookside holds about 315 and needs no portables, Crossett Brook about 146, Waterbury and Duxbury children attend 4 K-12 schools instead of 3, and 64 fewer students change schools.",
        ],
      },
      {
        id: "B-center-WES",
        center: "WES",
        name: "Waitsfield as the Pre-K center",
        what: "Waitsfield's building, near the middle of the valley, is the Pre-K center; Moretown and Warren teach K-6. About 80% of Waitsfield's K-6 children go to Moretown and 20% to Warren; about 80% of Fayston's go to Warren and 20% to Moretown. Those shares are a starting point some families suggested.",
        plan: makePlan({
          id: "B-center-WES",
          open: ["MES", "WRN"],
          valleyTop: 6,
          msMerge: true,
          bpsTop: 6,
          prekCenter: { school: "WES", scope: "all" },
          receiving: { waitsfield: "MES" },
          split: { waitsfield: { WRN: 0.2 }, fayston: { MES: 0.2 } },
        }),
        notes: [
          "Savings: the same district figures, minus Waitsfield's building operating costs ($196,038, about $10,000 more than Moretown's). That is $1,270,196 over the target on paper.",
          "Waitsfield's disputed wastewater limit stops mattering: its 118 Pre-K children fit under 230 or 300. Moretown would hold about 238 K-6 students: 3 over the slides' 235 (about 3 more Waitsfield children going to Warren would bring it under) and 73 over the consultant's 165. Warren would hold about 176: under its 237, and 21 over the consultant's 155. Brookside would hold about 415: under its occupancy of 480 counting students only, over it if staff count (about 498 with our staff estimate), and 16 over the consultant's 399. Under the permits' reading, which counts staff at Moretown and Warren, no split of these two towns fits both schools: one is always slightly over. Reaching the consultant's classroom space would take about 2 portable units at Moretown, 1 at Warren, and 1 at Brookside.",
          "About 351 K-12 students change schools, 52 fewer than with Moretown as the center, because Moretown's children stay where they are. Waitsfield and Fayston children would attend 4 K-12 schools; everyone else 3.",
        ],
      },
    ],
    notes: [
      "The closure figure is an upper limit: the district's figure for closing two schools assumes valley 5th and 6th graders move to Crossett Brook, and here they stay in the valley. The merger figure is the district's for grades 5-6 kept in the valley; it is our estimate here, since Crossett Brook's own 5th and 6th graders move to Brookside too. Nothing is counted for an empty Crossett Brook: the district has published no operating cost for it, and an empty building still needs heat, power, and upkeep, more so during repairs.",
      "Pre-K staff: the district's Path B tables already plan Pre-K classes in both valley schools that stay open, so its savings figure likely still pays for Pre-K teachers; here they would teach at the center instead. Not counted: staff a Pre-K-only building may need, such as a custodian, office staff, or a nurse. The margin over the target is the room for those costs, and less if closing two K-6 schools saves less than the district's figure.",
      "No portable classrooms are included; either version would need about 4 units to reach the consultant's classroom space, about $1.2M to $1.4M over two years, a one-time cost outside the yearly savings (step 6 in Build a plan adds them). The splits are estimates: the district's tables send most of a town to one school, and we do not know where families live. Build a plan lets you set each share to the percent. Waterbury and Duxbury 3- and 4-year-olds would go to the center for Pre-K, unless it serves valley families only.",
      "On October 28 a board member asked to see versions with Pre-K in one of the closed buildings instead of in the schools that stay open. An administrator offered to bring one, adding that it \"would be keeping a building. So our numbers are going to be going down.\"",
      "At the November 2 committee meeting, a board member said moving Crossett Brook's 5th and 6th graders back to Brookside was looked at last year and \"was going to be incredibly challenging and tight squeeze... it wasn't logistically feasible,\" with concerns about the cafeteria. The superintendent said that for Brookside he \"would go with the functional capacity,\" the consultant's 399, rather than the occupancy of 480. On moving Pre-K to a building of its own he said: \"We would not recommend that for next year without... a lot of further work and research.\"",
    ],
    refs: [ref("deck", "slide 22"), ref("deck1201", "slides 8 and 11"), ref("deck", "slides 27-32"), ref("truexCap", "Capacities"), ref("meeting1028", "Pre-K in a separate building"), ref("meeting1102", "Brookside and Pre-K")],
  },
  {
    id: "K6x3-center",
    group: "other",
    name: "Three valley K-6 schools and a Pre-K center: keep every building, merge the middle schools",
    what: "Waitsfield's building becomes a Pre-K center for valley families; Fayston, Moretown, and Warren teach K-6, and grades 5-6 stay in the valley. Crossett Brook's 7th and 8th graders move to Harwood. No building closes. Waitsfield's K-6 children go to the nearest open school, Fayston, unless you split them in Build a plan. Suggested by a resident, who proposed testing each valley building as the center, Waitsfield first because it sits near the middle of the valley.",
    plan: makePlan({ id: "K6x3-center", open: ["FES", "MES", "WRN"], valleyTop: 6, msMerge: true, prekCenter: { school: "WES", scope: "valley" } }),
    notes: [
      "Savings: the district's December 1 figures for closing one valley school with the middle schools merged and grades 5-6 kept in the valley ($2,213,440 in all), minus Waitsfield's building operating costs ($196,038). That is about $2.02M: about $503,000 over the target and about $19,000 over the stricter one, which counts older bond payments (December 16 figures). With Fayston, Moretown, or Warren as the center instead, only the building's operating costs change. For one closure the district projects about $2.03 million more to cut in FY29, before the cost of keeping a Pre-K building open.",
      "Its suggester proposed accepting a smaller budget increase or penalty in FY28 while the state's funding formula changes. On November 2 the superintendent said of moving Pre-K: \"We would not recommend that for next year without... a lot of further work and research.\"",
      "Every building stays in use, so its deferred maintenance stays too. Fayston would hold about 190 K-6 students: under its 250 on the slides, and 51 over the consultant's 139. Moretown (137) and Warren (87) have room, so a split of Waitsfield's children would ease Fayston. Brookside keeps its own Pre-K.",
    ],
    refs: [ref("deck1201", "slides 8-10"), ref("deck1216", "slide 13"), ref("deck", "slide 23"), ref("truexCap", "Capacities")],
  },
  {
    id: "MS-only",
    group: "other",
    name: "Merge the middle schools, keep all four valley schools",
    what: "Crossett Brook's 7th and 8th graders move to Harwood. No valley school closes. The rest of the savings would come from cuts or a penalty.",
    plan: makePlan({ id: "MS-only", msMerge: true }),
    notes: ["Uses the district's December 1 figure for the merger with valley 5th and 6th graders kept in the valley: $1,225,282 and 13 positions."],
    refs: [ref("deck1201", "slide 8")],
  },
  {
    id: "MS+cuts",
    group: "other",
    name: "Merge the middle schools, keep all four valley schools, and make three smaller cuts",
    what: "Crossett Brook's 7th and 8th graders move to Harwood, every valley school stays open through grade 6, and three of Path A's smaller cuts fill the rest: special programming, the Pre-K tuition model, and athletics and activities. Daily busing and intervention staff stay.",
    plan: makePlan({ id: "MS+cuts", msMerge: true, cuts: ["special", "prek", "athletics"] }),
    notes: [
      "With the December 16 figures, a plan that closes no school and keeps busing can meet the target with the merger and one of Path A's smaller cuts (any but electives alone); this one makes three. The students who change schools are about 130 Crossett Brook 7th and 8th graders, the same students who move in every Path B version, and district Pre-K classes end (about 118 children a year).",
      "Its largest number is the merger. On December 1 the district costed it with valley 5th and 6th graders kept in the valley for the first time: $1,225,282 and 13 positions, against $1,939,361 with them at Crossett Brook. With the three cuts that is $2,638,555, about $1.12 million over the target and about $640,000 over the stricter one (December 16 figures). Against the October target ($3,339,273) it was short. The district has not projected it for FY29.",
      "The three cuts are among those the district called devastating. Special programming (Farm to School, outdoor education, and learning center supports) has not been itemized; the athletics line includes $85,000 of athletic travel; and the district says private Pre-K programs lack room.",
    ],
    refs: [ref("deck", "slide 13"), ref("deck1201", "slide 8")],
  },
  ...["FES", "MES", "WES", "WRN"].map((closed) => ({
    id: `MS+close-${closed}`,
    group: "one-closure",
    closed,
    name: `Merge the middle schools and close one valley school`,
    what: "Crossett Brook's 7th and 8th graders move to Harwood, and one valley school closes; its students go to the nearest open school. Grades 5-6 stay in the valley.",
    plan: makePlan({ id: `MS+close-${closed}`, msMerge: true, open: ["FES", "MES", "WES", "WRN"].filter((x) => x !== closed) }),
    notes: [
      "Savings: the district's December 1 figures for this plan: $988,158 for closing one valley school (8 positions) and $1,225,282 for the merger (13), $2,213,440 in all (Path B: $3.69 million and 31). The finance director described Fayston closing; the site uses the figures for each school. With the new student weights the district says it would have no penalty in FY28, counting the debt exclusion. For FY29 it projected on December 16 that a level-service budget would be $715.13 per pupil over the limit, a $1,842,171 penalty, so about $2.03 million more would have to be cut (December 1: $2,840,139).",
      "Earlier figures: about $2.3 million and 21 positions (November 2), then $2,304,281 with a $165,324 penalty and about 24 positions (November 4 and 18). On November 2 the finance director said no portable classrooms would be needed, \"but they're larger, much larger class sizes.\"",
    ],
    refs: [ref("deck1201", "slide 8"), ref("deck1216", "slides 3, 8, and 13"), ref("deck1104", "slides 10-11"), ref("meeting1102", "closing one school"), ref("qdoc", "closing one school")],
  })),
  {
    id: "K4x3",
    group: "other",
    name: "Close one valley school instead of two, with Path B's grades",
    what: "One valley school closes and the other three teach Pre-K to grade 4, with every 5th and 6th grader in the district at Crossett Brook and every 7th and 8th grader at Harwood, as in Path B. The closed school's children go to the nearest open school. Compared with Path B, one more valley building stays open; Crossett Brook is as full as in Path B, which is what the district's merger figure assumes. The district has costed this grade setup only with two closures. Shown with each school closing.",
    // the first version is the card's plan
    plan: makePlan({ id: "K4x3", open: ["MES", "WES", "WRN"], valleyTop: 4, msMerge: true }),
    versions: [
      {
        id: "K4x3",
        closed: "FES",
        name: "Fayston closes",
        what: "Fayston's children go to Waitsfield, whose kitchen already sends meals to Fayston.",
        notes: [
          "Every elementary school stays within the consultant's capacity: Waitsfield about 164 students (of 174), Moretown 124 (of 165), Warren 103 (of 155), Brookside 344 (of 399). Waitsfield would need about 12 single-grade classes for its 11 classrooms; sending about a quarter of Fayston's children to Warren, which has room, would fit both.",
          "Fayston has the most deferred maintenance of the four buildings ($7.35 million, $1.74 million of it priority 1 or near-term) and the fewest classrooms (9). This year's Fayston children in kindergarten to grade 3, about 47, would attend 5 K-12 schools.",
        ],
      },
      {
        id: "K4x3-MES",
        closed: "MES",
        name: "Moretown closes",
        plan: makePlan({ id: "K4x3-MES", open: ["FES", "WES", "WRN"], valleyTop: 4, msMerge: true }),
        what: "Moretown's children go to Waitsfield.",
        notes: [
          "Waitsfield would hold about 193 students, over the consultant's 174. Sending about a quarter of Moretown's children to Brookside (then about 368, of 399) would bring Waitsfield to about 169, though it would still need about 12 single-grade classes for its 11 classrooms. Fayston (95) and Warren (103) have room.",
          "Moretown has the most students of the four (137 in K-6 and 32 in Pre-K), so this version moves the most: about 80 of this year's Moretown children in kindergarten to grade 3 would attend 5 K-12 schools. Moretown has the least priority 1 and near-term repair work of the four ($567,000) and a prep kitchen only.",
        ],
      },
      {
        id: "K4x3-WES",
        closed: "WES",
        name: "Waitsfield closes",
        plan: makePlan({ id: "K4x3-WES", open: ["FES", "MES", "WRN"], valleyTop: 4, msMerge: true }),
        what: "Waitsfield's children go to Fayston.",
        notes: [
          "Fayston would hold about 164 students, over the consultant's 139; sending about two fifths of Waitsfield's children to Warren (then about 131, of 155) would fit both.",
          "Waitsfield's building has the kitchen the board authorized about four years ago (about $1 million) and is the school the town's planned sewer connection, expected by fall 2028, would serve. About 52 of this year's Waitsfield children in kindergarten to grade 3 would attend 5 K-12 schools.",
        ],
      },
      {
        id: "K4x3-WRN",
        closed: "WRN",
        name: "Warren closes",
        plan: makePlan({ id: "K4x3-WRN", open: ["FES", "MES", "WES"], valleyTop: 4, msMerge: true }),
        what: "Warren's children go to Waitsfield.",
        notes: [
          "Every elementary school stays within the consultant's capacity, with enough classrooms for single-grade classes: Waitsfield about 160 students (of 174), Fayston 95, Moretown 124, Brookside 344.",
          "Warren is the largest valley building (14 classrooms and a cafeteria). Its children would have the longest drive to their new school of the four versions, about 13 minutes by car from Warren village to Waitsfield, against 8 or 9 in the others. About 49 of this year's Warren children in kindergarten to grade 3 would attend 5 K-12 schools, and Warren's Pre-K children would move too.",
        ],
      },
    ],
    notes: [
      "Savings, about $2.93 million, an estimate: the district's December 1 figure for merging the middle schools with valley 5th and 6th graders at Crossett Brook ($1,939,361), as they would be here (about 256 students in grades 5-6), plus its figure for closing one valley school, $988,158, which it gave for grades 5-6 kept in the valley. That is about $1.41 million over the target and about $929,000 over the stricter one (December 16 figures).",
      "The district has not costed one closure with grades 5-6 at Crossett Brook, so the closure figure here is our estimate: moving those grades out of the valley could change what one closure saves either way. On December 16 the district projected one closure with grades 5-6 kept in the valley to need about $2.03 million more in cuts in FY29 ($2.21 million saved in FY28); this version saves more, about $714,000, because the merger figure is larger, but it has not been projected. The board's question-and-answer document says closing one school \"does not look like it would save enough money to make it worthwhile,\" because staff would move rather than all be cut, and an administrator said on October 28: \"One building will not get us to where we need to be.\"",
      "When the superintendent said on November 2 that Path B is \"the best option educationally,\" one reason he gave was its grade pattern, which this plan shares: \"K to four buildings, a 5 to six building and a 7 through 12.\" Another was the number of classes per building, and with three valley schools instead of two there would be fewer classes per grade in each. As in Path B, every valley child would attend 4 K-12 schools, and younger children from the closed school would attend 5; this year's 3rd graders there would change schools two years in a row. Valley 5th and 6th graders would ride to Duxbury, about 31 minutes by car from Warren village before bus stops; routes have not been modeled, and the consultant's planning guideline is 45 minutes at most for elementary riders.",
      "Three valley buildings stay open instead of two, so shared staff such as nurses and specialists are spread over more buildings than in Path B. The superintendent said on November 2 that with one closure \"you would have to take that capacity probably from Crossett Brook, who is a full-time nurse now... There's not an even split.\" Pre-K stays in district schools, as the administration recommended for next year; our counts put 30 Pre-K children at each open valley school (42 at Warren), the district's planning numbers. Where Moretown stays open, its meals still come from Harwood by car; the superintendent said the district would need other options.",
    ],
    refs: [
      ref("deck1201", "slides 8-11"),
      ref("deck1216", "slide 13"),
      ref("meeting1102", "closing one school"),
      ref("qdoc", "closing one school"),
      ref("meeting1028", "closing one school"),
      ref("truexCap", "Capacities"),
      ref("deck", "slides 21-24"),
      ref("osrm", "table service, towns and schools"),
    ],
    // the caveat Start here shows under the card's measures
    startNote: "The district has not costed one closure with grades 5-6 at Crossett Brook; its question-and-answer document says closing one school \"does not look like it would save enough money to make it worthwhile.\"",
  },
  {
    id: "center56",
    group: "other",
    name: "Grades 5-6 center in the valley: close Fayston and empty Crossett Brook for repairs",
    what: "Fayston closes. Two valley schools teach Pre-K to grade 4, and the third becomes a grades 5-6 school for the whole district: valley 5th and 6th graders and Crossett Brook's own. Every 7th and 8th grader goes to Harwood, so Crossett Brook's building holds no classes and is free for renovation. Brookside stays Pre-K to 4 until a renovated Crossett Brook can take it. The grade setup is the one the administration and principals recommend (Pre-K to 4, 5-6, 7-12); only the 5-6 building differs. Suggested by a resident after the November 4 meeting, shown with each valley building as the center, and scored the same way as the others.",
    // the first version is the card's plan (Build's "Grades 5-6 center" starting point)
    plan: makePlan({ id: "center56", open: ["MES", "WRN"], valleyTop: 4, msMerge: true, center56: "WES" }),
    versions: [
      {
        id: "center56",
        center56: "WES",
        name: "Waitsfield as the grades 5-6 center",
        what: "Moretown and Warren teach Pre-K to 4, the pair the board's November 4 straw poll chose (on November 18 the board advanced Moretown for closure instead). Waitsfield's building, near the middle of the valley, teaches grades 5 and 6.",
        notes: [
          "Savings: the district's December 1 Path B figures, minus Waitsfield's building operating costs ($196,038). That is $1,984,275 over the target on paper.",
          "Waitsfield would hold about 256 5th and 6th graders: 26 over the slides' 230, under the 1991 permit's 300, and 82 over the consultant's 174. They need about 12 classes and Waitsfield has 11 classrooms, so about one portable unit (two rooms), or a room now used for something else. The town sewer the school is to join by about fall 2028 would end the wastewater question. Waitsfield has a full kitchen. Moretown (about 134) and Warren (about 227) match the district's November 4 classroom chart for this pair: Moretown needs 6 of its 11 classrooms and Warren 12 of its 14. (The district's November 18 count for fall 2027, with grades 5-6 at Crossett Brook rather than Waitsfield, has Moretown using all 11.) Warren is over its 237 if staff count, as its permit says.",
          "By car, Waitsfield is about 21 minutes from Waterbury village and 13 from Warren village; in Path B, valley 5th and 6th graders ride to Duxbury, about 31 minutes from Warren village.",
        ],
      },
      {
        id: "center56-WRN",
        center56: "WRN",
        name: "Warren as the grades 5-6 center",
        what: "Moretown and Waitsfield teach Pre-K to 4. Warren's building, the largest in the valley (14 classrooms), teaches grades 5 and 6.",
        plan: makePlan({ id: "center56-WRN", open: ["MES", "WES"], valleyTop: 4, msMerge: true, center56: "WRN" }),
        notes: [
          "Savings: the same figures, minus Warren's building operating costs ($183,521). That is $1,996,792 over the target on paper.",
          "Warren is the only valley building with room for the 12 classes on the district's count of classrooms. Its 256 students would be 19 over its permit of 237 even without staff, which its permit counts, and 101 over the consultant's 155. Waitsfield would hold about 217 children in Pre-K to 4: under 230, but 13 classes for 11 classrooms; on the district's chart for this pair, sending some children to Moretown, which has room, would fit both.",
          "Warren is the farthest valley school from Waterbury: about 35 minutes by car from Waterbury village.",
        ],
      },
      {
        id: "center56-MES",
        center56: "MES",
        name: "Moretown as the grades 5-6 center",
        what: "Waitsfield and Warren teach Pre-K to 4, the pair the board's scores ranked first. Moretown's building, the closest valley school to Waterbury, teaches grades 5 and 6.",
        plan: makePlan({ id: "center56-MES", open: ["WES", "WRN"], valleyTop: 4, msMerge: true, center56: "MES" }),
        notes: [
          "Savings: the same figures, minus Moretown's building operating costs ($185,868). That is $1,994,445 over the target on paper.",
          "Moretown would hold about 256 5th and 6th graders: 21 over its 235 even without staff, 91 over the consultant's 165, and 12 classes for 11 classrooms. Its kitchen is a prep kitchen whose meals come from Harwood by car. Waitsfield would hold about 239 children in Pre-K to 4, over the slides' 230 and the consultant's 174.",
          "About 17 minutes by car from Waterbury village, and 23 from Warren village. This version moves the most students next fall (about 497 in K-12).",
        ],
      },
    ],
    notes: [
      "How the savings are figured, an estimate: the staffing is Path B's (Pre-K to 4 in two valley schools, every 5th and 6th grader in one building, every 7th and 8th grader at Harwood), so we use the district's Path B figures and give back the center building's operating costs, as for the Pre-K center plan. Nothing is counted for emptying Crossett Brook: the district has published no operating cost for it, and an empty building still needs heat, power, and upkeep. Busing changes too: about 131 Waterbury and Duxbury 5th and 6th graders would ride to the valley, instead of about 125 valley children riding to Duxbury; neither is costed.",
      "It moves more students next fall than Path B: about 460 to 500 in K-12, against 352 to 398 in the Pre-K to 4 versions of Path B, because Crossett Brook's current 5th graders and Brookside's 4th graders go to the center instead of Crossett Brook, and Crossett Brook's 7th graders go to Harwood. Every child would attend 4 K-12 schools, as in Path B, and younger Fayston children 5.",
      "Why a resident suggested it: the administration's long-term plan moves Brookside into Crossett Brook, and its principals named \"potential relocation of the Waterbury Duxbury Elementary School to the current CBMS campus\" among the changes their recommended grade setup leaves room for. A board member's published notes say Crossett Brook could not then hold valley 5th and 6th graders too: Brookside plus Crossett Brook's own 5th and 6th graders is about 470 students, the consultant modeled room for up to 515 with a small addition, and adding about 125 valley children comes to about 600. A 5-6 center in the valley gives those grades a home that does not depend on that sequence.",
      "Its weak points: renovating Crossett Brook needs a bond, and under Act 169 payments on a new bond count against the threshold; the superintendent said on November 4 that construction takes years from planning to opening. Until then Crossett Brook stands empty and Brookside keeps its building. No district table or costing covers this plan, every center building is over the consultant's capacity, and on the slides' limits the center is over its wastewater number in every version.",
    ],
    refs: [ref("deck1201", "slide 11"), ref("deck1104", "slides 6-9"), ref("meeting1104", "principals' letter"), ref("maconScores", "Why sequence matters"), ref("meeting1104", "bonds and construction"), ref("truexCap", "Capacities"), ref("osrm", "table service, towns and schools")],
    startNote: "No district table or costing covers this plan. Renovating Crossett Brook needs a bond, which under Act 169 counts against the threshold.",
  },
  {
    id: "two-only",
    group: "other",
    name: "Close two valley schools, keep both middle schools",
    what: "Two valley schools close; Crossett Brook stays a grades 5-8 school. Shown here for Moretown + Warren staying open, with valley 5th and 6th graders at Crossett Brook.",
    plan: makePlan({ id: "two-only", open: ["MES", "WRN"], valleyTop: 4 }),
    notes: ["Uses the district's December 1 figure for closing two valley schools, $1,754,875. That is about $241,000 over the target and about $244,000 short of the stricter one, which counts older bond payments (December 16 figures). The district has not projected it for FY29."],
  },
];
