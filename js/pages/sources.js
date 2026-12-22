import { h, dateLong, money, num } from "../ui/dom.js";
import { cite, fold, pageHead, section, tag } from "../ui/kit.js";
import { SOURCES, ref } from "../../data/sources.js";
import { GLOSSARY } from "../ui/glossary.js";
import { HISTORY, UPDATES, VOTES } from "../../data/history.js";
import { PUPILS, TARGET, TARGET_STRICT, EXCLUSION_PER_PUPIL, CLASS_SIZE_DEFAULT } from "../model/index.js";
import { BUDGET, ONE_CLOSURE, PATH_B_SAVINGS } from "../../data/budget.js";

const KIND_LABEL = { district: "District documents", board: "Board members' own writing", state: "State and federal", research: "Research", news: "News", derived: "Our calculations" };
const TERM_LABEL = {
  threshold: "Excess spending threshold",
  penalty: "Excess spending penalty",
  perpupil: "Spending per pupil",
  fy28: "FY28",
  fte: "FTE",
  levelservice: "Level service",
  wastewater: "Wastewater limit",
  idc: "Intradistrict choice",
  prek: "Pre-K",
  valley: "Valley schools",
  deferred: "Deferred maintenance",
  schools: "Number of schools",
  move: "Move",
  pk4config: "Pre-K to 4 setup (grades 5-6 at Crossett Brook)",
  k6config: "K-6 setup (grades 5-6 stay in the valley)",
};

