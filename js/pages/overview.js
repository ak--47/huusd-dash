import { h, moneyShort, num, dateLong } from "../ui/dom.js";
import { cite, fold, pageHead, section, tag, term } from "../ui/kit.js";
import { childForm, childProps } from "../ui/child-form.js";
import { track } from "../ui/track.js";
import { BUDGET, ONE_CLOSURE, PATH_A_CUTS, PATH_B_SAVINGS } from "../../data/budget.js";
import { PREK_2026 } from "../../data/enrollment.js";
import { TIMELINE } from "../../data/timeline.js";
import { PATH_B_PLANS, PLAN_A, TARGET, evaluate, studentsAtLeast, withRoadmap } from "../model/index.js";
import { ref } from "../../data/sources.js";

const range = (vals, f = num) => {
  const lo = Math.min(...vals);
  const hi = Math.max(...vals);
  return lo === hi ? f(lo) : `${f(lo)} to ${f(hi)}`;
};

const cutAmount = (id) => moneyShort(PATH_A_CUTS.items.find((c) => c.id === id).amount);

// The district's two-closure savings assume valley 5th and 6th graders move to Crossett Brook (December 1 deck).
const fiveSixCite = () => cite(ref("deck1201", "slides 8 and 11"));

// tracks a Start here button that opens another page, e.g. opens("Options Opened")
const opens = (event) => () => track(event, { from: "start" });

