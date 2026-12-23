import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

import { CRITERIA, MEETING_1104, SCORES, SCORE_PAIRS, STRAW_POLL } from "../data/decision.js";
import { BOARD } from "../data/schools.js";
import * as D from "../js/model/decision.js";
import * as M from "../js/model/index.js";

const norm = (s) => s.replace(/\s+/g, " ").trim();

test("every November 4 quote appears in the cached transcript, piece by piece", () => {
  const transcript = norm(readFileSync(new URL("../sources/2026-11-04-board-meeting/meeting-transcript.txt", import.meta.url), "utf8"));
  for (const g of MEETING_1104.groups) {
    for (const q of g.items) {
      for (const piece of q.text.split("...").map(norm).filter(Boolean)) {
        assert.ok(transcript.includes(piece), `not in the transcript (${q.who}): "${piece}"`);
      }
    }
  }
});

test("score sheets: every board member, every pair, five scores from 1 to 5", () => {
  const names = Object.values(BOARD.members).flat().sort();
  assert.deepEqual(Object.keys(SCORES.members).sort(), names);
  for (const [name, rows] of Object.entries(SCORES.members)) {
    assert.deepEqual(Object.keys(rows).sort(), [...SCORE_PAIRS].sort(), name);
    for (const s of Object.values(rows)) {
      assert.equal(s.length, CRITERIA.length);
      for (const x of s) assert.ok(Number.isInteger(x) && x >= 1 && x <= 5, name);
    }
  }
});

test("recounted totals match the district's dashboard, except the two cells its formula missed", () => {
  const t = Object.fromEntries(D.pairTotals().map((p) => [p.pair, p.total]));
  assert.deepEqual(t, { "WES+WRN": 248, "MES+WRN": 241, "MES+WES": 223, "FES+WRN": 180, "FES+WES": 176, "FES+MES": 166 });
  for (const p of SCORE_PAIRS) assert.ok(t[p] - SCORES.published[p] <= 1, p);
  // the two finalists: Waitsfield + Warren's lead is all in the kitchen column
  const [wes, mes] = ["WES+WRN", "MES+WRN"].map((id) => D.pairTotals().find((p) => p.pair === id).byCriterion);
  assert.deepEqual(wes, [45, 48, 64, 40, 51]);
  assert.deepEqual(mes, [53, 49, 35, 52, 52]);
});

test("straw poll: 9 to 4 as announced, 64.45 weighted points; by members' own sheets 7 to 6 the other way", () => {
  assert.equal(STRAW_POLL.votes.length, 14);
  const t = D.pollTally();
  assert.equal(t.asVoted["MES+WRN"].members, 9);
  assert.equal(t.asVoted["WES+WRN"].members, 4);
  assert.equal(t.asVoted["MES+WRN"].points, 6445);
  assert.equal(t.asVoted["WES+WRN"].points, 2835);
  assert.equal(t.chair.name, "Ashley Woods");
  assert.equal(t.chair.weight, 720);
  assert.equal(t.bySheets["WES+WRN"].members, 7);
  assert.equal(t.bySheets["MES+WRN"].members, 6);
  assert.equal(t.bySheets["WES+WRN"].points, 5505);
  assert.equal(t.bySheetsWithChair["WES+WRN"].points, 6225);
  assert.deepEqual(t.against.map((r) => r.name).sort(), ["Jillan Cantor-Sackett", "Macon Phillips", "Robert Dabrowski"]);
  // no member voted for Waitsfield + Warren against their own sheet
  assert.ok(t.against.every((r) => r.vote === "MES+WRN"));
  // two-thirds of the whole board is 66.67 points
  assert.ok(t.asVoted["MES+WRN"].points < 6667);
});

test("grades 5-6 center: savings, buildings, and where children go", () => {
  const want = { WES: [3694236 - 196038, 457], WRN: [3694236 - 183521, 470], MES: [3694236 - 185868, 497] };
  for (const [c, [savings, moved]] of Object.entries(want)) {
    const open = ["MES", "WES", "WRN"].filter((x) => x !== c);
    const p = M.makePlan({ open, valleyTop: 4, msMerge: true, center56: c });
    assert.equal(p.center56, c);
    const r = M.evaluate(p);
    assert.equal(r.budget.savings, savings, c);
    assert.equal(r.budget.upperBound, false);
    assert.equal(r.buildingsOpen, 5);
    assert.deepEqual(r.closed, ["FES"]);
    assert.equal(r.moved.k12, moved, c);
    assert.equal(r.capacity.source, "model");
    assert.equal(r.capacity.schools.find((s) => s.id === c).total, 256);
    assert.equal(r.capacity.middle.find((m) => m.id === "CBMS").empty, true);
    // a Waterbury 4th grader goes to the center for grades 5 and 6, then Harwood
    assert.equal(M.schoolFor(p, { town: "waterbury", grade: 4, school: "BPS" }, 2027), c);
    assert.equal(M.schoolFor(p, { town: "waterbury", grade: 5, school: "CBMS" }, 2027), c);
    assert.equal(M.schoolFor(p, { town: "waterbury", grade: 5, school: "CBMS" }, 2028), "HUMS");
    assert.equal(M.decodePlan(M.encodePlan(p)).center56, c);
  }
  // only with Pre-K to 4 valley schools, the merger, and a closed valley building
  assert.equal(M.makePlan({ open: ["MES", "WRN"], valleyTop: 6, msMerge: true, center56: "WES" }).center56, null);
  assert.equal(M.makePlan({ open: ["MES", "WRN"], valleyTop: 4, center56: "WES" }).center56, null);
  assert.equal(M.makePlan({ open: ["MES", "WES", "WRN"], valleyTop: 4, msMerge: true, center56: "WES" }).center56, null);
  // the Options card's first version is Waitsfield's
  const o = M.OPTIONS.find((x) => x.id === "center56");
  assert.equal(M.encodePlan(o.plan), "o=MR&t=4&m=1&f=W");
  assert.deepEqual(o.versions.map((v) => v.center56), ["WES", "WRN", "MES"]);
});

