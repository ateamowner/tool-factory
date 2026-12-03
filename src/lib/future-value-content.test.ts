import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { faqPageJsonLd } from "./faq-schema.ts";
import { computeFutureValue, formatUsd, type FutureValueInput } from "./future-value.ts";
import { fvFaqs, fvWorkedExampleResults } from "./future-value-content.ts";

const base: FutureValueInput = {
  presentValue: 10000,
  contribution: 200,
  contributionFrequency: "monthly",
  contributionTiming: "end",
  ratePercent: 7,
  compounding: "monthly",
  years: 10,
};

function usd(overrides: Partial<FutureValueInput>): string {
  const r = computeFutureValue({ ...base, ...overrides });
  assert.ok(r.valid);
  return formatUsd(r.futureValue!);
}

describe("future value worked examples", () => {
  const examples = fvWorkedExampleResults();
  const get = (id: string) => examples.find((e) => e.id === id)!;

  it("lump sum example matches PV × 1.06^10 and the year-by-year table", () => {
    const e = get("lump-sum");
    assert.equal(formatUsd(e.result.futureValue!), "$17,908.48");
    assert.equal(formatUsd(e.result.totalContributions!), "$10,000.00");
    assert.equal(formatUsd(e.result.interestEarned!), "$7,908.48");
    assert.ok(Math.abs(e.result.futureValue! - 10000 * Math.pow(1.06, 10)) < 1e-6);
    const rows = e.result.schedule;
    assert.equal(rows.length, 10);
    assert.equal(formatUsd(rows[0].interest), "$600.00");
    assert.equal(formatUsd(rows[0].endingBalance), "$10,600.00");
    assert.equal(formatUsd(rows[1].endingBalance), "$11,236.00");
    assert.equal(formatUsd(rows[2].endingBalance), "$11,910.16");
    assert.equal(formatUsd(rows[9].beginningBalance), "$16,894.79");
    assert.equal(formatUsd(rows[9].interest), "$1,013.69");
    assert.equal(formatUsd(rows[9].endingBalance), "$17,908.48");
    for (let i = 1; i < rows.length; i += 1) {
      assert.ok(Math.abs(rows[i].beginningBalance - rows[i - 1].endingBalance) < 1e-6);
    }
  });

  it("start plus monthly example", () => {
    const e = get("start-plus-monthly");
    assert.equal(formatUsd(e.result.futureValue!), "$54,713.58");
    assert.equal(formatUsd(e.result.totalContributions!), "$34,000.00");
    assert.equal(formatUsd(e.result.interestEarned!), "$20,713.58");
    const rows = e.result.schedule;
    assert.equal(rows.length, 10);
    assert.equal(formatUsd(rows[9].endingBalance), "$54,713.58");
    const depositSum = rows.reduce((sum, r) => sum + r.contributions, 0);
    assert.equal(depositSum, 24000);
    const interestSum = rows.reduce((sum, r) => sum + r.interest, 0);
    assert.ok(Math.abs(interestSum - e.result.interestEarned!) < 1e-6);
    // independent monthly recurrence
    let balance = 10000;
    for (let m = 0; m < 120; m += 1) balance = balance * (1 + 0.07 / 12) + 200;
    assert.ok(Math.abs(balance - e.result.futureValue!) < 1e-6);
  });

  it("saver from zero example", () => {
    const e = get("saver-from-zero");
    assert.equal(formatUsd(e.result.futureValue!), "$138,612.27");
    assert.equal(formatUsd(e.result.totalContributions!), "$72,000.00");
    assert.equal(formatUsd(e.result.interestEarned!), "$66,612.27");
    let balance = 0;
    for (let m = 0; m < 240; m += 1) balance = balance * (1 + 0.06 / 12) + 300;
    assert.ok(Math.abs(balance - e.result.futureValue!) < 1e-6);
  });
});

describe("future value FAQ", () => {
  it("is unique and in sync with FAQPage JSON-LD", () => {
    assert.equal(new Set(fvFaqs.map((f) => f.question)).size, fvFaqs.length);
    assert.equal(new Set(fvFaqs.map((f) => f.answer)).size, fvFaqs.length);
    const ld = faqPageJsonLd(fvFaqs);
    assert.deepEqual(
      ld.mainEntity.map((q) => [q.name, q.acceptedAnswer.text]),
      fvFaqs.map((f) => [f.question, f.answer]),
    );
  });

  it("numbers quoted in the FAQ match the calculator", () => {
    const text = fvFaqs.map((f) => f.answer).join("\n");
    const quoted: [string, string][] = [
      ["$17,908.48", usd({ contribution: 0, ratePercent: 6, compounding: "annual" })],
      ["$10,500.00", usd({ presentValue: 10000, contribution: 0, ratePercent: 5, compounding: "annual", years: 1 })],
      ["$10,511.62", usd({ contribution: 0, ratePercent: 5, compounding: "monthly", years: 1 })],
      ["$10,512.67", usd({ contribution: 0, ratePercent: 5, compounding: "daily", years: 1 })],
      ["$54,713.58", usd({})],
      ["$20,096.61", usd({ contribution: 0 })],
      ["$54,915.51", usd({ contributionTiming: "beginning" })],
      ["$50,969.84", usd({ ratePercent: 6 })],
      ["$58,785.61", usd({ ratePercent: 8 })],
    ];
    for (const [needle, actual] of quoted) {
      assert.equal(actual, needle);
      assert.ok(text.includes(needle), `FAQ text missing ${needle}`);
    }
    const end = computeFutureValue(base).futureValue!;
    const beg = computeFutureValue({ ...base, contributionTiming: "beginning" }).futureValue!;
    assert.equal(formatUsd(beg - end), "$201.93");
    assert.ok(text.includes("$201.93"));
    assert.ok(text.includes("$20,713.58") && text.includes("$34,000"));
    assert.ok(text.includes("$1,013.69") && text.includes("$16,894.79"));
  });
});
