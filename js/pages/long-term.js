// The long-term picture: where next fall's choice could lead over 5 to 10 years (data/longterm.js).
// Each path shows its steps, the schools at the end, who moves and how often, what has to happen, and the case
// for and against it from the record. None is a district plan.

import { h } from "../ui/dom.js";
import { cites, fold, note, pageHead, section, tag } from "../ui/kit.js";
import { OTHER_IDEAS, PATHS, STARTING_POINTS, STEP_KINDS } from "../../data/longterm.js";
import { MEETING_1202 } from "../../data/decision.js";

const list = (items, cls = "prose") => h("ul", { class: cls }, items.map((t) => h("li", {}, t)));

function steps(p) {
  return h(
    "ol",
    { class: "lt-steps" },
    p.steps.map((s) =>
      h(
        "li",
        { class: `lt-step lt-step--${s.kind}` },
        h("span", { class: "lt-kind" }, STEP_KINDS[s.kind]),
        h("span", { class: "lt-when" }, s.when),
        h("p", {}, s.text)
      )
    )
  );
}

function endTable(p) {
  return h(
    "table",
    { class: "wonk-table lt-end" },
    h("caption", { class: "wonk-sr" }, `Path ${p.n}: the schools at the end`),
    h("thead", {}, h("tr", {}, h("th", { scope: "col" }, "Building"), h("th", { scope: "col" }, "Grades"))),
    h("tbody", {}, p.end.map(([b, g]) => h("tr", {}, h("th", { scope: "row" }, b), h("td", {}, g))))
  );
}

function card(p) {
  return h(
    "article",
    { class: "wonk-card lt-card", id: `path-${p.n}`, "aria-labelledby": `path-${p.n}-title` },
    h("p", { class: "wonk-label" }, `Path ${p.n}`),
    h("h3", { id: `path-${p.n}-title` }, p.name),
    h("p", { class: "lt-short" }, p.short),
    h("div", { class: "lt-cols" }, h("div", {}, h("h4", {}, "The steps"), steps(p)), h("div", {}, h("h4", {}, "Where children go at the end"), endTable(p), h("h4", {}, "Who changes schools, and how often"), list(p.moves))),
    h("h4", {}, "What has to happen"),
    list(p.needs),
    h(
      "div",
      { class: "lt-case" },
      h("div", {}, h("h4", {}, "The case for it, from the record"), list(p.for)),
      h("div", {}, h("h4", {}, "The case against it, from the record"), list(p.against))
    ),
    h("h4", {}, "Not yet answered"),
    list(p.open),
    h("p", { class: "small" }, "Sources: ", ...cites(p.refs))
  );
}

const cell = (v) => h("td", { class: "num" }, String(v));

export default {
  title: "The long-term picture",
  render(el) {
    el.append(
      pageHead({
        kicker: "Long-term planning",
        title: "Where each choice could lead in 5 to 10 years",
        lede: "The January 6 votes decide next fall. Each choice also sets up later ones: more closures, renovations, perhaps a new building, and bonds voters would have to approve. This page lays out five paths described at the meetings, what each needs to happen, and how many times some children would change schools along the way. None is a district plan: the board has not adopted a long-term plan.",
      }),

      note(
        "info",
        h("p", {}, "These paths were sketched by a parent who has attended the meetings and checked here against what board members and the administration have said. The years are only those the record gives; \"later\" means after a bond vote and construction, which the superintendent said takes a year and a half to three years or more. Counts of bonds and building projects are this site's estimate of what each path would ask of voters. ", tag("estimate"))
      ),

      section(
        { id: "start", title: "What every path starts from", intro: "Facts from the district's figures and the December 2 board meeting." },
        h("ul", { class: "prose lt-facts" }, STARTING_POINTS.map((f) => h("li", {}, h("strong", {}, `${f.head} `), f.text, " ", ...cites(f.refs))))
      ),

      section(
        { id: "glance", title: "The five paths at a glance", intro: "Where each path ends up, and what it takes to get there." },
        h(
          "div",
          { class: "table-scroll" },
          h(
            "table",
            { class: "wonk-table lt-glance" },
            h("caption", { class: "wonk-sr" }, "The five long-term paths compared"),
            h(
              "thead",
              {},
              h(
                "tr",
                {},
                h("th", { scope: "col" }, "Path"),
                h("th", { scope: "col" }, "Valley schools at the end"),
                h("th", { scope: "col" }, "Valley grades 5-6"),
                h("th", { scope: "col", class: "num" }, "Schools at the end"),
                h("th", { scope: "col", class: "num" }, "Schools closed"),
                h("th", { scope: "col", class: "num" }, "Bonds (estimate)"),
                h("th", { scope: "col" }, "Building projects")
              )
            ),
            h(
              "tbody",
              {},
              PATHS.map((p) =>
                h(
                  "tr",
                  {},
                  h("th", { scope: "row" }, h("a", { href: `#/long-term?at=path-${p.n}` }, `${p.n}. ${p.name}`)),
                  h("td", {}, p.glance.valley),
                  h("td", {}, p.glance.grades56),
                  cell(p.counts.schools),
                  cell(p.counts.closures),
                  cell(p.counts.bonds),
                  h("td", {}, p.counts.projects)
                )
              )
            )
          )
        ),
        h("p", { class: "small muted" }, "Today the district has 8 schools: four valley schools, Brookside, Crossett Brook, and Harwood Middle and Harwood High, which share one building. Schools closed counts valley schools and Brookside. Every path also moves Crossett Brook's 7th and 8th graders to Harwood in fall 2027.")
      ),

      section(
        { id: "paths", title: "Each path, step by step" },
        h("div", { class: "lt-legend", "aria-hidden": "true" }, Object.entries(STEP_KINDS).map(([k, label]) => h("span", { class: `lt-kind lt-kind--${k}` }, label))),
        ...PATHS.map(card)
      ),

      section(
        { id: "other-ideas", title: "Other ideas raised in public", intro: "Not drawn as paths here, and not modeled by the district." },
        h("ul", { class: "prose" }, OTHER_IDEAS.map((i) => h("li", {}, i.text, i.link ? [" ", h("a", { href: i.link }, "Open it")] : null, " ", ...cites(i.refs))))
      ),

      section(
        { id: "said", title: "What board members said on December 2", intro: "The board's first long discussion of buildings and the long term, after the budget update." },
        h("ul", { class: "quotes" }, MEETING_1202.groups.find((g) => g.id === "long-term").items.map((q) => h("li", {}, h("blockquote", {}, `“${q.text}”`), h("p", { class: "who" }, `${q.who}, ${q.at}`)))),
        fold("Two or three valley schools: more of the discussion", h("ul", { class: "quotes" }, MEETING_1202.groups.find((g) => g.id === "valley").items.map((q) => h("li", {}, h("blockquote", {}, `“${q.text}”`), h("p", { class: "who" }, `${q.who}, ${q.at}`))))),
        h("p", {}, h("a", { class: "wonk-btn", href: "#/meetings?at=m-1202" }, "The whole December 2 meeting"), " ", h("a", { class: "wonk-btn", href: "#/your-child" }, "See your child's path"))
      )
    );
  },
};
