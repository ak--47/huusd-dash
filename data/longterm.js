import { ref } from "./sources.js";

// The long-term picture: where next fall's choice could lead over 5 to 10 years. The five paths follow a sketch by a
// parent in the working group who has attended the meetings, checked step by step against what the board and the
// administration have said. None is a district plan: the board has not adopted a long-term plan. Counts of
// closures, bonds, and building projects are this site's (an estimate of what each path would ask of voters).

const M = (loc) => ref("meeting1202", loc);

// Facts every path starts from.
export const STARTING_POINTS = [
  {
    head: "Next year is covered either way; the year after is not.",
    text: "By the district's figures, closing one valley school (grades 5-6 kept in the valley) or two (grades 5-6 to Crossett Brook), with Crossett Brook's 7th and 8th graders moving to Harwood, both keep the FY28 budget under the state limit. For FY29 the district projects that one closure would need about $2.84 million more in cuts, or pay a penalty of about $2.68 million; two closures would stay under.",
    refs: [M("budget update, 2:11-2:45"), ref("deck1201", "slides 10 and 13")],
  },
  {
    head: "The state limit keeps tightening, unless the state replaces it.",
    text: "As a share of the state's spending base, the threshold falls each year through FY32 (115.5% to 112.5%); in dollars the district projects $16,843 for FY29, against $16,746 for FY28. The new statewide funding formula in Act 73 is scheduled for July 1, 2029 (FY30); the superintendent said that if it takes effect, the threshold goes away and budgets would no longer go to a public vote. Two board members said they do not expect the Legislature to change the threshold much; one of them is somewhat hopeful that new bonds will stop counting against it.",
    refs: [ref("deck", "slides 7 and 38"), M("2:20-2:29"), M("2:46:32"), M("4:01-4:12")],
  },
  {
    head: "New bonds count against the limit.",
    text: "Payments on bonds voters approved before July 1, 2026 are left out of the threshold test; payments on any new bond count. The finance director said about half of the district's current debt comes off the books in FY29 and FY30, which frees room in the budget but does not remove the penalty on new borrowing.",
    refs: [ref("deck1201", "slide 7"), M("4:05-4:11")],
  },
  {
    head: "Every building plan waits on the buildings themselves.",
    text: "Brookside has about $16.7 million of deferred maintenance (a Waterbury board member said it was built in the early 1900s as a high school); Crossett Brook about $10.2 million. A Moretown board member said Harwood needs a bond whatever happens. The superintendent said a renovation takes a year and a half to three years or more from planning to finish, and that emptying Crossett Brook now to renovate it, with no bond in place, would be \"closing it on hope.\"",
    refs: [ref("deck", "slide 25"), ref("truexEval", "Crossett Brook"), M("3:39:28"), M("3:53:37"), M("3:02-3:06")],
  },
  {
    head: "Every closure, including Brookside's, takes the same steps.",
    text: "Three public hearings, at least one in the school's town, ten days' notice, then two-thirds of the board's weighted vote. The board votes on each school separately. Moving Crossett Brook's 7th and 8th graders to Harwood is a separate board decision.",
    refs: [ref("aoa", "Article 6(E)"), M("1:19:24"), M("3:44:06")],
  },
  {
    head: "No long-term plan has been adopted.",
    text: "On December 2 several board members called for a master plan. A Fayston board member proposed that the Building Use & Visioning Committee (tentatively meeting December 7) draft a scope for architects: what it would cost to ready Crossett Brook for Brookside's children (Pre-K to 6), and whether a new valley school or an expanded Waitsfield would cost more. Another member objected to how it was brought forward, a Warren member asked instead for a plan for failure and a plan for success, and the chair made no motion and asked the committee to come back with a clearer proposal.",
    refs: [M("4:16-4:40")],
  },
];

// Step kinds, shown as a word and a color.
export const STEP_KINDS = {
  close: "Closure vote",
  build: "Bond and construction",
  law: "State law or budget",
  move: "Children move",
};

