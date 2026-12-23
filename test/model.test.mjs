import test from "node:test";
import assert from "node:assert/strict";

import { DISTRICT_TABLES, RECEIVING, PAIRS } from "../data/district-scenarios.js";
import { ATTENDING, RESIDENTS_2026, PREK_2026, ENROLLMENT_FACTS } from "../data/enrollment.js";
import { BUDGET, ONE_CLOSURE, PATH_A_CUTS, PATH_B_SAVINGS, TAX_1216 } from "../data/budget.js";
import { BOARD } from "../data/schools.js";
import * as M from "../js/model/index.js";
import * as V from "../js/model/vote.js";

const sum = (o) => Object.values(o).reduce((a, b) => a + b, 0);

test("enrollment rows add up to the report's printed totals", () => {
  for (const year of [2024, 2025, 2026]) {
    let all = 0;
    for (const [id, rows] of Object.entries(ATTENDING[year])) {
      assert.equal(sum(rows), ATTENDING.printedTotals[year][id], `${year} ${id}`);
      all += sum(rows);
    }
    assert.equal(all, ATTENDING.printedTotals[year].all, `${year} total`);
  }
  const valley = ["FES", "MES", "WES", "WRN"].reduce((a, id) => a + sum(ATTENDING[2026][id]), 0);
  assert.equal(valley, ENROLLMENT_FACTS.valleyK6_2026);
});

test("resident table columns are internally consistent", () => {
  for (const [id, rows] of Object.entries(RESIDENTS_2026)) {
    if (id === "src" || id === "columns") continue;
    for (const [g, [active, out, attendingRes, idcIn, tuition, total]] of Object.entries(rows)) {
      assert.equal(active - out, attendingRes, `${id} ${g} residents minus IDC out`);
      assert.equal(attendingRes + idcIn + tuition, total, `${id} ${g} total`);
      if (ATTENDING[2026][id]) assert.equal(total, ATTENDING[2026][id][g], `${id} ${g} matches attending`);
    }
  }
  assert.equal(sum(Object.fromEntries(Object.entries(PREK_2026.bySchool).map(([k, v]) => [k, v.PK3 + v.PK4]))), PREK_2026.inDistrict);
});

test("district tables: every table but Fayston + Warren adds up; that one's totals row does not", () => {
  for (const t of DISTRICT_TABLES) {
    const bad = M.tableMismatches(t);
    const isFW = t.pair.includes("FES") && t.pair.includes("WRN");
    if (isFW) {
      assert.deepEqual(bad.map((b) => b.school).sort(), ["BPS", "FES", "WRN"]);
      assert.equal(bad.find((b) => b.school === "BPS").rows, 439);
      assert.equal(bad.find((b) => b.school === "BPS").printed, 513);
    } else {
      assert.deepEqual(bad, [], t.id);
    }
    // grade totals in the printed grand total always match the rows
    const loads = M.tableLoads(t);
    const grand = Object.values(loads).reduce((a, s) => a + sum(s), 0);
    assert.equal(grand, t.printedTotal.all, `${t.id} grand total`);
  }
});

test("nearest-school rule reproduces where the district tables send each closed town", () => {
  for (const [key, towns] of Object.entries(RECEIVING)) {
    const plan = M.makePlan({ open: key.split("+"), valleyTop: 6, msMerge: true });
    for (const [town, school] of Object.entries(towns)) assert.equal(M.receivingSchool(plan, town), school, `${key} ${town}`);
  }
  assert.equal(PAIRS.length, 6);
});

test("Path A cuts and Path B savings add up to the printed totals", () => {
  assert.equal(PATH_A_CUTS.items.reduce((a, c) => a + c.amount, 0), PATH_A_CUTS.total);
  assert.equal(PATH_A_CUTS.total, BUDGET.firstCut);
  assert.equal(PATH_B_SAVINGS.valley.amount + PATH_B_SAVINGS.middle.amount, PATH_B_SAVINGS.total);
  assert.equal(PATH_B_SAVINGS.valley.fte + PATH_B_SAVINGS.middle.fte, PATH_B_SAVINGS.fteTotal);
  assert.equal(ONE_CLOSURE.valley.amount + ONE_CLOSURE.middle.amount, ONE_CLOSURE.amount);
  assert.equal(ONE_CLOSURE.valley.fte + ONE_CLOSURE.middle.fte, ONE_CLOSURE.fte);
  const ls = BUDGET.scenarios.find((s) => s.id === "level-service").budget;
  // December 16 budgets are the level-service budget less the savings, to the dollar
  assert.equal(ls - PATH_B_SAVINGS.total - 1, BUDGET.scenarios.find((s) => s.id === "two-closures").budget);
  assert.equal(ls - ONE_CLOSURE.amount, BUDGET.scenarios.find((s) => s.id === "one-closure").budget);
  assert.equal(BUDGET.october[0].budget - BUDGET.firstCut, BUDGET.fy27);
});

