import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  computeCfm,
  cfmToCubicMetersPerHour,
  cfmToLitersPerSecond,
  roundDuctAreaSqIn,
  formatCfm,
  type CfmInput,
} from "./cfm.ts";
import { EXAMPLES } from "../data/examples.ts";
import { TOOLS, keywordAlreadyPublished } from "./tools.ts";
import { toolTitle } from "./seo.ts";

const base: CfmInput = {
  mode: "ach",
  length: "12",
  width: "10",
  height: "8",
  ach: "6",
  cfm: "50",
  ductShape: "round",
  diameter: "6",
  ductWidth: "12",
  ductHeight: "8",
  velocity: "700",
  ductCfm: "400",
};

const near = (a: number, b: number, eps = 1e-6) => assert.ok(Math.abs(a - b) < eps, `${a} != ${b}`);

describe("cfm formulas", () => {
  it("12 × 10 × 8 ft room at 6 ACH = 96 CFM", () => {
    const r = computeCfm(base);
    assert.ok(r.valid);
    if (r.valid && r.kind === "room") {
      near(r.volumeCuFt, 960);
      near(r.floorSqFt, 120);
      near(r.cfm, 96);
      near(r.ach, 6);
      assert.equal(formatCfm(r.cubicMetersPerHour), "163.11");
    }
  });

  it("50 CFM fan in an 8 × 5 × 8 ft bathroom = 9.375 ACH", () => {
    const r = computeCfm({ ...base, mode: "cfm", length: "8", width: "5", height: "8", cfm: "50" });
    assert.ok(r.valid);
    if (r.valid && r.kind === "room") {
      near(r.volumeCuFt, 320);
      near(r.ach, 9.375);
    }
  });

  it("6 in round duct at 700 ft/min = 137.44 CFM", () => {
    const r = computeCfm({ ...base, mode: "duct-velocity" });
    assert.ok(r.valid);
    if (r.valid && r.kind === "duct") {
      near(r.areaSqIn, Math.PI * 9);
      near(r.cfm, 137.4446786, 1e-5);
      assert.equal(formatCfm(r.cfm), "137.44");
    }
  });

  it("12 × 8 in rectangular duct at 600 ft/min = 400 CFM", () => {
    const r = computeCfm({ ...base, mode: "duct-velocity", ductShape: "rectangular", velocity: "600" });
    assert.ok(r.valid);
    if (r.valid && r.kind === "duct") {
      near(r.areaSqIn, 96);
      near(r.cfm, 400);
    }
  });

  it("300 CFM through a 10 in round duct = 550.04 ft/min", () => {
    const r = computeCfm({ ...base, mode: "duct-cfm", diameter: "10", ductCfm: "300" });
    assert.ok(r.valid);
    if (r.valid && r.kind === "duct") {
      near(r.velocityFpm, 550.0395, 1e-3);
      assert.equal(formatCfm(r.velocityFpm), "550.04");
    }
  });

  it("rejects blanks, zero, negatives and text", () => {
    assert.equal(computeCfm({ ...base, length: "" }).valid, false);
    assert.equal(computeCfm({ ...base, height: "0" }).valid, false);
    assert.equal(computeCfm({ ...base, ach: "-2" }).valid, false);
    assert.equal(computeCfm({ ...base, width: "abc" }).valid, false);
    assert.equal(computeCfm({ ...base, mode: "cfm", cfm: "" }).valid, false);
    assert.equal(computeCfm({ ...base, mode: "duct-velocity", diameter: "" }).valid, false);
    assert.equal(computeCfm({ ...base, mode: "duct-cfm", ductShape: "rectangular", ductHeight: "0" }).valid, false);
  });

  it("unit conversions", () => {
    near(cfmToCubicMetersPerHour(100), 169.90107955, 1e-6);
    near(cfmToLitersPerSecond(100), 47.19474432, 1e-6);
    near(roundDuctAreaSqIn(6), 28.27433388, 1e-6);
  });
});

describe("cfm worked examples and registry", () => {
  it("examples match the formulas", () => {
    const ex = EXAMPLES["cfm-calculator"];
    assert.ok(ex.length >= 3);
    const a = computeCfm(base);
    const b = computeCfm({ ...base, mode: "cfm", length: "8", width: "5", height: "8", cfm: "50" });
    const c = computeCfm({ ...base, mode: "duct-velocity" });
    const d = computeCfm({ ...base, mode: "duct-velocity", ductShape: "rectangular", velocity: "600" });
    assert.ok(a.valid && b.valid && c.valid && d.valid);
    if (a.valid && b.valid && c.valid && d.valid) {
      assert.ok(ex[0].result.includes(`${formatCfm(a.cfm)} CFM`));
      assert.ok(ex[1].result.includes(`${formatCfm(b.ach)} air changes`));
      assert.ok(ex[2].result.includes(`${formatCfm(c.cfm)} CFM`));
      assert.ok(ex[2].result.includes(`${formatCfm(d.cfm)} CFM`));
    }
  });
  it("worked examples carry no prices", () => {
    for (const e of EXAMPLES["cfm-calculator"]) {
      assert.equal(/\$|dollar|cost|price/i.test(`${e.title} ${e.inputs} ${e.result} ${e.note}`), false);
    }
  });
  it("is registered in home with a title within the ladder", () => {
    const tool = TOOLS.find((t) => t.href === "/home/cfm-calculator");
    assert.equal(tool?.category, "home");
    assert.equal(tool?.keyword, "cfm calculator");
    assert.ok(keywordAlreadyPublished("cfm calculator"));
    assert.ok(toolTitle("/home/cfm-calculator").length <= 60);
  });
});
