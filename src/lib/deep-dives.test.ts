import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { DEEP_DIVES } from "../data/deep-dives.ts";
import { calculateCubicYards, formatVolume } from "./cubic-yard.ts";
import { addToDate, diffDates, formatIso, parseIsoDate, weekdayName } from "./date-calc.ts";
import { computeDividend, formatMoney as dividendMoney, formatShares } from "./dividend.ts";
import { solveCircle } from "./circumference.ts";
import { longDivide } from "./long-division.ts";
import { convertMmInches, formatLength } from "./mm-to-inches.ts";
import { computePayRaise, formatMoney, formatPct } from "./pay-raise.ts";
import { computePercentage, formatPercentNumber, percentChange } from "./percentage.ts";
import { computeSimpleInterest, formatUsd } from "./simple-interest.ts";
import { computeTimeCard, formatDecimalHours, formatHoursMinutes, formatTimeCardUsd } from "./time-card.ts";
import { TOOLS } from "./tools.ts";

const ex = (slug: string, id: string) => {
  const found = DEEP_DIVES[slug].examples.find((item) => item.id === id);
  assert.ok(found, `${slug}/${id}`);
  return found;
};
const allText = (slug: string) => {
  const d = DEEP_DIVES[slug];
  return [
    d.name,
    ...d.howItWorks,
    ...d.formulas,
    ...d.mistakes,
    ...d.examples.flatMap((e) => [e.title, e.result, ...e.steps]),
    ...d.faqs.flatMap((f) => [f.question, f.answer]),
  ].join("\n");
};
const D = (s: string) => parseIsoDate(s)!;
const longDate = (s: string) => {
  const p = D(s);
  const month = new Date(Date.UTC(p.y, p.m - 1, p.d)).toLocaleString("en-US", { month: "long", timeZone: "UTC" });
  return `${weekdayName(p)}, ${month} ${p.d}, ${p.y}`;
};

describe("deep dive coverage", () => {
  it("covers the 10 impression tools with 2 or 3 examples, mistakes, formulas, and 1 to 3 new FAQs", () => {
    const slugs = Object.keys(DEEP_DIVES);
    assert.equal(slugs.length, 10);
    for (const slug of slugs) {
      assert.ok(TOOLS.some((tool) => tool.slug === slug), `unknown slug ${slug}`);
      const d = DEEP_DIVES[slug];
      assert.ok(d.examples.length >= 2 && d.examples.length <= 3, slug);
      assert.ok(d.faqs.length >= 1 && d.faqs.length <= 3, slug);
      assert.ok(d.mistakes.length >= 2, slug);
      assert.ok(d.formulas.length >= 2, slug);
      assert.ok(d.howItWorks.length >= 2, slug);
    }
  });
  it("has no em dashes", () => {
    for (const slug of Object.keys(DEEP_DIVES)) assert.ok(!allText(slug).includes("—"), slug);
  });
});

describe("date calculator deep dive", () => {
  it("exact age", () => {
    const r = diffDates(D("1990-07-04"), D("2026-12-09"));
    assert.equal(r.weeks, 1901);
    assert.equal(r.remainderDays, 0);
    assert.equal(
      ex("date-calculator", "age").result,
      `${r.years} years, ${r.months} months, ${r.days} days (${r.totalDays.toLocaleString("en-US")} days)`,
    );
  });
  it("18-month term", () => {
    const end = addToDate(D("2026-12-09"), { years: 1, months: 6, weeks: 0, days: 0 });
    assert.equal(formatIso(addToDate(D("2026-12-09"), { years: 1, months: 0, weeks: 0, days: 0 })), "2027-12-09");
    assert.equal(ex("date-calculator", "contract").result, longDate(formatIso(end)));
  });
  it("leap February", () => {
    const leap = diffDates(D("2028-02-01"), D("2028-03-01"));
    const common = diffDates(D("2027-02-01"), D("2027-03-01"));
    assert.deepEqual([leap.totalDays, leap.businessDays, leap.months, leap.days], [29, 21, 1, 0]);
    assert.deepEqual([common.totalDays, common.businessDays, common.months, common.days], [28, 20, 1, 0]);
    assert.equal(ex("date-calculator", "leap").result, `${leap.totalDays} days in 2028 · ${common.totalDays} days in 2027`);
  });
  it("mistakes: months vs days, Monday to Monday", () => {
    assert.equal(formatIso(addToDate(D("2027-01-31"), { years: 0, months: 3, weeks: 0, days: 0 })), "2027-04-30");
    assert.equal(formatIso(addToDate(D("2027-01-31"), { years: 0, months: 0, weeks: 0, days: 90 })), "2027-05-01");
    assert.equal(diffDates(D("2026-12-07"), D("2026-12-14")).totalDays, 7);
  });
});