test("per-pupil line reproduces the district's December 16 figures", () => {
  // level service: $581.75 over and a $1,513,923 penalty, with the debt exclusion (slide 7)
  const none = M.budget(M.PLAN_TODAY);
  assert.ok(Math.abs(none.vsThreshold - 581.75) < 0.01, `no change ${none.vsThreshold}`);
  assert.ok(Math.abs(none.penalty - 1513923) < 1);
  assert.equal(M.TARGET, 1513923);
  assert.ok(Math.abs(M.PUPILS - BUDGET.scenarios[0].penalty / BUDGET.scenarios[0].perPupilVsThreshold) < 0.02, "pupil count matches the penalty");
  // two closures without the exclusion: $651.49 under (slide 9)
  const b = M.budget(M.pathB(["WES", "WRN"], 4), { basis: "strict" });
  assert.ok(Math.abs(b.vsThreshold - -651.49) < 0.01, `Path B ${b.vsThreshold}`);
  assert.equal(b.penalty, 0);
  // one closure without the exclusion: $82.47 under (slide 13)
  const one = M.budget(M.makePlan({ open: ["MES", "WES", "WRN"], msMerge: true }), { basis: "strict" });
  assert.ok(Math.abs(one.vsThreshold - -82.47) < 0.01, `one closure ${one.vsThreshold}`);
  assert.equal(one.penalty, 0);
});

test("tax rates by town: each change on a $250,000 home follows from the printed rates", () => {
  for (const t of TAX_1216.towns)
    for (const k of ["none", "one", "two"]) assert.ok(Math.abs((t[k] - t.fy27) * 2500 - t.per250[k]) <= 1.5, `${t.town} ${k}`);
});

test("margins written into the Options notes match the model", () => {
  for (const o of M.OPTIONS)
    for (const v of o.versions ?? [o])
      for (const n of v.notes ?? []) {
        const m = n.match(/That is \$([\d,]+) over the target on paper/);
        if (m) assert.equal(Number(m[1].replaceAll(",", "")), -M.budget(v.plan ?? o.plan).gap, v.id);
      }
});

test("valley savings: the district's one- and two-closure figures, estimates otherwise", () => {
  assert.deepEqual(M.valleySavings(2, 4), { amount: 1754875, fte: 13, kind: "district", upperBound: false, src: PATH_B_SAVINGS.valley.src });
  assert.equal(M.valleySavings(2, 6).upperBound, true);
  assert.equal(M.valleySavings(1, 6).kind, "district");
  assert.equal(M.valleySavings(1, 6).amount, 988158);
  assert.equal(M.valleySavings(1, 4).kind, "estimate");
  assert.equal(M.valleySavings(3).amount, Math.round((1754875 / 2) * 3));
  assert.equal(M.valleySavings(0).amount, 0);
});

test("journeys: today's paths have three K-12 schools", () => {
  for (const [town, school] of [["waitsfield", "WES"], ["waterbury", "BPS"], ["moretown", "MES"], ["warren", "WRN"], ["fayston", "FES"]]) {
    const c = M.journeyCounts(M.journey(M.PLAN_TODAY, { town, grade: 0, school }));
    assert.equal(c.schools, 3, town);
  }
});

test("journeys: a Waitsfield kindergartner whose school closes, Pre-K to 4 setup", () => {
  const plan = M.pathB(["MES", "WRN"], 4);
  const years = M.journey(plan, { town: "waitsfield", grade: 0, school: "WES" });
  const k12 = years.filter((y) => y.grade >= 0).map((y) => y.school);
  assert.deepEqual(k12, ["WES", "WRN", "WRN", "WRN", "WRN", "CBMS", "CBMS", "HUMS", "HUMS", "HUHS", "HUHS", "HUHS", "HUHS"]);
  const c = M.journeyCounts(years);
  assert.equal(c.schools, 5);
  assert.equal(c.buildings, 4);
  const withPk = M.journeyCounts(M.journey(plan, { town: "waitsfield", grade: 0, school: "WES", pk: "WRN" }), { includePreK: true });
  assert.equal(withPk.schools, 5, "Pre-K at Warren is the same school as grades 1-4");
  const withOther = M.journeyCounts(M.journey(plan, { town: "waitsfield", grade: 0, school: "WES", pk: "MES" }), { includePreK: true });
  assert.equal(withOther.schools, 6, "Pre-K elsewhere makes six");
});

test("journeys: the middle school merger adds Harwood Middle for Waterbury children", () => {
  const plan = M.pathB(["MES", "WRN"], 6);
  const c = M.journeyCounts(M.journey(plan, { town: "waterbury", grade: 2, school: "BPS" }));
  assert.equal(c.schools, 4);
  const eighth = M.journeyCounts(M.journey(plan, { town: "waterbury", grade: 8, school: "CBMS" }));
  assert.equal(eighth.schools, 3, "this year's 8th graders go straight to the high school");
});

test("journeys: an intradistrict-choice child stays at an open school", () => {
  const plan = M.pathB(["FES", "WRN"], 6);
  const years = M.journey(plan, { town: "waitsfield", grade: 2, school: "FES" });
  assert.ok(years.filter((y) => y.grade >= 0 && y.grade <= 6).every((y) => y.school === "FES"));
});

test("journeys: Moretown children go to Brookside when Moretown and Waitsfield both close", () => {
  const plan = M.pathB(["FES", "WRN"], 6);
  const k12 = M.journey(plan, { town: "moretown", grade: 1, school: "MES" }).filter((y) => y.grade >= 0).map((y) => y.school);
  assert.deepEqual(k12.slice(0, 7), ["MES", "MES", "BPS", "BPS", "BPS", "CBMS", "CBMS"]);
});

test("plans round-trip through share links", () => {
  const p = M.makePlan({ open: ["WES", "MES"], valleyTop: 4, msMerge: true, cuts: ["prek", "electives"], septicWES: true, portables: { WES: 2 }, receiving: { fayston: "WES" } });
  const q = M.decodePlan(M.encodePlan(p));
  assert.deepEqual(q.open, p.open);
  assert.equal(q.valleyTop, 4);
  assert.deepEqual(q.cuts, ["prek", "electives"]);
  assert.equal(q.septicWES, true);
  assert.deepEqual(q.portables, { WES: 2 });
  assert.deepEqual(q.receiving, { fayston: "WES" });
  assert.equal(M.matchNamed(M.pathB(["WRN", "MES"], 4))?.id, "B:MES+WRN:PK4");
});

