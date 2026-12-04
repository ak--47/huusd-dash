// What a plan saves against what next year's budget must cut, and what that means per pupil.
//
// The district's figures as of December 2 (data/budget.js): the December 1 budgets and savings, measured against the
// newer state numbers. Spending per pupil is the budget divided by 2,610.11 weighted pupils, so each $2,610.11 saved
// lowers it by $1. With nothing closed (level service), spending is $475.93 per pupil over the $16,746 threshold,
// counting the debt exclusion ($193 per pupil, December 1 slide 9): $475.93 x 2,610.11 = $1,242,230, the "$1.2 million"
// penalty the finance director gave. Saving that much brings spending to the threshold, so it is the cut needed.
// Without the debt exclusion it is $193 x 2,610.11 = $503,751 more. Check: two closures save $3,694,236, which by this
// rule is $746.42 per pupil under without the exclusion; the finance director said $746.39.

import { BUDGET, MODULAR, ONE_CLOSURE, PATH_A_CUTS, PATH_B_SAVINGS } from "../../data/budget.js";
import { closedSchools } from "./plans.js";
import { FACILITIES, SCHOOLS } from "../../data/schools.js";

export const PUPILS = BUDGET.pupils;
export const EXCLUSION_PER_PUPIL = BUDGET.exclusionPerPupil;
const LEVEL_SERVICE = BUDGET.scenarios.find((s) => s.id === "level-service");
// basis "exclusion" (the default): payments on bonds voters approved before July 1, 2026 are left out of the FY28
// test, as state law provides (16 V.S.A. 4001(6)(B)) and as the district's no-closure figure counts them.
export const TARGET = LEVEL_SERVICE.penalty; // $1,242,230
// basis "strict": the same test with those payments counted.
export const TARGET_STRICT = Math.round(TARGET + EXCLUSION_PER_PUPIL * PUPILS); // $1,745,981
export const targetFor = ({ basis = "exclusion" } = {}) => (basis === "strict" ? TARGET_STRICT : TARGET);
// Old links: x=1 meant the exclusion (now the default); x=0 asks for the strict reading.
export const basisFromParam = (v) => (v === "0" ? "strict" : "exclusion");
export const basisParam = (basis) => (basis === "strict" ? 0 : null);

// Savings from closing valley schools. The district costed one closure with grades 5-6 kept in the valley
// ($988,158, 8 positions) and two closures with grades 5-6 at Crossett Brook ($1,754,875, 13 positions). Other
// shapes use the nearest of those, marked as our estimate. Two closures that keep grades 5-6 in the valley need more
// valley teachers than the district's figure assumes, so that figure is an upper limit for them.
export function valleySavings(closedCount, valleyTop = 4) {
  if (closedCount === 0) return { amount: 0, fte: 0, kind: "none" };
  if (closedCount === 1) return { amount: ONE_CLOSURE.valley.amount, fte: ONE_CLOSURE.valley.fte, kind: valleyTop === 6 ? "district" : "estimate", src: ONE_CLOSURE.src };
  if (closedCount === 2)
    return { amount: PATH_B_SAVINGS.valley.amount, fte: PATH_B_SAVINGS.valley.fte, kind: valleyTop === 4 ? "district" : "estimate", upperBound: valleyTop > 4, src: PATH_B_SAVINGS.valley.src };
  return { amount: Math.round((PATH_B_SAVINGS.valley.amount / 2) * closedCount), fte: (PATH_B_SAVINGS.valley.fte / 2) * closedCount, kind: "estimate", src: PATH_B_SAVINGS.valley.src };
}

// Savings from merging the middle schools. With valley 5th and 6th graders at Crossett Brook the district's figure is
// $1,939,361 (18 positions); with them kept in the valley, $1,225,282 (13). Grade 6 alone at Crossett Brook (valley
// schools through grade 5) lies between the two: the larger figure, as an upper limit. Emptying Crossett Brook
// (its 5th and 6th graders to Brookside) has no district figure: the smaller one, as our estimate.
export function middleSavings(plan) {
  if (plan.valleyTop === 4) return { amount: PATH_B_SAVINGS.middle.amount, fte: PATH_B_SAVINGS.middle.fte, kind: "district", src: PATH_B_SAVINGS.middle.src };
  if (plan.valleyTop === 5) return { amount: PATH_B_SAVINGS.middle.amount, fte: PATH_B_SAVINGS.middle.fte, kind: "estimate", upperBound: true, src: PATH_B_SAVINGS.middle.src };
  return { amount: ONE_CLOSURE.middle.amount, fte: ONE_CLOSURE.middle.fte, kind: plan.bpsTop === 6 ? "estimate" : "district", src: ONE_CLOSURE.src };
}