export const PATHS = [
  {
    id: "three-valley",
    n: 1,
    name: "Three valley schools",
    short: "Close one valley school now; later move Brookside into a renovated Crossett Brook.",
    steps: [
      { kind: "close", when: "Fall 2027", text: "Close one valley school. The other three teach Pre-K to 6. Crossett Brook's 7th and 8th graders move to Harwood; Crossett Brook keeps only Waterbury-Duxbury's 5th and 6th graders (about 121 to 130 students)." },
      { kind: "law", when: "FY29 (fall 2028)", text: "Close the FY29 gap of about $2.84 million: more cuts, a penalty, or a change in state law." },
      { kind: "build", when: "Later", text: "Renovate Crossett Brook for Pre-K to 6. The finance director said readying it for Brookside's children is work but \"not a major bond\"; a Waterbury board member said a partly empty Crossett Brook may be easier to renovate." },
      { kind: "close", when: "When Crossett Brook is ready", text: "Close Brookside. Crossett Brook becomes Waterbury-Duxbury's Pre-K to 6 school." },
      { kind: "build", when: "Later", text: "Renovate Harwood." },
    ],
    end: [
      ["Crossett Brook (renovated)", "Pre-K to 6"],
      ["Three valley schools", "Pre-K to 6"],
      ["Harwood Middle", "7-8"],
      ["Harwood High (renovated)", "9-12"],
    ],
    glance: { valley: "3, Pre-K to 6", grades56: "Stay in the valley" },
    counts: { schools: 6, closures: 2, bonds: 2, projects: "2 renovations" },
    moves: [
      "Children at the valley school that closes: move once, in fall 2027.",
      "Valley 5th and 6th graders: stay in the valley.",
      "Brookside children: move to Crossett Brook when it is ready (they would go there for grade 5 anyway).",
    ],
    needs: [
      "Two-thirds of the board to close one valley school on January 6.",
      "About $2.84 million more in FY29 cuts, a penalty, or a change in state law; the FY28 savings alone do not cover FY29.",
      "A Crossett Brook project, and later Brookside's own hearings and two-thirds vote.",
    ],
    for: [
      "The fewest moves and closures, and grades 5-6 stay in the valley; if only one school closes, the superintendent recommended, educationally, that all three stay K-6.",
      "Fewer building projects than paths 4 and 5, and no valley construction. A Moretown board member called that an advantage: \"easier bond selling.\" (When another member suggested three valley schools means one bond against several, the chair answered, \"No, not exactly.\")",
    ],
    against: [
      "The FY29 gap: the district projects about $2.84 million more to cut. A Fayston board member asked whether the board would be \"kicking the can down the road\" and holding the same meetings next year.",
      "Services stay as they are: the finance director confirmed one closure keeps shared specialists (a half-time nurse, music teacher, and librarian per school); two closures would give full-time nurses. The superintendent said the board could ask for more sharing of specialists in exchange for smaller savings.",
      "Crossett Brook runs at about half its size, with its heating and staff costs, until Brookside moves.",
      "A Moretown board member weighed that against the cost of keeping a closed building if its town does not take it; a Duxbury member answered that Duxbury's old school became apartments and a preschool.",
    ],
    open: [
      "Which school would close? On December 2 a Waitsfield member asked why a third school is assumed to be Moretown; the board advanced Moretown and Fayston on November 18.",
      "Could Crossett Brook be ready for Brookside by fall 2028, and how much would that save?",
    ],
    refs: [M("2:11:42"), M("2:00-2:05"), M("2:55:48"), M("3:53:37"), M("3:58:47"), M("4:07:50"), M("4:09:33"), M("4:12-4:14"), ref("deck1201", "slide 10")],
  },
  {
    id: "one-then-two",
    n: 2,
    name: "One closure now, another a year later",
    short: "Close one valley school in 2027; if FY29 forces it, close a second in 2028 and move grades 5-6 to Crossett Brook.",
    steps: [
      { kind: "close", when: "Fall 2027", text: "Close one valley school, as in path 1. Crossett Brook's 7th and 8th graders move to Harwood." },
      { kind: "law", when: "FY29 (fall 2028)", text: "The FY29 gap arrives, and the state limit has not changed." },
      { kind: "close", when: "Fall 2028", text: "Another round of hearings and a two-thirds vote close a second valley school. Valley 5th and 6th graders move to Crossett Brook." },
      { kind: "move", when: "After that", text: "The district is now on the two-closure track: paths 3, 4, or 5." },
    ],
    end: [["Then as in path 3, 4, or 5", ""]],
    glance: { valley: "2 or 1, as in path 3, 4, or 5", grades56: "Valley one more year, then Crossett Brook" },
    counts: { schools: "5 or 4", closures: "3 to 5", bonds: "2 or 3", projects: "As in path 3, 4, or 5" },
    moves: [
      "Children at the first school that closes: move in fall 2027; if the school they moved to closes next, they move again in fall 2028.",
      "Valley 5th and 6th graders: stay in the valley one more year, then move to Crossett Brook in fall 2028, and may move back later (path 4) or to a new building (path 5).",
      "Every later step of paths 3-5 still applies.",
    ],
    needs: [
      "Two closure processes in two school years, each with three hearings and a two-thirds vote.",
    ],
    for: [
      "One more year to plan, to see what the Legislature does, and to price the buildings.",
      "If the Legislature eases the threshold for FY29, the second closure may not be needed (path 1).",
    ],
    against: [
      "Some children change schools in two years running. A Waterbury board member said on December 2: \"If we close another school next year, we're adding an additional move.\"",
      "Another year of hearings, and staff reductions spread over two years.",
    ],
    open: [
      "Would the second school be the one that received the first school's children?",
    ],
    refs: [M("4:14:36"), M("3:58:47"), ref("aoa", "Article 6(E)")],
  },
  {
    id: "two-valley-pk5",
    n: 3,
    name: "Two valley schools, sixth grade at Harwood",
    short: "Close two valley schools now; later Brookside moves to Crossett Brook, 5th grade returns to the valley, and 6th grade joins Harwood Middle.",
    steps: [
      { kind: "close", when: "Fall 2027", text: "Close two valley schools. The two left teach Pre-K to 4. Every 5th and 6th grader goes to Crossett Brook; Crossett Brook's 7th and 8th graders move to Harwood." },
      { kind: "build", when: "Later", text: "Renovate Crossett Brook for Pre-K to 5. A Waitsfield board member asked where its students would go during construction with every 5th and 6th grader there; the finance director said a wing or a floor could still be closed off and renovated." },
      { kind: "build", when: "Later", text: "Renovate Harwood for grades 6-8 and 9-12 (a large project)." },
      { kind: "close", when: "When both are ready", text: "Close Brookside. Crossett Brook teaches Waterbury-Duxbury's Pre-K to 5; valley 5th graders return to the valley schools; every 6th grader goes to Harwood Middle." },
    ],
    end: [
      ["Crossett Brook (renovated)", "Pre-K to 5"],
      ["Two valley schools", "Pre-K to 5"],
      ["Harwood Middle (renovated)", "6-8"],
      ["Harwood High (renovated)", "9-12"],
    ],
    glance: { valley: "2, Pre-K to 5", grades56: "Crossett Brook, then 5th grade back to the valley and 6th to Harwood" },
    counts: { schools: 5, closures: 3, bonds: 2, projects: "2 renovations, Harwood's large" },
    moves: [
      "Children at the two valley schools that close: move once, in fall 2027.",
      "Valley 5th and 6th graders: to Crossett Brook in fall 2027; later 5th graders stay in the valley and 6th graders go to Harwood.",
      "Waterbury-Duxbury 6th graders: to Harwood a year earlier than today.",
    ],
    needs: [
      "Two-thirds of the board to close each of two valley schools on January 6.",
      "Bonds for Crossett Brook and a Harwood renovation large enough for grade 6, then Brookside's hearings and vote.",
      "Room for Pre-K to 5 in two valley buildings without additions: not yet counted. The district's November 18 counts showed Pre-K to 4 fitting both finalist pairs; its November 4 chart showed every pair short of rooms for Pre-K to 6.",
    ],
    for: [
      "Stays under the limit in FY29 by the district's projection, with full-time nurses at both valley schools and Crossett Brook.",
      "No valley construction, if Pre-K to 5 fits.",
      "A Warren board member argued for two valley schools so that, even if no bond ever passes, the savings can go to the schools that remain; a Duxbury member said two valley schools leave the district better able to afford a bond once older debt is paid off.",
    ],
    against: [
      "Valley 5th graders spend a few years in Duxbury, then return; 6th graders end up at Harwood.",
      "Rests on a large Harwood renovation.",
      "The superintendent's stated drawback of two closures: \"a larger change to families and students, the schools they're attending and the travel time.\" The district's December 1 slides also list more communities affected and longer rides for some students. This applies to paths 4 and 5 too.",
      "A closed valley building has to be kept up unless its town takes it.",
    ],
    open: [
      "Does Pre-K to 5 fit in the two valley buildings? Nobody has counted it.",
    ],
    refs: [ref("deck1201", "slides 13 and 14"), M("2:34-2:36"), M("3:06-3:10"), M("4:01-4:04"), M("4:32-4:34"), ref("deck1118", "slide 7"), ref("deck1104", "slides 6-9")],
  },
  {
    id: "two-valley-pk6",
    n: 4,
    name: "Two larger valley schools",
    short: "Close two valley schools now; later expand them so grades 5-6 come back, and move Brookside to Crossett Brook.",
    steps: [
      { kind: "close", when: "Fall 2027", text: "Close two valley schools, as in path 3. Grades 5-6 go to Crossett Brook; 7-8 to Harwood." },
      { kind: "build", when: "Later", text: "Renovate Crossett Brook for Pre-K to 6, in part while 5th and 6th graders are there (as in path 3)." },
      { kind: "build", when: "Later", text: "Expand one or both valley schools for grades 5-6. The chair said Warren probably has room without construction (\"undetermined right now\"); a Fayston board member's draft scope for architects (not adopted) would price adding on to Waitsfield." },
      { kind: "close", when: "When both are ready", text: "Close Brookside. Crossett Brook teaches Waterbury-Duxbury's Pre-K to 6; valley 5th and 6th graders return to the valley." },
      { kind: "build", when: "Later", text: "Renovate Harwood." },
    ],
    end: [
      ["Crossett Brook (renovated)", "Pre-K to 6"],
      ["Two valley schools (expanded)", "Pre-K to 6"],
      ["Harwood Middle", "7-8"],
      ["Harwood High (renovated)", "9-12"],
    ],
    glance: { valley: "2, expanded, Pre-K to 6", grades56: "Crossett Brook, then back to the valley" },
    counts: { schools: 5, closures: 3, bonds: 3, projects: "Up to 4 renovations or additions" },
    moves: [
      "Children at the two valley schools that close: move once, in fall 2027.",
      "Valley 5th and 6th graders: to Crossett Brook in fall 2027, back to the valley when the schools are expanded.",
      "Brookside children: move to Crossett Brook when it is ready.",
    ],
    needs: [
      "Two-thirds of the board to close each of two valley schools on January 6.",
      "Bonds for Crossett Brook, the valley additions, and Harwood, then Brookside's hearings and vote.",
    ],
    for: [
      "Stays under the limit in FY29 by the district's projection, with full-time nurses at both valley schools and Crossett Brook.",
      "Ends with every elementary school Pre-K to 6 and every 7th-12th grader at Harwood. A Waitsfield board member said two schools give \"a fallback\" if a single valley school never comes.",
    ],
    against: [
      "Valley 5th and 6th graders leave the valley for some years, then return; the two-closure drawbacks under path 3 apply.",
      "The most building projects of any path.",
    ],
    open: [
      "What would expanding Waitsfield cost, and does Warren have room for its 5th and 6th graders? Neither has been studied.",
    ],
    refs: [M("3:57:22"), M("4:18:53"), M("4:20:53")],
  },
  {
    id: "one-valley",
    n: 5,
    name: "One new valley school",
    short: "Close two valley schools now; later build one valley school for every valley child, and move Brookside to Crossett Brook.",
    steps: [
      { kind: "close", when: "Fall 2027", text: "Close two valley schools, as in path 3. Grades 5-6 go to Crossett Brook; 7-8 to Harwood." },
      { kind: "build", when: "Later", text: "Renovate Crossett Brook for Pre-K to 6, in part while 5th and 6th graders are there (as in path 3)." },
      { kind: "build", when: "Later", text: "Build one new valley school for Pre-K to 6. A Waitsfield board member put a new school at about $60 million. That member and a Duxbury member said the board should stop pursuing the building at 193 Home Farm Way." },
      { kind: "close", when: "When both are ready", text: "Close Brookside and the last two valley schools. Crossett Brook teaches Waterbury-Duxbury's Pre-K to 6; every valley child attends the new school." },
      { kind: "build", when: "Later", text: "Renovate Harwood." },
    ],
    end: [
      ["Crossett Brook (renovated)", "Pre-K to 6"],
      ["One new valley school", "Pre-K to 6"],
      ["Harwood Middle", "7-8"],
      ["Harwood High (renovated)", "9-12"],
    ],
    glance: { valley: "1 new school, Pre-K to 6", grades56: "Crossett Brook, then the new school" },
    counts: { schools: 4, closures: 5, bonds: 3, projects: "1 new building, 2 renovations" },
    moves: [
      "Children at the two valley schools that close in 2027: move in fall 2027, then again to the new school.",
      "Every other valley child: moves once, to the new school.",
      "Valley 5th and 6th graders: to Crossett Brook in fall 2027, then to the new school.",
    ],
    needs: [
      "Two-thirds of the board to close each of two valley schools on January 6, and later three more closures (Brookside and the last two valley schools), each with its own hearings and vote.",
      "A site on town sewer and the largest bond of any path.",
    ],
    for: [
      "The fewest buildings to run. A Waitsfield board member said most of the board backed a single valley school last summer, and that this member still supports it.",
      "Close to the district's October draft roadmap, which put the valley schools in a new Pre-K to 5 building in FY30, kept grades 5-6 at Crossett Brook, and left the final setup after Brookside's move \"to be determined\" (now out of date).",
    ],
    against: [
      "The most closures, and the most moves for children whose school closes first.",
      "A Moretown board member said they would not be comfortable with one valley school, citing the benefits of small schools. The two-closure drawbacks under path 3 apply, and every valley child moves at least once.",
    ],
    open: [
      "Where would it go, and would voters approve it while new bonds count against the limit?",
    ],
    refs: [M("4:18:53"), M("4:18:18"), M("4:23-4:26"), ref("oct14", "Draft Proposal for School Reconfiguration & Consolidation Roadmap")],
  },
];

// Other ideas raised in public, not drawn as paths.
export const OTHER_IDEAS = [
  { text: "\"Option C\" (Harwood Sustainable Schools Alliance): close one valley school, keep three Pre-K to 6, and look later at bringing Waterbury's elementary school into Crossett Brook. Close to path 1.", refs: [ref("meeting1201", "public comment")] },
  { text: "Waitsfield as a grades 4-6 school, with the other valley schools Pre-K to 3 (a resident, December 2).", refs: [M("public comment")] },
  { text: "One Pre-K-4 school at Crossett Brook and one in the valley, with Harwood as a grades 5-12 campus (a resident, December 2).", refs: [M("public comment")] },
  { text: "A closed building as a Pre-K and child care hub run with the town, as some other Vermont towns have done (two board members, December 2).", refs: [M("3:34-3:37")] },
  { text: "A valley building as a grades 5-6 center for the whole district: see the Options page.", link: "#/options?at=option-center56", refs: [] },
];