test("capacity: the district's own wastewater verdicts, except Fayston + Warren", () => {
  const verdict = (pair, top) => M.capacity(M.pathB(pair, top)).overPeople;
  assert.deepEqual(verdict(["MES", "WRN"], 4), []);
  assert.deepEqual(verdict(["MES", "WES"], 4), []);
  assert.deepEqual(verdict(["MES", "FES"], 4), []);
  // Waitsfield + Warren Pre-K to 4 uses the November 18 recount (fall 2027, by address): Waitsfield 180, under 230
  assert.deepEqual(verdict(["WES", "WRN"], 4), []);
  assert.deepEqual(verdict(["WES", "FES"], 4), ["WES"]);
  assert.deepEqual(verdict(["MES", "WRN"], 6), ["WRN"]);
  assert.deepEqual(verdict(["MES", "WES"], 6), ["WES"]);
  assert.deepEqual(verdict(["MES", "FES"], 6), ["FES"]);
  // the slide says Brookside exceeds 480; its own rows add to 439
  assert.deepEqual(verdict(["FES", "WRN"], 4), []);
  assert.deepEqual(verdict(["FES", "WRN"], 6), []);
  // Waitsfield's permit at 300 clears the Pre-K-4 pairings and Waitsfield + Moretown K-6
  const septic = (pair, top) => M.capacity(M.makePlan({ ...M.pathB(pair, top), septicWES: true })).overPeople;
  assert.deepEqual(septic(["WES", "WRN"], 4), []);
  assert.deepEqual(septic(["WES", "FES"], 4), []);
  assert.deepEqual(septic(["MES", "WES"], 6), []);
  assert.deepEqual(septic(["WES", "WRN"], 6), ["WES"]);
});

test("next-fall moves: no change moves nobody; Path A moves only Pre-K", () => {
  assert.equal(M.movedNextFall(M.PLAN_TODAY).total, 0);
  const a = M.movedNextFall(M.PLAN_A);
  assert.equal(a.k12, 0);
  assert.equal(a.preK, PREK_2026.bySchool.BPS.PK3 + PREK_2026.bySchool.MES.PK3 + PREK_2026.bySchool.WRN.PK3);
  const b = M.movedNextFall(M.pathB(["MES", "WRN"], 6));
  assert.equal(b.byReason.middle, 67 + 63, "Crossett Brook's grade 6 and 7 move to Harwood");
});

test("board vote weights add to 100", () => {
  assert.equal(BOARD.seats.reduce((a, s) => a + s.members * s.weight, 0), 100);
});

test("board vote simulator: 14 named seats, weights in hundredths, two readings", () => {
  for (const s of BOARD.seats) assert.equal(BOARD.members[s.town].length, s.members, s.town);
  assert.equal(V.SEATS.length, 14);
  assert.equal(V.SEATS.reduce((a, s) => a + s.weight, 0), V.TOTAL);
  const { closure, majority } = V.RULES;
  assert.equal(V.boardNeed(closure), 6667);
  assert.equal(V.boardNeed(majority), 5001);
  const all = (v) => Object.fromEntries(V.SEATS.map((s) => [s.id, v]));
  assert.deepEqual(V.outcome(V.tally({}), closure), { board: "open", cast: "open" });
  assert.deepEqual(V.outcome(V.tally(all("yes")), closure), { board: "pass", cast: "pass" });
  assert.deepEqual(V.outcome(V.tally(all("absent")), majority), { board: "fail", cast: "fail" });
  // everyone outside Waterbury votes yes, Waterbury absent: 61 points, short of the whole board, all of the votes cast
  const noWaterbury = Object.fromEntries(V.SEATS.map((s) => [s.id, s.town === "Waterbury" ? "absent" : "yes"]));
  assert.equal(V.tally(noWaterbury).yes, 6100);
  assert.deepEqual(V.outcome(V.tally(noWaterbury), closure), { board: "fail", cast: "pass" });
  // exactly two-thirds of the votes cast passes a closure (both Waitsfield members Yes, one member of the same weight No); a tie fails a majority
  const t = { yes: 1340, no: 670, absent: V.TOTAL - 2010, unset: 0, count: {} };
  assert.equal(V.outcome(t, closure).cast, "pass");
  assert.equal(V.outcome({ ...t, yes: 670, no: 670 }, majority).cast, "fail");
  // fewest and most members on the whole-board reading
  const e = V.extremes(closure);
  assert.deepEqual([e.pass.seats.length, e.pass.points, e.short.seats.length, e.short.points, e.block.seats.length, e.block.points], [8, 6680, 10, 6100, 4, 3900]);
  const m = V.extremes(majority);
  assert.deepEqual([m.pass.seats.length, m.short.seats.length, m.block.seats.length], [6, 8, 6]);
  // links
  const votes = { "waterbury-2": "yes", "fayston-2": "absent", "warren-1": "no" };
  assert.deepEqual(V.decodeVotes(V.encodeVotes(votes)), votes);
  assert.equal(V.encodeVotes({}), "");
  assert.deepEqual(V.decodeVotes("zz?"), {});
});