test("every November 12 forum quote appears in the cached transcript, piece by piece", async () => {
  const { MEETING_1112 } = await import("../data/decision.js");
  const transcript = norm(readFileSync(new URL("../sources/2026-11-12-community-forum/forum-transcript.txt", import.meta.url), "utf8"));
  for (const g of MEETING_1112.groups) {
    for (const q of g.items) {
      for (const piece of q.text.split("...").map(norm).filter(Boolean)) {
        assert.ok(transcript.includes(piece), `not in the transcript (${q.who}): "${piece}"`);
      }
    }
  }
});

test("every November 16 forum quote appears in the cached transcript, piece by piece", async () => {
  const { MEETING_1116 } = await import("../data/decision.js");
  const transcript = norm(readFileSync(new URL("../sources/2026-11-16-community-forum/forum-transcript.txt", import.meta.url), "utf8"));
  for (const g of MEETING_1116.groups) {
    for (const q of g.items) {
      for (const piece of q.text.split("...").map(norm).filter(Boolean)) {
        assert.ok(transcript.includes(piece), `not in the transcript (${q.who}): "${piece}"`);
      }
    }
  }
});

test("every November 18 quote and motion appears in the cached transcript, piece by piece", async () => {
  const { MEETING_1118, VOTES_1118 } = await import("../data/decision.js");
  const transcript = norm(readFileSync(new URL("../sources/2026-11-18-board-meeting/meeting-transcript.txt", import.meta.url), "utf8"));
  for (const g of MEETING_1118.groups) {
    for (const q of g.items) {
      for (const piece of q.text.split("...").map(norm).filter(Boolean)) {
        assert.ok(transcript.includes(piece), `not in the transcript (${q.who}): "${piece}"`);
      }
    }
  }
  for (const m of VOTES_1118.motions) assert.ok(transcript.includes(norm(m.text)), m.id);
  assert.ok(transcript.includes(VOTES_1118.ruleText));
});

test("November 18 roll calls: every member but the chair, weighted totals, and both motions pass on votes cast", async () => {
  const { VOTES_1118 } = await import("../data/decision.js");
  const names = Object.values(BOARD.members).flat().filter((n) => n !== VOTES_1118.chair).sort();
  for (const m of VOTES_1118.motions) assert.deepEqual(Object.keys(m.votes).sort(), names, m.id);
  const mes = D.rollCall("MES");
  assert.deepEqual(mes.count, { yes: 11, no: 2, notHeard: 0, abstain: 0 });
  assert.deepEqual([mes.yes, mes.no, mes.notHeard, mes.chair], [8000, 1280, 0, 720]);
  assert.equal(mes.yes + mes.no + mes.notHeard + mes.chair, 10000);
  assert.ok(mes.passes);
  assert.ok(mes.twoThirdsBoard, "80.00 is over two-thirds of the whole board");
  const fes = D.rollCall("FES");
  assert.deepEqual(fes.count, { yes: 13, no: 0, notHeard: 0, abstain: 0 });
  assert.equal(fes.yes, 9280);
  assert.ok(fes.passes && fes.twoThirdsBoard);
});

test("every December 1 hearing quote appears in the cached transcript, piece by piece", async () => {
  const { MEETING_1201 } = await import("../data/decision.js");
  const transcript = norm(readFileSync(new URL("../sources/2026-12-01-closure-hearing/hearing-transcript.txt", import.meta.url), "utf8"));
  for (const g of MEETING_1201.groups) {
    for (const q of g.items) {
      for (const piece of q.text.split("...").map((x) => norm(x)).filter(Boolean)) {
        assert.ok(transcript.includes(piece), `not in the transcript (${q.who}): "${piece}"`);
      }
    }
  }
});

