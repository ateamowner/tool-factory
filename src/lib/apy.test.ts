import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { EXAMPLES } from "../data/examples.ts";
import { computeApy, formatPercent, formatUsd } from "./apy.ts";
import { keywordAlreadyPublished, TOOLS } from "./tools.ts";

describe("apy calculator", () => {
  it("matches the three worked examples", () => {
    const cases = [
      { apr: 5, compounding: "monthly" as const, principal: 10000, apy: "5.116%", interest: "$511.62", end: "$10,511.62" },
      { apr: 6, compounding: "daily" as const, principal: 5000, apy: "6.183%", interest: "$309.16", end: "$5,309.16" },
      { apr: 4, compounding: "quarterly" as const, principal: 2000, apy: "4.060%", interest: "$81.21", end: "$2,081.21" },
    ];
    cases.forEach((c, i) => {
      const result = computeApy({ aprPercent: c.apr, compounding: c.compounding, principal: c.principal });
      assert.equal(result.valid, true);
      assert.equal(formatPercent(result.apyPercent as number), c.apy);
      assert.equal(formatUsd(result.interestEarned as number), c.interest);
      assert.equal(formatUsd(result.endingBalance as number), c.end);
      assert.ok(EXAMPLES["apy-calculator"][i].result.includes(c.apy));
      assert.ok(EXAMPLES["apy-calculator"][i].result.includes(c.interest));
    });
    assert.equal(EXAMPLES["apy-calculator"].length, 3);
  });

  it("keeps APY equal to APR when compounding is annual", () => {
    const result = computeApy({ aprPercent: 5, compounding: "annual", principal: 10000 });
    assert.equal(result.valid, true);
    assert.equal(result.apyPercent, 5);
    assert.equal(formatUsd(result.interestEarned as number), "$500.00");
  });

  it("uses continuous compounding as e^r - 1", () => {
    const result = computeApy({ aprPercent: 5, compounding: "continuous", principal: null });
    assert.equal(result.valid, true);
    assert.ok(Math.abs((result.apyPercent as number) - (Math.exp(0.05) - 1) * 100) < 1e-10);
    assert.equal(result.interestEarned, null);
  });

  it("rejects rates outside 0% to 100% and a negative balance", () => {
    assert.equal(computeApy({ aprPercent: -1, compounding: "monthly", principal: null }).valid, false);
    assert.equal(computeApy({ aprPercent: 101, compounding: "monthly", principal: null }).valid, false);
    assert.equal(computeApy({ aprPercent: Number.NaN, compounding: "monthly", principal: null }).valid, false);
    assert.equal(computeApy({ aprPercent: 5, compounding: "monthly", principal: -10 }).valid, false);
  });

  it("is registered once, in finance", () => {
    const tool = TOOLS.find((item) => item.href === "/finance/apy-calculator");
    assert.equal(tool?.keyword, "apy calculator");
    assert.equal(tool?.category, "finance");
    assert.equal(TOOLS.filter((item) => item.slug === "apy-calculator").length, 1);
    assert.equal(keywordAlreadyPublished("apy calculator"), true);
  });
});