test("draft roadmap: a new valley school in fall 2029 makes six schools for some of today's kindergartners", () => {
  const b = M.pathB(["MES", "WRN"], 4);
  const r = M.withRoadmap(b);
  const k12 = M.journey(r, { town: "waitsfield", grade: 0, school: "WES" }).filter((y) => y.grade >= 0).map((y) => y.school);
  assert.deepEqual(k12, ["WES", "WRN", "WRN", "NEW", "NEW", "CBMS", "CBMS", "HUMS", "HUMS", "HUHS", "HUHS", "HUHS", "HUHS"]);
  assert.equal(M.journeyCounts(M.journey(r, { town: "waitsfield", grade: 0, school: "WES" })).schools, 6);
  // the roadmap's author counted "four transitions" for a Waitsfield 2nd grader whose school closes,
  // and three if it stays open (October 28 meeting); the model agrees
  assert.equal(M.journeyCounts(M.journey(r, { town: "waitsfield", grade: 2, school: "WES" })).moves, 4);
  assert.equal(M.journeyCounts(M.journey(M.withRoadmap(M.pathB(["MES", "WES"], 4)), { town: "waitsfield", grade: 2, school: "WES" })).moves, 3);
  // a Moretown child whose school stays open in fall 2027 still moves in fall 2029
  assert.equal(M.journeyCounts(M.journey(r, { town: "moretown", grade: 0, school: "MES" })).schools, 5);
  // with the new school teaching Pre-K to 5 (Phase 2 text), a kindergartner whose school closes still attends six
  assert.equal(M.journeyCounts(M.journey(M.withRoadmap(b, 5), { town: "waitsfield", grade: 0, school: "WES" })).schools, 6);
  // with the new school teaching grades 5 and 6 too, the Crossett Brook year disappears
  assert.equal(M.journeyCounts(M.journey(M.withRoadmap(b, 6), { town: "waitsfield", grade: 0, school: "WES" })).schools, 5);
  // Waterbury children are unaffected by the valley move
  assert.equal(M.journeyCounts(M.journey(r, { town: "waterbury", grade: 0, school: "BPS" })).schools, 4);
  // the roadmap round-trips through share links
  assert.deepEqual(M.decodePlan(M.encodePlan(r)).roadmap, { fall: 2029, top: 4 });
  // the plan in fall 2027 is unchanged; fall 2029 is one valley school
  assert.deepEqual(M.planAt(r, 2027).open, ["MES", "WRN"]);
  assert.deepEqual(M.planAt(r, 2029).open, ["NEW"]);
});

test("strict basis: counting older bond payments raises the target by $484,908", () => {
  assert.equal(M.TARGET_STRICT, 1998831);
  assert.equal(M.targetFor(), M.TARGET);
  assert.equal(M.targetFor({ basis: "strict" }), M.TARGET_STRICT);
  const none = M.budget(M.PLAN_TODAY, { basis: "strict" });
  assert.ok(Math.abs(none.vsThreshold - (581.75 + 186.33)) < 0.01, `no change ${none.vsThreshold}`);
  // one closure with grades 5-6 in the valley meets both
  const k6 = M.makePlan({ msMerge: true, open: ["FES", "MES", "WRN"] });
  assert.ok(M.budget(k6).gap < 0);
  assert.ok(M.budget(k6, { basis: "strict" }).gap < 0);
  // links: x=0 is the strict reading; anything else (old x=1 links) is the default
  assert.equal(M.basisFromParam("0"), "strict");
  assert.equal(M.basisFromParam("1"), "exclusion");
  assert.equal(M.basisFromParam(null), "exclusion");
  assert.notEqual(M.evaluate(M.PLAN_TODAY, { basis: "strict" }).budget.gap, M.evaluate(M.PLAN_TODAY).budget.gap, "evaluate keys its cache on the choice");
});

test("FY29: the district's projections for its one- and two-closure plans only", () => {
  assert.equal(M.budget(M.pathB(["WES", "WRN"], 4)).fy29.id, "two");
  assert.equal(M.budget(M.makePlan({ msMerge: true, open: ["FES", "WES", "WRN"] })).fy29.id, "one");
  assert.equal(M.budget(M.makePlan({ msMerge: true, open: ["FES", "WES", "WRN"] })).fy29.cutsNeeded, 2030000);
  assert.equal(M.budget(M.pathB(["WES", "WRN"], 6)).fy29, null);
  assert.equal(M.budget(M.PLAN_TODAY).fy29, null);
  assert.equal(M.budget(M.makePlan({ msMerge: true, open: ["FES", "WES", "WRN"], valleyTop: 4 })).fy29, null);
});

test("capacity, permit reading: each permit's own wording, staff counted where the permit counts them", () => {
  const permits = (pair, top) => M.capacity(M.pathB(pair, top), { reading: "permits" }).overPeople;
  // Warren's permit is 237 students AND staff: on the October table 227 students nearly filled it; the November 18
  // recount puts 147 there. Moretown's 2,820 gallons (235 people) counts staff: 195 students plus about 49 staff (our
  // estimate) is over
  assert.deepEqual(permits(["MES", "WRN"], 4), ["MES"]);
  assert.deepEqual(permits(["MES", "WRN"], 6), ["WRN"]);
  // Waitsfield's 1991 permit allows a student population of 300
  assert.deepEqual(permits(["MES", "WES"], 4), []);
  assert.deepEqual(permits(["WES", "WRN"], 4), []);
  assert.deepEqual(permits(["MES", "WES"], 6), []);
  // with all four schools open, staff are today's
  const today = M.capacity(M.PLAN_TODAY, { reading: "permits" });
  assert.equal(today.schools.find((s) => s.id === "FES").staff, 25.63);
  assert.deepEqual(today.overPeople, []);
});

