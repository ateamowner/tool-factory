import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { EXAMPLES } from "../data/examples.ts";
import { computeNpv, formatUsd, parseCashFlowSeries } from "./npv.ts";
import { keywordAlreadyPublished, TOOLS } from "./tools.ts";

function money(n: number | null): string {
  assert.notEqual(n, null);
  return formatUsd(n as number);
}

describe("npv calculator", () => {
  it("matches the three worked examples", () => {
    const cases = [
      { rate: 10, flows: [-10000, 3000, 4000, 5000], npv: "-$210.37", future: "$9,789.63" },
      { rate: 8, flows: [-5000, 2000, 2000, 2000, 2000], npv: "$1,624.25", future: "$6,624.25" },
      { rate: 12, flows: [-20000, 8000, 8000, -2000, 9000], npv: "-$2,183.49", future: "$17,816.51" },
    ];
    cases.forEach((c, i) => {
      const result = computeNpv(c.rate, c.flows);
      assert.equal(result.valid, true);
      assert.equal(money(result.npv), c.npv);
      assert.equal(money(result.futurePresentValue), c.future);
      assert.equal(result.periods[0]?.discountFactor, 1);
      assert.equal(result.periods[0]?.presentValue, c.flows[0]);
      assert.ok(EXAMPLES["npv-calculator"][i].result.includes(c.npv));
      assert.ok(EXAMPLES["npv-calculator"][i].result.includes(c.future));
    });
  });

  it("leaves period 0 undiscounted at a 0% rate", () => {
    const result = computeNpv(0, [-100, 40, 60]);
    assert.equal(result.valid, true);
    assert.equal(result.npv, 0);
    assert.deepEqual(
      result.periods.map((row) => row.presentValue),
      [-100, 40, 60],
    );
  });

  it("parses lines, commas, currency signs, and negatives", () => {
    const parsed = parseCashFlowSeries("-10,000\n$3,000\n4,000; 5000");
    assert.equal(parsed.ok, true);
    if (parsed.ok) assert.deepEqual(parsed.values, [-10000, 3000, 4000, 5000]);
  });

  it("rejects a discount rate of -100% and unreadable cash flows", () => {
    assert.equal(computeNpv(-100, [-1000, 500]).valid, false);
    assert.equal(parseCashFlowSeries("abc").ok, false);
    assert.equal(parseCashFlowSeries("   ").ok, false);
  });

  it("is registered once, in finance", () => {
    const tool = TOOLS.find((item) => item.href === "/finance/npv-calculator");
    assert.equal(tool?.keyword, "npv calculator");
    assert.equal(tool?.category, "finance");
    assert.equal(TOOLS.filter((item) => item.slug === "npv-calculator").length, 1);
    assert.equal(keywordAlreadyPublished("npv calculator"), true);
  });
});
