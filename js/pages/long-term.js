// The long-term picture: five ways the next five years could go (data/longterm.js), with the measures parents ask about
// side by side, what each means for a child in each town, and each outcome year by year with its case for and against
// and its risks. Next-fall counts come from the model; budget figures from data/budget.js. None is a district plan.

import { h, money, moneyShort, num, pct } from "../ui/dom.js";
import { cites, fold, note, pageHead, section, tag } from "../ui/kit.js";
import { DECISION_POINTS, OTHER_IDEAS, OUTCOMES, STARTING_POINTS, STEP_KINDS, TOWN_GROUPS } from "../../data/longterm.js";
import { BUDGET } from "../../data/budget.js";
import { MEETING_1202 } from "../../data/decision.js";
import { PLAN_TODAY, evaluate, makePlan, pathB } from "../model/index.js";

const list = (items, cls = "prose") => h("ul", { class: cls }, items.map((t) => h("li", {}, t)));

// The fall 2027 plan behind each outcome, evaluated with the model's defaults.
const PLANS = {
  two: pathB(["WES", "WRN"], 4),
  one: makePlan({ open: ["MES", "WES", "WRN"], valleyTop: 6, msMerge: true }),
  none: PLAN_TODAY,
  merge: makePlan({ msMerge: true }),
};

function measures() {
  const e = Object.fromEntries(Object.entries(PLANS).map(([k, p]) => [k, evaluate(p)]));
  const sc = Object.fromEntries(BUDGET.scenarios.map((s) => [s.id, s]));
  const [none, one, two] = [sc["level-service"], sc["one-closure"], sc["two-closures"]];
  const vs = (s) => `${money(Math.abs(s.perPupilVsThreshold), 2)} per pupil ${s.perPupilVsThreshold < 0 ? "under" : "over"}`;
  const growth = (s) => `${s.growth < 0 ? "−" : "+"}${pct(Math.abs(s.growth), 2)}`;
  const f29 = BUDGET.fy29;
  return [
    { head: "January 6 votes", cells: ["Both close for fall 2027", "Both close for fall 2027", "Fayston closes", "Fayston closes; Moretown for fall 2028 passes, or comes back later", "None passes"] },
    { head: "Valley schools in fall 2027", cells: ["2", "2", "3", "3", "4"] },
    { head: "Valley schools in fall 2031", cells: ["2", "2, expanded", "3", "2", "4, unless closures return"] },
    { head: "Where valley 5th and 6th graders go", cells: ["Crossett Brook", "Crossett Brook, then back to the valley", "Their valley school", "Their valley school for one more year, then Crossett Brook", "Their valley school"] },
    {
      head: "K-12 students changing schools in fall 2027",
      kind: "derived",
      cells: [num(e.two.moved.total), `${num(e.two.moved.total)}, and more when grades 5-6 return`, num(e.one.moved.total), `${num(e.one.moved.total)}, then more in fall 2028`, `0 (${num(e.merge.moved.total)} if the middle schools merge)`],
    },
    {
      head: "Current students who would attend 5 or more different K-12 schools",
      kind: "derived",
      cells: [num(e.two.fivePlus.total), `At least ${num(e.two.fivePlus.total)}`, num(e.one.fivePlus.total), "More than outcome 3 (not counted)", num(e.none.fivePlus.total)],
    },
    {
      head: "Most different K-12 schools for one current student",
      kind: "derived",
      cells: [num(e.two.maxYoung.all), `${num(e.two.maxYoung.all)}, with an extra move back to the valley for some`, num(e.one.maxYoung.all), "5: for example Fayston, Waitsfield, Crossett Brook, Harwood Middle, Harwood High", `${num(e.none.maxYoung.all)}, as today (${num(e.merge.maxYoung.all)} if the middle schools merge)`],
    },
    { head: "FY28 budget against the state limit", kind: "district", cells: [vs(two), vs(two), vs(one), vs(one), `${vs(none)}: a penalty of about ${moneyShort(none.penalty)}`] },
    {
      head: "FY29, by the district's projection",
      kind: "district",
      cells: [`${money(-f29.twoClosures.perPupilVsThreshold, 2)} per pupil under`, "Under, before any new bond", `About ${moneyShort(f29.oneClosure.cutsNeeded)} more to cut, or a ${moneyShort(f29.oneClosure.penalty)} penalty`, "Not published: close to two closures', plus the cost of the extra year", "Not projected: a larger gap than one closure's"],
    },
    { head: "FY28 budget compared with this year's", kind: "district", cells: [growth(two), growth(two), growth(one), growth(one), `${growth(none)} (level service)`] },
    { head: "Positions cut in FY28", kind: "district", cells: [num(two.fte), num(two.fte), num(one.fte), `${num(one.fte)}, more in 2028`, "None, or about 13 if the middle schools merge"] },
    { head: "School nurses", kind: "district", cells: ["Full-time at each valley school and Crossett Brook", "Full-time at each valley school and Crossett Brook", "Half-time per valley school, as now", "Half-time for a year, then as in outcome 1", "As now"] },
    { head: "Bonds voters are asked for", cells: ["None required", "One or more: Crossett Brook, valley additions", "None required", "None required", "None required"] },
    { head: "More closure votes", cells: ["None planned", "Brookside", "None planned", "A second valley school, for fall 2028", "Likely, for later years"] },
  ];
}