describe("time card deep dive", () => {
  const day = (label: string, start: string, end: string, breakMinutes = "") => ({ label, start, end, breakMinutes });
  const off = (label: string) => day(label, "", "");
  it("part-time week", () => {
    const r = computeTimeCard({
      days: [day("Mon", "09:00", "13:30"), off("Tue"), day("Wed", "12:15", "18:45", "30"), off("Thu"), off("Fri"), day("Sat", "07:45", "12:00", "15"), off("Sun")],
      hourlyRate: 16.5,
      otThreshold: 40,
      otMultiplier: 1.5,
    });
    assert.deepEqual(r.days.filter((d) => d.status === "ok").map((d) => d.minutes), [270, 360, 240]);
    assert.equal(r.overtimeHours, 0);
    assert.equal(
      ex("time-card-calculator", "part-time").result,
      `${formatHoursMinutes(r.totalMinutes)} (${formatDecimalHours(r.totalMinutes)} h) · ${formatTimeCardUsd(r.totalPay!)} gross`,
    );
  });
  it("six-day week", () => {
    const r = computeTimeCard({
      days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((l) => day(l, "07:00", "16:30", "30")).concat([off("Sun")]),
      hourlyRate: 18,
      otThreshold: 40,
      otMultiplier: 1.5,
    });
    assert.equal(r.regularPay, 720);
    assert.equal(r.overtimePay, 378);
    assert.equal(r.otRate, 27);
    assert.equal(
      ex("time-card-calculator", "six-day").result,
      `${formatHoursMinutes(r.totalMinutes)} (${formatDecimalHours(r.totalMinutes)} h) · ${formatDecimalHours(r.overtimeHours * 60)} OT h · ${formatTimeCardUsd(r.totalPay!)} gross`,
    );
  });
  it("overnight shifts", () => {
    const night = day("x", "19:00", "07:30", "45");
    const r = computeTimeCard({
      days: [{ ...night, label: "Mon" }, off("Tue"), { ...night, label: "Wed" }, off("Thu"), { ...night, label: "Fri" }, off("Sat"), off("Sun")],
      hourlyRate: null,
      otThreshold: 40,
      otMultiplier: 1.5,
    });
    assert.ok(r.days.filter((d) => d.status === "ok").every((d) => d.overnight && d.minutes === 705));
    assert.equal(ex("time-card-calculator", "overnight").result, `${formatHoursMinutes(r.totalMinutes)} (${formatDecimalHours(r.totalMinutes)} h) · ${r.overtimeHours} OT h`);
  });
});

describe("pay raise deep dive", () => {
  const base = { raisePercent: 0, raiseAmount: 0, newPay: 0, hoursPerWeek: 40 };
  it("3% at 32 hours", () => {
    const r = computePayRaise({ ...base, mode: "percent", basis: "hourly", currentPay: 24.75, raisePercent: 3, hoursPerWeek: 32 });
    assert.ok(r.valid);
    assert.equal(formatMoney(r.oldPay.annual), "$41,184.00");
    assert.equal(formatMoney(r.newPay.annual), "$42,419.52");
    assert.equal(formatMoney(r.difference.weekly), "$23.76");
    assert.equal(formatMoney(r.difference.monthly), "$102.96");
    assert.equal(ex("pay-raise-calculator", "hourly-percent").result, `${formatMoney(r.newPay.hourly)}/hr (+${formatMoney(r.difference.annual)}/yr)`);
  });
  it("$4,000 on $85,000", () => {
    const r = computePayRaise({ ...base, mode: "amount", basis: "salary", currentPay: 85000, raiseAmount: 4000 });
    assert.ok(r.valid);
    assert.equal(formatMoney(r.newPay.monthly), "$7,416.67");
    assert.equal(formatMoney(r.difference.monthly), "$333.33");
    assert.equal(ex("pay-raise-calculator", "salary-amount").result, `${formatPct(r.raisePercent)} raise · ${formatMoney(r.newPay.annual)}/yr`);
  });
  it("reverse $18.00 to $19.25", () => {
    const r = computePayRaise({ ...base, mode: "reverse", basis: "hourly", currentPay: 18, newPay: 19.25 });
    assert.ok(r.valid);
    assert.equal(formatMoney(r.difference.weekly), "$50.00");
    assert.equal(ex("pay-raise-calculator", "reverse-hourly").result, `${formatPct(r.raisePercent)} raise (+${formatMoney(r.difference.annual)}/yr)`);
    assert.equal(formatPct(((19.25 - 18) / 19.25) * 100), "6.49%");
  });
  it("mistake: $1 raise at 40 vs 32 hours", () => {
    const at = (h: number) => {
      const r = computePayRaise({ ...base, mode: "amount", basis: "hourly", currentPay: 20, raiseAmount: 1, hoursPerWeek: h });
      assert.ok(r.valid);
      return formatMoney(r.difference.annual);
    };
    assert.equal(at(40), "$2,080.00");
    assert.equal(at(32), "$1,664.00");
  });
});