export default {
  title: "Sources and method",
  render(el) {
    const groups = {};
    for (const [id, s] of Object.entries(SOURCES)) (groups[s.kind] ??= []).push({ id, ...s });

    el.append(
      pageHead({
        kicker: "Sources and method",
        title: "Where every number comes from",
        lede: "This site is built from the district's own presentations and reports, Vermont law, and published research. Here is each source, how we calculate what we calculate, and who made the site.",
      }),

      section(
        { id: "about", title: "About this site" },
        h(
          "div",
          { class: "prose" },
          h("p", {}, h("strong", {}, "Built by Aaron Krivitzky, a Waitsfield parent."), " It is an independent project, not affiliated with or reviewed by the Harwood Unified Union School District. It does not endorse a plan. It shows the district's figures as published, checks the arithmetic, and adds measures the presentations leave out, mainly how many schools a child would attend."),
          h("p", {}, "Found a mistake? Please ", h("a", { href: "https://github.com/ak--47/huusd-dash/issues" }, "report it on GitHub"), ". Corrections will be posted with the date. The code and data are public at ", h("a", { href: "https://github.com/ak--47/huusd-dash" }, "github.com/ak--47/huusd-dash"), "."),
          h("p", {}, "Last updated November 19, 2026.")
        ),
        h(
          "dl",
          { class: "facts prov-key" },
          h("dt", {}, tag("district")), h("dd", {}, "Printed in the district's documents. Shown as published, even where we think it is wrong; corrections appear next to it."),
          h("dt", {}, tag("derived")), h("dd", {}, "Arithmetic on the district's own numbers, explained below."),
          h("dt", {}, tag("estimate")), h("dd", {}, "Our estimate where the district has not published a number. The assumption is always stated next to it.")
        )
      ),

      section(
        { id: "meeting-method", title: "How the meeting quotes are made" },
        methodItem("Recordings", [
          "Every board meeting, committee meeting, and community forum quoted on this site is a public recording on the district's YouTube channel (youtube.com/@huwebapp1013). We downloaded the public videos and transcribed them offline, on our own computer, with a speech-to-text model that runs locally, alongside YouTube's automatic captions. Speakers were matched by voice and by context: self-introductions, names called by the chair, and who was presenting.",
        ]),
        methodItem("Checking", [
          "Machine transcripts get names, crosstalk, and short replies wrong. Every quote on the site is checked word for word against the saved transcript by an automated test, and is trimmed only with ellipses. A speaker is named only where the recording makes it clear; where the transcript's label was wrong, we checked the video (for example, each answer in the November 4 straw poll).",
          "Board members are named, since they are the officials deciding. Staff are named by role. Residents who spoke in public comment are not named. Redacted copies of the transcripts, with residents' names and family details removed, are kept in the site's public code repository, not on the site.",
        ]),
        h("p", {}, h("a", { href: "#/meetings" }, "Read what was said at each meeting"), " ", cite(ref("ytChannel")))
      ),

      section(
        { id: "method", title: "How we calculate" },
        methodItem("Which school a child attends", [
          "Plans take effect in fall 2027 (FY28) and stay in place through grade 12. Where the draft roadmap is shown, valley students move into one new building in fall 2029. At the October 28 meeting its author said she would keep 5th and 6th graders at Crossett Brook, though in her example a Waitsfield 2nd grader moves to the new building after grade 4. We default to Pre-K to 4, which matches the roadmap's Phase 3; Pre-K to 5 (its Phase 2 text) and Pre-K to 6 (the feasibility study) are options.",
          "A child stays at this year's school while it is open and still teaches their grade. This covers families using intradistrict choice.",
          "When a town's school closes, its children go to the nearest open school, the rule the district used in its capacity tables. Our town-by-town order reproduces where every district table sends each town. Families can pick a different receiving school on the Your child's path page, since the district's tables place students by home address; the board has not decided how it would assign them.",
          "Under the Pre-K to 4 setup, valley 5th and 6th graders attend Crossett Brook. Under the middle school merger, Crossett Brook keeps grades 5 and 6, and all 7th and 8th graders attend Harwood Union Middle School.",
        ]),
        methodItem("Number of schools", [
          "The count of different schools a child attends from kindergarten through grade 12. Harwood Union Middle School and Harwood Union High School count as two schools; they share one building, so the building count is shown too.",
          "Pre-K is counted only if a family adds it, because Waitsfield and Fayston have no Pre-K classes and families use different programs.",
          "A move is any year a child starts at a different school than the year before.",
        ]),
        methodItem("Students changing schools next fall", [
          "From the October 1, 2026 enrollment report: every group of students (school and grade) is moved forward one grade to fall 2027, and placed under the plan and under no change. If the two schools differ, those students count. Normal moves, like 6th graders going to Harwood, are not counted.",
        ]),
        methodItem("The target, spending per pupil, and the penalty", [
          `From the district's December 16 slides, which this site read from the recording of the meeting: a line-by-line level-service budget, the state's newest pupil count, and the threshold. Spending per pupil is the budget divided by ${num(PUPILS, 2)} weighted pupils, so every ${money(Math.round(PUPILS))} saved lowers it by $1. With nothing closed (level service, ${money(BUDGET.scenarios[0].budget)}), spending is ${money(BUDGET.scenarios[0].perPupilVsThreshold, 2)} per pupil over the ${money(BUDGET.threshold)} threshold. Times ${num(PUPILS, 2)} pupils that is ${money(TARGET)}, the penalty slide 7 prints. Cutting that much brings spending to the threshold, so ${money(TARGET)} is the target. (On December 2 it was ${money(BUDGET.december2.penalty)}, on ${num(BUDGET.december2.pupils, 2)} pupils and a level-service budget of ${money(BUDGET.december2.levelService)}; on December 1, ${money(BUDGET.december1.penalty)}, on ${num(BUDGET.december1.pupils, 2)} pupils and a ${money(BUDGET.december1.threshold)} threshold.)`,
          `That figure leaves payments on bonds voters approved before July 1, 2026 out of the test, as state law provides and as the district's no-closure figure does (${money(EXCLUSION_PER_PUPIL)} per pupil, slide 7). Counting them adds ${money(BUDGET.exclusionTotal)}, for a stricter target of ${money(TARGET_STRICT)}. Check, with those payments counted: by this rule two closures and the merger are $651.49 per pupil under the threshold and one closure $82.47, the figures on slides 9 and 13.`,
          "If spending is over the threshold, the penalty is roughly the amount over times the weighted pupils, since Vermont counts the excess twice when it sets tax rates. It is a simplification: the state's official calculation also depends on the final pupil count (January), the yield, and the threshold the state sets from its December 1 tax letter.",
          `Until November 18 the district's target was ${money(BUDGET.firstCut)}, on a count of about 2,565 pupils and before the lower health insurance rates; the site used it, with the debt exclusion as an option. The district's December 1 slide 4 still prints ${money(BUDGET.slide4Cut)}, but the finance director presented that slide as the original September snapshot.`,
        ]),
        methodItem("Savings from closing schools and merging the middle schools", [
          `The district's December 1 figures, using the actual salaries of the staff who would be cut. With valley 5th and 6th graders at Crossett Brook: ${money(PATH_B_SAVINGS.valley.amount)} and ${PATH_B_SAVINGS.valley.fte} positions for closing two valley schools, used for every pairing as the district does, and ${money(PATH_B_SAVINGS.middle.amount)} and ${PATH_B_SAVINGS.middle.fte} for the merger. With them kept in the valley: ${money(ONE_CLOSURE.valley.amount)} and ${ONE_CLOSURE.valley.fte} for closing one valley school (the finance director described Fayston; we use it for each), and ${money(ONE_CLOSURE.middle.amount)} and ${ONE_CLOSURE.middle.fte} for the merger.`,
          `Shapes the district has not costed use the nearest figure, labeled: two closures with grades 5-6 kept in the valley use the two-closure figure as an upper limit (keeping those grades keeps more teachers in the valley); one closure with grades 5-6 at Crossett Brook uses the one-closure figure as an estimate; three or more closures use half the two-school figure per building; grade 6 alone at Crossett Brook uses the larger merger figure as an upper limit.`,
          [`Earlier figures: two closures ${money(PATH_B_SAVINGS.before.valley)} and the merger ${money(PATH_B_SAVINGS.before.middle)} (October 28 to November 18, with average salaries); one closure with the merger ${money(ONE_CLOSURE.before.amount)} (November 4 and 18). The lower health insurance rates reported on November 2 are in every December 1 figure, so the site no longer offers them as a separate choice. `, cite(ref("deck1201", "slides 6, 8, and 11"))],
        ]),
        methodItem("Capacity", [
          "For the six pairings the district tabled, student counts come from its tables, with totals recomputed from the grade rows. For Waitsfield + Warren and Moretown + Warren with grades 5-6 at Crossett Brook, they come from the district's November 18 recount for fall 2027, which moves this year's students up a grade and places each child at the nearest open school by home address. For other combinations, this year's students move with their school to the receiving school, and Pre-K follows the district's planning numbers (30 per valley school, 42 at Warren, 60 at Brookside).",
          "Wastewater can be read two ways, and the site shows both. As on the slides: students including Pre-K against 230 (Waitsfield), 250 (Fayston), 235 (Moretown), 237 (Warren), and Brookside's occupancy of 480. As the state permits read: Waitsfield 300 students (1991 permit); Fayston 235 and Warren 237 students and staff; Moretown 2,820 gallons a day, counted as 235 people at 12 gallons; Brookside 480 counting everyone.",
          "Where a permit counts staff, we estimate staff: with all four valley schools open, each building's staff today; otherwise today's valley staff minus the positions the district says closing schools removes, shared out by students. Brookside's staff grow with its students. This is an estimate.",
          "Classrooms are checked against the capacities the district's planning consultant, TruexCullins, calculated in March 2025 (State Board maximums of 20 students per K-4 classroom and 25 per grade 5-8 classroom), plus 40 students for each portable unit of two classrooms.",
          `The Build a plan page also offers a class-size estimate of classrooms needed (by default at most ${CLASS_SIZE_DEFAULT.PK} in Pre-K, ${CLASS_SIZE_DEFAULT.K} in K-2, ${CLASS_SIZE_DEFAULT[3]} in grades 3-4, and ${CLASS_SIZE_DEFAULT[5]} in grades 5-6), which you can change.`,
        ]),
        methodItem("Driving times", ["Car times from OpenStreetMap road data (OSRM), with no traffic or stops. Bus rides are longer. Current bus schedules come from the district's route document."]),
        methodItem("The October 28 meeting", ["Quotes come from an automatic transcript of the public recording. It has no speaker labels, so we name a speaker only where the recording makes it clear, and bracketed words fix obvious transcription errors. Every quote was checked against the transcript."]),
        methodItem("How facts were checked", [
          "Every number from the district's documents was transcribed into the site's data files, which tests re-add on every change. Facts from state law, permits, news, and research were each opened and checked against the original source in a second, separate pass, done with AI research tools; for some studies that meant the published abstract.",
        ])
      ),

      section(
        { id: "history", title: "How we got here", intro: "Earlier HUUSD decisions on school buildings and budgets, as reported." },
        h(
          "ol",
          { class: "timeline" },
          HISTORY.map((e) => h("li", {}, h("span", { class: "when" }, e.when), h("span", { class: "what" }, e.what), e.detail ? h("p", { class: "detail" }, e.detail) : null, e.url ? h("p", { class: "detail" }, h("a", { href: e.url, target: "_blank", rel: "noopener", class: "cite" }, e.source)) : null))
        ),
        fold(
          "Budget votes since 2020",
          h(
            "div",
            { class: "table-scroll" },
            h(
              "table",
              { class: "wonk-table" },
              h("caption", { class: "wonk-sr" }, "HUUSD budget votes"),
              h("thead", {}, h("tr", {}, h("th", { scope: "col" }, "Budget vote"), h("th", { scope: "col", class: "num" }, "Yes"), h("th", { scope: "col", class: "num" }, "No"), h("th", { scope: "col" }, "Result"))),
              h("tbody", {}, VOTES.rows.map((v) => h("tr", {}, h("th", { scope: "row" }, v.label), h("td", { class: "num" }, num(v.yes)), h("td", { class: "num" }, num(v.no)), h("td", {}, v.pass ? "Passed" : "Failed"))))
            )
          ),
          h("p", { class: "small" }, VOTES.note)
        )
      ),

      section(
        { id: "updates", title: "Updates to this site" },
        h("ul", { class: "prose" }, UPDATES.map((u) => h("li", {}, h("strong", {}, dateLong(u.date)), ": ", u.text)))
      ),

      section(
        { id: "glossary", title: "Words used on this site" },
        h("dl", { class: "facts glossary" }, Object.entries(GLOSSARY).map(([k, v]) => [h("dt", {}, TERM_LABEL[k] ?? k), h("dd", {}, v)]))
      ),

      section(
        { id: "list", title: "Sources" },
        ...["district", "board", "state", "research", "news", "derived"].filter((k) => groups[k]).map((k) =>
          h(
            "div",
            { class: "source-group" },
            h("h3", {}, KIND_LABEL[k]),
            h(
              "ul",
              { class: "source-list" },
              groups[k].map((s) =>
                h(
                  "li",
                  {},
                  /^https?:/.test(s.url) ? h("a", { href: s.url, target: "_blank", rel: "noopener" }, s.title) : h("a", { href: s.url }, s.title),
                  h("span", { class: "muted" }, ` · ${s.by} · ${/^\d{4}-\d{2}-\d{2}$/.test(s.date) ? dateLong(s.date) : s.date}`),
                  s.note ? h("span", { class: "source-note" }, s.note) : null
                )
              )
            )
          )
        )
      )
    );
  },
};

function methodItem(title, paras) {
  return h("div", { class: "method-item" }, h("h3", {}, title), paras.map((p) => h("p", {}, p)));
}