function glanceTable() {
  return h(
    "div",
    { class: "table-scroll" },
    h(
      "table",
      { class: "wonk-table lt-glance" },
      h("caption", { class: "wonk-sr" }, "The five outcomes compared, measure by measure"),
      h("thead", {}, h("tr", {}, h("th", { scope: "col" }, "Measure"), ...OUTCOMES.map((o) => h("th", { scope: "col" }, h("a", { href: `#/long-term?at=outcome-${o.n}` }, `${o.n}. ${o.name}`))))),
      h(
        "tbody",
        {},
        measures().map((m) => h("tr", {}, h("th", { scope: "row" }, m.head, m.kind ? [" ", tag(m.kind)] : null), ...m.cells.map((c) => h("td", {}, c))))
      )
    )
  );
}

function townTable() {
  return h(
    "div",
    { class: "table-scroll" },
    h(
      "table",
      { class: "wonk-table lt-towns" },
      h("caption", { class: "wonk-sr" }, "What each outcome means for a child, by town"),
      h("thead", {}, h("tr", {}, h("th", { scope: "col" }, "Your town"), ...OUTCOMES.map((o) => h("th", { scope: "col" }, `${o.n}. ${o.name}`)))),
      h("tbody", {}, TOWN_GROUPS.map((t) => h("tr", {}, h("th", { scope: "row" }, t.name), ...OUTCOMES.map((o) => h("td", {}, o.towns[t.id])))))
    )
  );
}

function years(o) {
  return h(
    "ol",
    { class: "lt-steps" },
    o.years.map((s) => h("li", { class: `lt-step lt-step--${s.kind}` }, h("span", { class: "lt-kind" }, STEP_KINDS[s.kind]), h("span", { class: "lt-when" }, s.when), h("p", {}, s.text)))
  );
}

function endTable(o) {
  return h(
    "table",
    { class: "wonk-table lt-end" },
    h("caption", { class: "wonk-sr" }, `Outcome ${o.n}: the schools in fall 2031`),
    h("thead", {}, h("tr", {}, h("th", { scope: "col" }, "Building"), h("th", { scope: "col" }, "Grades"))),
    h("tbody", {}, o.end.map(([b, g]) => h("tr", {}, h("th", { scope: "row" }, b), h("td", {}, g))))
  );
}

function card(o) {
  return h(
    "article",
    { class: "wonk-card lt-card", id: `outcome-${o.n}`, "aria-labelledby": `outcome-${o.n}-title` },
    h("p", { class: "wonk-label" }, `Outcome ${o.n}`),
    h("h3", { id: `outcome-${o.n}-title` }, o.name),
    h("p", { class: "lt-short" }, o.short),
    h("p", { class: "small lt-why" }, h("strong", {}, "Why it is on this list: "), o.why),
    h(
      "div",
      { class: "lt-cols" },
      h("div", {}, h("h4", {}, "Year by year"), years(o)),
      h("div", {}, h("h4", {}, "Schools in fall 2031"), endTable(o), h("h4", {}, "By town"), h("dl", { class: "lt-town-list" }, TOWN_GROUPS.flatMap((t) => [h("dt", {}, t.name), h("dd", {}, o.towns[t.id])])))
    ),
    h("div", { class: "lt-case" }, h("div", {}, h("h4", {}, "The case for it, from the record"), list(o.for)), h("div", {}, h("h4", {}, "The case against it, from the record"), list(o.against))),
    h("h4", {}, "What could change it"),
    list(o.risks),
    h("p", { class: "lt-signs" }, h("strong", {}, "Signs it is happening: "), o.signs),
    h("p", { class: "small" }, "Sources: ", ...cites(o.refs)),
    o.variation ? variation(o) : null
  );
}

function variation(o) {
  const v = o.variation;
  return h(
    "section",
    { class: "lt-variation", id: `outcome-${o.n}-variation`, "aria-labelledby": `outcome-${o.n}-variation-title` },
    h("h4", { id: `outcome-${o.n}-variation-title` }, v.name),
    h("p", { class: "lt-short" }, v.short),
    h("ul", { class: "prose lt-facts" }, v.items.map((i) => h("li", {}, h("strong", {}, `${i.head} `), i.text, " ", tag(i.kind)))),
    h("h4", {}, "What could go wrong"),
    list(v.against),
    h("p", { class: "small" }, "Sources: ", ...cites(v.refs))
  );
}

