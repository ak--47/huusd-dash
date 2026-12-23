// Meetings: what was said at each public meeting and forum, newest first. Quotes live in data/meeting.js
// (October 28, November 2) and data/decision.js (November 4, 12, 16, 18, December 1, 2, 3, 7, 14, 16); summaries reuse the timeline's entries.

import { h, dateLong } from "../ui/dom.js";
import { cite, fold, pageHead, section } from "../ui/kit.js";
import { MEETING, MEETING_1102 } from "../../data/meeting.js";
import { MEETING_1104, MEETING_1112, MEETING_1116, MEETING_1118, MEETING_1201, MEETING_1202, MEETING_1203, MEETING_1207, MEETING_1214, MEETING_1216 } from "../../data/decision.js";
import { TIMELINE } from "../../data/timeline.js";
import { ref } from "../../data/sources.js";

const MEETINGS = [
  {
    id: "m-1216",
    date: "2026-12-16",
    title: "Board meeting: notice of the closure votes, and a new budget",
    kind: "Board meeting at Harwood, about five and a half hours, with about 70 minutes of public comment. Three roll calls gave notice of the January 6 closure votes.",
    who: "The full board, the superintendent, the finance director, and a student representative.",
    data: MEETING_1216,
    timeline: "Board meeting: notice of the closure votes, and a new budget",
    note: "Budget: keeping everything as it is would cost $55,049,348, up 6.10%, and $125,228 more than the earlier estimate; the finance director named special education (up 22.7%, over $1 million), Pre-K and technical school tuition, transportation (up $223,000), and utilities. That is $581.75 per pupil over the $16,746 limit, a $1,513,923 penalty. One closure is $245.96 per pupil under on one slide and $82.47 on another; the difference is whether older debt is taken off. Two closures are $651.49 under. For FY29 the threshold is now put at $17,053: one closure would be $715.13 over, with about $2.03 million to cut, and two closures $56.77 under. She used the state's $10,613 yield for both years and said she would be surprised if next year's is as high. Closing one school now and one later: she said it saves about $1.4 million less in FY28 and put the full cost at \"over the $3 million... almost close to $4 million\", adding that to FY29's $2.03 million gap and moving costs; members asked for it on paper on January 6. Buses: First Student said there would be no added cost next year with one closure or two; routes and ride times are to come. Buildings: Langford Davidson reported that the committee will scope Crossett Brook first, then the valley schools, then Harwood, and is outlining a master plan both with and without a bond. The board accepted dropping the Cabot building study. The superintendent said two valley schools need no construction as long as grades 5-6 move out, unless the board later wants a single valley school; Steve Rosenberg asked for the long-run cost of each path, including any valley bond. Members said a document answering residents' questions is being prepared. Langford Davidson asked for four things for Fayston families: a choice of Waitsfield or Warren by road distance, a transition plan before January 6, limits on ride times, and a bus back to the valley after school for 5th and 6th graders. Teachers: the board approved a two-year extension of the contract, through June 30, 2029.",
    more: { href: "#/decision?at=dec16", label: "How each member voted" },
  },
  {
    id: "m-1214",
    date: "2026-12-14",
    title: "Last closure hearing, Brookside (Waterbury)",
    kind: "Public hearing at Brookside Primary, about three hours and twenty minutes, with about 57 speakers. The board listened; no discussion or votes.",
    who: "The board (Langford Davidson ran public comment), the superintendent, and the finance director.",
    data: MEETING_1214,
    timeline: "Last closure hearing, Brookside (Waterbury)",
    note: "This was the third hearing for each school. The board first planned three hearings in all, then added one on December 9, so Moretown and Fayston each had three. This site has no transcript of December 9; the administration used nearly the same slides both nights. Those slides put one closure $98.92 per pupil under the FY28 limit, at $16,647.08, and two closures $698.68 under. For FY29 they had one closure $928.70 over, a $2,390,477 penalty, and two closures $294.46 under. The December 16 slides replaced all of these two days later; the savings and positions did not change. New on these slides: if both paths reach the same FY29 budget, closing one school now and one later costs $1,560,797 more over two years than closing both now, before moving costs. By the December 16 budgets that gap is $1,480,797 (our arithmetic). Student weights: the state had made an error in counting low-income students. The superintendent said it cost this district about 12 students, far fewer than some districts, and the finance director said the district's total held at 2,602.35 weighted pupils. She also said the roof cost a resident quoted came from an old capital plan that she updates each February.",
    more: { href: "#/budget?at=fy29", label: "The year after: one closure or two" },
  },
  {
    id: "m-1207",
    date: "2026-12-07",
    title: "Building Use & Visioning Committee: the long term",
    kind: "Committee meeting on Zoom, about three hours, with 11 public comments. Two votes, both on the committee's own next steps; no votes on closures.",
    who: "Committee members Langford Davidson (chair), JB Weir, Cindy Senning, Theo Hanna, Macon Phillips, Pam Eaton, and Ashley Woods (the board chair); other board members; the finance director, two district administrators, and the district's buildings and grounds representative.",
    data: MEETING_1207,
    timeline: "Building Use & Visioning Committee: the long term",
    note: "The committee voted, with no one against, to recommend that the full board not go ahead with the feasibility study of the Cabot building at 193 Home Farm Way, thank the five firms that answered the request for proposals, and rule out no site for the future. A motion to send architects a revised scope (Crossett Brook as a Pre-K to 6 school for Waterbury and Duxbury; expanding an existing valley school against one new valley school; space at Harwood priced separately) was narrowed after several members said nothing about valley schools should go out before the January 6 votes. The committee then voted to have Langford Davidson and JB Weir draft a scope for Crossett Brook only, for the committee's next meeting, and to bring it to the full board later (not on December 16); the chair suggested asking the same five firms to reprice. Meanwhile the district's buildings and grounds representative is to ask TruexCullins, which has studied Crossett Brook before, for a ballpark figure. Without a vote, members agreed that Crossett Brook would in the end be the Pre-K to 6 school for Waterbury, Duxbury, and, depending on January 6, northern Moretown; closing Brookside would need its own hearings and vote. The chair put that school at about 535 students, about 605 with staff, against a wastewater limit of 621 (his own figures; the buildings and grounds representative could not confirm them, and an administrator said enrollment will be lower in five years). Grades 7-8: the Harwood and Crossett Brook principals are planning the merged middle school and say all of about 256 7th and 8th graders fit, in three teams of four teachers instead of two, with slightly larger classes and a schedule kept separate from the high school's. Grades 5-6: the administration hopes every 5th and 6th grader in the district will have a common schedule; members weighed moving valley 5th and 6th graders to Crossett Brook and back to the valley later, which the board chair described as \"two years possibly.\" Macon Phillips described his own plan (grades 5-6 at Crossett Brook and Warren, Brookside closing within two years without a bond, seven buildings down to four) and Steve Rosenberg one that closes Fayston next fall and Moretown a year later, if the district prices it; neither was discussed further. Pre-K: Brookside had no Pre-K wait list this year, the first time in 20 years; the local child care providers have met and say they are ready to adjust; the administration is to report on where Moretown's Pre-K children could go and on how many high school students ride the buses. The meeting began at 5:32 PM (announced at the December 3 hearing as 4:30) and was cut into twice by power and internet outages. The chair said the next public meetings are Wednesday, December 9, which he described as split between Fayston and Moretown, and Monday, December 14.",
    more: { href: "#/long-term", label: "Five ways the next five years could go" },
  },
  {
    id: "m-1203",
    date: "2026-12-03",
    title: "Second closure hearing, Fayston",
    kind: "Public hearing at Fayston Elementary, about three hours and fifteen minutes, with 30 public comments. The board listened; no discussion or votes.",
    who: "The board (one member ran public comment), the superintendent, and the finance director.",
    data: MEETING_1203,
    timeline: "Closure hearing in Fayston",
    note: "The finance director said she used the same figures as at the December 2 board meeting: one closure (grades 5-6 kept in the valley) is $148.41 per pupil under the FY28 threshold of $16,746, at $16,597.59 per pupil (now using the newer pupil count; December 2's slide used the older one); two closures $746.39 under; no closures about $1.2 million over. She described the two-closure budget, $51.2 million, as a 1.26% increase; by the December 1 slides it is 1.26% below this year's budget (our arithmetic). For FY29 she gave a penalty of about $2.3 million with one closure unless about $2.8 million more is cut, and two closures $294.46 per pupil under; the December 1 slides said $2,681,125 and $255.71. These were said aloud and called assumptions; the December 16 slides have since replaced both. She added that payments on debt taken on through FY26 can reduce a penalty (Act 169 extended the date), and that some of that debt comes off in FY28 and FY29. The board member who ran public comment said the Building Use & Visioning Committee would continue the board's long-term planning discussion on December 7 at 4:30 PM, on Zoom only (it began at 5:32 PM).",
    more: { href: "#/long-term", label: "Five ways the next five years could go" },
  },
  {
    id: "m-1202",
    date: "2026-12-02",
    title: "Board meeting: budget update and the long term",
    kind: "Board meeting at Harwood, about four hours and forty minutes, with about 45 minutes of public comment (about 18 speakers). No votes on closures, buildings, or the budget.",
    who: "The full board, the superintendent, the finance director, and two other administrators. Langford Davidson and JB Weir led the discussion of buildings and the long term.",
    data: MEETING_1202,
    timeline: "Board meeting: budget update and the long term",
    note: "With the state's newest numbers (2,610.11 weighted pupils, released at 4:10 PM on December 1, and an FY28 threshold of $16,746, up from $16,562 after the state's tax letter), the finance director restated the three budgets; the budgets and savings did not change. No closures: $475.93 per pupil over, a penalty of about $1.2 million. One closure with grades 5-6 kept in the valley: $148.41 under. Two closures: $746.39 under. FY29 as on December 1: one closure would need about $2.8 million more in cuts; two closures stay under. With one closure, services stay as they are (a half-time nurse, music teacher, and librarian per valley school) and Crossett Brook would hold about 121 to 130 students; with two, the valley schools and Crossett Brook get full-time nurses and Crossett Brook holds over 200, though the superintendent called it \"a larger change to families and students\" and their travel time. Keeping every valley 5th and 6th grader in one valley school would cut 17.5 positions instead of 21 (not yet priced). A failed budget means operating on 87% of this year's after June 30; layoff notices are due by March 15 and contracts by April 1. Layoffs go by district-wide seniority, not by the school that closes. A rough line-item budget is expected December 16, final line items in early January after the closure votes. A two-year teacher contract extension was tentatively agreed. On buildings, a Fayston board member proposed a new scope for architects (readying Crossett Brook for Brookside's children; a new valley school against expanding Waitsfield); the board made no motion, and the chair asked the Building Use & Visioning Committee to come back with a clearer proposal. Macon Phillips was named to the Act 170 merger study committee with Mount Mansfield and Champlain Valley.",
    more: { href: "#/long-term", label: "Five ways the next five years could go" },
  },
  {
    id: "m-1201",
    date: "2026-12-01",
    title: "First closure hearing, Moretown",
    kind: "Public hearing at Moretown Elementary, about three hours, with about 56 public comments. The board listened; no discussion or votes.",
    who: "The board (Langford Davidson ran public comment), the superintendent, and the finance director.",
    data: MEETING_1201,
    timeline: "Closure hearing in Moretown",
    note: "New district figures, using new state student weights (2,604.45 weighted pupils) and the actual salaries of the staff who would be cut: two closures and the merger save $3,694,236 and 31 positions (was $3,929,469 and 32.5), leaving the FY28 budget $527.62 per pupil under the threshold, and still under in FY29. One closure with grades 5-6 kept in the valley and the merger save $2,213,440 and 21 positions ($988,158 for the closure, $1,225,282 for the merger); the district says that budget, $52,790,680 (+1.746%), would pay no FY28 penalty counting the debt exclusion, but in FY29 it projects a $2,681,125 penalty unless about $2,840,139 more is cut. With no closures the FY28 penalty would be $1,816,235. The finance director described Fayston closing in the one-closure version, and said the slides would be corrected and posted on the district's website.",
    more: { href: "#/budget?at=options", label: "The new budget figures" },
  },
  {
    id: "m-1118",
    date: "2026-11-18",
    title: "Board meeting: Moretown and Fayston sent to closure hearings",
    kind: "Board meeting at Harwood, about five hours and fifteen minutes, with about 55 public comments.",
    who: "The full board (the chair did not speak in the discussion and was not called in the roll calls), the superintendent, the finance director, and a district director.",
    data: MEETING_1118,
    timeline: "Board meeting: Moretown and Fayston sent to closure hearings",
    note: "On a slide titled as revised for the lower 2.5% health insurance rate, the administration still gave $3,339,273 as the cut needed, though that slide's level-service budget less this year's is $3,039,273 (our arithmetic). It and put one valley closure (grades 5-6 kept in the valley) at $2,304,281 and about 24 positions, leaving a $165,324 penalty. With two closures and the merger the budget would be $51,294,651, $255.76 per pupil under the threshold, and the finance director said it would stay under in FY29 with a 2.5% increase, using a low estimate of the state's yield. Fall 2027 headcounts by home address: Waitsfield + Warren, Waitsfield 180, Warren 117, Brookside 380; Moretown + Warren, Moretown 195, Warren 147, Brookside 335, all within each building's classrooms. Moretown's kitchen: $134,033, plus $41,250 for siding and heating controls. The two Moretown members put priority 1 repairs at about $366,000 for Moretown and about $622,000 to $633,000 for Waitsfield, one of them counting a roof of about $400,000 spread over a few years. The superintendent said the bus company, First Student, is ready to model routes once the board settles on a plan, and hopes to have details within about a month, and that 5th graders sharing a bus with high schoolers is possible but not decided.",
    more: { href: "#/decision?at=nov18", label: "How each member voted" },
  },
  {
    id: "m-1116",
    date: "2026-11-16",
    title: "Warren community forum",
    kind: "Community forum at Warren School, about 2 hours 15 minutes. Not a board meeting; no votes.",
    who: "The board chair and four other board members (Warren, Fayston, Waitsfield, Duxbury; one Warren member by Zoom). The superintendent and the finance director did not attend. Zoom listeners could not hear the room for the first half hour.",
    data: MEETING_1116,
    timeline: "Community forum, Warren",
    note: "No board member said they had changed their straw-poll choice. The chair said the board's scores were “weighed in,” that the board will no longer use the term “straw poll” (“a bad mechanism in my view”), and that after touring the three schools members filled in a second, simpler comparison sheet, which has not been published. The chair gave the savings as about $2.2 million for the middle-school merger and $1.7 million for closing two valley schools; the district's figures are $2.1 million and $1.8 million, and the total, about $3.9 million, is the same, so this site keeps the district's figures. A resident put the staff reduction at 34.5 positions; the district's figure is 32.5.",
  },
  {
    id: "m-1112",
    date: "2026-11-12",
    title: "Waterbury-Duxbury community forum",
    kind: "Community forum at Crossett Brook, about 2 hours 40 minutes. Not a board meeting; no votes.",
    who: "The five Waterbury and Duxbury board members, with the superintendent and the finance director.",
    data: MEETING_1112,
    timeline: "Community forum, Waterbury and Duxbury",
    note: "No board member at the forum said they had changed their straw-poll choice or proposed reopening the choice between Moretown and Waitsfield; residents disagreed about flood risk at Moretown, one calling the preference for Moretown over Waitsfield a mistake and another saying the culvert and the downstream bridge have been rebuilt. The figures given ($1.8 million for closing two valley schools, $2.1 million for the middle-school merger, about $3.9 million together) match the district's October 28 figures this site already uses.",
  },
  {
    id: "m-1104",
    date: "2026-11-04",
    title: "Board meeting: scores and a straw poll",
    kind: "Board meeting, about four hours, with an hour of public comment.",
    who: "The full board, the superintendent, and the finance director.",
    data: MEETING_1104,
    timeline: "Board meeting: scores and a straw poll",
    more: { href: "#/decision", label: "Each member's scores and straw-poll answer" },
  },
  {
    id: "m-1102",
    date: "2026-11-02",
    title: "Building Use & Visioning Committee",
    kind: "Committee meeting on Zoom. Figures said there were preliminary.",
    who: "Committee members, the superintendent, the finance director, and the district's buildings and grounds representative. People are named by role.",
    data: MEETING_1102,
    timeline: "Committee meeting on the school buildings",
  },
  {
    id: "m-1028",
    date: "2026-10-28",
    title: "Board meeting: budget presentation #2",
    kind: "Board meeting with the district's second budget presentation.",
    who: "The full board and the administration. The transcript has no reliable speaker labels, so people are named only where the recording makes it clear.",
    data: MEETING,
    timeline: "Budget presentation #2 and a straw poll",
  },
];