test("capacity, consultant classrooms: every Path B version needs room at a receiving school", () => {
  for (const p of M.PATH_B_PLANS) assert.ok(M.capacity(p).overConsultant.length > 0, p.id);
  // today only Moretown is over, 169 including Pre-K against 165
  assert.deepEqual(M.capacity(M.PLAN_TODAY).overConsultant, ["MES"]);
  // a portable unit adds two classrooms of 20
  const plan = M.makePlan({ ...M.pathB(["MES", "WES"], 4), portables: { WES: 2 } });
  assert.deepEqual(M.capacity(plan).overConsultant, [], "Waitsfield 220 fits 174 + 80");
});

test("capacity: the Pre-K cut takes Pre-K out of the buildings", () => {
  // Path A ends district Pre-K classes, so Moretown's 32 Pre-K children no longer count: 137 fits 165
  assert.deepEqual(M.capacity(M.PLAN_A).overConsultant, []);
  assert.equal(M.capacity(M.PLAN_A).schools.find((s) => s.id === "MES").total, 137);
});

test("capacity, middle schools: the merger puts about 257 7th and 8th graders at Harwood", () => {
  const harwood = (p) => M.capacity(p).middle.find((m) => m.id === "HUMS");
  assert.equal(harwood(M.PLAN_TODAY).total, ATTENDING[2026].HU[7] + ATTENDING[2026].HU[8]);
  for (const p of M.PATH_B_PLANS) assert.deepEqual(M.capacity(p).overMiddle, ["HUMS"], p.id);
  assert.equal(harwood(M.pathB(["MES", "WES"], 4)).total, 257);
  // closing two valley schools without the merger fills Crossett Brook instead: 261 + 125 against 359
  const two = M.capacity(M.makePlan({ open: ["MES", "WRN"], valleyTop: 4 }));
  assert.deepEqual(two.overMiddle, ["CBMS"]);
  assert.equal(two.middle.find((m) => m.id === "CBMS").total, 386);
});

test("savings: keeping grades 5-6 in the valley uses the smaller merger figure, and two closures become an upper limit", () => {
  for (const p of M.PATH_B_PLANS) {
    const b = M.budget(p);
    assert.equal(b.savings, p.valleyTop === 4 ? PATH_B_SAVINGS.total : PATH_B_SAVINGS.valley.amount + ONE_CLOSURE.middle.amount, p.id);
    assert.equal(b.upperBound, p.valleyTop === 6, p.id);
    assert.equal(b.hasEstimate, p.valleyTop === 6, p.id);
  }
  assert.equal(M.budget(M.PLAN_A).upperBound, false);
});

test("valley schools through grade 5: 6th graders go to Crossett Brook", () => {
  const plan = M.makePlan({ open: ["MES", "WES", "WRN"], valleyTop: 5, msMerge: true });
  assert.equal(plan.valleyTop, 5);
  assert.equal(M.decodePlan(M.encodePlan(plan)).valleyTop, 5, "share links keep grade 5");
  assert.equal(M.makePlan({ valleyTop: 9 }).valleyTop, 6, "anything else falls back to 6");
  assert.equal(M.defaultSchool(plan, "moretown", 5), "MES");
  assert.equal(M.defaultSchool(plan, "moretown", 6), "CBMS");
  // no district table for this setup, so the counts are the model's own
  assert.equal(M.capacity(M.makePlan({ open: ["MES", "WRN"], valleyTop: 5, msMerge: true })).source, "model");
  // the district's savings assume every valley 5th and 6th grader moves, so this is an upper limit too
  assert.equal(M.budget(plan).upperBound, true);
  const cb = M.capacity(plan).middle.find((m) => m.id === "CBMS");
  assert.ok(cb.total > 131 && cb.total < 256, `Crossett Brook holds its own 5th-6th graders plus valley 6th graders (${cb.total})`);
});

test("closing one school: the district's December 1 figures with grades 5-6 in the valley, our estimate otherwise", () => {
  const k6 = M.budget(M.makePlan({ open: ["MES", "WES", "WRN"], msMerge: true }));
  assert.deepEqual(k6.items.map((i) => [i.id, i.amount, i.kind]), [["middle", 1225282, "district"], ["valley", 988158, "district"]]);
  assert.equal(k6.savings, ONE_CLOSURE.amount);
  assert.equal(k6.fte, 21);
  assert.equal(k6.upperBound, false);
  // grades 5-6 at Crossett Brook: the larger merger figure, and the one-closure figure as our estimate
  const k4 = M.budget(M.makePlan({ open: ["MES", "WES", "WRN"], valleyTop: 4, msMerge: true }));
  assert.equal(k4.items.find((i) => i.id === "valley").kind, "estimate");
  assert.equal(k4.items.find((i) => i.id === "middle").amount, 1939361);
  assert.equal(k4.upperBound, false);
  // grade 6 only at Crossett Brook: the larger merger figure as an upper limit
  assert.equal(M.budget(M.makePlan({ open: ["MES", "WES", "WRN"], valleyTop: 5, msMerge: true })).upperBound, true);
});