const quotes = (id) => h("ul", { class: "quotes" }, MEETING_1202.groups.find((g) => g.id === id).items.map((q) => h("li", {}, h("blockquote", {}, `“${q.text}”`), h("p", { class: "who" }, `${q.who}, ${q.at}`))));

export default {
  title: "The long-term picture",
  render(el) {
    el.append(
      pageHead({
        kicker: "Long-term planning",
        title: "Five ways the next five years could go",
        lede: "The January 6 votes decide next fall, and each choice sets up the ones after it: more cuts or more closures, renovations, bonds, and how many times some children change schools. This page lays out five outcomes for fall 2027 through fall 2031 and compares them on what parents ask about most: where children go, how often they move, the budget against the state limit, staff and services, and what voters would be asked to approve.",
      }),

      note(
        "info",
        h(
          "p",
          {},
          "How these were chosen: this site picked the five outcomes the public record points to most, as of the December 16 board meeting, from the board's votes and options, the district's figures, and what board members, the administration, and residents have said. It is not a prediction, the order is not a ranking, and none is a district plan; the board has adopted no long-term plan. Figures marked as the district's are shown as published. Counts of students changing schools are our calculation from the district's tables. The district has projected nothing past FY29, so later years are our reading of the record."
        )
      ),

      section(
        { id: "start", title: "What every outcome starts from", intro: "Facts from the district's figures and the meetings through December 16." },
        h("ul", { class: "prose lt-facts" }, STARTING_POINTS.map((f) => h("li", {}, h("strong", {}, `${f.head} `), f.text, " ", ...cites(f.refs))))
      ),

      section(
        { id: "decisions", title: "The dates that decide which outcome happens" },
        h(
          "ol",
          { class: "lt-decisions" },
          DECISION_POINTS.map((d) => h("li", {}, h("p", { class: "lt-when" }, d.when), h("p", {}, h("strong", {}, d.what)), h("p", { class: "small" }, d.splits, " ", ...cites(d.refs))))
        )
      ),

      section(
        { id: "glance", title: "The five outcomes side by side", intro: "Next fall's counts and budgets use the district's figures for each plan: two closures means Waitsfield and Warren stay open, Pre-K to 4; one closure means Fayston closes and the other three stay K-6. Every outcome except 5 also moves Crossett Brook's 7th and 8th graders to Harwood." },
        glanceTable(),
        h(
          "p",
          { class: "small muted" },
          "Changing schools counts this year's K-12 students who would be in a different school next fall than they would be with no change. Five or more schools and most schools count the different K-12 schools a current student attends from kindergarten to graduation, Harwood Middle and Harwood High counted as two; today the most is 3. A Moretown board member said Harwood needs a bond whatever happens; it is left out of the bonds row. The 13 positions for a merger alone are the district's figure for the merger with grades 5-6 kept in the valley, priced alongside one closure."
        )
      ),

      section({ id: "your-child", title: "What it means for your child, by town", intro: "Where a child goes in each outcome, and how many times a closure moves them. Families can ask for a different school; this follows the nearest-school rule the district's tables use." }, townTable(), h("p", {}, h("a", { class: "wonk-btn", href: "#/your-child" }, "See your own child's path"))),

      section(
        { id: "outcomes", title: "Each outcome, year by year" },
        h("div", { class: "lt-legend", "aria-hidden": "true" }, Object.entries(STEP_KINDS).map(([k, label]) => h("span", { class: `lt-kind lt-kind--${k}` }, label))),
        ...OUTCOMES.map(card)
      ),

      section(
        { id: "other-ideas", title: "Other ways it could go, and ideas raised in public", intro: "Not drawn as outcomes here, and not modeled by the district." },
        h(
          "ul",
          { class: "prose" },
          OTHER_IDEAS.map((i) => h("li", {}, i.text, i.link ? [" ", h("a", { href: i.link }, "Open it")] : null, " ", ...cites(i.refs)))
        )
      ),

      section(
        { id: "said", title: "What board members said on December 2", intro: "The board's first long discussion of buildings and the long term, after the budget update." },
        quotes("long-term"),
        fold("Two or three valley schools: more of the discussion", quotes("valley")),
        h("p", {}, h("a", { class: "wonk-btn", href: "#/meetings?at=m-1216" }, "The December 16 board meeting"), " ", h("a", { class: "wonk-btn", href: "#/meetings?at=m-1207" }, "The December 7 committee meeting"), " ", h("a", { class: "wonk-btn", href: "#/meetings?at=m-1203" }, "The December 3 hearing"), " ", h("a", { class: "wonk-btn", href: "#/meetings?at=m-1202" }, "The whole December 2 meeting"))
      )
    );
  },
};