describe("mm to inches deep dive", () => {
  const mm = (millimeters: number) => convertMmInches({ mode: "mm_to_in", millimeters, inches: 0 });
  it("6 mm", () => {
    const r = mm(6);
    assert.equal(ex("mm-to-inches-calculator", "six-mm").result, `${formatLength(r.inches!, "in")} ≈ ${r.fraction!.label}`);
    assert.ok(Math.abs(r.fraction!.remainderInches - 0.0018) < 0.0001);
  });
  it("32 mm", () => {
    const r = mm(32);
    assert.equal(ex("mm-to-inches-calculator", "thirty-two-mm").result, `${formatLength(r.inches!, "in")} ≈ ${r.fraction!.label}`);
    assert.ok(Math.abs(r.fraction!.remainderInches + 0.0058) < 0.0001);
    assert.notEqual(Math.round(32 * 0.04 * 100) / 100, Number(r.inches!.toFixed(2)));
  });
  it("1/4 in", () => {
    const r = convertMmInches({ mode: "in_to_mm", millimeters: 0, inches: 1 / 4 });
    assert.equal(ex("mm-to-inches-calculator", "quarter-inch").result, formatLength(r.millimeters!, "mm"));
  });
});

describe("cubic yard deep dive", () => {
  const rect = (length: number, width: number, depthIn: number) =>
    calculateCubicYards({ mode: "rectangle", length, lengthUnit: "ft", width, widthUnit: "ft", diameter: 0, diameterUnit: "ft", depth: depthIn, depthUnit: "in", bagCubicFeet: null });
  const fmt = (r: ReturnType<typeof rect>) => `${formatVolume(r.cubicYards!, "yd³")} (${formatVolume(r.cubicFeet!, "ft³")})`;
  it("slab", () => assert.equal(ex("cubic-yard-calculator", "slab").result, fmt(rect(20, 24, 4))));
  it("driveway", () => assert.equal(ex("cubic-yard-calculator", "driveway").result, fmt(rect(50, 10, 6))));
  it("20 yards", () => {
    assert.equal(ex("cubic-yard-calculator", "twenty-yards").result, fmt(rect(36, 30, 6)));
    assert.equal(rect(36, 60, 3).cubicYards, 20); // 2,160 sq ft at 3 in
  });
});

describe("percentage deep dive", () => {
  const value = (mode: "percent-of" | "what-percent" | "percent-change", x: string, y: string) => {
    const r = computePercentage(mode, x, y);
    assert.ok(r.valid);
    return r;
  };
  it("tax", () => {
    const r = value("percent-of", "7.25", "48");
    assert.equal(ex("percentage-calculator", "tax").result, formatPercentNumber(r.value));
    assert.equal(formatPercentNumber(48 + r.value), "51.48");
  });
  it("decrease", () => {
    const r = value("percent-change", "250", "180");
    assert.equal(ex("percentage-calculator", "decrease").result, `${formatPercentNumber(Math.abs(r.value))}% ${r.direction}`);
    assert.equal((70 / 180 * 100).toFixed(1), "38.9");
  });
  it("part of whole", () => {
    assert.equal(ex("percentage-calculator", "part-of-whole").result, `${formatPercentNumber(value("what-percent", "18", "240").value)}%`);
  });
  it("mistakes: 80 to 100 and back, points vs percent", () => {
    assert.equal(percentChange(80, 100), 25);
    assert.equal(percentChange(100, 80), -20);
    assert.equal(percentChange(4, 5), 25);
  });
});