test("option: one closure with Path B's grades, every version", () => {
  const o = M.OPTIONS.find((x) => x.id === "K4x3");
  assert.equal(M.encodePlan(o.plan), "o=MWR&t=4&m=1");
  const want = {
    K4x3: { moved: 300, five: 47, over: [], closed: "FES" },
    "K4x3-MES": { moved: 351, five: 80, over: ["WES"], closed: "MES" },
    "K4x3-WES": { moved: 305, five: 52, over: ["FES"], closed: "WES" },
    "K4x3-WRN": { moved: 315, five: 49, over: [], closed: "WRN" },
  };
  for (const v of o.versions) {
    const r = M.evaluate(v.plan ?? o.plan);
    const w = want[v.id];
    assert.deepEqual(r.closed, [w.closed], v.id);
    assert.equal(r.budget.savings, 1939361 + 988158, v.id);
    assert.equal(r.budget.gap, -1413596, v.id);
    assert.equal(M.evaluate(v.plan ?? o.plan, { basis: "strict" }).budget.gap, -928688, v.id);
    assert.equal(r.budget.upperBound, false, v.id);
    assert.equal(r.buildingsOpen, 6, v.id);
    assert.equal(r.moved.k12, w.moved, v.id);
    assert.equal(r.fivePlus.total, w.five, v.id);
    assert.deepEqual(r.capacity.overConsultant, w.over, v.id);
    assert.deepEqual(r.capacity.overPeople, [], v.id);
    assert.equal(r.capacity.middle.find((m) => m.id === "CBMS").total, 256, "Crossett Brook as full as in Path B");
  }
  // a quarter of Fayston's children to Warren fits Waitsfield's classrooms too
  const q = M.capacity(M.makePlan({ ...o.plan, split: { fayston: { WRN: 0.25 } } }));
  assert.ok(q.schools.every((s) => !s.overRooms && !s.overConsultant));
});

test("merger with three smaller cuts: meets the target with no closure", () => {
  const o = M.OPTIONS.find((x) => x.id === "MS+cuts");
  const b = M.budget(o.plan);
  assert.equal(b.savings, 2638555);
  assert.equal(b.gap, -1124632);
  assert.equal(b.upperBound, false, "the district's December 1 merger figure with grades 5-6 kept in the valley");
  assert.equal(M.evaluate(o.plan).moved.k12, 130);
});

test("Pre-K center: a closed valley building kept for Pre-K, with its operating costs given back", () => {
  const plan = M.makePlan({ open: ["WES", "WRN"], msMerge: true, prekCenter: { school: "MES", scope: "all" }, split: { fayston: { school: "WRN", share: 0.5 } } });
  assert.deepEqual(plan.prekCenter, { school: "MES", scope: "all" });
  assert.equal(M.decodePlan(M.encodePlan(plan)).prekCenter.school, "MES", "share links keep the center");
  const r = M.evaluate(plan);
  assert.equal(r.buildingsOpen, 6, "Moretown's building stays in use");
  assert.equal(r.budget.savings, 1225282 + 1754875 - 185868);
  const mes = r.capacity.schools.find((s) => s.id === "MES");
  assert.equal(mes.total, PREK_2026.bySchool.BPS.PK3 + PREK_2026.bySchool.BPS.PK4 + 64, "all of this year's district Pre-K children");
  assert.equal(r.capacity.schools.find((s) => s.id === "WES").byGrade.PK, undefined, "no Pre-K classes in the K-6 schools");
  // a Waterbury 3-year-old goes to the center for Pre-K, then back to Brookside
  const years = M.journey(plan, { town: "waterbury", grade: -2, school: "BPS" }).map((y) => y.school);
  assert.ok(years.includes("MES") && years.includes("BPS"));
  // not with the Pre-K tuition cut, and not for a school that stays open
  assert.equal(M.makePlan({ open: ["WES", "WRN"], cuts: ["prek"], prekCenter: { school: "MES" } }).prekCenter, null);
  assert.equal(M.makePlan({ prekCenter: { school: "MES" } }).prekCenter, null);
});

test("split: part of a closed town's children go to a second school", () => {
  const all = M.capacity(M.makePlan({ open: ["WES", "WRN"], msMerge: true }));
  const half = M.capacity(M.makePlan({ open: ["WES", "WRN"], msMerge: true, split: { fayston: { school: "WRN", share: 0.5 } } }));
  assert.equal(all.source, "district");
  assert.equal(half.source, "model", "a split uses the model's own counts");
  const wrnGain = half.schools.find((s) => s.id === "WRN").total - M.capacity(M.makePlan({ open: ["WES", "WRN"], msMerge: true, split: { fayston: { school: "WES", share: 0.5 } } })).schools.find((s) => s.id === "WRN").total;
  assert.ok(wrnGain > 0, "Warren takes some Fayston children");
  assert.deepEqual(M.makePlan({ split: { fayston: { school: "WRN", share: 0.5 } } }).split, {}, "no split while Fayston is open");
});

