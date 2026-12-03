import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { EXAMPLES, PAGE_OWNED_EXAMPLES } from "../data/examples.ts";
import { MOST_USED } from "../data/most-used.ts";
import { calculateCubicYards, formatVolume } from "./cubic-yard.ts";
import { excelFileNameFromCsvName, convertCsvToExcel, parseCsv } from "./csv-to-excel.ts";
import { addToDate, diffDates, formatIso, parseIsoDate, weekdayName } from "./date-calc.ts";
import { cellToText, PAGE_HEIGHT, PAGE_MARGIN, PAGE_WIDTH, pdfFileNameFromExcel } from "./excel-to-pdf.ts";
import { fitPdfPage, pdfFileNameFromHeic } from "./heic-to-pdf.ts";
import { heicValidationError, pngFileNameFromHeic } from "./heic-to-png.ts";
import { convertJsonToCsv, csvFileNameFromJsonName } from "./json-to-csv.ts";
import { computePayRaise, formatMoney, formatPct } from "./pay-raise.ts";
import { computePercentage, formatPercentNumber } from "./percentage.ts";
import { JPEG_QUALITY, jpgFileNameFromPng, pngValidationError } from "./png-to-jpg.ts";
import { computeTimeCard, formatDecimalHours, formatHoursMinutes, formatTimeCardUsd } from "./time-card.ts";
import { TOOLS } from "./tools.ts";
import { convertWattsAmps } from "./watts-to-amps.ts";

const ex = (slug: string, i: number) => EXAMPLES[slug][i];

describe("worked examples coverage", () => {
  it("covers all 9 /convert tools and every Most used slug", () => {
    const required = new Set([
      ...TOOLS.filter((tool) => tool.category === "convert").map((tool) => tool.slug),
      ...MOST_USED.slugs.map((entry) => entry.split("/").pop()!),
    ]);
    for (const slug of required) {
      if (PAGE_OWNED_EXAMPLES.includes(slug)) {
        assert.equal(EXAMPLES[slug], undefined, `${slug} already has page-owned examples`);
        continue;
      }
      assert.ok(EXAMPLES[slug]?.length >= 2, slug);
    }
    for (const slug of Object.keys(EXAMPLES)) {
      assert.ok(TOOLS.some((tool) => tool.slug === slug), `unknown slug ${slug}`);
      assert.ok(EXAMPLES[slug].length >= 2 && EXAMPLES[slug].length <= 3, slug);
    }
  });
});

describe("cubic yard examples", () => {
  const base = { lengthUnit: "ft", widthUnit: "ft", diameter: 0, diameterUnit: "ft", depthUnit: "in", bagCubicFeet: null } as const;
  it("mulch bed", () => {
    const r = calculateCubicYards({ ...base, mode: "rectangle", length: 10, width: 10, depth: 3 });
    assert.equal(ex("cubic-yard-calculator", 0).result, `${formatVolume(r.cubicYards!, "yd³")} (${formatVolume(r.cubicFeet!, "ft³")})`);
  });
  it("bags", () => {
    const r = calculateCubicYards({ ...base, mode: "rectangle", length: 12, width: 12, depth: 4, bagCubicFeet: 0.6 });
    assert.equal(r.cubicFeet, 48);
    assert.equal(ex("cubic-yard-calculator", 1).result, `${formatVolume(r.cubicYards!, "yd³")} · ${r.bags} bags`);
  });
  it("cylinder", () => {
    const r = calculateCubicYards({ ...base, mode: "cylinder", length: 0, width: 0, diameter: 12, diameterUnit: "in", depth: 36, depthUnit: "in" });
    assert.equal(ex("cubic-yard-calculator", 2).result, `${formatVolume(r.cubicYards!, "yd³")} (${formatVolume(r.cubicFeet!, "ft³")})`);
  });
});

