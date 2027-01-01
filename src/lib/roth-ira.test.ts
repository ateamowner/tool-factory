import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";
import { EXAMPLES } from "../data/examples.ts";
import {
  computeRothIra,
  iraLimit2027,
  formatRothIraUsd as usd,
  type RothIraInput,
} from "./roth-ira.ts";
import { keywordAlreadyPublished, TOOLS } from "./tools.ts";

const base: RothIraInput = {
  currentBalance: 10000,
  annualContribution: 7500,
  currentAge: 30,
  retirementAge: 33,
  returnPercent: 6,
};

function run(input: RothIraInput) {
  const result = computeRothIra(input);
  assert.ok(result.valid);
  return result;
}

describe("Roth IRA calculator", () => {
  const cases: [RothIraInput, string, string[]][] = [
    [base, "$37,219.78 projected · $22,500.00 contributions · $4,719.78 growth", ["$18,550.00", "$27,613.00", "$37,219.78"]],
    [
      { currentBalance: 25000, annualContribution: 8600, currentAge: 50, retirementAge: 55, returnPercent: 5 },
      "$81,803.49 projected · $43,000.00 contributions · $13,803.49 growth",
      ["$35,280.00", "$46,074.00", "$57,407.70", "$69,308.09", "$81,803.49"],
    ],
    [
      { currentBalance: 0, annualContribution: 7500, currentAge: 25, retirementAge: 28, returnPercent: 7 },
      "$25,799.57 projected · $22,500.00 contributions · $3,299.57 growth",
      ["$8,025.00", "$16,611.75", "$25,799.57"],
    ],
  ];

  it("matches the three worked examples", () => {
    assert.equal(EXAMPLES["roth-ira-calculator"].length, 3);
    cases.forEach(([input, expected, rows], i) => {
      const r = run(input);
      assert.equal(
        `${usd(r.projectedBalance)} projected · ${usd(r.totalContributions)} contributions · ${usd(r.totalGrowth)} growth`,
        expected,
      );
      assert.equal(EXAMPLES["roth-ira-calculator"][i].result, expected);
      assert.deepEqual(r.years.map((y) => usd(y.endingBalance)), rows);
      for (const row of rows) assert.ok(EXAMPLES["roth-ira-calculator"][i].note?.includes(row));
    });
  });

  it("flags contributions above the 2027 IRS IRA limit without reducing them", () => {
    assert.deepEqual([49, 50, 65].map(iraLimit2027), [7500, 8600, 8600]);
    const over = run({ ...base, annualContribution: 8000, currentAge: 48, retirementAge: 51 });
    assert.equal(over.aboveLimitYears, 2);
    assert.equal(over.years[0].contribution, 8000);
    assert.equal(over.years[2].aboveLimit, false);
    assert.equal(run(base).aboveLimitYears, 0);
  });

  it("rejects invalid inputs", () => {
    const bad: Partial<RothIraInput>[] = [
      { currentBalance: -1 },
      { annualContribution: -1 },
      { currentAge: 30.5 },
      { retirementAge: 30 },
      { currentAge: 20, retirementAge: 95 },
      { returnPercent: Number.NaN },
      { returnPercent: 51 },
      { currentAge: 15 },
    ];
    for (const patch of bad) assert.equal(computeRothIra({ ...base, ...patch }).valid, false);
  });

  it("is registered once and links both ways with 403b and future value", () => {
    const tool = TOOLS.find((item) => item.href === "/finance/roth-ira-calculator");
    assert.equal(tool?.category, "finance");
    assert.equal(tool?.keyword, "roth ira calculator");
    assert.equal(TOOLS.filter((item) => item.slug === "roth-ira-calculator").length, 1);
    assert.equal(keywordAlreadyPublished("roth ira calculator"), true);
    const page = readFileSync("src/app/finance/roth-ira-calculator/page.tsx", "utf8");
    const b403 = readFileSync("src/app/finance/403b-calculator/page.tsx", "utf8");
    const fv = readFileSync("src/app/finance/future-value-calculator/page.tsx", "utf8");
    assert.ok(page.includes('href="/finance/403b-calculator"'));
    assert.ok(page.includes('href="/finance/future-value-calculator"'));
    assert.ok(b403.includes('href="/finance/roth-ira-calculator"'));
    assert.ok(fv.includes('href="/finance/roth-ira-calculator"'));
    assert.ok(!page.includes('href="/finance/401k-calculator"'));
    assert.ok((page.match(/question:/g) ?? []).length >= 8);
    assert.ok(page.includes("FAQ") || page.includes("faqs"));
    assert.ok(page.includes('canonical: href'));
    assert.ok(!page.includes("\u2014"));
    assert.ok(page.includes("Tax-free withdrawals depend on IRS qualification rules"));
  });
});
