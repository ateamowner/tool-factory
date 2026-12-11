import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  boxesNeeded,
  computeFlooring,
  DEFAULT_WASTE_PERCENT,
  type FlooringInput,
  type FlooringRoom,
} from "./flooring.ts";
import { EXAMPLES } from "../data/examples.ts";
import { TOOLS, keywordAlreadyPublished } from "./tools.ts";
import { toolTitle } from "./seo.ts";

const room = (lf: string, li: string, wf: string, wi: string, quantity = "1"): FlooringRoom => ({
  length: { ft: lf, in: li },
  width: { ft: wf, in: wi },
  quantity,
});

const single: FlooringInput = { rooms: [room("12", "", "10", "")], wastePercent: "10", sqFtPerBox: "20" };
const twoRooms: FlooringInput = {
  rooms: [room("15", "", "12", ""), room("9", "", "8", "")],
  wastePercent: "10",
  sqFtPerBox: "23.5",
};
const inches: FlooringInput = { rooms: [room("14", "6", "11", "3")], wastePercent: "15", sqFtPerBox: "25" };

describe("flooring formulas", () => {
  it("defaults waste to 10%", () => {
    assert.equal(DEFAULT_WASTE_PERCENT, 10);
  });
  it("boxes are rounded up, and an exact fit does not add a box", () => {
    assert.equal(boxesNeeded(132, 20), 7);
    assert.equal(boxesNeeded(120, 20), 6);
    assert.equal(boxesNeeded(0.3 * 100, 10), 3);
    assert.equal(boxesNeeded(100, 0), 0);
  });
});

describe("computeFlooring", () => {
  it("12 × 10 ft: 120 sq ft, 132 with 10% waste, 7 boxes at 20 sq ft", () => {
    const r = computeFlooring(single);
    assert.ok(r.valid);
    if (r.valid) {
      assert.equal(r.areaSqFt, 120);
      assert.equal(r.areaWithWasteSqFt, 132);
      assert.equal(r.boxes, 7);
    }
  });
  it("two rooms: 180 + 72 = 252 sq ft, 277.2 with waste, 12 boxes at 23.5 sq ft", () => {
    const r = computeFlooring(twoRooms);
    assert.ok(r.valid);
    if (r.valid) {
      assert.deepEqual(r.rooms.map((x) => x.areaSqFt), [180, 72]);
      assert.equal(r.areaSqFt, 252);
      assert.ok(Math.abs(r.areaWithWasteSqFt - 277.2) < 1e-9);
      assert.equal(r.boxes, 12);
    }
  });
  it("feet and inches: 14 ft 6 in × 11 ft 3 in = 163.125 sq ft, 187.59 with 15% waste, 8 boxes", () => {
    const r = computeFlooring(inches);
    assert.ok(r.valid);
    if (r.valid) {
      assert.equal(r.areaSqFt, 163.125);
      assert.ok(Math.abs(r.areaWithWasteSqFt - 187.59375) < 1e-9);
      assert.equal(r.boxes, 8);
    }
  });
  it("quantity multiplies identical rooms", () => {
    const r = computeFlooring({ rooms: [room("10", "", "10", "", "3")], wastePercent: "0", sqFtPerBox: "" });
    assert.ok(r.valid);
    if (r.valid) {
      assert.equal(r.areaSqFt, 300);
      assert.equal(r.rooms[0].eachSqFt, 100);
      assert.equal(r.rooms[0].quantity, 3);
    }
  });
  it("blank box size skips boxes and a blank added room is ignored", () => {
    const r = computeFlooring({ rooms: [room("12", "", "10", ""), room("", "", "", "")], wastePercent: "10", sqFtPerBox: "" });
    assert.ok(r.valid);
    if (r.valid) {
      assert.equal(r.rooms.length, 1);
      assert.equal(r.boxes, null);
      assert.equal(r.sqFtPerBox, null);
    }
  });
  it("zero waste returns the plain area", () => {
    const r = computeFlooring({ ...single, wastePercent: "0" });
    assert.ok(r.valid);
    if (r.valid) assert.equal(r.areaWithWasteSqFt, 120);
  });
  it("rejects bad input", () => {
    assert.equal(computeFlooring({ ...single, rooms: [room("", "", "", "")] }).valid, false);
    assert.equal(computeFlooring({ ...single, rooms: [room("12", "", "", "")] }).valid, false);
    assert.equal(computeFlooring({ ...single, rooms: [room("abc", "", "10", "")] }).valid, false);
    assert.equal(computeFlooring({ ...single, rooms: [room("-2", "", "10", "")] }).valid, false);
    assert.equal(computeFlooring({ ...single, rooms: [room("12", "", "10", "", "0")] }).valid, false);
    assert.equal(computeFlooring({ ...single, wastePercent: "150" }).valid, false);
    assert.equal(computeFlooring({ ...single, wastePercent: "-5" }).valid, false);
    assert.equal(computeFlooring({ ...single, sqFtPerBox: "-1" }).valid, false);
    assert.equal(computeFlooring({ ...single, sqFtPerBox: "x" }).valid, false);
  });
});

describe("flooring worked examples and registry", () => {
  it("examples match the formulas", () => {
    const ex = EXAMPLES["flooring-calculator"];
    assert.ok(ex.length >= 3);
    [single, twoRooms, inches].forEach((input, i) => {
      const r = computeFlooring(input);
      assert.ok(r.valid);
      if (r.valid) {
        const area = r.areaSqFt.toLocaleString("en-US", { maximumFractionDigits: 3 });
        const withWaste = (Math.round(r.areaWithWasteSqFt * 100) / 100).toLocaleString("en-US");
        assert.ok(ex[i].result.startsWith(`${area} sq ft`), ex[i].result);
        assert.ok(ex[i].result.includes(`${withWaste} sq ft with waste`), ex[i].result);
        assert.ok(ex[i].result.includes(`${r.boxes} boxes`), ex[i].result);
      }
    });
  });
  it("worked examples carry no prices", () => {
    for (const e of EXAMPLES["flooring-calculator"]) {
      assert.equal(/\$|dollar|cost|price/i.test(`${e.title} ${e.inputs} ${e.result} ${e.note}`), false);
    }
  });
  it("is registered in home with a title within the ladder", () => {
    const tool = TOOLS.find((t) => t.href === "/home/flooring-calculator");
    assert.equal(tool?.category, "home");
    assert.equal(tool?.keyword, "flooring calculator");
    assert.ok(keywordAlreadyPublished("flooring calculator"));
    assert.ok(toolTitle("/home/flooring-calculator").length <= 60);
    assert.equal(toolTitle("/home/flooring-calculator"), "Flooring Calculator | Free, No Sign-up | ateamkit");
  });
});
