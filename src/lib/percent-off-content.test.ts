import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { faqPageJsonLd } from "./faq-schema.ts";
import { computePercentOff, computeStackedDiscount, formatPercent, formatUsd } from "./percent-off.ts";
import {
  percentOffFaqs,
  percentOffReverseResult,
  percentOffSingleResults,
  percentOffStackedResults,
} from "./percent-off-content.ts";

describe("computeStackedDiscount", () => {
  it("20% then 10% on $100 is $72 and 28% off, not 30%", () => {
    const r = computeStackedDiscount({ originalPrice: 100, percents: [20, 10] });
    assert.ok(r.valid);
    assert.equal(r.finalPrice, 72);
    assert.equal(r.totalDiscount, 28);
    assert.equal(r.effectivePercentOff, 28);
    assert.equal(r.naiveSumPercent, 30);
    assert.deepEqual(
      r.steps.map((s) => [s.priceBefore, s.discountAmount, s.priceAfter]),
      [
        [100, 20, 80],
        [80, 8, 72],
      ],
    );
  });

  it("order does not change the final price", () => {
    const a = computeStackedDiscount({ originalPrice: 100, percents: [20, 10] });
    const b = computeStackedDiscount({ originalPrice: 100, percents: [10, 20] });
    assert.ok(Math.abs(a.finalPrice! - b.finalPrice!) < 1e-9);
    assert.equal(b.steps[0].discountAmount, 10);
  });

  it("a single stacked percent matches computePercentOff", () => {
    const stacked = computeStackedDiscount({ originalPrice: 80, percents: [25] });
    const single = computePercentOff({ mode: "price_percent", originalPrice: 80, percentOff: 25, finalPrice: 0, discountAmount: 0 });
    assert.equal(stacked.finalPrice, single.finalPrice);
    assert.equal(stacked.totalDiscount, single.discountAmount);
  });

  it("100% off zeroes the price", () => {
    const r = computeStackedDiscount({ originalPrice: 50, percents: [100, 10] });
    assert.equal(r.finalPrice, 0);
    assert.equal(r.effectivePercentOff, 100);
  });

  it("rejects bad input", () => {
    assert.equal(computeStackedDiscount({ originalPrice: 0, percents: [10] }).status, "price_required");
    assert.equal(computeStackedDiscount({ originalPrice: Number.NaN, percents: [10] }).status, "invalid");
    assert.equal(computeStackedDiscount({ originalPrice: 100, percents: [] }).status, "invalid");
    assert.equal(computeStackedDiscount({ originalPrice: 100, percents: [10, 10, 10, 10] }).status, "invalid");
    assert.equal(computeStackedDiscount({ originalPrice: 100, percents: [-5] }).status, "invalid");
    assert.equal(computeStackedDiscount({ originalPrice: 100, percents: [101] }).status, "discount_over_price");
    assert.equal(computeStackedDiscount({ originalPrice: 100, percents: [10, Number.NaN] }).status, "invalid");
  });
});

describe("percent off worked examples", () => {
  it("stacked examples match the numbers printed on the page", () => {
    const [a, b, c] = percentOffStackedResults();
    assert.equal(formatUsd(a.result.finalPrice!), "$72.00");
    assert.equal(formatPercent(a.result.effectivePercentOff!), "28%");
    assert.equal(formatUsd(b.result.steps[0].priceAfter), "$175.00");
    assert.equal(formatUsd(b.result.finalPrice!), "$148.75");
    assert.equal(formatUsd(b.result.totalDiscount!), "$101.25");
    assert.equal(formatPercent(b.result.effectivePercentOff!), "40.50%");
    assert.equal(formatPercent(b.result.naiveSumPercent!), "45%");
    assert.deepEqual(c.result.steps.map((s) => formatUsd(s.priceAfter)), ["$160.00", "$144.00", "$136.80"]);
    assert.equal(formatPercent(c.result.effectivePercentOff!), "31.60%");
    assert.equal(formatPercent(c.result.naiveSumPercent!), "35%");
  });

  it("single examples match computePercentOff", () => {
    const [jacket, round] = percentOffSingleResults();
    assert.equal(formatUsd(jacket.result.discountAmount!), "$31.50");
    assert.equal(formatUsd(jacket.result.finalPrice!), "$58.49");
    assert.ok(Math.abs(jacket.result.discountAmount! - 31.4965) < 1e-9);
    assert.equal(formatUsd(round.result.discountAmount!), "$20.00");
    assert.equal(formatUsd(round.result.finalPrice!), "$60.00");
  });

  it("reverse example is 25% off ($30)", () => {
    const r = percentOffReverseResult();
    assert.equal(r.percentOff, 25);
    assert.equal(r.discountAmount, 30);
  });
});

describe("percent off FAQ", () => {
  it("is unique and in sync with FAQPage JSON-LD", () => {
    assert.equal(new Set(percentOffFaqs.map((f) => f.question)).size, percentOffFaqs.length);
    assert.equal(new Set(percentOffFaqs.map((f) => f.answer)).size, percentOffFaqs.length);
    const ld = faqPageJsonLd(percentOffFaqs);
    assert.deepEqual(
      ld.mainEntity.map((q) => [q.name, q.acceptedAnswer.text]),
      percentOffFaqs.map((f) => [f.question, f.answer]),
    );
  });

  it("numbers quoted in the FAQ match the calculator", () => {
    const text = percentOffFaqs.map((f) => f.answer).join("\n");
    const s = computeStackedDiscount({ originalPrice: 100, percents: [20, 10] });
    assert.equal(formatUsd(s.steps[0].priceAfter), "$80.00");
    assert.equal(formatUsd(s.steps[1].discountAmount), "$8.00");
    assert.equal(formatUsd(s.finalPrice!), "$72.00");
    const flat = computePercentOff({ mode: "price_percent", originalPrice: 100, percentOff: 30, finalPrice: 0, discountAmount: 0 });
    assert.equal(formatUsd(flat.finalPrice!), "$70.00");
    for (const needle of ["$80.00", "$8.00", "$72.00", "$70.00", "28%", "$31.50", "$58.49", "31.4965", "25%", "$136.80"]) {
      assert.ok(text.includes(needle), `FAQ missing ${needle}`);
    }
    const rev = percentOffReverseResult();
    assert.equal(rev.percentOff, 25);
    const three = computeStackedDiscount({ originalPrice: 200, percents: [20, 10, 5] });
    assert.equal(formatUsd(three.finalPrice!), "$136.80");
  });
});