describe("dividend deep dive", () => {
  const base = { holdingMode: "shares", holding: 200, price: 50, dividendMode: "perShare", dividend: 2, frequency: 4, years: 0, dividendGrowth: 0, priceGrowth: 0 } as const;
  it("quarterly", () => {
    const r = computeDividend({ ...base });
    assert.ok(r.valid);
    assert.equal(ex("dividend-calculator", "quarterly").result, `${dividendMoney(r.annualIncome)} a year · ${dividendMoney(r.perPayout)} a quarter · ${formatPercentNumber(r.yieldPercent)}% yield`);
  });
  it("amount at a yield, monthly", () => {
    const r = computeDividend({ ...base, holdingMode: "amount", holding: 10000, price: 40, dividendMode: "yield", dividend: 3.5, frequency: 12 });
    assert.ok(r.valid);
    assert.equal(r.shares, 250);
    assert.equal(dividendMoney(r.annualDividendPerShare), "$1.40");
    assert.equal(ex("dividend-calculator", "amount-yield").result, `${dividendMoney(r.annualIncome)} a year · ${dividendMoney(r.perPayout)} a month`);
  });
  it("one year of DRIP", () => {
    const r = computeDividend({ ...base, holding: 100, years: 1 });
    assert.ok(r.valid);
    assert.equal(r.noDripTotalDividends, 200);
    assert.equal(ex("dividend-calculator", "drip-year").result, `${formatShares(r.dripFinalShares)} shares · ${dividendMoney(r.dripTotalDividends)} in dividends`);
    const payouts = [100, 101, 102.01, 103.0301].map((s) => dividendMoney(s * 0.5));
    assert.deepEqual(payouts, ["$50.00", "$50.50", "$51.01", "$51.52"]);
  });
});

describe("circumference deep dive", () => {
  const solve = (known: "radius" | "diameter" | "circumference", v: string, unit: string) => {
    const r = solveCircle(known, v, unit);
    assert.ok(r.valid);
    return r;
  };
  it("radius 5 cm", () => {
    const r = solve("radius", "5", "cm");
    assert.equal(ex("circumference-calculator", "radius").result, `C = ${r.circumferenceExpr} · A = ${r.areaExpr}`);
  });
  it("26 in wheel", () => {
    assert.equal(ex("circumference-calculator", "wheel").result, solve("diameter", "26", "in").circumferenceExpr);
  });
  it("tree trunk", () => {
    const r = solve("circumference", "100", "cm");
    assert.equal(ex("circumference-calculator", "tree").result, `r = ${r.radiusExpr.split(" = ")[1]} · d = ${r.diameterExpr.split(" = ")[1]}`);
    assert.ok(r.areaExpr.endsWith("≈ 795.7747 cm²"));
    assert.equal((100 / 6.28).toFixed(4), "15.9236");
  });
});

describe("long division deep dive", () => {
  const div = (a: string, b: string, places = 4) => {
    const r = longDivide(a, b, places);
    assert.ok(r.valid);
    return r;
  };
  it("1,234 ÷ 7", () => {
    const r = div("1234", "7");
    assert.deepEqual(r.steps.filter((s) => s.phase === "integer").map((s) => [s.current, s.quotientDigit, s.remainder]), [
      ["1", "0", "1"], ["12", "1", "5"], ["53", "7", "4"], ["44", "6", "2"],
    ]);
    assert.equal(ex("long-division-calculator", "four-digit").result, `${r.quotient} R ${r.remainder} = ${r.decimal}`);
  });
  it("4.5 ÷ 0.15", () => {
    const r = div("4.5", "0.15");
    assert.equal(r.scaledDividend, "450");
    assert.equal(r.scaledDivisor, "15");
    assert.equal(r.remainder, "0");
    assert.equal(ex("long-division-calculator", "decimals").result, r.decimal);
  });
  it("2 ÷ 11", () => {
    const r = div("2", "11", 6);
    assert.equal(r.repeatStart, 0);
    assert.equal(ex("long-division-calculator", "repeating").result, `${r.decimal}... (${r.decimalDigits.slice(0, 2)} repeats)`);
  });
  it("mistake: zero in the middle", () => {
    assert.equal(div("1224", "12").decimal, "102");
  });
});

describe("simple interest deep dive", () => {
  const si = (input: Parameters<typeof computeSimpleInterest>[0]) => {
    const r = computeSimpleInterest(input);
    assert.ok(r.valid);
    return `${formatUsd(r.interest!)} interest · ${formatUsd(r.totalAmount!)} total`;
  };
  it("18 months", () => assert.equal(ex("simple-interest-calculator", "months").result, si({ principal: 5000, ratePercent: 6, term: 18, termUnit: "months" })));
  it("90 days at 365", () => assert.equal(ex("simple-interest-calculator", "days-365").result, si({ principal: 2500, ratePercent: 8, term: 90, termUnit: "days" })));
  it("90 days at 360", () => assert.equal(ex("simple-interest-calculator", "days-360").result, si({ principal: 2500, ratePercent: 8, term: 90, termUnit: "days", dayBasis: 360 })));
});
