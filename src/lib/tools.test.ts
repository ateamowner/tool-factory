import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  RELATED_TOOLS_LIMIT,
  TOOLS,
  getFeaturedTools,
  getRelatedTools,
  keywordAlreadyPublished,
} from "./tools.ts";

describe("featured homepage tools", () => {
  it("locks the three Site Design featured slugs to live paths", () => {
    const featured = getFeaturedTools();
    assert.deepEqual(
      featured.map((tool) => tool.href),
      [
        "/finance/stock-average-calculator",
        "/seo/utm-builder",
        "/convert/heic-to-png",
      ],
    );
    assert.deepEqual(
      featured.map((tool) => tool.cta),
      ["Calculate", "Copy URL", "Convert"],
    );
  });
});

describe("tool registry stop rule", () => {
  it("publishes unique primary keywords as their own pages", () => {
    const keywords = TOOLS.map((tool) => tool.keyword.toLowerCase());
    assert.equal(new Set(keywords).size, keywords.length);
    assert.equal(new Set(TOOLS.map((tool) => tool.href)).size, TOOLS.length);
  });

  it("covers the three launch keywords at the required paths", () => {
    assert.equal(
      TOOLS.find((tool) => tool.keyword === "stock average calculator")?.href,
      "/finance/stock-average-calculator",
    );
    assert.equal(
      TOOLS.find((tool) => tool.keyword === "utm builder")?.href,
      "/seo/utm-builder",
    );
    assert.equal(
      TOOLS.find((tool) => tool.keyword === "uuid generator")?.href,
      "/dev/uuid-generator",
    );
    assert.equal(
      TOOLS.find((tool) => tool.keyword === "paycheck calculator hourly")?.href,
      "/finance/paycheck-calculator-hourly",
    );
    assert.equal(
      TOOLS.find((tool) => tool.keyword === "robots.txt builder")?.href,
      "/seo/robots-txt-builder",
    );
    assert.ok(keywordAlreadyPublished("stock average calculator"));
    assert.ok(keywordAlreadyPublished("paycheck calculator hourly"));
    assert.ok(keywordAlreadyPublished("robots.txt builder"));
    assert.ok(
      TOOLS.find((tool) => tool.keyword === "robots.txt builder")?.aliases.includes(
        "robot.txt generator",
      ),
    );
    assert.equal(
      TOOLS.find((tool) => tool.href === "/finance/stock-average-calculator")?.cta,
      "Calculate",
    );
    assert.equal(TOOLS.find((tool) => tool.href === "/seo/utm-builder")?.cta, "Copy URL");
    assert.equal(TOOLS.find((tool) => tool.href === "/dev/uuid-generator")?.cta, "Generate");
    assert.equal(
      TOOLS.find((tool) => tool.keyword === "jwt decoder")?.href,
      "/dev/jwt-decoder",
    );
    assert.ok(keywordAlreadyPublished("jwt decoder"));
    assert.ok(
      TOOLS.find((tool) => tool.keyword === "jwt decoder")?.aliases.includes(
        "jwt token decoder",
      ),
    );
    assert.equal(TOOLS.find((tool) => tool.href === "/dev/jwt-decoder")?.cta, "Decode");
    assert.equal(
      TOOLS.find((tool) => tool.keyword === "cron expression generator")?.href,
      "/dev/cron-expression-generator",
    );
    assert.ok(keywordAlreadyPublished("cron expression generator"));
    assert.ok(
      TOOLS.find((tool) => tool.keyword === "cron expression generator")?.aliases.includes(
        "cron maker",
      ),
    );
    assert.equal(
      TOOLS.find((tool) => tool.href === "/dev/cron-expression-generator")?.cta,
      "Generate",
    );
    assert.equal(
      TOOLS.find((tool) => tool.keyword === "sql formatter")?.href,
      "/dev/sql-formatter",
    );
    assert.ok(keywordAlreadyPublished("sql formatter"));
    assert.equal(
      TOOLS.find((tool) => tool.keyword === "json formatter")?.href,
      "/dev/json-formatter",
    );
    assert.ok(keywordAlreadyPublished("json formatter"));
    assert.equal(TOOLS.find((tool) => tool.href === "/dev/json-formatter")?.cta, "Format");
    assert.equal(TOOLS.find((tool) => tool.href === "/dev/json-formatter")?.category, "dev");
    assert.equal(
      TOOLS.find((tool) => tool.keyword === "time card calculator")?.href,
      "/finance/time-card-calculator",
    );
    assert.ok(keywordAlreadyPublished("time card calculator"));
    assert.equal(TOOLS.find((tool) => tool.href === "/finance/time-card-calculator")?.category, "finance");
    assert.equal(
      TOOLS.find((tool) => tool.keyword === "amortization calculator")?.href,
      "/finance/amortization-calculator",
    );
    assert.ok(keywordAlreadyPublished("amortization calculator"));
    assert.equal(TOOLS.find((tool) => tool.href === "/finance/amortization-calculator")?.category, "finance");
    assert.equal(TOOLS.find((tool) => tool.href === "/finance/date-calculator")?.category, "finance");
    assert.equal(TOOLS.find((tool) => tool.keyword === "date calculator")?.href, "/finance/date-calculator");
    assert.ok(keywordAlreadyPublished("date calculator"));
    assert.equal(TOOLS.find((tool) => tool.href === "/home/concrete-calculator")?.category, "home");
    assert.equal(TOOLS.find((tool) => tool.keyword === "concrete calculator")?.href, "/home/concrete-calculator");
    assert.ok(keywordAlreadyPublished("concrete calculator"));
    assert.equal(TOOLS.find((tool) => tool.href === "/math/ratio-calculator")?.category, "math");
    assert.equal(TOOLS.find((tool) => tool.keyword === "ratio calculator")?.href, "/math/ratio-calculator");
    assert.ok(keywordAlreadyPublished("ratio calculator"));
    assert.equal(TOOLS.find((tool) => tool.href === "/math/proportion-calculator")?.category, "math");
    assert.equal(TOOLS.find((tool) => tool.keyword === "proportion calculator")?.href, "/math/proportion-calculator");
    assert.ok(keywordAlreadyPublished("proportion calculator"));
    assert.equal(TOOLS.find((tool) => tool.href === "/math/gcf-calculator")?.category, "math");
    assert.equal(TOOLS.find((tool) => tool.keyword === "gcf calculator")?.href, "/math/gcf-calculator");
    assert.ok(keywordAlreadyPublished("gcf calculator"));
    assert.equal(TOOLS.find((tool) => tool.href === "/math/factoring-calculator")?.category, "math");
    assert.equal(TOOLS.find((tool) => tool.keyword === "factoring calculator")?.href, "/math/factoring-calculator");
    assert.ok(keywordAlreadyPublished("factoring calculator"));
    assert.equal(TOOLS.find((tool) => tool.href === "/math/slope-calculator")?.category, "math");
    assert.equal(TOOLS.find((tool) => tool.keyword === "slope calculator")?.href, "/math/slope-calculator");
    assert.ok(keywordAlreadyPublished("slope calculator"));
    assert.ok(
      TOOLS.find((tool) => tool.keyword === "slope calculator")?.aliases.includes(
        "slope from two points calculator",
      ),
    );
    assert.equal(TOOLS.find((tool) => tool.href === "/math/slope-calculator")?.cta, "Calculate");
    assert.equal(TOOLS.find((tool) => tool.href === "/math/slope-calculator")?.title, "Slope Calculator");
    assert.equal(TOOLS.find((tool) => tool.href === "/math/standard-deviation-calculator")?.category, "math");
    assert.equal(
      TOOLS.find((tool) => tool.keyword === "standard deviation calculator")?.href,
      "/math/standard-deviation-calculator",
    );
    assert.ok(keywordAlreadyPublished("standard deviation calculator"));
    assert.ok(
      TOOLS.find((tool) => tool.keyword === "standard deviation calculator")?.aliases.includes(
        "sample standard deviation calculator",
      ),
    );
    assert.equal(TOOLS.find((tool) => tool.href === "/math/standard-deviation-calculator")?.cta, "Calculate");
    assert.equal(
      TOOLS.find((tool) => tool.href === "/math/standard-deviation-calculator")?.title,
      "Standard Deviation Calculator",
    );
    assert.equal(TOOLS.find((tool) => tool.href === "/math/percentage-calculator")?.category, "math");
    assert.equal(
      TOOLS.find((tool) => tool.keyword === "percentage calculator")?.href,
      "/math/percentage-calculator",
    );
    assert.ok(keywordAlreadyPublished("percentage calculator"));
    assert.ok(
      TOOLS.find((tool) => tool.keyword === "percentage calculator")?.aliases.includes("percent change calculator"),
    );
    assert.equal(TOOLS.find((tool) => tool.href === "/math/percentage-calculator")?.cta, "Calculate");
    assert.equal(TOOLS.find((tool) => tool.href === "/math/percentage-calculator")?.title, "Percentage Calculator");
    assert.equal(TOOLS.find((tool) => tool.href === "/math/long-division-calculator")?.category, "math");
    assert.equal(
      TOOLS.find((tool) => tool.keyword === "long division calculator")?.href,
      "/math/long-division-calculator",
    );
    assert.ok(keywordAlreadyPublished("long division calculator"));
    assert.equal(TOOLS.find((tool) => tool.href === "/math/long-division-calculator")?.title, "Long Division Calculator");
    assert.equal(TOOLS.find((tool) => tool.href === "/math/lcm-calculator")?.category, "math");
    assert.equal(TOOLS.find((tool) => tool.keyword === "lcm calculator")?.href, "/math/lcm-calculator");
    assert.ok(keywordAlreadyPublished("lcm calculator"));
    assert.equal(TOOLS.find((tool) => tool.href === "/math/lcm-calculator")?.title, "LCM Calculator");
    assert.equal(
      TOOLS.find((tool) => tool.keyword === "quadratic formula calculator")?.href,
      "/math/quadratic-formula-calculator",
    );
    assert.ok(keywordAlreadyPublished("quadratic formula calculator"));
    assert.equal(TOOLS.find((tool) => tool.href === "/math/quadratic-formula-calculator")?.category, "math");
    assert.equal(TOOLS.find((tool) => tool.keyword === "square root calculator")?.href, "/math/square-root-calculator");
    assert.ok(keywordAlreadyPublished("square root calculator"));
    assert.equal(TOOLS.find((tool) => tool.href === "/math/square-root-calculator")?.category, "math");
    assert.equal(TOOLS.find((tool) => tool.keyword === "scientific notation calculator")?.href, "/math/scientific-notation-calculator");
    assert.ok(keywordAlreadyPublished("scientific notation calculator"));
    assert.equal(TOOLS.find((tool) => tool.href === "/math/scientific-notation-calculator")?.category, "math");
    assert.equal(TOOLS.find((tool) => tool.keyword === "exponent calculator")?.href, "/math/exponent-calculator");
    assert.ok(keywordAlreadyPublished("exponent calculator"));
    assert.equal(TOOLS.find((tool) => tool.href === "/math/exponent-calculator")?.category, "math");
    assert.equal(TOOLS.find((tool) => tool.keyword === "rounding calculator")?.href, "/math/rounding-calculator");
    assert.ok(keywordAlreadyPublished("rounding calculator"));
    assert.equal(TOOLS.find((tool) => tool.href === "/math/rounding-calculator")?.category, "math");
    assert.equal(TOOLS.find((tool) => tool.keyword === "significant figures calculator")?.href, "/math/significant-figures-calculator");
    assert.ok(keywordAlreadyPublished("significant figures calculator"));
    assert.equal(TOOLS.find((tool) => tool.href === "/math/significant-figures-calculator")?.category, "math");
    assert.equal(TOOLS.find((tool) => tool.keyword === "circumference calculator")?.href, "/math/circumference-calculator");
    assert.ok(keywordAlreadyPublished("circumference calculator"));
    assert.equal(TOOLS.find((tool) => tool.href === "/math/circumference-calculator")?.category, "math");
    assert.equal(TOOLS.find((tool) => tool.keyword === "rule of 72 calculator")?.href, "/finance/rule-of-72-calculator");
    assert.ok(keywordAlreadyPublished("rule of 72 calculator"));
    assert.equal(TOOLS.find((tool) => tool.href === "/finance/rule-of-72-calculator")?.category, "finance");
    assert.ok(
      TOOLS.find((tool) => tool.href === "/finance/rule-of-72-calculator")?.aliases.includes(
        "doubling time calculator",
      ),
    );

    assert.equal(TOOLS.find((tool) => tool.keyword === "prorated rent calculator")?.href, "/finance/prorated-rent-calculator");
    assert.ok(keywordAlreadyPublished("prorated rent calculator"));
    assert.equal(TOOLS.find((tool) => tool.href === "/finance/prorated-rent-calculator")?.category, "finance");
    assert.equal(TOOLS.find((tool) => tool.keyword === "cap rate calculator")?.href, "/finance/cap-rate-calculator");
    assert.ok(keywordAlreadyPublished("cap rate calculator"));
    assert.equal(TOOLS.find((tool) => tool.keyword === "net worth calculator")?.href, "/finance/net-worth-calculator");
    assert.ok(keywordAlreadyPublished("net worth calculator"));
    assert.equal(TOOLS.find((tool) => tool.href === "/finance/net-worth-calculator")?.category, "finance");
    assert.equal(TOOLS.find((tool) => tool.keyword === "html formatter")?.href, "/dev/html-formatter");
    assert.ok(keywordAlreadyPublished("html formatter"));
    assert.equal(TOOLS.find((tool) => tool.href === "/dev/html-formatter")?.category, "dev");
    assert.equal(TOOLS.find((tool) => tool.keyword === "pythagorean theorem calculator")?.href, "/math/pythagorean-theorem-calculator");
    assert.ok(keywordAlreadyPublished("pythagorean theorem calculator"));
    assert.equal(TOOLS.find((tool) => tool.href === "/math/pythagorean-theorem-calculator")?.category, "math");
    assert.equal(TOOLS.find((tool) => tool.keyword === "watts to amps")?.href, "/convert/watts-to-amps");
    assert.ok(keywordAlreadyPublished("watts to amps"));
    assert.equal(TOOLS.find((tool) => tool.href === "/convert/watts-to-amps")?.category, "convert");
    assert.equal(TOOLS.find((tool) => tool.href === "/convert/watts-to-amps")?.cta, "Convert");
    assert.equal(TOOLS.find((tool) => tool.keyword === "voltage drop calculator")?.href, "/home/voltage-drop-calculator");
    assert.ok(keywordAlreadyPublished("voltage drop calculator"));
    assert.equal(TOOLS.find((tool) => tool.href === "/home/voltage-drop-calculator")?.category, "home");
    assert.equal(TOOLS.find((tool) => tool.keyword === "debt payoff calculator")?.href, "/finance/debt-payoff-calculator");
    assert.ok(keywordAlreadyPublished("debt payoff calculator"));
    assert.equal(TOOLS.find((tool) => tool.href === "/finance/debt-payoff-calculator")?.category, "finance");
    assert.equal(TOOLS.find((tool) => tool.keyword === "present value calculator")?.href, "/finance/present-value-calculator");
    assert.ok(keywordAlreadyPublished("present value calculator"));
    assert.equal(TOOLS.find((tool) => tool.href === "/finance/present-value-calculator")?.category, "finance");
    assert.equal(TOOLS.find((tool) => tool.href === "/finance/cap-rate-calculator")?.category, "finance");
    assert.equal(TOOLS.find((tool) => tool.keyword === "roof pitch calculator")?.href, "/home/roof-pitch-calculator");
    assert.ok(keywordAlreadyPublished("roof pitch calculator"));
    assert.equal(TOOLS.find((tool) => tool.href === "/home/roof-pitch-calculator")?.category, "home");
    assert.equal(TOOLS.find((tool) => tool.keyword === "xml formatter")?.href, "/dev/xml-formatter");
    assert.ok(keywordAlreadyPublished("xml formatter"));
    assert.equal(TOOLS.find((tool) => tool.href === "/dev/xml-formatter")?.category, "dev");
    assert.equal(TOOLS.find((tool) => tool.keyword === "unix timestamp converter")?.href, "/dev/unix-timestamp-converter");
    assert.ok(keywordAlreadyPublished("unix timestamp converter"));
    assert.equal(TOOLS.find((tool) => tool.href === "/dev/unix-timestamp-converter")?.category, "dev");
    assert.equal(TOOLS.find((tool) => tool.href === "/dev/unix-timestamp-converter")?.cta, "Convert");
    assert.ok(
      TOOLS.find((tool) => tool.keyword === "unix timestamp converter")?.aliases.includes(
        "epoch converter",
      ),
    );
    assert.equal(TOOLS.find((tool) => tool.keyword === "gpa calculator")?.href, "/math/gpa-calculator");
    assert.ok(keywordAlreadyPublished("gpa calculator"));
    assert.equal(TOOLS.find((tool) => tool.href === "/math/gpa-calculator")?.category, "math");
    assert.equal(TOOLS.find((tool) => tool.keyword === "insulation calculator")?.href, "/home/insulation-calculator");
    assert.ok(keywordAlreadyPublished("insulation calculator"));
    assert.equal(TOOLS.find((tool) => tool.href === "/home/insulation-calculator")?.category, "home");
    assert.equal(TOOLS.find((tool) => tool.keyword === "confidence interval calculator")?.href, "/math/confidence-interval-calculator");
    assert.ok(keywordAlreadyPublished("confidence interval calculator"));
    assert.equal(TOOLS.find((tool) => tool.href === "/math/confidence-interval-calculator")?.category, "math");
    assert.equal(TOOLS.find((tool) => tool.keyword === "volume calculator")?.href, "/math/volume-calculator");
    assert.ok(keywordAlreadyPublished("volume calculator"));
    assert.equal(TOOLS.find((tool) => tool.href === "/math/volume-calculator")?.category, "math");
    assert.equal(TOOLS.find((tool) => tool.keyword === "standard form calculator")?.href, "/math/standard-form-calculator");
    assert.ok(keywordAlreadyPublished("standard form calculator"));
    assert.equal(TOOLS.find((tool) => tool.href === "/math/standard-form-calculator")?.category, "math");
    assert.equal(TOOLS.find((tool) => tool.keyword === "interquartile range calculator")?.href, "/math/iqr-calculator");
    assert.ok(keywordAlreadyPublished("interquartile range calculator"));
    assert.equal(TOOLS.find((tool) => tool.href === "/math/iqr-calculator")?.category, "math");
    assert.equal(TOOLS.find((tool) => tool.keyword === "p value calculator")?.href, "/math/p-value-calculator");
    assert.ok(keywordAlreadyPublished("p value calculator"));
    assert.equal(TOOLS.find((tool) => tool.href === "/math/p-value-calculator")?.category, "math");
    assert.equal(TOOLS.find((tool) => tool.keyword === "log calculator")?.href, "/math/log-calculator");
    assert.ok(keywordAlreadyPublished("log calculator"));
    assert.equal(TOOLS.find((tool) => tool.href === "/math/log-calculator")?.category, "math");
    assert.equal(TOOLS.find((tool) => tool.keyword === "system of equations calculator")?.href, "/math/system-of-equations-calculator");
    assert.ok(keywordAlreadyPublished("system of equations calculator"));
    assert.ok(
      TOOLS.find((tool) => tool.keyword === "system of equations calculator")?.aliases.includes(
        "solve system of equations calculator",
      ),
    );
    assert.ok(
      TOOLS.find((tool) => tool.keyword === "system of equations calculator")?.aliases.includes(
        "systems of equations calculator",
      ),
    );
    assert.equal(keywordAlreadyPublished("solve system of equations calculator"), false);
    assert.equal(keywordAlreadyPublished("systems of equations calculator"), false);
    assert.equal(TOOLS.find((tool) => tool.href === "/math/system-of-equations-calculator")?.category, "math");
    assert.equal(TOOLS.find((tool) => tool.keyword === "mean median mode calculator")?.href, "/math/mean-median-mode-calculator");
    assert.ok(keywordAlreadyPublished("mean median mode calculator"));
    assert.equal(TOOLS.find((tool) => tool.href === "/math/mean-median-mode-calculator")?.category, "math");
    assert.equal(TOOLS.find((tool) => tool.keyword === "heloc calculator")?.href, "/finance/heloc-calculator");
    assert.equal(TOOLS.find((tool) => tool.keyword === "dividend calculator")?.href, "/finance/dividend-calculator");
    assert.ok(keywordAlreadyPublished("dividend calculator"));
    assert.equal(TOOLS.find((tool) => tool.href === "/finance/dividend-calculator")?.category, "finance");
    assert.equal(TOOLS.find((tool) => tool.keyword === "credit card payoff calculator")?.href, "/finance/credit-card-payoff-calculator");
    assert.ok(keywordAlreadyPublished("credit card payoff calculator"));
    assert.equal(TOOLS.find((tool) => tool.href === "/finance/credit-card-payoff-calculator")?.category, "finance");
    assert.equal(TOOLS.find((tool) => tool.keyword === "pay raise calculator")?.href, "/finance/pay-raise-calculator");
    assert.ok(keywordAlreadyPublished("pay raise calculator"));
    assert.equal(TOOLS.find((tool) => tool.href === "/finance/pay-raise-calculator")?.category, "finance");
    assert.ok(keywordAlreadyPublished("heloc calculator"));
    assert.equal(TOOLS.find((tool) => tool.href === "/finance/heloc-calculator")?.category, "finance");
    assert.ok(
      TOOLS.find((tool) => tool.href === "/finance/heloc-calculator")?.aliases.includes(
        "heloc payment calculator",
      ),
    );

    assert.deepEqual(TOOLS.find((tool) => tool.href === "/dev/sql-formatter")?.aliases, []);
    assert.equal(TOOLS.find((tool) => tool.href === "/dev/sql-formatter")?.cta, "Format");
    assert.equal(TOOLS.find((tool) => tool.href === "/dev/sql-formatter")?.category, "dev");
    assert.equal(
      TOOLS.find((tool) => tool.href === "/finance/paycheck-calculator-hourly")?.cta,
      "Calculate",
    );
    assert.equal(
      TOOLS.find((tool) => tool.href === "/seo/robots-txt-builder")?.cta,
      "Generate",
    );
    assert.equal(
      TOOLS.find((tool) => tool.keyword === "heic to png converter")?.href,
      "/convert/heic-to-png",
    );
    assert.ok(keywordAlreadyPublished("heic to png converter"));
    assert.equal(TOOLS.find((tool) => tool.href === "/convert/heic-to-png")?.cta, "Convert");
    assert.equal(
      TOOLS.find((tool) => tool.keyword === "heic to pdf converter")?.href,
      "/convert/heic-to-pdf",
    );
    assert.ok(keywordAlreadyPublished("heic to pdf converter"));
    assert.equal(TOOLS.find((tool) => tool.href === "/convert/heic-to-pdf")?.cta, "Convert");
    assert.equal(
      TOOLS.find((tool) => tool.keyword === "excel to pdf converter")?.href,
      "/convert/excel-to-pdf",
    );
    assert.ok(keywordAlreadyPublished("excel to pdf converter"));
    assert.equal(TOOLS.find((tool) => tool.href === "/convert/excel-to-pdf")?.cta, "Convert");
    assert.equal(
      TOOLS.find((tool) => tool.keyword === "png to jpg")?.href,
      "/convert/png-to-jpg",
    );
    assert.ok(keywordAlreadyPublished("png to jpg"));
    assert.ok(
      TOOLS.find((tool) => tool.keyword === "png to jpg")?.aliases.includes(
        "png to jpg converter",
      ),
    );
    assert.ok(
      TOOLS.find((tool) => tool.keyword === "png to jpg")?.aliases.includes(
        "convert png to jpg",
      ),
    );
    assert.equal(TOOLS.find((tool) => tool.href === "/convert/png-to-jpg")?.cta, "Convert");
    assert.equal(
      TOOLS.find((tool) => tool.keyword === "mm to inches calculator")?.href,
      "/convert/mm-to-inches-calculator",
    );
    assert.ok(keywordAlreadyPublished("mm to inches calculator"));
    assert.ok(
      TOOLS.find((tool) => tool.keyword === "mm to inches calculator")?.aliases.includes(
        "mm to inches",
      ),
    );
    assert.ok(
      TOOLS.find((tool) => tool.keyword === "mm to inches calculator")?.aliases.includes(
        "millimeters to inches",
      ),
    );
    assert.ok(
      TOOLS.find((tool) => tool.keyword === "mm to inches calculator")?.aliases.includes(
        "mm to in converter",
      ),
    );
    assert.equal(
      TOOLS.find((tool) => tool.href === "/convert/mm-to-inches-calculator")?.cta,
      "Convert",
    );
    assert.equal(
      TOOLS.find((tool) => tool.href === "/convert/mm-to-inches-calculator")?.category,
      "convert",
    );
    assert.equal(
      TOOLS.find((tool) => tool.href === "/convert/mm-to-inches-calculator")?.title,
      "Mm to Inches Calculator",
    );
    assert.equal(
      TOOLS.find((tool) => tool.href === "/convert/mm-to-inches-calculator")?.shortTitle,
      "Mm to Inches",
    );
    assert.equal(
      TOOLS.find((tool) => tool.keyword === "cubic yard calculator")?.href,
      "/convert/cubic-yard-calculator",
    );
    assert.ok(keywordAlreadyPublished("cubic yard calculator"));
    assert.ok(
      TOOLS.find((tool) => tool.keyword === "cubic yard calculator")?.aliases.includes(
        "cubic yards calculator",
      ),
    );
    assert.ok(
      TOOLS.find((tool) => tool.keyword === "cubic yard calculator")?.aliases.includes(
        "mulch calculator",
      ),
    );
    assert.equal(
      TOOLS.find((tool) => tool.href === "/convert/cubic-yard-calculator")?.cta,
      "Calculate",
    );
    assert.equal(
      TOOLS.find((tool) => tool.href === "/convert/cubic-yard-calculator")?.category,
      "convert",
    );
    assert.equal(
      TOOLS.find((tool) => tool.href === "/convert/cubic-yard-calculator")?.title,
      "Cubic Yard Calculator",
    );
    assert.equal(keywordAlreadyPublished("mm to inches"), false);
    assert.equal(
      TOOLS.find((tool) => tool.keyword === "emergency fund calculator")?.href,
      "/finance/emergency-fund-calculator",
    );
    assert.ok(keywordAlreadyPublished("emergency fund calculator"));
    assert.equal(
      TOOLS.find((tool) => tool.href === "/finance/emergency-fund-calculator")?.cta,
      "Calculate",
    );
    assert.equal(
      TOOLS.find((tool) => tool.keyword === "mortgage recast calculator")?.href,
      "/finance/mortgage-recast-calculator",
    );
    assert.ok(keywordAlreadyPublished("mortgage recast calculator"));
    assert.ok(
      TOOLS.find((tool) => tool.keyword === "mortgage recast calculator")?.aliases.includes(
        "recast mortgage calculator",
      ),
    );
    assert.equal(
      TOOLS.find((tool) => tool.href === "/finance/mortgage-recast-calculator")?.cta,
      "Calculate",
    );
    assert.equal(
      TOOLS.find((tool) => tool.keyword === "refinance calculator auto loan")?.href,
      "/finance/auto-loan-refinance-calculator",
    );
    assert.ok(keywordAlreadyPublished("refinance calculator auto loan"));
    assert.ok(
      TOOLS.find((tool) => tool.keyword === "refinance calculator auto loan")?.aliases.includes(
        "auto refinance calculator",
      ),
    );
    assert.ok(
      TOOLS.find((tool) => tool.keyword === "refinance calculator auto loan")?.aliases.includes(
        "car loan refinance calculator",
      ),
    );
    assert.equal(
      TOOLS.find((tool) => tool.href === "/finance/auto-loan-refinance-calculator")?.cta,
      "Calculate",
    );
    assert.equal(
      TOOLS.find((tool) => tool.keyword === "real estate commission calculator")?.href,
      "/finance/real-estate-commission-calculator",
    );
    assert.ok(keywordAlreadyPublished("real estate commission calculator"));
    assert.ok(
      TOOLS.find((tool) => tool.keyword === "real estate commission calculator")?.aliases.includes(
        "realtor commission calculator",
      ),
    );
    assert.ok(
      TOOLS.find((tool) => tool.keyword === "real estate commission calculator")?.aliases.includes(
        "home sale commission calculator",
      ),
    );
    assert.equal(
      TOOLS.find((tool) => tool.href === "/finance/real-estate-commission-calculator")?.cta,
      "Calculate",
    );
    assert.equal(
      TOOLS.find((tool) => tool.keyword === "credit utilization calculator")?.href,
      "/finance/credit-utilization-calculator",
    );
    assert.ok(keywordAlreadyPublished("credit utilization calculator"));
    assert.ok(
      TOOLS.find((tool) => tool.keyword === "credit utilization calculator")?.aliases.includes(
        "credit utilization ratio calculator",
      ),
    );
    assert.ok(
      TOOLS.find((tool) => tool.keyword === "credit utilization calculator")?.aliases.includes(
        "credit card utilization calculator",
      ),
    );
    assert.equal(
      TOOLS.find((tool) => tool.href === "/finance/credit-utilization-calculator")?.cta,
      "Calculate",
    );
    assert.equal(
      TOOLS.find((tool) => tool.keyword === "403b calculator")?.href,
      "/finance/403b-calculator",
    );
    assert.ok(keywordAlreadyPublished("403b calculator"));
    assert.ok(
      TOOLS.find((tool) => tool.keyword === "403b calculator")?.aliases.includes(
        "403b contribution calculator",
      ),
    );
    assert.ok(
      TOOLS.find((tool) => tool.keyword === "403b calculator")?.aliases.includes(
        "403 b calculator",
      ),
    );
    assert.equal(
      TOOLS.find((tool) => tool.href === "/finance/403b-calculator")?.cta,
      "Calculate",
    );
    assert.equal(
      TOOLS.find((tool) => tool.keyword === "monthly budget template")?.href,
      "/finance/monthly-budget-template",
    );
    assert.ok(keywordAlreadyPublished("monthly budget template"));
    assert.ok(
      TOOLS.find((tool) => tool.keyword === "monthly budget template")?.aliases.includes(
        "monthly budget planner",
      ),
    );
    assert.ok(
      TOOLS.find((tool) => tool.keyword === "monthly budget template")?.aliases.includes(
        "budget template monthly",
      ),
    );
    assert.equal(
      TOOLS.find((tool) => tool.href === "/finance/monthly-budget-template")?.cta,
      "Calculate",
    );
    assert.equal(
      TOOLS.find((tool) => tool.keyword === "vat number validator")?.href,
      "/finance/vat-number-validator",
    );
    assert.ok(keywordAlreadyPublished("vat number validator"));
    assert.ok(
      TOOLS.find((tool) => tool.keyword === "vat number validator")?.aliases.includes(
        "vat number checker",
      ),
    );
    assert.ok(
      TOOLS.find((tool) => tool.keyword === "vat number validator")?.aliases.includes(
        "eu vat validator",
      ),
    );
    assert.ok(
      TOOLS.find((tool) => tool.keyword === "vat number validator")?.aliases.includes(
        "vat checker",
      ),
    );
    assert.equal(
      TOOLS.find((tool) => tool.href === "/finance/vat-number-validator")?.cta,
      "Validate",
    );
    assert.equal(keywordAlreadyPublished("vat number checker"), false);
    assert.equal(
      TOOLS.find((tool) => tool.keyword === "break even sales calculator")?.href,
      "/finance/break-even-sales-calculator",
    );
    assert.ok(keywordAlreadyPublished("break even sales calculator"));
    assert.ok(
      TOOLS.find((tool) => tool.keyword === "break even sales calculator")?.aliases.includes(
        "break even calculator",
      ),
    );
    assert.ok(
      TOOLS.find((tool) => tool.keyword === "break even sales calculator")?.aliases.includes(
        "break-even point calculator",
      ),
    );
    assert.equal(
      TOOLS.find((tool) => tool.href === "/finance/break-even-sales-calculator")?.cta,
      "Calculate",
    );
    assert.equal(keywordAlreadyPublished("break even calculator"), false);
    assert.equal(
      TOOLS.find((tool) => tool.keyword === "bottleneck calculator")?.href,
      "/finance/bottleneck-calculator",
    );
    assert.ok(keywordAlreadyPublished("bottleneck calculator"));
    assert.ok(
      TOOLS.find((tool) => tool.keyword === "bottleneck calculator")?.aliases.includes(
        "theory of constraints calculator",
      ),
    );
    assert.ok(
      TOOLS.find((tool) => tool.keyword === "bottleneck calculator")?.aliases.includes(
        "throughput calculator",
      ),
    );
    assert.ok(
      TOOLS.find((tool) => tool.keyword === "bottleneck calculator")?.aliases.includes(
        "constraint calculator",
      ),
    );
    assert.equal(
      TOOLS.find((tool) => tool.href === "/finance/bottleneck-calculator")?.cta,
      "Calculate",
    );
    assert.equal(
      TOOLS.find((tool) => tool.href === "/finance/bottleneck-calculator")?.category,
      "finance",
    );
    assert.equal(
      TOOLS.find((tool) => tool.href === "/finance/bottleneck-calculator")?.title,
      "Bottleneck Calculator",
    );
    assert.equal(keywordAlreadyPublished("theory of constraints calculator"), false);
    assert.equal(
      TOOLS.find((tool) => tool.keyword === "overtime calculator")?.href,
      "/finance/overtime-calculator",
    );
    assert.ok(keywordAlreadyPublished("overtime calculator"));
    assert.ok(
      TOOLS.find((tool) => tool.keyword === "overtime calculator")?.aliases.includes(
        "overtime pay calculator",
      ),
    );
    assert.ok(
      TOOLS.find((tool) => tool.keyword === "overtime calculator")?.aliases.includes(
        "time and a half calculator",
      ),
    );
    assert.ok(
      TOOLS.find((tool) => tool.keyword === "overtime calculator")?.aliases.includes(
        "ot calculator",
      ),
    );
    assert.equal(
      TOOLS.find((tool) => tool.href === "/finance/overtime-calculator")?.cta,
      "Calculate",
    );
    assert.equal(
      TOOLS.find((tool) => tool.href === "/finance/overtime-calculator")?.category,
      "finance",
    );
    assert.equal(
      TOOLS.find((tool) => tool.href === "/finance/overtime-calculator")?.title,
      "Overtime Calculator",
    );
    assert.equal(keywordAlreadyPublished("overtime pay calculator"), false);
    assert.equal(keywordAlreadyPublished("time and a half calculator"), false);
    assert.equal(keywordAlreadyPublished("throughput calculator"), false);
    assert.equal(
      TOOLS.find((tool) => tool.keyword === "apr calculator")?.href,
      "/finance/apr-calculator",
    );
    assert.ok(keywordAlreadyPublished("apr calculator"));
    assert.ok(
      TOOLS.find((tool) => tool.keyword === "apr calculator")?.aliases.includes(
        "loan apr calculator",
      ),
    );
    assert.ok(
      TOOLS.find((tool) => tool.keyword === "apr calculator")?.aliases.includes(
        "annual percentage rate calculator",
      ),
    );
    assert.equal(
      TOOLS.find((tool) => tool.href === "/finance/apr-calculator")?.cta,
      "Calculate",
    );
    assert.equal(
      TOOLS.find((tool) => tool.href === "/finance/apr-calculator")?.category,
      "finance",
    );
    assert.equal(
      TOOLS.find((tool) => tool.href === "/finance/apr-calculator")?.title,
      "APR Calculator",
    );
    assert.equal(keywordAlreadyPublished("loan apr calculator"), false);
    assert.equal(keywordAlreadyPublished("annual percentage rate calculator"), false);
    assert.equal(
      TOOLS.find((tool) => tool.keyword === "json to csv")?.href,
      "/convert/json-to-csv",
    );
    assert.ok(keywordAlreadyPublished("json to csv"));
    assert.ok(
      TOOLS.find((tool) => tool.keyword === "json to csv")?.aliases.includes(
        "json to csv converter",
      ),
    );
    assert.ok(
      TOOLS.find((tool) => tool.keyword === "json to csv")?.aliases.includes(
        "convert json to csv",
      ),
    );
    assert.equal(
      TOOLS.find((tool) => tool.href === "/convert/json-to-csv")?.cta,
      "Convert",
    );
    assert.equal(
      TOOLS.find((tool) => tool.href === "/convert/json-to-csv")?.category,
      "convert",
    );
    assert.equal(
      TOOLS.find((tool) => tool.href === "/convert/json-to-csv")?.title,
      "JSON to CSV Converter",
    );
    assert.equal(keywordAlreadyPublished("json to csv converter"), false);
    assert.equal(keywordAlreadyPublished("convert json to csv"), false);
    assert.equal(
      TOOLS.find((tool) => tool.keyword === "csv to excel")?.href,
      "/convert/csv-to-excel",
    );
    assert.ok(keywordAlreadyPublished("csv to excel"));
    assert.ok(
      TOOLS.find((tool) => tool.keyword === "csv to excel")?.aliases.includes(
        "csv to excel converter",
      ),
    );
    assert.ok(
      TOOLS.find((tool) => tool.keyword === "csv to excel")?.aliases.includes(
        "convert csv to excel",
      ),
    );
    assert.ok(
      TOOLS.find((tool) => tool.keyword === "csv to excel")?.aliases.includes(
        "csv to xlsx",
      ),
    );
    assert.equal(
      TOOLS.find((tool) => tool.href === "/convert/csv-to-excel")?.cta,
      "Convert",
    );
    assert.equal(
      TOOLS.find((tool) => tool.href === "/convert/csv-to-excel")?.category,
      "convert",
    );
    assert.equal(
      TOOLS.find((tool) => tool.href === "/convert/csv-to-excel")?.title,
      "CSV to Excel Converter",
    );
    assert.equal(keywordAlreadyPublished("csv to excel converter"), false);
    assert.equal(keywordAlreadyPublished("convert csv to excel"), false);
    assert.equal(
      TOOLS.find((tool) => tool.keyword === "student loan refinance calculator")?.href,
      "/finance/student-loan-refinance-calculator",
    );
    assert.ok(keywordAlreadyPublished("student loan refinance calculator"));
    assert.ok(
      TOOLS.find((tool) => tool.keyword === "student loan refinance calculator")?.aliases.includes(
        "student loan refinancing calculator",
      ),
    );
    assert.ok(
      TOOLS.find((tool) => tool.keyword === "student loan refinance calculator")?.aliases.includes(
        "refinance student loan calculator",
      ),
    );
    assert.equal(
      TOOLS.find((tool) => tool.href === "/finance/student-loan-refinance-calculator")?.cta,
      "Calculate",
    );
    assert.equal(keywordAlreadyPublished("student loan refinancing calculator"), false);
    assert.equal(
      TOOLS.find((tool) => tool.keyword === "balance transfer calculator")?.href,
      "/finance/balance-transfer-calculator",
    );
    assert.ok(keywordAlreadyPublished("balance transfer calculator"));
    assert.ok(
      TOOLS.find((tool) => tool.keyword === "balance transfer calculator")?.aliases.includes(
        "credit card balance transfer calculator",
      ),
    );
    assert.ok(
      TOOLS.find((tool) => tool.keyword === "balance transfer calculator")?.aliases.includes(
        "balance transfer fee calculator",
      ),
    );
    assert.equal(
      TOOLS.find((tool) => tool.href === "/finance/balance-transfer-calculator")?.cta,
      "Calculate",
    );
    assert.equal(keywordAlreadyPublished("balance transfer fee calculator"), false);
    assert.equal(
      TOOLS.find((tool) => tool.keyword === "purchasing power calculator")?.href,
      "/finance/purchasing-power-calculator",
    );
    assert.ok(keywordAlreadyPublished("purchasing power calculator"));
    assert.ok(
      TOOLS.find((tool) => tool.keyword === "purchasing power calculator")?.aliases.includes(
        "inflation purchasing power calculator",
      ),
    );
    assert.ok(
      TOOLS.find((tool) => tool.keyword === "purchasing power calculator")?.aliases.includes(
        "buying power calculator",
      ),
    );
    assert.equal(
      TOOLS.find((tool) => tool.href === "/finance/purchasing-power-calculator")?.cta,
      "Calculate",
    );
    assert.equal(keywordAlreadyPublished("buying power calculator"), false);
    assert.equal(
      TOOLS.find((tool) => tool.keyword === "straight line depreciation calculator")?.href,
      "/finance/straight-line-depreciation-calculator",
    );
    assert.ok(keywordAlreadyPublished("straight line depreciation calculator"));
    assert.ok(
      TOOLS.find((tool) => tool.keyword === "straight line depreciation calculator")?.aliases.includes(
        "straight-line depreciation calculator",
      ),
    );
    assert.ok(
      TOOLS.find((tool) => tool.keyword === "straight line depreciation calculator")?.aliases.includes(
        "sl depreciation",
      ),
    );
    assert.equal(
      TOOLS.find((tool) => tool.href === "/finance/straight-line-depreciation-calculator")?.cta,
      "Calculate",
    );
    assert.equal(keywordAlreadyPublished("straight-line depreciation calculator"), false);
    assert.equal(
      TOOLS.find((tool) => tool.keyword === "markup calculator")?.href,
      "/finance/markup-calculator",
    );
    assert.ok(keywordAlreadyPublished("markup calculator"));
    assert.deepEqual(TOOLS.find((tool) => tool.href === "/finance/markup-calculator")?.aliases, []);
    assert.equal(TOOLS.find((tool) => tool.href === "/finance/markup-calculator")?.cta, "Calculate");
    assert.equal(TOOLS.find((tool) => tool.href === "/finance/markup-calculator")?.category, "finance");
    assert.equal(keywordAlreadyPublished("markup percentage calculator"), false);
    assert.equal(TOOLS.find((tool) => tool.keyword === "margin calculator")?.href, "/finance/margin-calculator");
    assert.ok(keywordAlreadyPublished("margin calculator"));
    assert.equal(TOOLS.find((tool) => tool.href === "/finance/margin-calculator")?.category, "finance");
    assert.equal(
      TOOLS.find((tool) => tool.keyword === "simple interest calculator")?.href,
      "/finance/simple-interest-calculator",
    );
    assert.ok(keywordAlreadyPublished("simple interest calculator"));
    assert.equal(TOOLS.find((tool) => tool.href === "/finance/simple-interest-calculator")?.category, "finance");
    assert.equal(
      TOOLS.find((tool) => tool.keyword === "cd rate calculator")?.href,
      "/finance/cd-rate-calculator",
    );
    assert.ok(keywordAlreadyPublished("cd rate calculator"));
    assert.deepEqual(TOOLS.find((tool) => tool.href === "/finance/cd-rate-calculator")?.aliases, []);
    assert.equal(TOOLS.find((tool) => tool.href === "/finance/cd-rate-calculator")?.cta, "Calculate");
    assert.equal(TOOLS.find((tool) => tool.href === "/finance/cd-rate-calculator")?.category, "finance");
    assert.equal(TOOLS.find((tool) => tool.href === "/finance/cd-rate-calculator")?.title, "CD Rate Calculator");
    assert.equal(
      TOOLS.find((tool) => tool.keyword === "percent off calculator")?.href,
      "/finance/percent-off-calculator",
    );
    assert.ok(keywordAlreadyPublished("percent off calculator"));
    assert.ok(
      TOOLS.find((tool) => tool.href === "/finance/percent-off-calculator")?.aliases.includes(
        "percentage off calculator",
      ),
    );
    assert.ok(
      TOOLS.find((tool) => tool.href === "/finance/percent-off-calculator")?.aliases.includes(
        "percent discount calculator",
      ),
    );
    assert.equal(TOOLS.find((tool) => tool.href === "/finance/percent-off-calculator")?.cta, "Calculate");
    assert.equal(TOOLS.find((tool) => tool.href === "/finance/percent-off-calculator")?.category, "finance");
    assert.equal(
      TOOLS.find((tool) => tool.href === "/finance/percent-off-calculator")?.title,
      "Percent Off Calculator",
    );
    assert.equal(keywordAlreadyPublished("percentage off calculator"), false);
    assert.equal(
      TOOLS.find((tool) => tool.keyword === "discount calculator")?.href,
      "/finance/discount-calculator",
    );
    assert.ok(keywordAlreadyPublished("discount calculator"));
    assert.ok(
      TOOLS.find((tool) => tool.href === "/finance/discount-calculator")?.aliases.includes(
        "stacked discount calculator",
      ),
    );
    assert.ok(
      TOOLS.find((tool) => tool.href === "/finance/discount-calculator")?.aliases.includes(
        "successive discount calculator",
      ),
    );
    assert.equal(TOOLS.find((tool) => tool.href === "/finance/discount-calculator")?.cta, "Calculate");
    assert.equal(TOOLS.find((tool) => tool.href === "/finance/discount-calculator")?.category, "finance");
    assert.equal(
      TOOLS.find((tool) => tool.href === "/finance/discount-calculator")?.title,
      "Discount Calculator",
    );
    assert.equal(keywordAlreadyPublished("stacked discount calculator"), false);
    assert.equal(keywordAlreadyPublished("successive discount calculator"), false);
    assert.equal(
      TOOLS.find((tool) => tool.keyword === "future value calculator")?.href,
      "/finance/future-value-calculator",
    );
    assert.ok(keywordAlreadyPublished("future value calculator"));
    assert.ok(
      TOOLS.find((tool) => tool.href === "/finance/future-value-calculator")?.aliases.includes(
        "fv calculator",
      ),
    );
    assert.ok(
      TOOLS.find((tool) => tool.href === "/finance/future-value-calculator")?.aliases.includes(
        "future value of investment calculator",
      ),
    );
    assert.equal(TOOLS.find((tool) => tool.href === "/finance/future-value-calculator")?.cta, "Calculate");
    assert.equal(
      TOOLS.find((tool) => tool.href === "/finance/future-value-calculator")?.category,
      "finance",
    );
    assert.equal(
      TOOLS.find((tool) => tool.href === "/finance/future-value-calculator")?.title,
      "Future Value Calculator",
    );
    assert.equal(keywordAlreadyPublished("fv calculator"), false);
    assert.equal(keywordAlreadyPublished("compound interest calculator"), false);
    assert.equal(
      TOOLS.find((tool) => tool.keyword === "roi calculator")?.href,
      "/finance/roi-calculator",
    );
    assert.ok(keywordAlreadyPublished("roi calculator"));
    assert.ok(
      TOOLS.find((tool) => tool.href === "/finance/roi-calculator")?.aliases.includes(
        "return on investment calculator",
      ),
    );
    assert.ok(
      TOOLS.find((tool) => tool.href === "/finance/roi-calculator")?.aliases.includes(
        "investment roi calculator",
      ),
    );
    assert.equal(TOOLS.find((tool) => tool.href === "/finance/roi-calculator")?.cta, "Calculate");
    assert.equal(
      TOOLS.find((tool) => tool.href === "/finance/roi-calculator")?.category,
      "finance",
    );
    assert.equal(
      TOOLS.find((tool) => tool.href === "/finance/roi-calculator")?.title,
      "ROI Calculator",
    );
    assert.equal(keywordAlreadyPublished("return on investment calculator"), false);
    assert.equal(keywordAlreadyPublished("investment roi calculator"), false);
    assert.equal(
      TOOLS.find((tool) => tool.keyword === "schema markup validator")?.href,
      "/seo/schema-markup-validator",
    );
    assert.ok(keywordAlreadyPublished("schema markup validator"));
    assert.ok(
      TOOLS.find((tool) => tool.keyword === "schema markup validator")?.aliases.includes(
        "schema checker",
      ),
    );
    assert.equal(
      TOOLS.find((tool) => tool.href === "/seo/schema-markup-validator")?.cta,
      "Validate",
    );
    assert.equal(keywordAlreadyPublished("schema checker"), false);
    assert.equal(
      TOOLS.find((tool) => tool.keyword === "domain age checker")?.href,
      "/seo/domain-age-checker",
    );
    assert.ok(keywordAlreadyPublished("domain age checker"));
    assert.ok(
      TOOLS.find((tool) => tool.keyword === "domain age checker")?.aliases.includes(
        "check domain age",
      ),
    );
    assert.ok(
      TOOLS.find((tool) => tool.keyword === "domain age checker")?.aliases.includes(
        "website age checker",
      ),
    );
    assert.ok(
      TOOLS.find((tool) => tool.keyword === "domain age checker")?.aliases.includes(
        "domain age lookup",
      ),
    );
    assert.ok(
      TOOLS.find((tool) => tool.keyword === "domain age checker")?.aliases.includes(
        "whois age checker",
      ),
    );
    assert.equal(
      TOOLS.find((tool) => tool.href === "/seo/domain-age-checker")?.cta,
      "Validate",
    );
    assert.equal(TOOLS.find((tool) => tool.href === "/seo/domain-age-checker")?.category, "seo");
    assert.equal(keywordAlreadyPublished("check domain age"), false);
    assert.equal(
      TOOLS.find((tool) => tool.keyword === "cpm calculator")?.href,
      "/seo/cpm-calculator",
    );
    assert.ok(keywordAlreadyPublished("cpm calculator"));
    assert.ok(
      TOOLS.find((tool) => tool.keyword === "cpm calculator")?.aliases.includes(
        "cost per mille calculator",
      ),
    );
    assert.ok(
      TOOLS.find((tool) => tool.keyword === "cpm calculator")?.aliases.includes(
        "cost per thousand calculator",
      ),
    );
    assert.equal(TOOLS.find((tool) => tool.href === "/seo/cpm-calculator")?.cta, "Calculate");
    assert.equal(TOOLS.find((tool) => tool.href === "/seo/cpm-calculator")?.category, "seo");
    assert.equal(
      TOOLS.find((tool) => tool.href === "/seo/cpm-calculator")?.title,
      "CPM Calculator",
    );
    assert.equal(keywordAlreadyPublished("cost per mille calculator"), false);
    assert.equal(keywordAlreadyPublished("cpc calculator"), false);
    assert.equal(
      TOOLS.find((tool) => tool.keyword === "soft wash mix calculator")?.href,
      "/home/soft-wash-mix-calculator",
    );
    assert.ok(keywordAlreadyPublished("soft wash mix calculator"));
    assert.ok(
      TOOLS.find((tool) => tool.keyword === "soft wash mix calculator")?.aliases.includes(
        "softwash mix calculator",
      ),
    );
    assert.equal(
      TOOLS.find((tool) => tool.href === "/home/soft-wash-mix-calculator")?.cta,
      "Calculate",
    );
    assert.equal(TOOLS.find((tool) => tool.href === "/home/soft-wash-mix-calculator")?.category, "home");
    assert.equal(
      TOOLS.find((tool) => tool.keyword === "house sq ft estimator")?.href,
      "/home/house-sq-ft-estimator",
    );
    assert.ok(keywordAlreadyPublished("house sq ft estimator"));
    assert.ok(
      TOOLS.find((tool) => tool.keyword === "house sq ft estimator")?.aliases.includes(
        "house square footage estimator",
      ),
    );
    assert.equal(
      TOOLS.find((tool) => tool.href === "/home/house-sq-ft-estimator")?.cta,
      "Calculate",
    );
    assert.equal(
      TOOLS.find((tool) => tool.keyword === "vinyl siding cleanability")?.href,
      "/home/vinyl-siding-cleanability",
    );
    assert.ok(keywordAlreadyPublished("vinyl siding cleanability"));
    assert.equal(
      TOOLS.find((tool) => tool.href === "/home/vinyl-siding-cleanability")?.cta,
      "Calculate",
    );
    assert.equal(
      TOOLS.find((tool) => tool.keyword === "roof algae severity")?.href,
      "/home/roof-algae-severity",
    );
    assert.ok(keywordAlreadyPublished("roof algae severity"));
    assert.ok(
      TOOLS.find((tool) => tool.keyword === "roof algae severity")?.aliases.includes(
        "roof algae quiz",
      ),
    );
    assert.equal(
      TOOLS.find((tool) => tool.href === "/home/roof-algae-severity")?.cta,
      "Calculate",
    );
    assert.equal(
      TOOLS.find((tool) => tool.keyword === "roofing calculator")?.href,
      "/home/roofing-calculator",
    );
    assert.ok(keywordAlreadyPublished("roofing calculator"));
    assert.ok(
      TOOLS.find((tool) => tool.keyword === "roofing calculator")?.aliases.includes(
        "roof square calculator",
      ),
    );
    assert.equal(
      TOOLS.find((tool) => tool.href === "/home/roofing-calculator")?.cta,
      "Calculate",
    );
    assert.equal(TOOLS.find((tool) => tool.href === "/home/roofing-calculator")?.category, "home");
    assert.equal(
      TOOLS.find((tool) => tool.href === "/home/roofing-calculator")?.title,
      "Roofing Calculator",
    );
    assert.equal(keywordAlreadyPublished("roof square calculator"), false);
    assert.equal(
      TOOLS.filter((tool) => tool.category === "home").map((tool) => tool.slug).sort().join(","),
      "btu-calculator,cfm-calculator,concrete-calculator,deck-calculator,drywall-calculator,fence-calculator,flooring-calculator,house-sq-ft-estimator,insulation-calculator,roof-algae-severity,roof-pitch-calculator,roofing-calculator,sod-calculator,soft-wash-mix-calculator,square-footage-calculator,stair-calculator,tile-calculator,vinyl-siding-cleanability,voltage-drop-calculator,wallpaper-calculator",
    );
    assert.equal(TOOLS.find((tool) => tool.href === "/home/square-footage-calculator")?.category, "home");
    assert.equal(
      TOOLS.find((tool) => tool.keyword === "square footage calculator")?.href,
      "/home/square-footage-calculator",
    );
    assert.ok(keywordAlreadyPublished("square footage calculator"));
    assert.equal(TOOLS.find((tool) => tool.href === "/home/drywall-calculator")?.category, "home");
    assert.ok(keywordAlreadyPublished("drywall calculator"));
    assert.equal(TOOLS.find((tool) => tool.href === "/home/sod-calculator")?.category, "home");
    assert.ok(keywordAlreadyPublished("sod calculator"));
    assert.equal(TOOLS.find((tool) => tool.href === "/home/tile-calculator")?.category, "home");
    assert.ok(keywordAlreadyPublished("tile calculator"));
    assert.ok(keywordAlreadyPublished("wallpaper calculator"));
    assert.equal(keywordAlreadyPublished("how much wallpaper do i need"), false);
    assert.equal(TOOLS.find((tool) => tool.keyword === "btu calculator")?.href, "/home/btu-calculator");
    assert.ok(keywordAlreadyPublished("btu calculator"));
    assert.equal(TOOLS.find((tool) => tool.href === "/home/btu-calculator")?.category, "home");
    assert.equal(TOOLS.find((tool) => tool.keyword === "stair calculator")?.href, "/home/stair-calculator");
    assert.ok(keywordAlreadyPublished("stair calculator"));
    assert.ok(
      TOOLS.find((tool) => tool.keyword === "drywall calculator")?.aliases.includes("sheetrock calculator"),
    );
    assert.ok(
      TOOLS.find((tool) => tool.keyword === "square footage calculator")?.aliases.includes("sq ft calculator"),
    );
    assert.equal(TOOLS.find((tool) => tool.href === "/home/square-footage-calculator")?.cta, "Calculate");
    assert.equal(
      TOOLS.find((tool) => tool.href === "/home/square-footage-calculator")?.title,
      "Square Footage Calculator",
    );
    assert.notEqual(
      TOOLS.find((tool) => tool.href === "/home/square-footage-calculator")?.title,
      TOOLS.find((tool) => tool.href === "/home/house-sq-ft-estimator")?.title,
    );
  });

  it("does not ship schema.org validator or job cost pages", () => {
    const banned = [
      "validator.schema.org",
      "job cost ballpark",
      "soft wash job cost",
    ];
    for (const keyword of banned) {
      assert.equal(keywordAlreadyPublished(keyword), false);
      assert.equal(
        TOOLS.some((tool) => tool.keyword === keyword || tool.href.includes(keyword.replaceAll(" ", "-"))),
        false,
      );
    }
  });
});