test("option: close Fayston, Moretown as a Pre-K center, K-6 at Waitsfield, Warren, and Brookside, merge the middle schools", () => {
  const o = M.OPTIONS.find((x) => x.id === "B-center");
  const r = M.evaluate(o.plan);
  assert.equal(r.budget.savings, 1754875 + 1225282 - 185868);
  assert.equal(r.budget.upperBound, true);
  assert.equal(r.capacity.schools.find((s) => s.id === "WES").total, 252);
  assert.deepEqual(r.capacity.overPeople, ["WES"], "22 over the slides' 230");
  assert.equal(r.capacity.schools.find((s) => s.id === "WRN").total, 116);
  assert.equal(r.capacity.schools.find((s) => s.id === "BPS").total, 461);
  assert.equal(r.buildingsOpen, 5, "Crossett Brook's building holds no classes");
  assert.deepEqual(o.plan.portables, {}, "no portable classrooms, as its suggester asked");
  assert.deepEqual([...r.capacity.overConsultant].sort(), ["BPS", "WES"], "so both are over the consultant's classroom space");
  assert.equal(M.encodePlan(o.plan).toString(), "o=WR&t=6&m=1&b=6&k=MES.all&sp=fayston%7EWRN%7E33.moretown%7EBPS%7E33");
  assert.equal(r.capacity.middle.find((m) => m.id === "CBMS").total, 0);
  assert.equal(r.maxYoung.waterbury, 3, "Brookside, Harwood Middle, Harwood High");
  assert.equal(r.moved.byReasonK12.brookside, 64, "this year's Crossett Brook 5th graders finish grade 6 at Brookside");
  // the fallback: Crossett Brook keeps its 5th and 6th graders
  const fall = M.evaluate(M.makePlan({ ...o.plan, bpsTop: 4 }));
  assert.equal(fall.capacity.schools.find((s) => s.id === "BPS").total, 315);
  assert.equal(fall.capacity.middle.find((m) => m.id === "CBMS").total, 146);
  assert.equal(r.moved.k12 - fall.moved.k12, 64);
});

test("Brookside through grade 6: only with the merger and K-6 valley schools; links keep it", () => {
  const plan = M.makePlan({ open: ["WES", "WRN"], msMerge: true, bpsTop: 6 });
  assert.equal(plan.bpsTop, 6);
  assert.equal(M.decodePlan(M.encodePlan(plan)).bpsTop, 6);
  assert.equal(M.makePlan({ open: ["WES", "WRN"], bpsTop: 6 }).bpsTop, 4, "not without the merger");
  assert.equal(M.makePlan({ open: ["WES", "WRN"], msMerge: true, valleyTop: 4, bpsTop: 6 }).bpsTop, 4, "not when valley 5th graders go to Crossett Brook");
  assert.equal(M.capacity(plan).source, "model", "the district did not table it");
  // a Waterbury 3rd grader stays at Brookside through grade 6, then Harwood
  const years = M.journey(plan, { town: "waterbury", grade: 3, school: "BPS" }).map((y) => y.school);
  assert.ok(!years.includes("CBMS"));
  // Brookside 4th graders staying at Brookside are not counted as changing schools
  assert.equal(M.evaluate(plan).moved.byReasonK12.other, 0);
});

test("district shares: what each K-6 table implies for each closed town", () => {
  assert.deepEqual(M.DISTRICT_SHARES["WES+WRN"], { fayston: { WRN: 0.05 }, moretown: { BPS: 0.14 } });
  assert.deepEqual(M.DISTRICT_SHARES["MES+WRN"], { fayston: { MES: 0.07 }, waitsfield: { MES: 0.07 } });
  assert.deepEqual(M.DISTRICT_SHARES["FES+WRN"].moretown, {}, "every Moretown child to Brookside and Crossett Brook");
  // with those shares, our counts land within a few students of each table; the Waitsfield + Fayston table also
  // moves 16 children who attend Fayston today to Waitsfield, which we do not
  for (const t of DISTRICT_TABLES) {
    const plan = M.makePlan({ open: t.pair, valleyTop: t.config === "K6" ? 6 : 4, msMerge: true });
    const table = M.capacity(plan);
    if (table.table !== t) continue; // replaced by the November 18 recount (a different year), checked below
    const model = M.capacity({ ...plan, receiving: { none: 1 } });
    assert.equal(table.source, "district");
    assert.equal(model.source, "model");
    const slack = t.pair.includes("FES") && t.pair.includes("WES") ? 20 : 6;
    for (const s of table.schools) assert.ok(Math.abs(model.schools.find((x) => x.id === s.id).total - s.total) <= slack, `${t.id} ${s.id}`);
  }
});

test("shares: several schools per town, whole percents, links old and new", () => {
  const plan = M.makePlan({ open: ["WES", "WRN"], msMerge: true, split: { moretown: { BPS: 0.141, WRN: 0.05 }, fayston: {} } });
  assert.deepEqual(plan.split, { fayston: {}, moretown: { BPS: 0.14, WRN: 0.05 } });
  assert.equal(M.encodePlan(plan), "o=WR&t=6&m=1&sp=fayston.moretown%7EBPS%7E14%7EWRN%7E5");
  assert.deepEqual(M.decodePlan(M.encodePlan(plan)).split, plan.split);
  // links made before several schools were possible read the same
  assert.deepEqual(M.decodePlan("o=WR&t=6&m=1&k=MES.all&sp=fayston~WRN~67.moretown~BPS~33").split, { fayston: { WRN: 0.67 }, moretown: { BPS: 0.33 } });
  // never more than all of a town; never to a closed school or the town's own
  assert.deepEqual(M.makePlan({ open: ["WES", "WRN"], split: { fayston: { BPS: 0.8, WRN: 0.5, FES: 0.2, MES: 0.1 } } }).split.fayston, { BPS: 0.8, WRN: 0.2 });
  // "all to the receiving school" overrides the district's shares
  const c = M.capacity(plan);
  assert.equal(c.source, "model");
  assert.deepEqual(M.effectiveSplit(plan).fayston, {});
  assert.deepEqual(M.splitSource(plan, "fayston"), "plan");
  assert.deepEqual(M.splitSource(M.makePlan({ open: ["WES", "WRN"], msMerge: true, bpsTop: 6 }), "moretown"), "district");
});

