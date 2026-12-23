# AGENTS.md

Guide for AI coding agents (and humans) working on this repository. Read this first, then `MEMORY.md` (the running changelog) for recent history and open items.

> **Before you change anything: work on `staging`, not `main`.**
> The site has two copies. `main` is the **live** site the public uses: https://ak--47.github.io/huusd-dash/. `staging` is the **preview** for a small working group: https://ak--47.github.io/huusd-dash/staging/. Every change, including data, wording, model, and docs, starts from `origin/staging` and goes into `staging` by pull request (`gh pr create --base staging`; without `--base`, `gh` targets `main`). Nothing goes into `main` unless the owner asks for it in so many words ("promote staging", "put it on live", "ship it to live", "fix the live site"). Local checkouts often sit on `main`, so check `git branch --show-current` first. Full steps are in "Staging and live" below.

## What this is

**Harwood School Plans Explorer** (live: https://ak--47.github.io/huusd-dash/; staging preview: https://ak--47.github.io/huusd-dash/staging/): an independent, plain-language website about the Harwood Unified Union School District's (HUUSD, Vermont) FY28 budget and school consolidation decision. It shows the district's figures as published, re-checks them, models other combinations of the same building blocks, and adds the measure the district's slides leave out: **how many different K-12 schools a child would attend** under each plan.

- **Owner:** Aaron Krivitzky (GitHub `ak--47`), a Waitsfield parent. Byline on the site: "Built by Aaron Krivitzky, a Waitsfield parent. Independent, not affiliated with HUUSD."
- **Readers:** residents and parents, most on phones, with no school-finance background; also board members.
- **Deadline context:** board meetings on November 2-4, 2026; budget vote on Town Meeting Day, March 2, 2027.

## Rules that are not negotiable

0. **Every change goes to staging first.** Branch from `origin/staging` and open pull requests into `staging`, never `main`. The live site changes only when the owner asks to promote staging or asks for an urgent fix on the live site (see "Staging and live").
1. **Never look official.** No HUUSD logos, no district branding, no wording that implies affiliation. The independence note must stay visible on phones and desktop.
2. **Neutral.** Report what documents show. No advocacy for or against any path, no implied bad faith. When the site adds caveats to one option, check that comparable caveats exist for the others. The district's own case for consolidation stays on the site.
3. **Every number has a source.** Numbers live in `data/*.js` with a `ref(sourceKey, locator)`. Each figure on screen is tagged as a district figure, calculated (our arithmetic on district numbers), or an estimate (where the district published nothing). Never let an estimate read as a district figure.
4. **Quotes are exact.** Check every quote against `sources/2026-10-28-board-meeting/meeting-transcript-speakers.txt` (or the cited document) before adding it. Trim with ellipses only; never change meaning. Name a speaker only by role, and only when the recording makes the role clear. Exception (owner's call): board members are named on the vote simulator and the November 4 decision page, where their public votes and scores are the subject.
5. **No personal contact details.** Do not publish the owner's email (corrections go through GitHub issues). Do not copy staff or family contact details from source documents.
6. **Attendee notes**, if added later, are labeled "reported by attendees", never as district data.
7. **Plain language.** Short sentences, sentence case, about an 8th-grade reading level. Define jargon with the glossary (`term()`).

## Stack and layout

A static site: plain HTML, CSS, and ES modules. No build step, no framework, no server. It sends anonymous Mixpanel analytics and session replay (`js/ui/track.js`; see "Analytics" below).

```
index.html              shell: sidebar nav, top bar, footer, script tags
js/app.js               hash router (#/route?query), focus and scroll handling, ?at=<id> deep links, print, drawer,
                        page views and the analytics events every page shares
js/pages/*.js           one module per page: export default { title, render(el, ctx) } (may return a cleanup fn)
js/ui/*.js              shared UI: dom.js (h(), money/num formatters, store), kit.js (cite, cites, tag, status,
                        unsure, fold, note, section, term, pageHead), strip.js, heat.js, charts.js (lazy d3/Plot),
                        compare-*.js (Compare page), build-*.js (Build page), child-form.js, glossary.js,
                        track.js (Mixpanel analytics: track, pageview)
js/model/*.js           the plan model, pure functions: plans.js, assign.js, journey.js, capacity.js, budget.js,
                        impact.js, options.js, placement.js; index.js exports evaluate(plan, { basis, reading, classSize })
data/*.js               every number, with sources: budget, enrollment, district-scenarios (the 12 capacity
                        tables, plus the Nov 18 recount for two of them), schools (buildings, permits, consultant
                        capacities), meeting quotes, decision (Nov 4 board scores, straw poll, quotes, classroom chart;
                        Nov 18 roll calls and hearings; Dec 1, 2, 3, 7, 14, and 16 quotes; Dec 16 notice votes), longterm (the long-term paths), law, history (incl. UPDATES log),
                        timeline, geo, sources
css/app.css             site styles on top of WONK; css/pages/*.css per page
wonk/                   vendored WONK design system (paper theme only). Do not edit; use its --ak-* tokens
sources/                cached primary documents (not deployed); see sources/README.md
test/                   node --test suites (model and data; WONK vendor check)
scripts/                serve.mjs (local server), browser-check.mjs (Playwright + axe over every route)
.github/workflows/      pages.yml: test on push to main, then deploy to GitHub Pages
```

Pages and routes: `#/` Start here (`overview.js`), `#/decision` ("The board's decision": the December 16 notice votes first, then the November 18 roll calls and hearings, then the November 4 scores and straw poll), `#/meetings` ("Meetings": every public meeting and forum, newest first, with a summary from `TIMELINE` and the quote sets `MEETING`, `MEETING_1102`, `MEETING_1104`, `MEETING_1112`, `MEETING_1116`, `MEETING_1118`, `MEETING_1201`, `MEETING_1202`, `MEETING_1203`, `MEETING_1207`, `MEETING_1214`, `MEETING_1216`; sections `m-1216`, `m-1214`, `m-1207`, `m-1203`, `m-1202`, `m-1201`, `m-1118`, `m-1116`, `m-1112`, `m-1104`, `m-1102`, `m-1028`; add a new meeting to `MEETINGS` in `js/pages/meetings.js`), `#/long-term` ("The long-term picture", `long-term.js`: five ways fall 2027 to fall 2031 could go, chosen by this site from the whole record at a working-group member's request, compared on the measures parents ask about (where children go, school changes, FY28/FY29 budget, positions, nurses, bonds, more closures) with next-fall counts from the model; data in `data/longterm.js`, `STARTING_POINTS`, `DECISION_POINTS`, `TOWN_GROUPS`, `OUTCOMES` (each with `plan` "two", "one", or "none" for the model, `years`, `end`, `towns`, `for`, `against`, `risks`, `signs`), `OTHER_IDEAS`; sections `start`, `decisions`, `glance`, `your-child`, `outcomes`, `outcome-1` to `outcome-5`, `other-ideas`, `said`; not a prediction, the order is not a ranking, and none is a district plan, so keep each outcome's case for and against balanced and update it after each vote), `#/your-child` (`journey.js`), `#/compare`, `#/options`, `#/build`, `#/vote` (board vote simulator), `#/budget`, `#/schools`, `#/sources`. The What we checked page (`#/findings`) was removed on Nov 19 at the owner's request (moot after the Nov 18 votes); old links open Sources and method.

URL settings shared across pages: `w=permits` (wastewater reading), `x=0` (the stricter target, without the debt exclusion; old `x=1` and `hc=1` links are read as the default), `?at=<element id>` (scroll to and focus a section). Build encodes plans as `o, t, m, b, c, s, p, r, n, k, sp, f` (see `encodePlan` in `js/model/plans.js`). Your child's path uses `c` (children), `pair`, `top`, `pk`, `r`, `rt`. The board vote simulator uses `m=majority` (other motions; closing a school is the default) and `v` (one letter per seat in `SEATS` order: `y`, `n`, `a` for absent or abstaining, `-` for not set).

## The model in one page

- **Plan:** `makePlan({ open, valleyTop, msMerge, cuts, septicWES, portables, receiving, roadmap })`. `open` lists the valley schools that stay open (FES, MES, WES, WRN); `valleyTop` is the highest grade valley schools teach: 6 keeps grades 5-6 in the valley, 5 sends 6th graders to Crossett Brook, 4 sends 5th and 6th graders (the district tabled only 4 and 6, so 5 always uses the model's own counts); `msMerge` moves Crossett Brook's 7th-8th graders to Harwood; `bpsTop: 6` (only with `msMerge` and `valleyTop` 6) also moves Crossett Brook's 5th-6th graders to Brookside, so Crossett Brook's building holds no classes (no savings counted for it: the district published no operating cost); `cuts` are Path A cut ids (`transport`, `special`, `prek`, `staff`, `athletics`, `electives`).
- **Named plans:** `PLAN_TODAY`, `PLAN_A`, `pathB(pair, top)`, `PATH_B_PLANS` (12), `withRoadmap(plan, top)` for the district's draft roadmap (new valley school in fall 2029).
- **Where children go:** `assign.js`. Closed towns go to the nearest open school (`NEAREST`), the rule the district's tables use; families can override in the UI.
- **Schools per child:** `journey.js`. Harwood Middle and Harwood High are two schools in one building. Pre-K is optional in the count.
- **Capacity:** `capacity.js`. Two readings of the wastewater limits: `slides` (the district's comparison, students only) and `permits` (each permit's wording; staff counted everywhere except Waitsfield, whose 1991 permit says "student population"; staff numbers are an estimate). Classroom space uses the consultant's March 2025 capacities plus 40 per portable unit. `capacity.middle` checks Crossett Brook and Harwood Middle. The Pre-K cut removes Pre-K from building loads.
- **Budget:** `budget.js`, on the district's December 16 slides (`deck1216`, read from the recording) with its December 1 savings (`deck1201`): 2,602.35 weighted pupils (`PUPILS`), so each $2,602 saved lowers spending per pupil by $1, and an FY28 threshold of $16,746. Default target `TARGET` $1,513,923 (slide 7's penalty: $581.75 per pupil over with no closures, with $484,908 of older debt left out; `basis: "exclusion"`); the stricter target with that debt counted, `TARGET_STRICT`, is $1,998,831 (`basis: "strict"`, link `x=0`). Earlier values are in `BUDGET.december1` and `BUDGET.december2`. The strict basis reproduces slides 9 ($651.49 under, two closures) and 13 ($82.47 under, one) to the cent; slide 8 prints $245.96 for one closure with a different debt figure ($425,455). When the target changes, the margins written into `js/model/options.js` notes must change too (a test checks the "over the target on paper" ones). The health insurance update is inside every figure since Dec 1, so there is no health switch any more (`HEALTH_UPDATE` is history only). Savings add a valley part and a middle part. `valleySavings(n, valleyTop)`: two closures $1,754,875 (13 positions; district figure with grades 5-6 at Crossett Brook, an upper limit when they stay in the valley); one closure $988,158 (8; district figure with grades 5-6 kept in the valley, our estimate otherwise); three or more, half the two-school figure each. `middleSavings(plan)`: $1,939,361 (18) with every 5th-6th grader at Crossett Brook (`valleyTop` 4; an upper limit at 5), $1,225,282 (13) with valley 5th-6th graders kept in the valley (our estimate with `bpsTop: 6`). So one closure with the merger and grades 5-6 in the valley is the district's $2,213,440 and 21 positions (`ONE_CLOSURE`, slide 8). Each budget item carries `kind`, `upperBound`, and `src`. `budget().fy29` gives the district's FY29 projection where one exists (December 16, threshold $17,053: one closure about $2.03M more to cut; two closures $56.77 per pupil under; `fy29Shape(plan)`). The October and November figures stay in `BUDGET.october` and `PATH_B_SAVINGS.before` for the Budget page's history fold.
- **Impact:** `impact.js`. Students changing schools next fall, school-count grids, students attending 5+ schools.
- **Board votes:** `vote.js`. `SEATS` lists the 14 members (names and towns from the Oct 14 minutes, `BOARD.members` in `data/schools.js`) with the board's 2021 weights in hundredths (total 10,000). `RULES.closure` is at least two-thirds (Article 6(E)); `RULES.majority` is more than half, a tie fails (the Articles say nothing; on Nov 18 the board's attorney advised that advancing a school to hearings takes a majority of the weighted votes cast, the `cast` reading; other motions remain our assumption). `outcome()` gives "pass", "fail", or "open" (depends on members not set) under two readings: `board` (Yes against all 100 points; absent counts like No) and `cast` (Yes against Yes + No). `extremes()` gives the fewest members who can pass, the most who can fall short, and the fewest who can stop it, on the whole-board reading. The page never presets or predicts a member's vote; every vote starts blank.
- **Options:** `js/model/options.js` lists the combinations on the Options page (the four on Start here are chosen in `js/pages/overview.js`). To add one: add an entry (`id`, `group`, `name`, `what`, `plan`, `notes`, optional `refs`), add a test, and check the Options and Start here pages. An entry can have `versions` (`id`, `name`, `what`, `plan`, `notes`, plus `center` for the Pre-K center card): one card shows each version's measures, then the shared `notes`; `plan` stays the first version's.
- **Grades 5-6 center:** `plan.center56` (link key `f=W|R|M|F`) is a closed valley building that teaches every 5th and 6th grader in the district (valley and Crossett Brook's own); only with `valleyTop` 4 and `msMerge`. Crossett Brook's building holds no classes (`capacity.middle` marks it `empty`; no savings counted for it). `budget.js` gives back the center building's operating cost (item `center56`, an estimate) from the Path B figures; capacity uses `modelLoads()`; `movedNextFall` has a `center56` reason. Options card `center56` (versions Waitsfield, Warren, Moretown; Waitsfield first at the owner's call) and Build's "Grades 5-6 center" starting point (`c56`, `center56Plan(school)`).
- **The November 4 decision:** `data/decision.js` holds each member's scores (from the district's workbook, names as in `BOARD.members`), the straw poll (each answer checked against the video; Cindy Senning's is inferred from the chair's 9-4 count), the quotes (`MEETING_1104`; `test/decision.test.mjs` checks each against the cached transcript), and the administration's classroom chart. `js/model/decision.js` adds them up (`pairTotals`, `memberRows`, `pollTally`). Board members are named on that page (owner's call, Nov 5: their scores and votes are public).
- **The November 18 votes:** `VOTES_1118` in `data/decision.js` holds each member's answer in the two roll calls (Moretown, Fayston) ; Cindy Senning's and Robert Dabrowski's answers are not clear on the recording (the chair read their names paired with the next member's), and are recorded as Yes on both, as the owner reported (listed in `unclear`, flagged on the page). The chair was not called. `rollCall(id)` in `js/model/decision.js` weights them; advancing needs a majority of the weighted votes cast (the board attorney's advice, read by the chair). `HEARINGS_1118` (Dec 1 Moretown, Dec 3 Fayston, Dec 14 Brookside, 6 PM), `CLASSROOM_1118` (the administration's fall 2027 counts by home address for the two finalists; since Nov 19 the model uses them for those two pairs' Pre-K to 4 versions, `UPDATED_TABLES` in `data/district-scenarios.js`, preferred by `districtTableFor`; the other ten versions keep the October 28 tables), `MORETOWN_COSTS`, and `MEETING_1118` (quotes; tested against `sources/2026-11-18-board-meeting/meeting-transcript.txt`, which omits public comment). That transcript labels Robert Dabrowski "Rob", Jillan Cantor-Sackett "Jill", Karl Naden "Carl", and Langford Davidson "Lang Davidson".
- **The December 16 votes:** `VOTES_1216` holds the three roll calls to give notice of the January 6 votes (`FES-FY28`, `MES-FY28`, and the fallback `MES-FY29`), from the tally sheet on screen; `rollCall(id)` handles both sets and has an `abstain` total. `TAX_1216` in `data/budget.js` is the slides' tax table by town.
- **Pre-K center:** `plan.prekCenter` keeps a closed valley school's building for Pre-K only (`scope` "valley" or "all"; `assign.js` sends Pre-K children there; `budget.js` subtracts the building's operating cost as an estimate; `evaluate()` counts the building as in use). Switches capacity to `modelLoads()`.
- **Where a closed town's children go (shares):** `plan.split` is `{ town: { school: share } }` in whole percents adding to at most 1; the rest go to the town's receiving school. `{}` means all to the receiving school. Links: `sp=fayston~WRN~33.moretown~BPS~14~WRN~5`; a town alone (`sp=fayston`) is "all to the receiving school"; old one-school links read the same. Capacity loads only (each child's path still picks one school). `placement.js`: `DISTRICT_SHARES` reads, from each pair's K-6 table, the share of each closed town the district places away from its nearest open school (our calculation; credited by nearness and town size, Brookside's gain including Crossett Brook 5-6). `effectiveSplit(plan)` is what the model uses: the plan's own shares for a town, else, with two valley schools open and no receiving school chosen for the town, the district's, else all to the receiving school. With those shares our counts land within about 6 students of every October table except Waitsfield + Fayston (the Nov 18 recount tables for Waitsfield + Warren and Moretown + Warren Pre-K to 4 are a different year, fall 2027, so the model's own counts differ from them by up to about 85) (about 19 under at Waitsfield, because that table also moves 16 children who attend Fayston today). Any split, receiving choice, Pre-K center, or `bpsTop: 6` on a pair switches capacity from the district's table to `modelLoads()`. Build's `tidy()` drops town shares that equal the default.
- **Build starting points:** No change, Path A, Path B (pick the pair and grade setup), Grades 5-6 center (pick the building; `c56`), Close one school (pick the school; Path B's merger plus one closure with grades 5-6 kept in the valley, the district's Dec 1 figure; `onePlan(closed)`), One closure, Path B's grades (pick the school; the same closure with every 5th and 6th grader at Crossett Brook, Options' `K4x3` card; `onePlan(closed, 4)`), Merger + smaller cuts, and Pre-K center plan (pick Moretown or Waitsfield; `centerPlan(school)`). Defined in `js/ui/build-controls.js` (`onePlan`, `hybridPlan`, `presetOf`) and applied in `js/pages/build.js`. Step 3 sets `valleyTop` and a Pre-K switch that is the same setting as the Pre-K tuition cut.

