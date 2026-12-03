import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { computeEmergencyFund } from "./emergency-fund.ts";
import {
  EMERGENCY_FUND_SOURCES,
  emergencyFundFaqs,
  householdExampleResults,
} from "./emergency-fund-content.ts";
import { faqPageJsonLd } from "./faq-schema.ts";
import { formatUsd } from "./future-value.ts";

describe("household examples", () => {
  const [one, two, four] = householdExampleResults();

  it("household of 1", () => {
    assert.equal(one.monthlyExpenses, 2200);
    assert.equal(one.result.targetFund, 13200);
    assert.equal(one.result.gap, 10200);
    assert.equal(one.result.monthsToFundExact, 34);
    assert.equal(one.result.monthsToFund, 34);
    assert.equal(one.result.threeMonthTarget, 6600);
    assert.equal(one.result.threeMonthGap, 3600);
  });

  it("household of 2", () => {
    assert.equal(two.monthlyExpenses, 3320);
    assert.equal(two.result.targetFund, 19920);
    assert.equal(two.result.gap, 11920);
    assert.equal(two.result.monthsToFundExact, 29.8);
    assert.equal(two.result.monthsToFund, 30);
    assert.equal(two.result.threeMonthTarget, 9960);
    assert.equal(two.result.threeMonthGap, 1960);
  });

  it("household of 4", () => {
    assert.equal(four.monthlyExpenses, 4900);
    assert.equal(four.result.targetFund, 29400);
    assert.equal(four.result.gap, 17400);
    assert.equal(four.result.monthsToFundExact, 34.8);
    assert.equal(four.result.monthsToFund, 35);
    assert.equal(four.result.threeMonthTarget, 14700);
    assert.equal(four.result.threeMonthGap, 2700);
  });

  it("line items add up to the monthly total", () => {
    assert.ok(one.lines.housing + one.lines.food + one.lines.utilities + one.lines.insurance + one.lines.transport + one.lines.debt === 2200);
  });

  it("matches a direct calculator call", () => {
    const direct = computeEmergencyFund({ monthlyExpenses: 4900, targetMonths: 6, currentSavings: 12000, monthlyContribution: 500 });
    assert.deepEqual(direct, four.result);
  });
});

describe("sources", () => {
  it("cites real https URLs from reputable publishers with a three to six months quote", () => {
    assert.equal(EMERGENCY_FUND_SOURCES.length, 2);
    for (const source of EMERGENCY_FUND_SOURCES) {
      assert.ok(source.url.startsWith("https://"));
      assert.ok(/three to six months/.test(source.quote));
    }
    assert.deepEqual(
      EMERGENCY_FUND_SOURCES.map((s) => new URL(s.url).hostname),
      ["www.finra.org", "www.fdic.gov"],
    );
  });

  it("FAQ cites the same sources it relies on", () => {
    const text = emergencyFundFaqs.map((f) => f.answer).join("\n");
    assert.ok(text.includes("finra.org/investors/investing/investing-basics/financial-foundations"));
    assert.ok(text.includes("fdic.gov/consumer-resource-center/2025-02/preparing-tax-season"));
  });
});

describe("emergency fund FAQ", () => {
  it("is unique and in sync with FAQPage JSON-LD", () => {
    assert.equal(new Set(emergencyFundFaqs.map((f) => f.question)).size, emergencyFundFaqs.length);
    assert.equal(new Set(emergencyFundFaqs.map((f) => f.answer)).size, emergencyFundFaqs.length);
    const ld = faqPageJsonLd(emergencyFundFaqs);
    assert.deepEqual(
      ld.mainEntity.map((q) => [q.name, q.acceptedAnswer.text]),
      emergencyFundFaqs.map((f) => [f.question, f.answer]),
    );
  });

  it("makes no unsourced 'usual' or 'most common' claims", () => {
    const text = emergencyFundFaqs.map((f) => f.answer).join("\n").toLowerCase();
    for (const phrase of ["most common", "usual recommendation", "typical household", "average household", "national average"]) {
      assert.equal(text.includes(phrase), false, phrase);
    }
  });

  it("numbers quoted in the FAQ match the calculator", () => {
    const text = emergencyFundFaqs.map((f) => f.answer).join("\n");
    const [one, two, four] = householdExampleResults();
    for (const n of [
      one.monthlyExpenses, two.monthlyExpenses, four.monthlyExpenses,
      one.result.targetFund!, two.result.targetFund!, four.result.targetFund!,
      two.result.gap!, four.result.gap!, one.result.gap!,
      one.result.threeMonthTarget!, one.result.threeMonthGap!,
    ]) {
      assert.ok(text.includes(formatUsd(n).replace(".00", "")), `FAQ missing ${formatUsd(n)}`);
    }
    assert.ok(text.includes("34.8 months, shown as 35"));
    assert.equal(four.result.monthsToFundExact, 34.8);
    assert.equal(four.result.monthsToFund, 35);
  });
});