const quote = (q) => h("li", {}, h("blockquote", {}, `“${q.text}”`), h("p", { class: "who" }, q.at ? `${q.who}, ${q.at}` : q.who));

export default {
  title: "Meetings",
  render(el) {
    el.append(
      pageHead({
        kicker: "Meetings",
        title: "What was said at the meetings",
        lede: "Every public board meeting and community forum on the budget and the valley schools since October 28, newest first: what happened, then what people said in their own words, with a link to the recording. Board members are named; staff by role; residents who spoke are not named.",
      }),

      h(
        "nav",
        { class: "wonk-card meetings-toc", "aria-label": "Meetings on this page" },
        h("p", { class: "wonk-label" }, "Jump to a meeting"),
        h(
          "ul",
          {},
          MEETINGS.map((m) => h("li", {}, h("a", { href: `#/meetings?at=${m.id}` }, h("strong", {}, dateLong(m.date)), `: ${m.title}`)))
        ),
        h("p", { class: "small" }, "How these were made: ", h("a", { href: "#/sources?at=meeting-method" }, "transcripts and quote checks"), ".")
      ),

      ...MEETINGS.map((m, i) => {
        const tl = TIMELINE.find((x) => x.date === m.date && x.title === m.timeline);
        const groups = m.data.groups.map((g, j) => {
          const list = h("ul", { class: "quotes" }, g.items.map(quote));
          // The newest meeting shows its first groups open; older ones fold away.
          return i === 0 && j < 2 ? h("div", { class: "dc-quotes" }, h("h3", {}, g.title), list) : fold(g.title, list);
        });
        return section(
          { id: m.id, title: `${dateLong(m.date)}: ${m.title}`, intro: m.kind },
          h("p", { class: "small" }, m.who, " ", cite(m.data.src)),
          tl ? h("p", {}, tl.detail) : null,
          h(
            "div",
            { class: "meeting" },
            ...groups,
            m.note ? h("p", { class: "small" }, m.note, " ", cite(m.data.src)) : null,
            h("p", { class: "small" }, h("strong", {}, "Public comment. "), m.data.publicComment, " ", cite(m.data.src)),
            m.more ? h("p", {}, h("a", { class: "wonk-btn", href: m.more.href }, m.more.label)) : null
          )
        );
      }),

      h("p", { class: "small" }, "The district posts its meeting recordings on its public YouTube channel. ", cite(ref("ytChannel")))
    );
  },
};
