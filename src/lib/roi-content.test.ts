import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { faqPageJsonLd } from "./faq-schema.ts";
import { computeRoi } from "./roi.ts";
import {
  annualizedPercent,
  formatScenarioRow,
  roiFaqs,
  roiScenarioRows,
  roiWorkedExampleResults,
} from "./roi-content.ts";

describe("ROI scenario table", () => {
  it("matches computeRoi for every row", () => {
    const rows = roiScenarioRows();
    assert.deepEqual(
      rows.map((r) => [r.finalValue, r.netProfit, r.roiPercent]),
      [
        [0, -1000, -100],
        [250, -750, -75],
        [500, -500, -50],
        [750, -250, -25],
        [1000, 0, 0],
        [1250, 250, 25],
        [1500, 500, 50],
        [2000, 1000, 100],
        [3000, 2000, 200],
      ],
    );
    for (const row of rows) {
      const r = computeRoi({ mode: "cost_final", initialInvestment: 1000, finalValue: row.finalValue, netProfit: 0 });
      assert.equal(r.roiPercent, row.roiPercent);
    }
  });

  it("formats rows for display", () => {
    const row = roiScenarioRows().find((r) => r.finalValue === 1500)!;
    assert.deepEqual(formatScenarioRow(row), { final: "$1,500.00", profit: "$500.00", roi: "50%" });
  });
});

describe("ROI worked examples", () => {
  const results = roiWorkedExampleResults();

  it("has three examples with the numbers shown on the page", () => {
    assert.equal(results.length, 3);
    const [shares, rental, ads] = results.map((e) => e.result);
    assert.deepEqual(
      [shares.initialInvestment, shares.finalValue, shares.netProfit, shares.roiPercent],
      [5000, 6200, 1200, 24],
    );
    assert.deepEqual(
      [rental.initialInvestment, rental.finalValue, rental.netProfit, rental.roiPercent],
      [40000, 49000, 9000, 22.5],
    );
    assert.deepEqual(
      [ads.initialInvestment, ads.finalValue, ads.netProfit, ads.roiPercent],
      [2500, 1900, -600, -24],
    );
  });
});

describe("ROI FAQ", () => {
  it("has unique questions and answers", () => {
    assert.equal(new Set(roiFaqs.map((f) => f.question)).size, roiFaqs.length);
    assert.equal(new Set(roiFaqs.map((f) => f.answer)).size, roiFaqs.length);
    assert.ok(roiFaqs.length >= 8);
  });

  it("keeps FAQPage JSON-LD in sync with the visible FAQ", () => {
    const ld = faqPageJsonLd(roiFaqs);
    assert.equal(ld["@type"], "FAQPage");
    assert.deepEqual(
      ld.mainEntity.map((q) => [q.name, q.acceptedAnswer.text]),
      roiFaqs.map((f) => [f.question, f.answer]),
    );
  });

  it("numbers quoted in FAQ answers match the calculator", () => {
    const text = roiFaqs.map((f) => f.answer).join("\n");
    // step-by-step example
    assert.equal(computeRoi({ mode: "cost_final", initialInvestment: 5000, finalValue: 6200, netProfit: 0 }).roiPercent, 24);
    assert.match(text, /\$1,200 net profit/);
    // recovery example
    assert.equal(computeRoi({ mode: "cost_final", initialInvestment: 1000, finalValue: 500, netProfit: 0 }).roiPercent, -50);
    assert.equal(computeRoi({ mode: "cost_final", initialInvestment: 500, finalValue: 1000, netProfit: 0 }).roiPercent, 100);
    // annualised
    assert.equal(annualizedPercent(50, 3).toFixed(2), "14.47");
    assert.match(text, /14\.47%/);
    // initial investment definition
    assert.equal(computeRoi({ mode: "cost_gain", initialInvestment: 40000, finalValue: 0, netProfit: 9000 }).roiPercent, 22.5);
    assert.equal(computeRoi({ mode: "cost_gain", initialInvestment: 35000, finalValue: 0, netProfit: 9000 })!.roiPercent!.toFixed(2), "25.71");
    assert.match(text, /25\.71%/);
    // income example
    assert.equal(computeRoi({ mode: "cost_gain", initialInvestment: 10000, finalValue: 0, netProfit: 700 }).roiPercent!.toFixed(2), "7.00");
    assert.equal(computeRoi({ mode: "cost_final", initialInvestment: 10000, finalValue: 10400, netProfit: 0 }).roiPercent, 4);
    // ROI vs margin
    assert.equal(((1500 - 1000) / 1500 * 100).toFixed(2), "33.33");
    assert.match(text, /33\.33%/);
  });
});