describe("watts to amps examples", () => {
  it("1500 W at 120 V", () => {
    const r = convertWattsAmps({ direction: "watts-to-amps", currentType: "ac1", value: 1500, volts: 120, powerFactor: 1 });
    assert.ok(r.valid && r.amps === 12.5);
    assert.equal(ex("watts-to-amps", 0).result, `${r.valid && r.amps} A`);
  });
  it("60 W at 12 V DC", () => {
    const r = convertWattsAmps({ direction: "watts-to-amps", currentType: "dc", value: 60, volts: 12 });
    assert.equal(ex("watts-to-amps", 1).result, `${r.valid && r.amps} A`);
  });
  it("three-phase", () => {
    const r = convertWattsAmps({ direction: "amps-to-watts", currentType: "ac3", value: 10, volts: 480, powerFactor: 0.9 });
    assert.ok(r.valid);
    assert.equal(ex("watts-to-amps", 2).result, `≈ ${Math.round(r.valid ? r.watts : 0).toLocaleString("en-US")} W`);
  });
});

describe("csv to excel examples", () => {
  it("quoted comma", async () => {
    const csv = 'name,qty\n"Smith, J",2\nLee,5\n';
    assert.deepEqual(parseCsv(csv)[1], ["Smith, J", "2"]);
    const r = await convertCsvToExcel(csv);
    assert.ok(r.ok);
    assert.equal(ex("csv-to-excel", 0).result, r.ok ? r.summary : "");
  });
  it("file name", () => assert.equal(ex("csv-to-excel", 1).result, excelFileNameFromCsvName("orders.csv")));
});

describe("json to csv examples", () => {
  it("missing keys", () => {
    const r = convertJsonToCsv('[{"name":"Ana","age":31},{"name":"Ben","city":"Austin"}]');
    assert.ok(r.ok);
    if (r.ok) {
      assert.equal(ex("json-to-csv", 0).result, r.csv.trim().split("\n").join(" / "));
      assert.equal(ex("json-to-csv", 0).note, `${r.summary}.`);
    }
  });
  it("escaping", () => {
    const r = convertJsonToCsv(ex("json-to-csv", 1).inputs);
    assert.ok(r.ok);
    if (r.ok) assert.equal(ex("json-to-csv", 1).result, r.csv.trim().split("\n").join(" / "));
  });
  it("file name", () => assert.equal(ex("json-to-csv", 2).result, csvFileNameFromJsonName("users.json")));
});

describe("png to jpg examples", () => {
  it("name", () => assert.equal(ex("png-to-jpg", 0).result, jpgFileNameFromPng("logo.png")));
  it("quality", () => assert.equal(ex("png-to-jpg", 1).result, `Quality ${JPEG_QUALITY}`));
  it("wrong type", () => {
    const err = pngValidationError({ name: "photo.jpg", type: "image/jpeg", size: 1000 } as File, new Uint8Array([0xff, 0xd8, 0xff, 0, 0, 0, 0, 0]));
    assert.equal(ex("png-to-jpg", 2).result, err);
  });
});

describe("heic to png examples", () => {
  it("names", () => {
    assert.equal(ex("heic-to-png", 0).result, pngFileNameFromHeic("IMG_0042.HEIC"));
    assert.equal(ex("heic-to-png", 1).result, pngFileNameFromHeic("beach.heif"));
  });
  it("too large", () => {
    const err = heicValidationError({ name: "big.heic", type: "image/heic", size: 60 * 1024 * 1024 } as File, new Uint8Array(16));
    assert.equal(ex("heic-to-png", 2).result, err);
  });
});

describe("heic to pdf examples", () => {
  it("pages", () => {
    const a = fitPdfPage(4032, 3024);
    assert.equal(ex("heic-to-pdf", 0).result, `${a.width} × ${a.height} pt page`);
    const b = fitPdfPage(600, 800);
    assert.equal(ex("heic-to-pdf", 1).result, `${b.width} × ${b.height} pt page`);
  });
  it("name", () => assert.equal(ex("heic-to-pdf", 2).result, pdfFileNameFromHeic("IMG_0042.HEIC")));
});

describe("excel to pdf examples", () => {
  it("name", () => assert.equal(ex("excel-to-pdf", 0).result, pdfFileNameFromExcel("budget.xlsx")));
  it("cells", () => assert.equal(ex("excel-to-pdf", 1).result, `${cellToText(1234.5)} · ${cellToText(true)}`));
  it("page", () =>
    assert.equal(ex("excel-to-pdf", 2).result, `${PAGE_WIDTH} × ${PAGE_HEIGHT} pt landscape, ${PAGE_MARGIN} pt margins`));
});