describe("getRelatedTools", () => {
  it("returns at most 8 tools from the same category and never the current page", () => {
    for (const tool of TOOLS) {
      const related = getRelatedTools(tool.href);
      assert.ok(related.length <= 8);
      assert.ok(related.every((item) => item.category === tool.category));
      assert.ok(related.every((item) => item.href !== tool.href));
    }
  });

  it("returns every other convert tool for the mm to inches calculator", () => {
    const related = getRelatedTools("/convert/mm-to-inches-calculator");
    const otherConvertTools = TOOLS.filter(
      (item) => item.category === "convert" && item.href !== "/convert/mm-to-inches-calculator",
    );
    assert.equal(related.length, Math.min(RELATED_TOOLS_LIMIT, otherConvertTools.length));
    if (otherConvertTools.length <= RELATED_TOOLS_LIMIT) {
      assert.deepEqual(
        related.map((item) => item.href).sort(),
        otherConvertTools.map((item) => item.href).sort(),
      );
    }
    assert.ok(related.every((item) => item.category === "convert"));
    assert.equal(
      related.some((item) => item.href === "/convert/mm-to-inches-calculator"),
      false,
    );
  });

  it("returns the 8 nearest finance tools for the date calculator", () => {
    const related = getRelatedTools("/finance/date-calculator");
    assert.deepEqual(
      related.map((tool) => tool.href),
      [
        "/finance/time-card-calculator",
        "/finance/amortization-calculator",
        "/finance/bottleneck-calculator",
        "/finance/tip-calculator",
        "/finance/break-even-sales-calculator",
        "/finance/overtime-calculator",
        "/finance/vat-number-validator",
        "/finance/apr-calculator",
      ],
    );
  });

  it("returns all other tools when a category has fewer than 8 others", () => {
    const related = getRelatedTools("/seo/utm-builder");
    assert.equal(related.length, 4);
    assert.ok(related.every((item) => item.category === "seo"));
  });
});
