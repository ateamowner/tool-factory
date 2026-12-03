import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";
import { faqPageJsonLd } from "./faq-schema.ts";
import { computeMortgageRecast } from "./mortgage-recast.ts";
import { formatUsd } from "./future-value.ts";
import {
  RECAST_CLUSTER_LINKS,
  RECAST_HREF,
  recastComparisonRows,
  recastFaqs,
  recastWorkedExampleResults,
} from "./mortgage-recast-content.ts";
import { TOOLS } from "./tools.ts";

function pageSource(href: string): string {
  return readFileSync(new URL(`../app${href}/page.tsx`, import.meta.url), "utf8");
}

describe("recast worked examples", () => {
  const [classic, months] = recastWorkedExampleResults();

  it("classic example numbers", () => {
    const r = classic.result;
    assert.equal(r.remainingMonths, 300);
    assert.equal(formatUsd(r.newBalance!), "$200,000.00");
    assert.equal(formatUsd(r.currentMonthlyPayment!), "$1,610.75");
    assert.equal(formatUsd(r.newMonthlyPayment!), "$1,288.60");
    assert.equal(formatUsd(r.paymentDrop!), "$322.15");
    assert.equal(formatUsd(r.interestSavings!), "$46,645.21");
    // payment falls by the same share as the balance (same rate and term)
    assert.ok(Math.abs(r.paymentDrop! / r.currentMonthlyPayment! - 0.2) < 1e-12);
  });

  it("year-plus-months example numbers", () => {
    const r = months.result;
    assert.equal(r.remainingMonths, 246);
    assert.equal(formatUsd(r.newBalance!), "$150,000.00");
    assert.equal(formatUsd(r.currentMonthlyPayment!), "$1,073.41");
    assert.equal(formatUsd(r.newMonthlyPayment!), "$894.51");
    assert.equal(formatUsd(r.paymentDrop!), "$178.90");
    assert.equal(formatUsd(r.interestSavings!), "$14,009.73");
  });
});

describe("recast comparison table", () => {
  const rows = recastComparisonRows();

  it("matches the calculator and is proportional to the lump share", () => {
    assert.deepEqual(rows.map((r) => formatUsd(r.newPayment)), ["$1,868.92", "$1,699.02", "$1,359.22"]);
    assert.deepEqual(rows.map((r) => formatUsd(r.paymentDrop)), ["$169.90", "$339.80", "$679.61"]);
    assert.deepEqual(rows.map((r) => formatUsd(r.interestSavings)), ["$32,087.12", "$64,174.25", "$128,348.49"]);
    for (const row of rows) {
      assert.ok(Math.abs(row.paymentDropPercent - row.lumpPercentOfBalance) < 1e-9);
    }
    assert.equal(formatUsd(rows[0].currentPayment), "$2,038.83");
  });

  it("agrees with computeMortgageRecast directly", () => {
    const r = computeMortgageRecast({
      remainingBalance: 300000,
      annualRatePercent: 7,
      remainingYears: 28,
      remainingExtraMonths: 0,
      lumpSum: 100000,
    });
    assert.equal(r.newMonthlyPayment, rows[2].newPayment);
  });
});

describe("recast cluster cross-links", () => {
  it("every cluster link points at a real tool", () => {
    const hrefs = new Set(TOOLS.map((t) => t.href));
    assert.ok(hrefs.has(RECAST_HREF));
    for (const link of RECAST_CLUSTER_LINKS) assert.ok(hrefs.has(link.href), link.href);
  });

  it("every cluster page links back to the recast calculator", () => {
    for (const link of RECAST_CLUSTER_LINKS) {
      assert.ok(pageSource(link.href).includes(`href="${RECAST_HREF}"`), `${link.href} lacks a recast link`);
    }
  });

  it("recast page renders every cluster link and drops unrelated ones", () => {
    const src = pageSource(RECAST_HREF);
    assert.ok(src.includes("RECAST_CLUSTER_LINKS"));
    for (const unrelated of ["utm-builder", "heic-to-png", "paycheck-calculator-hourly", "stock-average-calculator"]) {
      assert.equal(src.includes(unrelated), false, `${unrelated} should not be linked from the recast page`);
    }
  });

  it("recast page keeps its canonical and FAQPage schema", () => {
    const src = pageSource(RECAST_HREF);
    assert.ok(src.includes('const href = "/finance/mortgage-recast-calculator"'));
    assert.ok(src.includes("alternates: { canonical: href }"));
    // FAQPage JSON-LD is emitted either inline or by ToolPageShell from the same faqs array
    // (the built HTML is checked by scripts/check-build-output.test.ts).
    assert.ok(src.includes("faqPageJsonLd(faqs)") || (src.includes("<ToolPageShell") && src.includes("faqs={faqs}")));
  });
});

describe("recast FAQ", () => {
  it("is unique and in sync with FAQPage JSON-LD", () => {
    assert.equal(new Set(recastFaqs.map((f) => f.question)).size, recastFaqs.length);
    assert.equal(new Set(recastFaqs.map((f) => f.answer)).size, recastFaqs.length);
    const ld = faqPageJsonLd(recastFaqs);
    assert.deepEqual(
      ld.mainEntity.map((q) => [q.name, q.acceptedAnswer.text]),
      recastFaqs.map((f) => [f.question, f.answer]),
    );
  });

  it("numbers quoted in the FAQ match the calculator", () => {
    const text = recastFaqs.map((f) => f.answer).join("\n");
    const [classic, months] = recastWorkedExampleResults();
    for (const needle of [
      formatUsd(classic.result.currentMonthlyPayment!),
      formatUsd(classic.result.newMonthlyPayment!),
      formatUsd(classic.result.paymentDrop!),
      formatUsd(classic.result.interestSavings!),
      formatUsd(months.result.currentMonthlyPayment!),
      formatUsd(months.result.newMonthlyPayment!),
      formatUsd(months.result.paymentDrop!),
    ]) {
      assert.ok(text.includes(needle), `FAQ missing ${needle}`);
    }
    // schedule example: $200,000 at 6% for 300 months pays $1,288.60
    const sched = computeMortgageRecast({
      remainingBalance: 200000,
      annualRatePercent: 6,
      remainingYears: 25,
      remainingExtraMonths: 0,
      lumpSum: 0,
    });
    assert.equal(formatUsd(sched.currentMonthlyPayment!), "$1,288.60");
    assert.ok(text.includes("246 months") && text.includes("300 months"));
  });
});