describe("percentage examples", () => {
  it("percent of", () => {
    const r = computePercentage("percent-of", "15", "80");
    assert.equal(ex("percentage-calculator", 0).result, r.valid ? formatPercentNumber(r.value) : "");
  });
  it("what percent", () => {
    const r = computePercentage("what-percent", "45", "60");
    assert.equal(ex("percentage-calculator", 1).result, r.valid ? `${formatPercentNumber(r.value)}%` : "");
  });
  it("change", () => {
    const r = computePercentage("percent-change", "50", "65");
    assert.ok(r.valid && r.difference === 15);
    assert.equal(ex("percentage-calculator", 2).result, r.valid ? `${formatPercentNumber(r.value)}% ${r.direction}` : "");
  });
});

describe("date examples", () => {
  it("between", () => {
    const d = diffDates(parseIsoDate("2026-01-01")!, parseIsoDate("2026-12-25")!);
    assert.equal(ex("date-calculator", 0).result, `${d.totalDays} days (${d.months} months, ${d.days} days)`);
    assert.match(ex("date-calculator", 0).note!, new RegExp(`${d.businessDays} business days`));
  });
  it("add", () => {
    const p = addToDate(parseIsoDate("2026-12-02")!, { years: 0, months: 0, weeks: 0, days: 90 });
    assert.equal(ex("date-calculator", 1).result, `${formatIso(p)} (${weekdayName(p)})`);
  });
  it("inclusive", () => {
    const d = diffDates(parseIsoDate("2026-03-01")!, parseIsoDate("2026-03-31")!, true);
    assert.equal(ex("date-calculator", 2).result, `${d.totalDays} days · ${d.businessDays} business days`);
  });
});

describe("pay raise examples", () => {
  const base = { raisePercent: 0, raiseAmount: 0, newPay: 0, hoursPerWeek: 40 };
  it("salary 5%", () => {
    const r = computePayRaise({ ...base, mode: "percent", basis: "salary", currentPay: 60000, raisePercent: 5 });
    assert.ok(r.valid);
    if (r.valid) {
      assert.equal(ex("pay-raise-calculator", 0).result, `${formatMoney(r.newPay.annual)}/yr (+${formatMoney(r.difference.annual)})`);
      assert.equal(ex("pay-raise-calculator", 0).note, `+${formatMoney(r.difference.monthly)} a month.`);
    }
  });
  it("hourly amount", () => {
    const r = computePayRaise({ ...base, mode: "amount", basis: "hourly", currentPay: 20, raiseAmount: 1.5 });
    assert.ok(r.valid);
    if (r.valid) {
      assert.equal(ex("pay-raise-calculator", 1).result, `${formatMoney(r.newPay.hourly)}/hr (${formatPct(r.raisePercent)})`);
      assert.equal(ex("pay-raise-calculator", 1).note, `${formatMoney(r.newPay.annual)} a year at 52 weeks.`);
    }
  });
  it("reverse", () => {
    const r = computePayRaise({ ...base, mode: "reverse", basis: "salary", currentPay: 52000, newPay: 55000 });
    assert.ok(r.valid);
    if (r.valid) assert.equal(ex("pay-raise-calculator", 2).result, `${r.raisePercent.toFixed(2)}% raise`);
  });
});

describe("time card examples", () => {
  const day = (label: string, start: string, end: string, breakMinutes: string) => ({ label, start, end, breakMinutes });
  it("overtime week", () => {
    const days = ["Mon", "Tue", "Wed", "Thu", "Fri"].map((d) => day(d, "08:00", "17:00", "30"));
    const r = computeTimeCard({ days, hourlyRate: 20, otThreshold: 40, otMultiplier: 1.5 });
    assert.equal(
      ex("time-card-calculator", 0).result,
      `${formatHoursMinutes(r.totalMinutes)} (${formatDecimalHours(r.totalMinutes)} h) · ${formatTimeCardUsd(r.totalPay!)} gross`,
    );
    assert.equal(r.regularHours, 40);
    assert.equal(r.overtimeHours, 2.5);
  });
  it("overnight", () => {
    const r = computeTimeCard({ days: [day("Mon", "22:00", "06:30", "30")], hourlyRate: null, otThreshold: 40, otMultiplier: 1.5 });
    assert.equal(ex("time-card-calculator", 1).result, `${formatHoursMinutes(r.totalMinutes)} (${formatDecimalHours(r.totalMinutes)} h)`);
  });
});
