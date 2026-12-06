import { h, money, moneyShort, num, pct } from "../ui/dom.js";
import { cite, fold, note, pageHead, section, tag, term } from "../ui/kit.js";
import { BUDGET, ONE_CLOSURE, PATH_A_CUTS, PATH_B_SAVINGS, THRESHOLD_SCHEDULE } from "../../data/budget.js";
import { FACILITIES, SCHOOLS, VALLEY } from "../../data/schools.js";
import { ATTENDING, DISTRICT_TREND } from "../../data/enrollment.js";
import { ref } from "../../data/sources.js";
import { LAW } from "../../data/law.js";
import { loadCharts, quietPlotAria } from "../ui/charts.js";
import { EXCLUSION_PER_PUPIL, PUPILS, TARGET, TARGET_STRICT } from "../model/index.js";

export default {
  title: "The budget",
  render(el) {
    const ls = BUDGET.scenarios.find((s) => s.id === "level-service");
    const one = BUDGET.scenarios.find((s) => s.id === "one-closure");
    const two = BUDGET.scenarios.find((s) => s.id === "two-closures");
    // two closures counted the way slide 9 counts one closure (the debt exclusion taken off): our arithmetic
    const twoWithExclusion = two.perPupilVsThreshold - EXCLUSION_PER_PUPIL;
    const charts = [];
    // For the district's case for consolidation: small valley grades this year, and the long-run enrollment trend.
    const valleyGrades = VALLEY.flatMap((id) => Object.values(ATTENDING[2026][id]));
    const smallGrades = valleyGrades.filter((n) => n <= 13);
    const trend = (year) => DISTRICT_TREND.points.find((p) => p.year === year).students;

    const optionRows = BUDGET.scenarios.map((s) => ({
      name: s.name,
      plain: s.plain,
      budget: s.budget,
      change: s.growth,
      vs: s.perPupilVsThreshold,
      penalty: s.penalty,
      fte: s.fte,
      src: s.src,
    }));

    const budgetChart = h("div", { class: "chart" });
    const scheduleChart = h("div", { class: "chart" });
    const cutsChart = h("div", { class: "chart chart--tall" });

    el.append(
      pageHead({
        kicker: "The FY28 budget",
        title: "Next year's budget and the state limit",
        lede: `Keeping every school, program, and position next year would cost ${moneyShort(ls.budget)}, ${pct(ls.growth, 1)} more than this year. By the district's figures as of December 2 that is ${money(ls.perPupilVsThreshold, 2)} per pupil over a state limit, a tax penalty of about ${moneyShort(ls.penalty)}, unless about that much is cut.`,
      }),

      h(
        "div",
        { class: "stat-row" },
        statCard("This year's budget (FY27)", moneyShort(BUDGET.fy27), "2026-27", "district", ref("deck1201", "slide 4")),
        statCard("Same services next year", moneyShort(ls.budget), `+${pct(ls.growth, 1)} over this year`, "district", ls.src),
        statCard("Savings needed", moneyShort(TARGET), `to reach the limit (${moneyShort(BUDGET.december1.penalty)} on December 1, ${moneyShort(BUDGET.firstCut)} until November 18)`, "derived", ls.src),
        statCard("State limit per pupil (FY28)", money(BUDGET.threshold), term("threshold", "the excess spending threshold"), "district", BUDGET.thresholdSrc)
      ),

      section(
        { id: "options", title: "Three budgets the district priced", intro: "Next year's budget with no valley school closed, one, or two, and how much each changes from this year's. The budgets are from December 1; the comparison with the limit is as of December 2." },
        budgetChart,
        h(
          "div",
          { class: "table-scroll" },
          h(
            "table",
            { class: "wonk-table" },
            h("caption", { class: "wonk-sr" }, "FY28 budget options"),
            h(
              "thead",
              {},
              h(
                "tr",
                {},
                h("th", { scope: "col" }, "Option"),
                h("th", { scope: "col", class: "num" }, "FY28 budget"),
                h("th", { scope: "col", class: "num" }, "Change"),
                h("th", { scope: "col", class: "num", "data-tip": `Spending per pupil compared with the ${money(BUDGET.threshold)} threshold. Negative means under.` }, "Vs. limit, per pupil"),
                h("th", { scope: "col", class: "num", "data-tip": "Extra property tax the district says HUUSD taxpayers would owe" }, "Tax penalty"),
                h("th", { scope: "col", class: "num" }, "Staff positions cut")
              )
            ),
            h(
              "tbody",
              {},
              optionRows.map((r) =>
                h(
                  "tr",
                  {},
                  h("th", { scope: "row" }, h("strong", {}, r.name), h("br"), h("span", { class: "small muted" }, r.plain)),
                  h("td", { class: "num" }, money(r.budget)),
                  h("td", { class: "num" }, `${r.change > 0 ? "+" : ""}${pct(r.change, 1)}`),
                  h("td", { class: "num" }, r.vs > 0 ? `+${money(r.vs, 0)}` : money(r.vs, 2)),
                  h("td", { class: "num" }, r.penalty ? money(r.penalty) : "None"),
                  h("td", { class: "num" }, num(r.fte))
                )
              )
            )
          )
        ),
        h("p", { class: "small" }, "The district's figures ", tag("district"), ": budgets from December 1 ", cite(ref("deck1201", "slides 9, 12, and 14")), "; the comparison with the limit as the finance director gave it on December 2, with the state's newer pupil count (2,610.11) and threshold ($16,746) ", cite(ref("meeting1202", "budget update, 2:11-3:13")), ". The finance director gave the no-closure penalty as about $1.2 million; the exact figure is our arithmetic ", tag("derived"), ". On December 1 the same three were $697.36 over (a $1,816,235 penalty), $121.79 under, and $527.62 under, against $16,562. The finance director called the figures \"a snapshot in time\": the yield and the final student weights (January) can still change them."),
        fold(
          "Things in these slides that do not line up",
          h(
            "ul",
            {},
            h("li", {}, `One closure: the budget, ${money(one.budget)}, is ${money(ls.budget - one.budget)} below level service, but the savings on slide 8 add up to ${money(ONE_CLOSURE.amount)}, ${money(ONE_CLOSURE.amount - (ls.budget - one.budget))} more. The deck does not say why. This site uses the savings figure. `, tag("derived")),
            h("li", {}, `Spending per pupil is not counted the same way for each option. The no-closure figure takes off the ${money(EXCLUSION_PER_PUPIL)} debt exclusion; by our arithmetic the December 2 figures for one closure (${money(one.perPupilVsThreshold, 2)}) and two (${money(two.perPupilVsThreshold, 2)}) do not. Counted the same way as no closures, one closure would be about ${money(Math.round(one.perPupilVsThreshold - EXCLUSION_PER_PUPIL))} and two closures about ${money(Math.round(twoWithExclusion))} against the limit. On December 1, slide 9 did take it off for one closure. `, tag("derived")),
            h("li", {}, "On December 2 a board member pointed out that the one-closure slide's spending per pupil divides by the older count (about 2,605) instead of 2,610; the finance director answered, \"I'll go back and look at that.\" At the December 3 hearing she gave $16,597.59, which uses the newer count. ", cite(ref("meeting1202", "2:29-2:30")), " ", cite(ref("meeting1203", "0:18:58"))),
            h("li", {}, "Slide 9 printed one closure's +1.746% change with a downward arrow. At the hearing a board member pointed out that it is an increase in spending, and the finance director said she had \"a minus instead of a plus\" and would correct it. ", cite(ref("meeting1201", "0:31"))),
            h("li", {}, `Slide 4 still prints ${money(BUDGET.slide4Cut)} as the target cut. The finance director presented it as the original September snapshot, updated for the lower health insurance rate, before the new student weights. Slide 13 labels FY29's ${money(BUDGET.fy29.threshold)} threshold as FY28's.`)
          ),
          h("p", {}, h("a", { href: "#/sources?at=method" }, "How we calculate"))
        ),
        fold(
          "The October figures",
          h("p", {}, `From October 14 to November 18 the district's cards (before the health insurance update and the new student weights) were: level service ${money(BUDGET.october[0].budget)}, ${money(BUDGET.october[0].perPupilVsThreshold)} per pupil over the limit, a ${money(BUDGET.october[0].penalty)} penalty; level funded at this year's ${money(BUDGET.fy27)}, a cut of ${money(BUDGET.firstCut)}; Path B ${money(BUDGET.october[3].budget)}, $255.76 per pupil under. Path A's cuts and the board's choices through November 18 were sized to that ${money(BUDGET.firstCut)}. `, cite(BUDGET.octoberSrc))
        )
      ),

      section(
        { id: "fy29", title: "The year after (FY29)", intro: "The limit falls again in FY29, to 114.5% of the base. The district projected two plans into that year." },
        h(
          "ul",
          { class: "prose change-list" },
          h("li", {}, h("strong", {}, "One closure, grades 5-6 kept in the valley. "), `With a level-service budget in FY29 (${money(BUDGET.fy29.oneClosure.budget)}, +${pct(BUDGET.fy29.oneClosure.growth, 1)}), spending would be ${money(BUDGET.fy29.oneClosure.perPupilVsThreshold, 2)} per pupil over the ${money(BUDGET.fy29.threshold)} limit, a ${money(BUDGET.fy29.oneClosure.penalty)} penalty, so about ${money(BUDGET.fy29.oneClosure.cutsNeeded)} more would have to be cut. `, tag("district"), " ", cite(BUDGET.fy29.oneClosure.src)),
          h("li", {}, h("strong", {}, "Two closures and the merger. "), `A budget of ${money(BUDGET.fy29.twoClosures.budget)} (+${pct(BUDGET.fy29.twoClosures.growth, 1)}) would stay ${money(-BUDGET.fy29.twoClosures.perPupilVsThreshold, 2)} per pupil under the limit. The finance director called it "a sustainable budget path." `, tag("district"), " ", cite(BUDGET.fy29.twoClosures.src))
        ),
        h("p", { class: "small" }, "On December 2 the finance director repeated these projections, which use a 2% rise in revenue and fewer weighted pupils (and last year's yield for the tax rate), and said projections further out would come before January 6, after checking the state's inflation assumptions. A resident asked why the one-closure projection grows 5.38% and the two-closure one 2%; the finance director said the 5.38% is a level-service budget's increase over the year before, and did not explain the 2% further. ", cite(ref("meeting1202", "2:20-2:46"))),
        h("p", { class: "small muted" }, "The district did not project FY29 with no closures. FY29 depends on next year's yield, student weights, and any change the Legislature makes to the threshold. For the years after, see ", h("a", { href: "#/long-term" }, "the long-term picture"), ".")
      ),

      section(
        { id: "drivers", title: "Why the budget is rising", intro: "In September the district ranked what drives next year's increase. Four costs make up all of it." },
        h(
          "ul",
          { class: "prose change-list" },
          h("li", {}, h("strong", {}, "Salaries. "), "Up about $2,114,801 (7.8%), from negotiated agreements for teachers and support staff and pay for staff outside the unions."),
          h("li", {}, h("strong", {}, "Health care. "), "Up about $675,624 (10%)."),
          h("li", {}, h("strong", {}, "Special education. "), "Up about $407,122 (8%), from more students with education plans and higher costs. Special education services cost about $9.22 million this year."),
          h("li", {}, h("strong", {}, "Transportation. "), "Up about $141,727 (8%) for general education, including rides to alternative placements and for homeless students.")
        ),
        h(
          "p",
          {},
          "The four add up to the ",
          money(BUDGET.firstCut),
          " the district first said must be saved (to within a dollar), before the lower health insurance rate and the new student weights. The district also says it has cut about $7.2 million and more than 53 positions over the last three years. ",
          cite(ref("sep23", "slides 34, 44, and 47")),
          " ",
          cite(ref("oct14", "Recognizing Past Reductions"), "Oct 14 deck")
        )
      ),

      section(
        { id: "could-change", title: "What could still change these numbers", intro: "The FY28 figures are projections. Several inputs were still moving as of December 1." },
        h(
          "ul",
          { class: "prose change-list" },
          h("li", {}, h("strong", {}, "Student weights. "), `Spending per pupil divides the budget by weighted pupils, which count some students more than others (special education, English learners, low income). The district's figures use ${num(PUPILS, 2)} as of December 2 (2,604.45 on December 1, about 2,565 in October); the finance director and superintendent credited families returning free and reduced lunch income forms. The state's final count comes in January. `, cite(BUDGET.pupilsSrc), " ", cite(ref("meeting1201", "administration's update, 0:21-0:31"))),
          h("li", {}, h("strong", {}, "The tax yield and the limit. "), `The yield is a state number that turns spending per pupil into a tax rate. The state released it on December 1: ${money(BUDGET.yield)}, which the superintendent called better than expected, adding that lower town appraisal ratios may push rates the other way. After the state's December 1 tax letter the FY28 threshold rose from $16,562 to ${money(BUDGET.threshold)}, which lowered the cut needed. `, cite(ref("deck1201", "slide 6")), " ", cite(BUDGET.thresholdSrc), " ", cite(ref("vsa5401", "§ 5401(12)"), "State law")),
          h("li", {}, h("strong", {}, "Teacher health insurance. "), "The district's September estimate assumed a 10% rise. On November 2 the superintendent said the rates came in at about 2.5% for most plans, and the finance director called it \"roughly a $300,000 savings in our level service.\" The December 1 figures include it. ", cite(ref("sep23", "slide 44")), " ", cite(ref("meeting1102", "health insurance update"))),
          h("li", {}, h("strong", {}, "Staff costs. "), "Since December 1 the closure savings use the actual salaries of the staff who would be cut under the union contracts, instead of averages; they could still change as retirements become known. ", cite(ref("deck1201", "slide 6"))),
          h("li", {}, h("strong", {}, "Bond payments. "), `State law leaves payments on bonds voters approved before July 1, 2026 out of the FY28 test, and so does the district's no-closure figure (${money(EXCLUSION_PER_PUPIL)} per pupil). Counted in, the cut needed would be about ${moneyShort(TARGET_STRICT - TARGET)} larger. Payments on a new bond would count; the finance director said about half the district's current debt comes off in FY29 and FY30. `, cite(ref("deck1201", "slide 7")), " ", cite(ref("meeting1202", "4:09-4:11"))),
          h(
            "li",
            {},
            h("strong", {}, "The Legislature. "),
            "Rep. Dara Torre told the board the threshold is \"too fast\" and that relief is more likely for FY29 than FY28. Both legislators also said the state has no more money for schools, and Rep. Candice White said the planned foundation formula would mean a decrease for this district. At the December 1 hearing residents read statements they said came from legislative leaders, that bills to revisit the threshold are being drafted (reported by residents, not confirmed by this site). On December 2 a newly elected state representative from outside the district said in public comment that several legislators, including that representative, have committed to revisiting it. A Warren board member and a Moretown board member said they do not expect much change to the threshold; the Moretown member was somewhat hopeful that new bonds would stop counting against it. ",
            cite(ref("meeting1028", "legislators")),
            " ",
            cite(ref("meeting1202", "public comment; 4:01-4:12"))
          )
        )
      ),

      section(
        { id: "threshold", title: "What the state limit is" },
        h(
          "div",
          { class: "prose" },
          h("p", {}, "Vermont sets an ", term("threshold", "excess spending threshold"), ": a ceiling on education spending per pupil. For FY28 the district puts it at ", h("strong", {}, money(BUDGET.threshold)), " per pupil ", cite(ref("deck", "slide 10")), ". A district can spend more, but the amount over the limit is counted twice when the state sets that district's property tax rates, so local taxpayers pay a ", term("penalty", "penalty"), "."),
          h("p", {}, "The limit is a percentage of statewide spending per pupil in FY25, adjusted for inflation. The percentage steps down every year through FY32 ", cite(THRESHOLD_SCHEDULE.src), ", so even a budget that fits in FY28 has less room each year after.")
        ),
        scheduleChart,
        h("p", { class: "small muted" }, THRESHOLD_SCHEDULE.note, " ", cite(THRESHOLD_SCHEDULE.law, "Act 169 of 2026")),
        note(
          "info",
          h("strong", {}, "The district's own view. "),
          "In its presentation, the district asks legislators to look again at the threshold: it says being labeled an excess spender does not explain why a district spends more, such as its geography, special education costs, regional salaries, or programs communities chose to add, and that even with consolidation HUUSD has \"limited room for annual budget growth after FY28.\" ",
          cite(ref("deck", "slide 38"))
        )
      ),

      section(
        { id: "rules", title: "Other state rules in play", intro: "Vermont law changed in 2025 and 2026. These are the parts that bear on this decision." },
        h(
          "div",
          { class: "law-list" },
          LAW.map((l) => h("div", { class: "law" }, h("h3", {}, l.title), h("p", {}, l.text, " ", cite(l.ref, "Law"), l.ref2 ? [" ", cite(l.ref2, l.ref2.id === "jfo" ? "JFO data" : "Act 170")] : null)))
        )
      ),

      section(
        { id: "path-a", title: "Path A: the cuts", intro: `The district's list of "high impact reductions" adds up to exactly ${money(PATH_A_CUTS.total)}, the October target. The board dropped Path A on November 4.` },
        cutsChart,
        h(
          "dl",
          { class: "facts cut-list" },
          PATH_A_CUTS.items.map((c) => [h("dt", {}, c.name), h("dd", {}, h("strong", { class: "wonk-num" }, money(c.amount)), " · ", c.detail)])
        ),
        h("p", { class: "small" }, tag("district"), " ", cite(PATH_A_CUTS.src)),
        fold("What the district says these cuts would do (it calls the impact \"devastating\")", h("ul", {}, PATH_A_CUTS.impact.map((t) => h("li", {}, t))), h("p", { class: "small" }, cite(PATH_A_CUTS.src)))
      ),

      section(
        { id: "path-b", title: "Path B: the savings", intro: "Two consolidations, each priced by the district. December 1 figures, using the actual salaries of the staff who would be cut." },
        h(
          "div",
          { class: "stat-row" },
          statCard("Close 2 of 4 valley schools", moneyShort(PATH_B_SAVINGS.valley.amount), `${num(PATH_B_SAVINGS.valley.fte)} fewer staff positions`, "district", PATH_B_SAVINGS.valley.src),
          statCard("Merge the middle schools", moneyShort(PATH_B_SAVINGS.middle.amount), `${num(PATH_B_SAVINGS.middle.fte)} fewer staff positions`, "district", PATH_B_SAVINGS.middle.src),
          statCard("Total", moneyShort(PATH_B_SAVINGS.total), `${moneyShort(PATH_B_SAVINGS.total - TARGET)} more than needed`, "district", PATH_B_SAVINGS.src)
        ),
        h(
          "p",
          { class: "small" },
          `These figures assume valley 5th and 6th graders move to Crossett Brook. With them kept in the valley, the district puts the merger at ${money(ONE_CLOSURE.middle.amount)} (${ONE_CLOSURE.middle.fte} positions). It costed one closure that way, ${money(ONE_CLOSURE.valley.amount)} (${ONE_CLOSURE.valley.fte} positions), ${money(ONE_CLOSURE.amount)} in all with the merger, but not two. Until November 18 the figures were ${money(PATH_B_SAVINGS.before.valley)} and ${money(PATH_B_SAVINGS.before.middle)}, with average salaries. `,
          cite(ONE_CLOSURE.src),
          " ",
          cite(PATH_B_SAVINGS.before.src)
        ),
        fold(
          "What the district says consolidation would do",
          h(
            "ul",
            {},
            h(
              "li",
              {},
              "Larger groups of classmates: \"larger peer groups, dynamic social learning, and balanced classrooms.\" ",
              cite(ref("deck", "slide 14")),
              ` This year ${smallGrades.length} of the ${valleyGrades.length} grades in the four valley schools have ${Math.min(...smallGrades)} to 13 students. `,
              cite(ATTENDING.src)
            ),
            h(
              "li",
              {},
              "Full-time staff on site: the four valley schools now share arts staff and nurses each week; consolidation would mean \"on-site, full-time staff in the valley elementary schools,\" including a full-time nurse at each. ",
              cite(ref("deck", "slides 14, 17"))
            ),
            h("li", {}, "Teachers with grade-level colleagues, for \"grade-level team teaching, shared lesson planning, and professional growth.\" ", cite(ref("deck", "slide 14"))),
            h("li", {}, "Students with similar needs taught together where their IEPs allow, so a second teacher can help students who get no extra help now. ", cite(ref("deck", "slide 16"))),
            h(
              "li",
              {},
              "One middle school with \"expanded academic electives, athletics, and extracurricular offerings,\" grade-level teacher teams, and combined special education, counseling, and intervention support. ",
              cite(ref("deck", "slide 18"))
            ),
            h("li", {}, "Dedicated music spaces instead of shared multi-purpose rooms, and \"consistent weekly music, band, and choral scheduling.\" ", cite(ref("deck", "slide 40"))),
            h(
              "li",
              {},
              "Valley 5th and 6th graders at Crossett Brook: the move \"consolidates middle-grade peers into dedicated learning environments with better access to specialized instruction\" and avoids temporary classrooms, which the district calls \"substantial unbudgeted capital outlay\" and says the valley sites have limited land for. ",
              cite(ref("deck", "slide 26"))
            ),
            h("li", {}, `Falling enrollment: ${num(trend("2009-10"))} students in 2009-10, ${num(trend("2026-27"))} this year, and ${num(trend("2031-32"))} projected for 2031-32. `, cite(DISTRICT_TREND.src))
          )
        ),
        h(
          "div",
          { class: "prose" },
          h("p", {}, "The district gives one savings figure for closing any two valley schools. The buildings' yearly operating costs, which are part of what closing saves, differ only a little:"),
          h(
            "ul",
            {},
            VALLEY.map((id) => h("li", {}, `${SCHOOLS[id].short}: ${money(FACILITIES[id].operatingCost)} a year`))
          ),
          h("p", { class: "small muted" }, "Operating costs exclude custodial salaries and benefits. ", cite(ref("deck", "slides 21-24"))),
          h("p", {}, "The district says the savings would be directed to educational quality, student support, and staff retention ", cite(ref("deck", "slide 19")), `. It has not published how the ${moneyShort(PATH_B_SAVINGS.valley.amount)} and ${moneyShort(PATH_B_SAVINGS.middle.amount)} break down between staff, buildings, and transportation.`)
        )
      ),

      section(
        { id: "per-pupil", title: "How savings turn into dollars per pupil" },
        h(
          "div",
          { class: "prose" },
          h("p", {}, `Spending per pupil is the budget divided by weighted pupils: ${num(PUPILS, 2)} in the district's December 1 figures. So every ${money(Math.round(PUPILS))} saved lowers spending per pupil by about $1. `, tag("derived"), " ", cite(BUDGET.pupilsSrc)),
          h("p", {}, `Check: with nothing closed, slide 14 puts spending ${money(ls.perPupilVsThreshold, 2)} per pupil over the limit and the penalty at ${money(ls.penalty)}; ${money(ls.penalty)} ÷ ${money(ls.perPupilVsThreshold, 2)} = ${num(ls.penalty / ls.perPupilVsThreshold, 2)} pupils. Two closures save ${money(PATH_B_SAVINGS.total)}, which by this rule puts spending about $528 per pupil under the limit before the debt exclusion; slide 12 prints $527.62.`),
          h("p", {}, "The Build a plan page uses this rule to show how far any plan lands from the limit, and the penalty if it falls short. Weighted pupils count some students more than others under state law, which is why the number is larger than enrollment.")
        )
      )
    );

    // charts load on demand, after the containers are in the page
    let alive = true;
    loadCharts()
      .then(() => {
        if (!alive) return;
        const T = window.wonkCharts;
      const label = (d) => `${d.delta > 0 ? "+" : ""}${moneyShort(d.delta)}${d.vs > 0 ? " · over limit" : " · under limit"}`;
      const deltas = optionRows.map((r) => ({ ...r, short: SHORT[r.name] ?? r.name, delta: r.budget - BUDGET.fy27 }));
      charts.push(
        T.plot(budgetChart, (t) => ({
          height: 170,
          marginLeft: 90,
          // room for the "+$3.34M · over limit" label on narrow screens
          marginRight: budgetChart.clientWidth < 500 ? 125 : 80,
          x: { label: null, tickFormat: (v) => (v > 0 ? "+" : "") + moneyShort(v), grid: true, domain: [-1.2e6, 4e6] },
          y: { label: null, domain: deltas.map((r) => r.short) },
          marks: [
            Plot.barX(deltas, { x: "delta", y: "short", fill: t.series[0], tip: { format: { x: (v) => money(v) } } }),
            Plot.ruleX([0], { stroke: t.ink, strokeWidth: 2 }),
            Plot.text(deltas.filter((d) => d.delta >= 0), { x: "delta", y: "short", text: label, dx: 6, textAnchor: "start", fill: t.ink }),
            Plot.text(deltas.filter((d) => d.delta < 0), { x: 0, y: "short", text: label, dx: 6, textAnchor: "start", fill: t.ink }),
          ],
        }), {
          label: "Change in the FY28 budget compared with this year's, for each option. This year's budget is about at the state limit.",
          table: { columns: [{ key: "name", label: "Option" }, { key: "budget", label: "FY28 budget", type: "money" }, { key: "delta", label: "Change from this year", type: "money" }], rows: deltas, rowKey: "name" },
        })
      );
      const sched = THRESHOLD_SCHEDULE.rows.map((r, i) => ({ ...r, i }));
      charts.push(
        T.plot(scheduleChart, (t) => ({
          height: 200,
          marginLeft: 50,
          x: { label: null, domain: sched.map((d) => d.fy), type: "point", padding: 0.3 },
          y: { label: null, domain: [1.1, 1.19], tickFormat: (v) => `${Math.round(v * 1000) / 10}%`, grid: true },
          marks: [
            Plot.line(sched, { x: "fy", y: "pct", stroke: t.series[0], strokeWidth: 2, curve: "step-after" }),
            Plot.dot(sched, { x: "fy", y: "pct", fill: t.series[0], r: 4, tip: { format: { y: (v) => `${Math.round(v * 1000) / 10}%` } } }),
            Plot.text(sched, { x: "fy", y: "pct", text: (d) => `${Math.round(d.pct * 1000) / 10}%`, dy: -12, fill: t.ink }),
          ],
        }), {
          label: "Excess spending threshold as a percent of the inflation-adjusted FY25 statewide spending per pupil, FY27 to FY32 and after",
          table: { columns: [{ key: "fy", label: "Fiscal year" }, { key: "pct", label: "Percent of base", type: "num" }], rows: sched.map((d) => ({ fy: d.fy, pct: Math.round(d.pct * 1000) / 10 })), rowKey: "fy" },
        })
      );
      const cuts = [...PATH_A_CUTS.items].sort((a, b) => b.amount - a.amount).map((c) => ({ ...c, short: CUT_SHORT[c.id] }));
      charts.push(
        T.plot(cutsChart, (t) => ({
          height: 240,
          marginLeft: 150,
          marginRight: 70,
          x: { label: null, tickFormat: (v) => moneyShort(v), grid: true },
          y: { label: null, domain: cuts.map((c) => c.short) },
          marks: [
            Plot.barX(cuts, { x: "amount", y: "short", fill: t.series[0], tip: { format: { x: (v) => money(v) } } }),
            Plot.ruleX([0], { stroke: t.ink }),
            Plot.text(cuts, { x: "amount", y: "short", text: (d) => moneyShort(d.amount), dx: 6, textAnchor: "start", fill: t.ink }),
          ],
        }), {
          label: "Path A cuts by amount",
          table: { columns: [{ key: "name", label: "Cut" }, { key: "amount", label: "Amount", type: "money" }], rows: cuts, rowKey: "id" },
        })
      );
          })
      .catch(() => {
        for (const box of [budgetChart, scheduleChart, cutsChart]) box.replaceChildren(h("p", { class: "small muted" }, "The chart did not load. The same numbers are in the tables on this page."));
      });
    const quiet = [budgetChart, scheduleChart, cutsChart].map(quietPlotAria);
    return () => {
      alive = false;
      quiet.forEach((stop) => stop());
      charts.forEach((c) => c.destroy());
    };
  },
};

const SHORT = {
  "No school closures": "No closures",
  "1 school closure": "1 closure",
  "2 school closures (Path B)": "2 closures",
};
const CUT_SHORT = {
  transport: "Transportation",
  special: "Special programs",
  prek: "Pre-K tuition model",
  staff: "Support staff",
  athletics: "Athletics and clubs",
  electives: "Electives and tech",
};

function statCard(label, value, sub, kind, src) {
  return h(
    "div",
    { class: "wonk-card" },
    h("div", { class: "wonk-stat stat" }, h("span", { class: "wonk-label" }, label), h("span", { class: "wonk-num" }, value), h("small", { class: "stat-sub" }, sub), h("span", { class: "stat-meta" }, tag(kind), " ", cite(src)))
  );
}