// The two shapes the district projected into FY29 on December 1.
export function fy29Shape(plan) {
  if (!plan.msMerge || plan.prekCenter || plan.center56 || plan.bpsTop === 6 || plan.cuts.length) return null;
  const closed = closedSchools(plan).length;
  if (closed === 1 && plan.valleyTop === 6) return { id: "one", ...BUDGET.fy29.oneClosure };
  if (closed === 2 && plan.valleyTop === 4) return { id: "two", ...BUDGET.fy29.twoClosures };
  return null;
}

// Spending per pupil with the bond payments counted (the strict reading); the exclusion takes $193 off.
export function perPupil(savings) {
  return BUDGET.threshold + (TARGET_STRICT - savings) / PUPILS;
}

export function budget(plan, { basis = "exclusion" } = {}) {
  if (basis !== "strict") basis = "exclusion";
  const adj = basis === "exclusion" ? EXCLUSION_PER_PUPIL : 0;
  const target = targetFor({ basis });
  const items = [];
  const closed = closedSchools(plan);
  if (plan.msMerge) {
    const m = middleSavings(plan);
    items.push({ id: "middle", label: "Merge the middle schools", amount: m.amount, fte: m.fte, kind: m.kind, upperBound: Boolean(m.upperBound), src: m.src });
  }
  const valley = valleySavings(closed.length, plan.valleyTop);
  if (closed.length) {
    items.push({
      id: "valley",
      label: `Close ${closed.length} valley elementary school${closed.length === 1 ? "" : "s"}`,
      amount: valley.amount,
      fte: valley.fte,
      kind: valley.kind,
      upperBound: Boolean(valley.upperBound),
      src: valley.src,
    });
  }
  // true: the district says this plan saves less than the figures used here
  const upperBound = items.some((i) => i.upperBound);
  // Keeping a closed school's building open as a Pre-K center gives back part of the closure savings: at least
  // the building's annual operating costs on the district's facility slide (which leave out custodial staff).
  if (plan.prekCenter) {
    const id = plan.prekCenter.school;
    items.push({ id: "prekCenter", label: `Keep ${SCHOOLS[id].short} open as a Pre-K center`, amount: -FACILITIES[id].operatingCost, fte: null, kind: "estimate" });
  }
  // A grades 5-6 center keeps a closed school's building in use, so its operating costs are given back. The
  // staffing is the same as Path B's (Pre-K to 4 in two valley schools, every 5th and 6th grader in one building),
  // but Crossett Brook's building, not a valley one, holds no classes, and the district has published no operating
  // cost for it, so nothing is counted for emptying it.
  if (plan.center56) {
    const id = plan.center56;
    items.push({ id: "center56", label: `Keep ${SCHOOLS[id].short} open as the grades 5-6 center`, amount: -FACILITIES[id].operatingCost, fte: null, kind: "estimate" });
  }
  for (const id of plan.cuts) {
    const c = PATH_A_CUTS.items.find((x) => x.id === id);
    items.push({ id: `cut:${id}`, label: c.name, amount: c.amount, fte: null, kind: "district" });
  }
  const savings = items.reduce((a, b) => a + b.amount, 0);
  const pp = perPupil(savings) - adj;
  const over = pp - BUDGET.threshold;
  // one-time costs only for buildings that stay open
  const units = Object.entries(plan.portables)
    .filter(([id]) => id === "BPS" || plan.open.includes(id))
    .reduce((a, [, n]) => a + n, 0);
  return {
    items,
    savings,
    basis,
    target,
    gap: target - savings, // positive = still short
    perPupil: pp,
    vsThreshold: over, // positive = over the threshold
    penalty: over > 0 ? over * PUPILS : 0,
    fte: items.reduce((a, b) => a + (b.fte ?? 0), 0),
    hasEstimate: items.some((i) => i.kind === "estimate"),
    upperBound,
    fy29: fy29Shape(plan),
    oneTime: {
      portables: units ? { units, low: (MODULAR.low / MODULAR.units) * units, high: (MODULAR.high / MODULAR.units) * units } : null,
      septic: plan.septicWES && plan.open.includes("WES") ? { known: false } : null,
    },
  };
}