export default {
  title: "Start here",
  render(el, { go }) {
    const a = evaluate(PLAN_A);
    const bs = PATH_B_PLANS.map((p) => evaluate(p));
    const bMoved = bs.map((r) => r.moved.k12);
    const bMax = bs.map((r) => r.maxYoung.all);
    // valleyTop 4: grades 5-6 go to Crossett Brook (the district's "Pre-K to 4" tables); 6: they stay in the valley
    const bFive = bs.filter((r) => r.plan.valleyTop === 4).map((r) => r.fivePlus.total);
    const bFiveK6 = bs.filter((r) => r.plan.valleyTop === 6).map((r) => r.fivePlus.total);
    const roadSix = PATH_B_PLANS.map((p) => studentsAtLeast(withRoadmap(p), 6).total);
    const surplus = PATH_B_SAVINGS.total - TARGET;

    el.append(
      pageHead({
        kicker: "Independent guide · HUUSD FY28 budget decision",
        title: "Where things stand on next year's budget and the valley schools",
        lede: [
          `Next year's budget has to shrink to stay under Vermont's `,
          term("threshold", "excess spending threshold"),
          `, a state limit on education spending per pupil; going over raises local property taxes. The district's figures as of December 2 put the gap at about ${moneyShort(TARGET)} (${moneyShort(BUDGET.december1.penalty)} on December 1, ${moneyShort(BUDGET.firstCut)} until November 18). The board has dropped Path A's program cuts. On November 18 it sent Moretown and Fayston to public hearings on closing; the board can still close none, one, or both. The district says closing one valley school (grades 5-6 kept in the valley) and moving Crossett Brook's 7th and 8th graders to Harwood would meet next year's limit but not the next year's, and closing two (grades 5-6 to Crossett Brook) would meet both. Nothing is final until the closure votes, each needing two-thirds of the board, set for January 6.`,
        ],
      }),

      h(
        "section",
        { class: "wonk-card status-card", "aria-labelledby": "status-title" },
        h("h2", { id: "status-title" }, "The latest"),
        h(
          "ul",
          { class: "status-list" },
          h(
            "li",
            {},
            h("strong", {}, "December 7, the buildings committee: "),
            "the Building Use & Visioning Committee voted to recommend dropping the study of the Cabot building in Waitsfield as a single valley school, and to draft a scope for architects on readying Crossett Brook as a Pre-K to 6 school for Waterbury and Duxbury; anything about valley buildings waits until after January 6. Members agreed, without a vote, that Crossett Brook would in the end take Brookside's children. The administration says all of Crossett Brook's and Harwood's 7th and 8th graders fit at Harwood, and is to report on where Moretown's Pre-K children could go. No votes on closures. ",
            cite(ref("meeting1207", "0:06-0:39, 1:09-1:19")),
            " ",
            h("a", { href: "#/meetings?at=m-1207" }, "What was said")
          ),
          h(
            "li",
            {},
            h("strong", {}, "December 3, the second hearing: "),
            "30 people spoke in Fayston. Some asked the board to close only one school, keep all four, or take another year to plan; others, including Fayston parents, asked it to close two schools at once so children change schools only once. The administration repeated the December 2 figures; there was no vote. ",
            h("a", { href: "#/meetings?at=m-1203" }, "What was said"),
            " · ",
            h("a", { href: "#/long-term" }, "Five ways the next five years could go")
          ),
          h(
            "li",
            {},
            h("strong", {}, "December 2, the board meeting: "),
            `the administration restated next year's budgets with the state's newest numbers: closing no school would put spending about ${moneyShort(TARGET)} over the limit; one closure (grades 5-6 kept in the valley) or two (grades 5-6 to Crossett Brook) would both be under it. For FY29 one closure would still need about ${moneyShort(BUDGET.fy29.oneClosure.cutsNeeded)} more in cuts. The superintendent recommended that if only one school closes, all three valley schools stay K-6. The board then talked for an hour about two or three valley schools, Brookside, bonds, and a long-term plan, without votes. `,
            cite(ref("meeting1202", "budget update, 1:13-3:14")),
            " ",
            h("a", { href: "#/meetings?at=m-1202" }, "What was said"),
            " · ",
            h("a", { href: "#/long-term" }, "Five ways the next five years could go")
          ),
          h(
            "li",
            {},
            h("strong", {}, "December 1, the first hearing: "),
            `about 56 people spoke in Moretown, most asking the board to keep Moretown open and many to model "Option C," a residents' plan that closes one valley school instead of two. Board members listened; there was no vote. `,
            h("a", { href: "#/meetings?at=m-1201" }, "What was said")
          ),
          h(
            "li",
            {},
            h("strong", {}, "The district's figures (December 1 and 2): "),
            `two closures and the merger save ${moneyShort(PATH_B_SAVINGS.total)} and ${num(PATH_B_SAVINGS.fteTotal)} positions (was ${moneyShort(PATH_B_SAVINGS.before.total)}); one closure with grades 5-6 kept in the valley, ${moneyShort(ONE_CLOSURE.amount)} and ${num(ONE_CLOSURE.fte)}. With updated student weights and a higher state limit, the district says neither would pay a penalty next year. For FY29 it projects one closure would need about ${moneyShort(BUDGET.fy29.oneClosure.cutsNeeded)} more in cuts, while two closures stay under the limit. It called the numbers "a snapshot in time." `,
            cite(ref("deck1201", "slides 8-14")),
            " ",
            cite(ref("meeting1202", "budget update, 2:11-3:13")),
            " ",
            h("a", { href: "#/budget" }, "The budget")
          ),
          h(
            "li",
            {},
            h("strong", {}, "November 18, the votes: "),
            "in roll calls, the board advanced Moretown (11 yes, 2 no) and Fayston (13 yes, unanimous) for possible closure. Advancing takes a majority of the weighted votes cast. No other school was proposed. ",
            cite(ref("meeting1118", "action items, 4:50-4:57")),
            " ",
            h("a", { href: "#/decision?at=nov18" }, "How each member voted")
          ),
          h(
            "li",
            {},
            h("strong", {}, "What it would mean: "),
            "Waitsfield and Warren stay open. The administration and every principal recommend Pre-K to 4 in the valley schools, grades 5-6 together at Crossett Brook, and grades 7-12 at Harwood; the board has not voted on grades. ",
            cite(ref("meeting1104", "principals' letter"))
          ),
          h(
            "li",
            {},
            h("strong", {}, "How it changed: "),
            "on November 4 the board's scores ranked Waitsfield + Warren first (248 to 241), but a straw poll chose Moretown + Warren, 9 to 4. On November 18, seven of those nine voted to send Moretown to hearings; several explained in the discussion why they had changed their view. ",
            cite(ref("deck1104", "slide 22")),
            " ",
            cite(ref("meeting1118", "third round, 3:53-4:37"))
          ),
          h(
            "li",
            {},
            h("strong", {}, "Also on November 18: "),
            "the administration's fall 2027 counts, matching each child to the nearest open school by home address, fit both finalist pairs in their classrooms (Waitsfield 180, Warren 117, Brookside 380). Moretown's kitchen was priced at $134,033. Asked about tax increases regardless of school closings, the finance director said she has heard figures higher than 10%; on December 1 the superintendent said the state's yield, released that day, was better than expected. The superintendent hopes to have bus routes from the bus company within about a month. ",
            cite(ref("deck1118", "slides 7-8")),
            " ",
            h("a", { href: "#/meetings?at=m-1118" }, "What was said")
          ),
          h(
            "li",
            {},
            h("strong", {}, "Next: "),
            "the committee chair said on December 7 that a public meeting split between Fayston and Moretown is set for Wednesday, December 9. The third hearing is Monday, December 14 at Brookside in Waterbury, 6 PM. On December 16, a first line-item budget and a vote to warn the closure votes; on January 6, a closure vote for each school, each needing two-thirds of the board's weighted vote. ",
            cite(ref("meeting1201", "chair's opening, 0:08")),
            " ",
            cite(ref("meeting1202", "1:45-1:46 and 4:36")),
            " ",
            cite(ref("meeting1207", "3:02:01"))
          ),
          h("li", {}, h("strong", {}, "Still open: "), "bus routes and ride times, especially for valley 5th and 6th graders; whether and when grades 5 and 6 return to the valley; Pre-K for Moretown's children if Moretown closes; what readying Crossett Brook for Brookside's children would cost; and a long-term plan for the buildings, which the committee began on December 7 and has not finished. ", h("a", { href: "#/long-term" }, "The long-term picture"))
        ),
        h(
          "div",
          { class: "btn-row" },
          h("a", { class: "wonk-btn wonk-btn--primary", href: "#/decision", onclick: opens("Decision Opened") }, "How the board voted"),
          h("a", { class: "wonk-btn", href: "#/long-term", onclick: opens("Long-Term Opened") }, "Five ways the next five years could go"),
          h("a", { class: "wonk-btn", href: "#/options", onclick: opens("Options Opened") }, "See options beyond A and B"),
          h("a", { class: "wonk-btn", href: "#/vote", onclick: opens("Vote Simulator Opened") }, "Try the board vote simulator")
        )
      ),

      section(
        { id: "child", title: "Your child's path", intro: "Pick your town and your child's grade this year to see every school they would attend under each path." },
        h(
          "div",
          { class: "wonk-card quick-child" },
          childForm({
            compact: true,
            onSubmit: (child) => {
              track("Child Path Requested", { ...childProps(child), from: "start" });
              go("your-child", { c: child });
            },
          })
        )
      ),

      section(
        { id: "paths", title: "The district's two paths", intro: "As presented on October 14 and 28." },
        h(
          "div",
          { class: "paths" },
          pathCard({
            letter: "A",
            title: "Keep all 7 buildings, cut programs",
            sub: "Make the full cut from programs and services.",
            facts: [
              ["Saves", h("span", {}, `${moneyShort(PATH_A_CUTS.total)} a year, exactly the October target `, tag("district"), " ", cite(ref("deck", "slide 13")))],
              [
                "What is cut",
                `Bus routes (${cutAmount("transport")}), district Pre-K classes (${cutAmount("prek")}), Farm to School, outdoor education, and learning center supports (${cutAmount("special")}), intervention teachers and aides (${cutAmount("staff")}), 70% of sports and activities like theater and clubs (${cutAmount("athletics")}), and some electives and technology (${cutAmount("electives")})`,
              ],
              ["The district's view", h("span", {}, "A \"devastating impact\": transportation and Pre-K barriers, and lost sports, arts, electives, and intervention support ", cite(ref("deck", "slide 13")))],
              ["School buildings", "7, no change"],
              [
                "Students changing schools next fall",
                h(
                  "span",
                  {},
                  `None in K-12. District Pre-K classes end (${num(PREK_2026.inDistrict)} children in them this year). ${num(a.moved.preK)} of this year's 3-year-olds would need another Pre-K program next fall, and the superintendent said private programs lack the room. `,
                  tag("derived"),
                  " ",
                  cite(ref("meeting1028", "Pre-K tuition model"))
                ),
              ],
              ["Highest number of K-12 schools for any child now in Pre-K to grade 2", h("span", {}, `${a.maxYoung.all}, as today `, tag("derived"))],
            ],
            actions: [h("a", { class: "wonk-btn", href: "#/budget?at=path-a" }, "See the cuts")],
          }),
          pathCard({
            letter: "B",
            title: "Close 2 valley elementary schools, merge the middle schools",
            sub: "The path the board is working on. On November 18 it sent Moretown and Fayston to closure hearings, keeping Waitsfield and Warren; the closure votes are set for January 6.",
            facts: [
              [
                "Saves",
                h(
                  "span",
                  {},
                  `${moneyShort(PATH_B_SAVINGS.total)} a year with valley 5th and 6th graders at Crossett Brook, ${moneyShort(surplus)} more than the target (December 2) `,
                  tag("district"),
                  " ",
                  cite(PATH_B_SAVINGS.src),
                  h("br"),
                  h("span", { class: "small muted" }, "Keeping them in the valley would save less: the merger alone drops to $1.23M. ", fiveSixCite())
                ),
              ],
              ["What changes", `Two valley schools close. Crossett Brook's 7th and 8th graders move to Harwood. ${num(PATH_B_SAVINGS.fteTotal)} fewer staff positions.`],
              [
                "The district's view",
                h("span", {}, "Larger groups of classmates, a full-time nurse and arts staff on site at each valley school that stays open, and more electives and activities in one middle school ", cite(ref("deck", "slides 14-18"))),
              ],
              ["School buildings", "5 in use"],
              ["Students changing schools next fall", h("span", {}, `${range(bMoved)} in K-12, depending on which schools stay open `, tag("derived"))],
              ["Highest number of K-12 schools for any child now in Pre-K to grade 2", h("span", {}, `${range(bMax)}, depending on the pairing and where grades 5 and 6 go `, tag("derived"))],
              [
                "If a new valley school follows (draft, not decided)",
                h(
                  "span",
                  {},
                  `The two valley schools would move into one new building in fall 2029. ${range(roadSix)} of this year's students would then attend 6 schools, depending on the pairing (if the new building teaches Pre-K to 4). `,
                  tag("derived"),
                  " ",
                  cite(ref("oct14", "Draft Proposal for School Reconfiguration & Consolidation Roadmap"), "Oct 14 deck")
                ),
              ],
            ],
            actions: [h("a", { class: "wonk-btn wonk-btn--primary", href: "#/compare" }, "Compare the six pairings")],
          })
        ),
        fold(
          "How these numbers are counted",
          h("p", {}, "Path A's cuts are the district's October figures; Path B's savings and staff positions are its December 1 figures. The rest is calculated on this site from the district's October 1 enrollment report:"),
          h(
            "ul",
            {},
            h(
              "li",
              {},
              "Students changing schools next fall: students in K-12 next fall (this year's 4-year-olds in Pre-K through grade 11) who would start fall 2027 in a different school than they would with no change, not counting normal moves like 6th graders going on to Harwood."
            ),
            h(
              "li",
              {},
              "Highest number of K-12 schools: the most different schools any child now in Pre-K to grade 2 would attend from kindergarten through grade 12. Today every child attends 3. Pre-K is not counted here; you can add it on the ",
              h("a", { href: "#/your-child" }, "Your child's path"),
              " page."
            ),
            h(
              "li",
              {},
              `Path B ranges cover all twelve versions in the district's tables: six pairs of schools, each with grades 5 and 6 staying in the valley or moving to Crossett Brook. In the versions that send grades 5 and 6 to Crossett Brook (the district's "Pre-K to 4" tables), ${range(bFive)} of this year's students would attend five or more schools; in the versions that keep them in the valley, ${range(bFiveK6)}.`
            )
          ),
          h("p", {}, "Every number links to its source. ", h("a", { href: "#/sources" }, "Read the method."))
        )
      ),

      section(
        { id: "meetings", title: "What was said at the meetings", intro: "Each public meeting and forum since October 28, with a short summary and quotes in people's own words." },
        h(
          "ul",
          { class: "prose" },
          h("li", {}, h("a", { href: "#/meetings?at=m-1207" }, "December 7"), ": Building Use & Visioning Committee, the long term"),
          h("li", {}, h("a", { href: "#/meetings?at=m-1203" }, "December 3"), ": second closure hearing, in Fayston"),
          h("li", {}, h("a", { href: "#/meetings?at=m-1202" }, "December 2"), ": board meeting, budget update and the long term"),
          h("li", {}, h("a", { href: "#/meetings?at=m-1201" }, "December 1"), ": first closure hearing, in Moretown, with updated figures"),
          h("li", {}, h("a", { href: "#/meetings?at=m-1118" }, "November 18"), ": board meeting, Moretown and Fayston sent to closure hearings"),
          h("li", {}, h("a", { href: "#/meetings?at=m-1116" }, "November 16"), ": Warren community forum"),
          h("li", {}, h("a", { href: "#/meetings?at=m-1112" }, "November 12"), ": Waterbury-Duxbury community forum"),
          h("li", {}, h("a", { href: "#/meetings?at=m-1104" }, "November 4"), ": board meeting, the scores and the straw poll"),
          h("li", {}, h("a", { href: "#/meetings?at=m-1102" }, "November 2"), ": committee meeting on the school buildings"),
          h("li", {}, h("a", { href: "#/meetings?at=m-1028" }, "October 28"), ": board meeting, budget presentation #2")
        ),
        h("p", {}, h("a", { class: "wonk-btn", href: "#/meetings" }, "Read what was said"))
      ),

      section(
        { id: "next", title: "What happens next" },
        h(
          "ol",
          { class: "timeline" },
          TIMELINE.filter((t) => t.key || ["2026-11-04", "2026-12-16", "2027-01-13", "2027-08"].includes(t.date) || t.title.includes("closure hearing")).map((t) =>
            h(
              "li",
              { class: [t.key ? "is-key" : "", t.date < "2026-12-02" ? "is-past" : ""].join(" ") },
              h("span", { class: "when" }, dateLong(t.date)),
              h("span", { class: "what" }, t.title),
              t.detail ? h("p", { class: "detail" }, t.detail, " ", cite(t.src)) : null
            )
          )
        ),
        h(
          "p",
          { class: "small muted" },
          "Closing a school is a separate, later vote. The district's Articles of Agreement require three public hearings (at least one in the town where the school is), ten days' public notice, and a two-thirds vote of the board. ",
          cite(ref("aoa", "Article 6(E)"))
        )
      )
    );
  },
};

function pathCard({ letter, title, sub, facts, actions }) {
  return h(
    "article",
    { class: "wonk-card path", "aria-labelledby": `path-${letter}` },
    h(
      "div",
      { class: "path-head" },
      h("span", { class: `letter letter--${letter.toLowerCase()}`, "aria-hidden": "true" }, letter),
      h("div", {}, h("h3", { id: `path-${letter}` }, h("span", { class: "wonk-sr" }, `Path ${letter}: `), title), h("p", { class: "small muted" }, sub))
    ),
    h("dl", { class: "facts" }, facts.map(([k, v]) => [h("dt", {}, k), h("dd", {}, v)])),
    h("div", { class: "btn-row" }, actions)
  );
}
