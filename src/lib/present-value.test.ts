import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { faqPageJsonLd } from "./faq-schema.ts";
import {
  annuityPresentValue,
  computePresentValue,
  lumpSumPresentValue,
  type PresentValueInput,
} from "./present-value.ts";
import { futureValueAt } from "./future-value.ts";

const cents = (v: number | null) => (v === null ? null : Math.round(v * 100) / 100);

function run(overrides: Partial<PresentValueInput> = {}) {
  return computePresentValue({
    futureAmount: 10_000,
    ratePercent: 5,
    years: 10,
    compounding: "annual",
    payment: 0,
    paymentFrequency: "monthly",
    paymentTiming: "end",
    ...overrides,
  });
}

describe("present value math", () => {
  it("discounts a lump sum annually", () => {
    assert.equal(cents(lumpSumPresentValue(10_000, 0.05, 1, 10)), 6139.13);
    assert.equal(cents(run().presentValue), 6139.13);
  });
  it("discounts monthly compounding", () => {
    assert.equal(cents(run({ compounding: "monthly" }).presentValue), 6071.61);
  });
  it("is the inverse of future value", () => {
    const pv = run({ futureAmount: 25_000, ratePercent: 7, years: 12, compounding: "monthly" })
      .presentValue as number;
    assert.equal(cents(futureValueAt(pv, 0, 0.07, 12, 12, 12, "end")), 25_000);
  });
  it("0% rate returns the undiscounted total", () => {
    const r = run({ ratePercent: 0, payment: 100, paymentFrequency: "annual" });
    assert.equal(cents(r.presentValue), 11_000);
  });
  it("values an annuity and annuity due", () => {
    assert.equal(cents(annuityPresentValue(100, 0.01, 12, "end")), 1125.51);
    assert.equal(cents(annuityPresentValue(100, 0.01, 12, "beginning")), 1136.76);
  });
  it("adds payments to the lump sum", () => {
    const r = run({ futureAmount: 0, payment: 100, ratePercent: 12, compounding: "monthly", years: 1 });
    assert.equal(cents(r.presentValue), 1125.51);
    assert.equal(cents(r.paymentsPresentValue), 1125.51);
    assert.equal(r.totalPayments, 1200);
    assert.ok(r.steps.length >= 5);
  });
});

describe("validation", () => {
  it("rejects bad input", () => {
    assert.equal(run({ futureAmount: Number.NaN }).valid, false);
    assert.equal(run({ futureAmount: -1 }).valid, false);
    assert.equal(run({ futureAmount: 0 }).valid, false);
    assert.equal(run({ ratePercent: 101 }).valid, false);
    assert.equal(run({ years: 0 }).valid, false);
    assert.equal(run({ years: 81 }).valid, false);
  });
});

describe("faq schema", () => {
  it("builds FAQPage JSON-LD", () => {
    const ld = faqPageJsonLd([{ question: "Q?", answer: "A." }]) as { "@type": string };
    assert.equal(ld["@type"], "FAQPage");
  });
});