test("two valley schools open, off the district's table: counts start from the table's shares", () => {
  // Brookside K-6 with Waitsfield + Warren: Moretown and Fayston split as the table places them
  const plan = M.makePlan({ open: ["WES", "WRN"], msMerge: true, bpsTop: 6 });
  assert.deepEqual(M.effectiveSplit(plan), M.DISTRICT_SHARES["WES+WRN"]);
  const wes = M.capacity(plan).schools.find((s) => s.id === "WES").total;
  const table = M.capacity(M.makePlan({ open: ["WES", "WRN"], msMerge: true })).schools.find((s) => s.id === "WES").total;
  assert.ok(Math.abs(wes - table) <= 6, `${wes} vs the table's ${table}`);
  // a receiving school chosen for a town: that town's children all go there, and the counts are ours
  const recv = M.makePlan({ open: ["WES", "WRN"], msMerge: true, receiving: { fayston: "WRN" } });
  assert.equal(M.capacity(recv).source, "model");
  assert.deepEqual(M.effectiveSplit(recv).fayston, {});
  // three schools open: no district table, so every child goes to the nearest open school
  assert.deepEqual(M.effectiveSplit(M.makePlan({ open: ["FES", "MES", "WRN"], msMerge: true })), { waitsfield: {} });
});

test("option: the Pre-K center plan's Waitsfield version", () => {
  const o = M.OPTIONS.find((x) => x.id === "B-center");
  const v = o.versions.find((x) => x.id === "B-center-WES");
  const r = M.evaluate(v.plan);
  assert.equal(r.budget.savings, 1754875 + 1225282 - 196038);
  const at = (id) => r.capacity.schools.find((s) => s.id === id).total;
  assert.deepEqual([at("MES"), at("WRN"), at("BPS"), at("WES")], [238, 176, 415, 118]);
  assert.deepEqual(r.capacity.overPeople, ["MES"], "3 over the slides' 235");
  assert.equal(r.moved.k12, 351);
  assert.equal(r.moved.k12, M.evaluate(o.plan).moved.k12 - 52);
  assert.equal(r.buildingsOpen, 5);
  assert.equal(r.maxYoung.waitsfield, 4);
  assert.equal(M.encodePlan(v.plan), "o=MR&t=6&m=1&b=6&r=waitsfield%7EMES&k=WES.all&sp=fayston%7EMES%7E20.waitsfield%7EWRN%7E20");
  // the link in its suggesters' write-up lists the towns the other way round and opens the same plan
  assert.equal(M.encodePlan(M.decodePlan("o=MR&t=6&m=1&b=6&r=waitsfield~MES&k=WES.all&sp=waitsfield~WRN~20.fayston~MES~20")), M.encodePlan(v.plan));
});

test("option: three valley K-6 schools and a Pre-K center, every building kept", () => {
  const o = M.OPTIONS.find((x) => x.id === "K6x3-center");
  const r = M.evaluate(o.plan);
  assert.equal(r.buildingsOpen, 7);
  // the district's December 1 figures for one closure with grades 5-6 in the valley, less the center's building costs
  assert.equal(r.budget.savings, 2213440 - 196038);
  assert.equal(r.budget.upperBound, false);
  assert.equal(Math.round(r.budget.gap), -503479);
  assert.equal(Math.round(M.evaluate(o.plan, { basis: "strict" }).budget.gap), -18571);
  assert.equal(r.capacity.schools.find((s) => s.id === "FES").total, 190);
  assert.deepEqual(r.capacity.overConsultant, ["FES"]);
  assert.equal(r.moved.k12, 213);
});

test("the November 18 recount replaces the October Pre-K to 4 tables for the two finalist pairs", async () => {
  const { UPDATED_TABLES } = await import("../data/district-scenarios.js");
  for (const t of UPDATED_TABLES) {
    const c = M.capacity(M.pathB(t.pair, 4));
    assert.equal(c.table, t, t.id);
    assert.deepEqual(c.mismatches, [], `${t.id}: rows add to the printed totals`);
  }
  const at = (pair, id) => M.capacity(M.pathB(pair, 4)).schools.find((s) => s.id === id).total;
  assert.deepEqual([at(["WES", "WRN"], "WES"), at(["WES", "WRN"], "WRN"), at(["WES", "WRN"], "BPS")], [180, 117, 380]);
  assert.deepEqual([at(["MES", "WRN"], "MES"), at(["MES", "WRN"], "WRN"), at(["MES", "WRN"], "BPS")], [195, 147, 335]);
  // the K-6 versions keep the October tables
  assert.equal(M.capacity(M.pathB(["WES", "WRN"], 6)).table.slide, 27);
});

test("enrollment since 2010-11 adds up, and matches the October 1 report where they overlap", async () => {
  const { ATTENDING, ENROLLMENT_HISTORY } = await import("../data/enrollment.js");
  for (const { year, all, ...schools } of ENROLLMENT_HISTORY.rows) {
    assert.equal(Object.values(schools).reduce((a, b) => a + b, 0), all, year);
    const printed = ATTENDING.printedTotals[year.slice(0, 4)];
    if (printed) assert.deepEqual({ ...schools, all }, { ...printed }, year);
  }
});

test("the two-year cost of staggered closures is the difference of the slide's totals", () => {
  const { together, phased, twoYearExtra } = BUDGET.staggered;
  const sum = (a) => a.reduce((x, y) => x + y, 0);
  assert.equal(sum(phased) - sum(together), twoYearExtra);
});