test("every December 3 hearing quote appears in the cached transcript, piece by piece", async () => {
  const { MEETING_1203 } = await import("../data/decision.js");
  const transcript = norm(readFileSync(new URL("../sources/2026-12-03-closure-hearing/hearing-transcript.txt", import.meta.url), "utf8"));
  for (const g of MEETING_1203.groups) {
    for (const q of g.items) {
      for (const piece of q.text.split("...").map((x) => norm(x)).filter(Boolean)) {
        assert.ok(transcript.includes(piece), `not in the transcript (${q.who}): "${piece}"`);
      }
    }
  }
});

test("every December 14 hearing quote appears in the cached transcript, piece by piece", async () => {
  const { MEETING_1214 } = await import("../data/decision.js");
  const transcript = norm(readFileSync(new URL("../sources/2026-12-14-closure-hearing/hearing-transcript.txt", import.meta.url), "utf8"));
  for (const g of MEETING_1214.groups) {
    for (const q of g.items) {
      for (const piece of q.text.split("...").map((x) => norm(x)).filter(Boolean)) {
        assert.ok(transcript.includes(piece), `not in the transcript (${q.who}): "${piece}"`);
      }
    }
  }
});

test("every December 16 quote and motion appears in the cached transcript, piece by piece", async () => {
  const { MEETING_1216, VOTES_1216 } = await import("../data/decision.js");
  const transcript = norm(readFileSync(new URL("../sources/2026-12-16-board-meeting/meeting-transcript.txt", import.meta.url), "utf8"));
  for (const g of MEETING_1216.groups) {
    for (const q of g.items) {
      for (const piece of q.text.split("...").map((x) => norm(x)).filter(Boolean)) {
        assert.ok(transcript.includes(piece), `not in the transcript (${q.who}): "${piece}"`);
      }
    }
  }
  for (const m of VOTES_1216.motions) assert.ok(transcript.includes(norm(m.text)), m.id);
});

test("December 16 roll calls match the tally sheet's weighted totals", async () => {
  const { VOTES_1216 } = await import("../data/decision.js");
  const names = Object.values(BOARD.members).flat().filter((n) => n !== VOTES_1216.chair).sort();
  for (const m of VOTES_1216.motions) assert.deepEqual(Object.keys(m.votes).sort(), names, m.id);
  const got = VOTES_1216.motions.map((m) => D.rollCall(m.id)).map((c) => [c.yes, c.no, c.abstain, c.chair, c.passes]);
  assert.deepEqual(got, [[8000, 0, 1280, 720, true], [8000, 1280, 0, 720, true], [9280, 0, 0, 720, true]]);
});

test("every December 7 committee quote appears in the cached transcript, piece by piece", async () => {
  const { MEETING_1207 } = await import("../data/decision.js");
  const transcript = norm(readFileSync(new URL("../sources/2026-12-07-committee-meeting/meeting-transcript.txt", import.meta.url), "utf8"));
  for (const g of MEETING_1207.groups) {
    for (const q of g.items) {
      for (const piece of q.text.split("...").map((x) => norm(x)).filter(Boolean)) {
        assert.ok(transcript.includes(piece), `not in the transcript (${q.who}): "${piece}"`);
      }
    }
  }
});

test("every December 2 meeting quote appears in the cached transcript, piece by piece", async () => {
  const { MEETING_1202 } = await import("../data/decision.js");
  const transcript = norm(readFileSync(new URL("../sources/2026-12-02-board-meeting/meeting-transcript.txt", import.meta.url), "utf8"));
  for (const g of MEETING_1202.groups) {
    for (const q of g.items) {
      for (const piece of q.text.split("...").map((x) => norm(x)).filter(Boolean)) {
        assert.ok(transcript.includes(piece), `not in the transcript (${q.who}): "${piece}"`);
      }
    }
  }
});

test("the long-term outcomes are complete and every citation names a known source", async () => {
  const { OUTCOMES, TOWN_GROUPS, STARTING_POINTS, DECISION_POINTS, OTHER_IDEAS } = await import("../data/longterm.js");
  const { SOURCES } = await import("../data/sources.js");
  assert.equal(OUTCOMES.length, 5);
  assert.deepEqual(OUTCOMES.map((o) => o.n), [1, 2, 3, 4, 5]);
  for (const o of OUTCOMES) {
    assert.ok(["two", "one", "none"].includes(o.plan), `${o.id}: plan`);
    for (const t of TOWN_GROUPS) assert.ok(o.towns[t.id], `${o.id}: no text for ${t.id}`);
    for (const k of ["years", "end", "for", "against", "risks", "refs"]) assert.ok(o[k].length, `${o.id}: empty ${k}`);
  }
  const refs = [...OUTCOMES, ...STARTING_POINTS, ...DECISION_POINTS, ...OTHER_IDEAS].flatMap((x) => x.refs);
  for (const r of refs) assert.ok(SOURCES[r.id], `unknown source ${r.id}`);
});
