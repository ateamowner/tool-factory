import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { faqPageJsonLd } from "./faq-schema.ts";
import { convertMmInches, formatLength } from "./mm-to-inches.ts";
import {
  fractionCell,
  formatInches4,
  mmChartRows,
  mmFaqs,
  mmWorkedExampleResults,
} from "./mm-to-inches-content.ts";

describe("mm chart", () => {
  const rows = mmChartRows();
  const byMm = new Map(rows.map((r) => [r.millimeters, r]));

  it("spans 0.1 mm to 25 mm and includes 0.50 mm", () => {
    assert.equal(rows[0].millimeters, 0.1);
    assert.equal(rows[rows.length - 1].millimeters, 25);
    assert.ok(byMm.has(0.5));
  });

  it("matches the converter for every row", () => {
    for (const row of rows) {
      const r = convertMmInches({ mode: "mm_to_in", millimeters: row.millimeters, inches: 0 });
      assert.equal(row.inches, r.inches);
      assert.equal(row.nearest64, r.fraction!.label === "0 in" && row.inches > 0 ? "under 1/128 in" : r.fraction!.label);
    }
  });

  it("asserts the numbers printed in the chart", () => {
    const expected: Record<number, [string, string, string]> = {
      0.1: ["0.0039", "under 1/64 in", "under 1/128 in"],
      0.5: ["0.0197", "1/32 in", "1/64 in"],
      1: ["0.0394", "1/32 in", "3/64 in"],
      2: ["0.0787", "3/32 in", "5/64 in"],
      5: ["0.1969", "3/16 in", "13/64 in"],
      10: ["0.3937", "13/32 in", "25/64 in"],
      12: ["0.4724", "15/32 in", "15/32 in"],
      25: ["0.9843", "31/32 in", "63/64 in"],
      6: ["0.2362", "1/4 in", "15/64 in"],
      0.75: ["0.0295", "1/32 in", "1/32 in"],
    };
    for (const [mm, [dec, f32, f64]] of Object.entries(expected)) {
      const row = byMm.get(Number(mm))!;
      assert.equal(formatInches4(row.inches), dec, `${mm} mm decimal`);
      assert.equal(row.nearest32, f32, `${mm} mm 1/32`);
      assert.equal(row.nearest64, f64, `${mm} mm 1/64`);
    }
  });

  it("flags values that round to zero instead of printing 0 in", () => {
    assert.equal(fractionCell(0.1 / 25.4, 32), "under 1/64 in");
    assert.equal(fractionCell(0, 32), "0 in");
  });
});

describe("mm worked examples", () => {
  const results = mmWorkedExampleResults();
  const get = (id: string) => results.find((e) => e.id === id)!;

  it("0.50 mm", () => {
    const e = get("half-mm");
    assert.equal(formatLength(e.result.inches!, "in"), "0.019685 in");
    assert.equal(e.fraction32, "1/32 in");
    assert.equal(e.fraction64, "1/64 in");
  });
  it("10 mm", () => {
    const e = get("ten-mm");
    assert.equal(formatLength(e.result.inches!, "in"), "0.393701 in");
    assert.equal(e.fraction32, "13/32 in");
    assert.equal(e.fraction64, "25/64 in");
  });
  it("100 mm", () => {
    const e = get("hundred-mm");
    assert.equal(formatLength(e.result.inches!, "in"), "3.937008 in");
    assert.equal(e.fraction64, "3 15/16 in");
    assert.equal(e.fraction32, "3 15/16 in");
  });
  it("3/4 in to mm", () => {
    const e = get("three-quarter");
    assert.equal(formatLength(e.result.millimeters!, "mm"), "19.05 mm");
  });
});

describe("mm FAQ", () => {
  it("is unique and in sync with FAQPage JSON-LD", () => {
    assert.equal(new Set(mmFaqs.map((f) => f.question)).size, mmFaqs.length);
    assert.equal(new Set(mmFaqs.map((f) => f.answer)).size, mmFaqs.length);
    const ld = faqPageJsonLd(mmFaqs);
    assert.deepEqual(
      ld.mainEntity.map((q) => [q.name, q.acceptedAnswer.text]),
      mmFaqs.map((f) => [f.question, f.answer]),
    );
  });
  it("numbers quoted in the FAQ match the converter", () => {
    const text = mmFaqs.map((f) => f.answer).join("\n");
    const at = (mm: number) => convertMmInches({ mode: "mm_to_in", millimeters: mm, inches: 0 });
    assert.equal(formatLength(at(0.5).inches!, "in"), "0.019685 in");
    assert.equal(formatLength(at(10).inches!, "in"), "0.393701 in");
    assert.equal(formatLength(at(25).inches!, "in"), "0.984252 in");
    assert.equal(formatInches4(at(25).inches!), "0.9843");
    assert.equal(formatInches4(at(0.1).inches!), "0.0039");
    assert.equal(convertMmInches({ mode: "in_to_mm", millimeters: 0, inches: 0.5 }).millimeters, 12.7);
    for (const needle of ["0.019685", "0.393701", "0.984252", "0.9843", "0.003937", "19.05 mm", "25/64 in", "13/32 in"]) {
      assert.ok(text.includes(needle), needle);
    }
  });
});