## Editorial decisions already made (do not silently reverse)

- Path B savings with grades 5-6 kept in the valley are shown as an upper limit ("Up to", "may fall short"), per the October 28 meeting.
- Waitsfield's wastewater limit is presented as disputed: the 1990 permit's 230, the 1991 permit's "student population" of 300 (whose design counted students and staff), and a 1996 letter saying 230. The slides use 230.
- Brookside's 480 is a building occupancy; under the permits reading it counts everyone.
- The Fayston + Warren capacity tables print totals that do not match their own rows (Brookside 513 vs 439). The site uses the rows and says so.
- Portable classrooms cost about $600K-$700K for two units over two years (the district's best preliminary quote); they are not in the yearly savings.
- The fact-check disclosure says the second pass was "done with AI research tools". Do not add "reviewed by the author" unless the owner confirms it.

## Working on it

```sh
npm install                 # Playwright 1.44.1 and axe-core, for browser checks
npm run serve               # http://127.0.0.1:4848/
npm test                    # node --test test/*.test.mjs
npm run test:browser        # every route at 1280 and 390 px, axe on both, overflow, drawer, deep links, analytics events
```

- Start work from staging: `git fetch origin && git checkout -b <branch> origin/staging`. Preview the staging notice locally at http://127.0.0.1:4848/staging/.
- After any change: `npm test` and `npm run test:browser` must pass. Add a route to `scripts/browser-check.mjs` when you add a new page state worth guarding.
- Match the surrounding code: the `h()` helper, kit helpers, compact one-line CSS rules, `--ak-*` tokens. Prettier settings exist (`.prettierrc.json`), but the repo has not been run through Prettier as a whole; do not reformat whole files (data tables are hand-aligned).
- Gotchas:
  - `cites()` in `js/ui/kit.js` takes an **array**; the one in `js/ui/compare-table.js` takes varargs.
  - The router treats `#something` as a route. Use `?at=<id>` for in-page links, or buttons that call `scrollIntoView`.
  - `store` keys are prefixed `hspe:` on live and `hspe-staging:` on staging, and every read is wrapped for blocked storage.
  - Avoid browser features Safari 15 lacks (`Array.prototype.at`, unguarded `color-mix()`, container-query-only layouts).
  - d3 and Plot load lazily, only on the Budget page.
- When a number changes: edit `data/`, keep its `ref`, run the tests, add an entry to `UPDATES` in `data/history.js` (shown on the Sources page), and add a line to `MEMORY.md`.

## Analytics

Anonymous usage analytics with Mixpanel, so the owner can see which pages and tools people use (added October 29, 2026, at the owner's request).

- **Where it lives:** `js/ui/track.js` loads Mixpanel and exports `track(event, props, options)` (adds `page`, never throws; `options` goes to `mixpanel.track`) and `pageview(path, params)`. `js/app.js` sends a page view per route and the events every page shares; each page tracks its own actions where it handles them.
- **Proxy:** the library, the session recorder, and every request go through the owner's proxy, `https://express-proxy-lmozz6xkha-uc.a.run.app` (`api_host`, `recorder_src`), so ad blockers do not drop them. The project token in `track.js` is public by design.
- **What it collects:** page views from the router, autocapture (clicks, inputs, scrolling, rage and dead clicks), session replay of every visit with nothing masked, and the named events below. Everyone is anonymous: no `identify()`; Mixpanel keeps an anonymous ID in `localStorage`. Every event carries `page` (the route; `start` for Start here) and the super properties `site` and `env` ("live" or "staging"); filter on `env` to keep the working group's staging visits out of the live numbers.
- **Off on localhost:** on `localhost` and `127.0.0.1`, `track.js` installs a stub instead of the library. The stub keeps every call in `window.__mpEvents` as `["track", event, props]` (plus `options` when given), `["track_pageview", props]`, or `["register", props]`. The `analytics` step of `scripts/browser-check.mjs` reads events there: one action each on Build, Compare, Your child's path, Options, and the vote simulator.
- **Privacy wording:** the site makes no privacy statement for now (the owner removed the old "no tracking" line and will write new wording later). Do not add one without asking.
- **Events never carry personal data.** Properties describe choices on the site only: pages, sections, towns, grades, school ids, plan settings, scores. Never names, contact details, free text a reader typed, or anything that could identify someone. The site has no free-text fields; if one is added, keep it out of replay with the class `mp-no-record`.
- **Adding an event:** `import { track } from "../ui/track.js"` (`"./track.js"` from `js/ui/`), then one `track("Title Case Past Tense", { snake_case: value })` where the reader's action is handled. Send it once per real action: not on first render, redraws, URL restores, or focus moves. A radio's `change` and a button's `click` are safe; a fold's `toggle` also fires when code opens it. Reuse an existing name and its values when the same action exists on another page. Check it against `window.__mpEvents` in a browser, and add it to this table.

| Event | Where | Properties (besides `page`) |
|---|---|---|
| page view (`track_pageview`) | every route, from the router | `section`: the `?at=` id, when the link has one |
| Section Expanded | any page: the reader opens a fold (a click, Enter, or Space on its summary; not folds that code opens) | `section`: the fold's summary text, or a card's headline |
| Source Opened | any page: a link to another site | `link_text`, `source`, `host`, `url` |
| Glossary Term Opened | any page | `term` |
| Menu Opened | any page: the phone menu | none |
| Page Printed | any page, including Print the questions | none |
| Child Path Requested | Start here: the quick child form | `town`, `grade`, `grade_label`, `from` ("start") |
| Options Opened, Decision Opened, Long-Term Opened | Start here: buttons to those pages | `from` ("start") |
| Child Added | Your child's path | `town`, `grade`, `grade_label`, `child_count` |
| Child Edited | Your child's path | `town`, `grade`, `grade_label` |
| Child Removed | Your child's path | `child_count` |
| Path B Version Chosen | Your child's path | `pairing` (e.g. "MES+WRN"), `setup` ("pk4", "k6") |
| Receiving School Chosen | Your child's path | `town`, `school` |
| Roadmap Grade Chosen | Your child's path | `top` |
| Pre-K Counting Toggled | Your child's path | `included` |
| Grid Plan Chosen | Your child's path | `plan` ("A", or "B:MES+WRN:4") |
| Versions Sorted | Compare | `measure`, `direction` |
| Measure Shown | Compare | `measure` |
| Measures Explained | Compare | none |
| Pairing Opened | Compare: the board's scoring sheet | `pairing` |
| Pairing Scored | Compare | `pairing`, `criterion`, `score` |
| Ranking Changed | Compare | `rank_by` ("district", "all") |
| Ranking Viewed | Compare | none |
| Scores Cleared | Compare | `scored_pairings` |
| Scores Restored | Compare | none |
| Version Opened in Build | Compare | `version` ("A", or "MES+WRN pk4") |
| Version Child Path Opened | Compare | `version` |
| Option Opened in Build | Options | `option`: an `OPTIONS` id or version id, e.g. "B-center", "B-center-WES" |
| Option Child Path Opened | Options | `option` |
| Savings Target Changed | Options, Build: the target choice | `target` ("exclusion", the default, or "strict") |
| Wastewater Reading Changed | Options, Compare, Build | `reading` ("slides", "permits") |
| Starting Point Chosen | Build | `preset` ("today", "A", "B", "one", "k4x3", "hybrid", "center", "c56"); `pairing` and `setup` ("pk4", "k6") for B; `closed_school` for one and k4x3; `center_school` ("MES", "WES") for center; `center56_school` ("WES", "WRN", "MES") for c56 |
| Plan Changed | Build, about 1.2 seconds after the last change | `changed` (the plan parts that changed), `plan_code`, `open_schools`, `closed_schools`, `valley_top`, `middle_merge`, `brookside_top`, `cuts`, `prek_center`, `prek_center_scope`, `grades56_center`, `splits` (one "town>school N%" per share; "town>all" for all to the receiving school), `portable_units`, `waitsfield_300`, `roadmap`, `savings`, `gap`, `meets_target`, `upper_bound`, `buildings_in_use`, `max_schools_per_child`, `students_changing_schools`, `over_wastewater`, `over_classrooms`, `target_basis`, `reading` |
| Plan Undone | Build | `preset_before` |
| Class Sizes Changed | Build | `class_sizes` |
| Plan Link Copied | Build | `plan_code` |
| Child Path Opened | Build | `from` ("build"), `plan_code` |
| Compare Opened | Build | `from` ("build") |
| Vote Simulator Opened | Start here: the button in "Where things stand" | `from` ("start") |
| Vote Motion Chosen | Board vote simulator | `motion` ("closure", "majority") |
| Board Vote Set | Board vote simulator: a member's Yes, No, or Absent button (pressing the chosen one clears it) | `seat` (e.g. "waterbury-2", never a name), `town`, `vote` ("yes", "no", "absent", "unset"), `motion`, `yes_points`, `no_points`, `result_board`, `result_cast` ("pass", "fail", "open") |
| All Votes Set | Board vote simulator: Everyone yes, Everyone no, Clear all votes | `vote` ("yes", "no", "unset"), `motion` |

## Staging and live

One GitHub Pages site holds two copies of the site. The `/staging/` in the address is what separates them.

| | Branch | Address | Who it is for |
|---|---|---|---|
| Live | `main` | https://ak--47.github.io/huusd-dash/ | the public |
| Staging | `staging` | https://ak--47.github.io/huusd-dash/staging/ | the working group previewing changes |

**How the two copies differ.** They run the same code; `js/ui/staging.js` checks the address. Under `/staging/` the site:
- shows a notice above the top bar on every page: "Staging preview, not the live site. This copy tests changes still being worked on, so its numbers and wording may be wrong or change." with a link to the same page on the live site;
- starts the tab title with "[Staging]" and adds a `noindex` tag;
- keeps stored settings under `hspe-staging:` instead of `hspe:` (both copies share one origin, so they would otherwise share a reader's saved children);
- sends analytics with the super property `env: "staging"` (live sends `env: "live"`).

So nothing has to be edited when staging is promoted. Do not add `if (STAGING)` branches to page code for features; a feature that should only be on staging belongs on the `staging` branch. Staging links can be shared freely; their link previews use the live site's title and image, which is fine (the owner's call, Oct 31, 2026).

**Deploy.** `.github/workflows/pages.yml` runs on a push to `main` or `staging`. It tests the branch that was pushed (Ubuntu 22.04, Node 22, `npm test` and `npm run test:browser`), then publishes both: `main` at the root and `staging` under `staging/` (`index.html og.png css js data wonk` from each; `sources/` is not published). A push to one never erases the other. Runs queue rather than cancel; if several pushes arrive at once, GitHub may skip the queued ones in between, which is fine because the last run publishes the latest of both branches. Pages caches files for about 10 minutes. The `github-pages` environment allows deploys from `main` and `staging` only (Settings → Environments); a deploy from any other branch fails. If the deploy step times out ("Timeout reached"), re-running the job or the workflow on the same commit fails ("Multiple artifacts", or "Deployment cancelled" for the same build version); a new commit on the branch deploys normally.

**Making a change (the normal case):**
```sh
git fetch origin
git checkout -b <short-topic> origin/staging
# edit, then: npm test && npm run test:browser
# add a dated entry to MEMORY.md, and an UPDATES line in data/history.js for reader-visible changes
git push -u origin <short-topic>
gh pr create --base staging --title "..." --body "..."
```
Merge it into `staging` (the owner merges, or asks you to). It shows at /staging/ a few minutes later. Preview locally at http://127.0.0.1:4848/staging/ (`npm run serve`).

**What is on staging but not live:** `npm run staging:diff` lists the commits and files, and any live commits staging lacks. Or open https://github.com/ak--47/huusd-dash/compare/main...staging.

**Promoting staging to live** (only when the owner asks; Claude Code sessions have the `promote-to-live` skill in `.claude/skills/` with these steps and the checks around them):
```sh
npm run staging:diff                      # list what will go live; put it in the PR body
gh pr create --base main --head staging --title "Promote staging to live" --body "..."
gh pr merge <number> --merge              # a merge commit, never --squash or --rebase
```
A merge commit keeps the two branches on the same history, so the next `staging:diff` shows nothing. Afterwards `staging` needs no reset. Add a line to the MEMORY.md changelog (on `staging`) saying what was promoted.

**Promoting only some changes:** branch from `origin/main`, `git cherry-pick` the commits, open a pull request into `main`, then bring `main` back into `staging` (next item).

**Urgent fix to the live site** (only when the owner asks): branch from `origin/main`, pull request into `main` (`--base main`), then bring it into staging so it is not lost or undone at the next promotion:
```sh
git fetch origin && git checkout -B staging origin/staging
git merge origin/main && git push origin staging
```

Commit messages end with a `Co-Authored-By` line when an AI agent wrote the change.

## Sources and verification

- Meeting recordings come from the district's public YouTube channel, https://www.youtube.com/@huwebapp1013 (source key `ytChannel`). The owner downloads each public video and transcribes it offline with a local speech-to-text model, alongside YouTube's automatic captions, with speakers matched by voice and context. The Sources page explains this (`?at=meeting-method`); keep it accurate if the process changes.
- `sources/` holds copies of the primary documents (meeting transcript, both district presentations, enrollment report, Q&A, permits, consultant documents). Use them to verify, then cite the online original via `data/sources.js`.
- The November 2 committee transcript (`sources/2026-11-02-committee-meeting/`) labels speakers by their Zoom names; the cached copy replaces the names of residents who spoke in public comment with "member of the public 1-4". On the site, name people by role only (the superintendent, the finance director, the committee chair or co-chair, a board member, the district's buildings and grounds representative), never residents. Its figures were said aloud and called preliminary; replace them with the November 4 presentation's once it is out.
- The November 4 transcript (`sources/2026-11-04-board-meeting/`) has machine speaker names; residents who spoke in public comment are replaced with "member of the public N", and two students' names are removed. Its labels are wrong in places: "Carl" is Karl Naden, "Jill" Jillan Cantor-Sackett, "Caitlyn" Caitlin Lovegrove, "Alexena" Alexina Cather, and a 3:04 line labeled the finance director is Cindy Senning. In the straw poll (3:56-3:59) the 3:58:04 answer is Robert Dabrowski's (labeled Lang Davidson); see `STRAW_POLL` in `data/decision.js`.
- The December 3 hearing transcript (`sources/2026-12-03-closure-hearing/`) was made with a local Whisper transcription (no YouTube captions yet) and voice diarization; the cached copy keeps only the administration's presentation, the facilitator's opening, and the closing, so no resident is named. The board member who ran public comment is not named on the recording (a co-chair of the Building Use & Visioning Committee with JB Weir); label them by role. The finance director's December 3 statement that the two-closure budget is a 1.26% increase contradicts the December 1 slides (a 1.26% decrease); the site keeps the slides.
- The December 16 transcript (`sources/2026-12-16-board-meeting/`) is YouTube captions with voice matching; public comment is left out. The captions mishear Fayston ("FAN," "FA," "FAT") and Crossett ("cross it"), so check wording before quoting. Members' votes and the finance director's slides were read from video frames of the shared screen (the captions miss several answers, and the chair announced 86% for a 92.80% vote). To grab a frame: get the stream address with `yt-dlp -g`, then `ffmpeg -ss <time> -i <address> -frames:v 1`; downloading a long section is very slow.
- The December 14 hearing transcript (`sources/2026-12-14-closure-hearing/`) is YouTube captions with voice matching; public comment is left out. The facilitator is Langford Davidson (the chair thanks him by name). Its slides (`deck1214`, for December 9 and 14) were replaced two days later by December 16's, so the model does not use them. The live Q&A document (`qdoc`) has undated answers, some older than the December figures; check them before citing.
- The December 7 Building Use & Visioning Committee transcript (`sources/2026-12-07-committee-meeting/`) is a local Whisper transcription with voice diarization; the cached copy leaves out public comment and residents' names. "Mandy" and "John" are district administrators (named by role on the site); Ray Daigle is the buildings and grounds representative. Labels are least reliable around the two outages (0:46, 1:05), when the chair and the board chair shared one phone; the unidentified speaker at 2:03:54 is Emily Dolloff (the chair called on her by name).
- The December 2 transcript (`sources/2026-12-02-board-meeting/`) has speakers matched by voice to name calls; public comment is left out and students', teachers', and private people's names are bracketed. Short turns can be misattributed; "Board member (unidentified)" marks turns no voice match covers.
- In the October 28 transcript, SPEAKER 01 is the superintendent, SPEAKER 02 the director of finance and operations, and SPEAKER 03 the board chair, judging from context. SPEAKER 12 is a board member. Other labels are reused for different people (SPEAKER 04 is both a board member and a state representative; SPEAKER 07 a board member and a student), and labels can break mid-turn: confirm from context before naming a role.

## Open items

See the "Open items" section at the end of `MEMORY.md`.
