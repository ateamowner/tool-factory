import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";
import { EXAMPLES } from "../data/examples.ts";
import { computeFourOhOneK, deferralLimit2027, formatFourOhOneKUsd as usd, type FourOhOneKInput } from "./401k.ts";
import { keywordAlreadyPublished, TOOLS } from "./tools.ts";

const base: FourOhOneKInput = {
  currentAge: 30, retirementAge: 33, currentBalance: 10000, annualSalary: 60000,
  contributionMode: "percent", contribution: 10, matchPercent: 50, matchCapPercent: 6,
  returnPercent: 4, raisePercent: 0,
};

function run(input: FourOhOneKInput) {
  const result = computeFourOhOneK(input);
  assert.ok(result.valid);
  return result;
}

describe("401k calculator", () => {
  // Expected values computed independently with Python Decimal.
  const cases: [FourOhOneKInput, string, string[]][] = [
    [base, "$36,571.06 projected · $18,000.00 employee · $5,400.00 employer · $3,171.06 growth", ["$18,512.00", "$27,364.48", "$36,571.06"]],
    [{ ...base, currentAge: 45, retirementAge: 48, currentBalance: 50000, annualSalary: 80000, contribution: 5, matchPercent: 100, matchCapPercent: 4, returnPercent: 6, raisePercent: 3 },
      "$84,555.52 projected · $12,363.60 employee · $9,890.88 employer · $12,301.04 growth", ["$60,632.00", "$72,130.88", "$84,555.52"]],
    [{ ...base, currentAge: 59, retirementAge: 61, currentBalance: 200000, annualSalary: 200000, contributionMode: "dollars", contribution: 40000 },
      "$304,564.00 projected · $71,250.00 employee · $12,000.00 employer · $21,314.00 growth", ["$249,600.00", "$304,564.00"]],
  ];

  it("matches the three worked examples", () => {
    assert.equal(EXAMPLES["401k-calculator"].length, 3);
    cases.forEach(([input, expected, rows], i) => {
      const r = run(input);
      assert.equal(`${usd(r.projectedBalance)} projected · ${usd(r.totalEmployee)} employee · ${usd(r.totalEmployer)} employer · ${usd(r.totalGrowth)} growth`, expected);
      assert.equal(EXAMPLES["401k-calculator"][i].result, expected);
      assert.deepEqual(r.years.map((y) => usd(y.endingBalance)), rows);
      for (const row of rows) assert.ok(EXAMPLES["401k-calculator"][i].note?.includes(row));
    });
  });

  it("applies 2027 IRS limits by age", () => {
    assert.deepEqual([49, 50, 59, 60, 63, 64].map(deferralLimit2027), [25500, 34000, 34000, 37250, 37250, 34000]);
    assert.equal(run(cases[2][0]).cappedYears, 2);
  });

  it("matches only what was contributed", () => {
    assert.equal(run({ ...base, contribution: 4 }).years[0].employer, 1200);
    assert.equal(run({ ...base, matchPercent: 0 }).totalEmployer, 0);
  });

  it("rejects invalid inputs", () => {
    const bad: Partial<FourOhOneKInput>[] = [
      { currentAge: 30.5 }, { retirementAge: 30 }, { currentAge: 20, retirementAge: 90 },
      { currentBalance: -1 }, { annualSalary: 0 }, { contribution: 101 },
      { contributionMode: "dollars", contribution: 70000 }, { matchPercent: 201 },
      { matchCapPercent: -1 }, { returnPercent: Number.NaN }, { raisePercent: 51 },
    ];
    for (const patch of bad) assert.equal(computeFourOhOneK({ ...base, ...patch }).valid, false);
  });

  it("is registered once and links both ways with 403b", () => {
    const tool = TOOLS.find((item) => item.href === "/finance/401k-calculator");
    assert.equal(tool?.category, "finance");
    assert.equal(TOOLS.filter((item) => item.slug === "401k-calculator").length, 1);
    assert.equal(keywordAlreadyPublished("401k calculator"), true);
    const page = readFileSync("src/app/finance/401k-calculator/page.tsx", "utf8");
    const other = readFileSync("src/app/finance/403b-calculator/page.tsx", "utf8");
    assert.ok(page.includes('href="/finance/403b-calculator"'));
    assert.ok(other.includes('href="/finance/401k-calculator"'));
    assert.ok((page.match(/question:/g) ?? []).length >= 8);
    assert.ok(!page.includes("\u2014"));
  });
});
