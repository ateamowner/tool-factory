import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { computeFence, loopPerimeter, postCount, roundUpUnits, type FenceInput } from "./fence.ts";
import { EXAMPLES } from "../data/examples.ts";
import { TOOLS, keywordAlreadyPublished } from "./tools.ts";
import { toolTitle } from "./seo.ts";

const base: FenceInput = {
  mode: "run",
  runLength: "100",
  loopLength: "",
  loopWidth: "",
  gateCount: "0",
  gateWidth: "4",
  postSpacing: "8",
  railsPerSection: "2",
  picketWidth: "",
  picketGap: "",
  wastePercent: "0",
};

describe("fence formulas", () => {
  it("loop perimeter is 2 × (length + width)", () => {
    assert.equal(loopPerimeter(60, 40), 200);
  });
  it("rounds up with float tolerance", () => {
    assert.equal(roundUpUnits(12.5), 13);
    assert.equal(roundUpUnits(12), 12);
    assert.equal(roundUpUnits(0), 0);
  });
  it("open run has one more post than sections; loop has the same", () => {
    assert.equal(postCount(13, "run", 0), 14);
    assert.equal(postCount(13, "loop", 0), 13);
    assert.equal(postCount(13, "loop", 1), 14);
    assert.equal(postCount(0, "run", 0), 0);
  });
});

describe("computeFence", () => {
  it("100 ft open run at 8 ft spacing: 13 sections, 14 posts, 26 rails", () => {
    const r = computeFence(base);
    assert.ok(r.valid);
    if (r.valid) {
      assert.equal(r.sections, 13);
      assert.equal(r.posts, 14);
      assert.equal(r.rails, 26);
      assert.equal(r.pickets, null);
    }
  });
  it("60 × 40 ft loop with one 4 ft gate", () => {
    const r = computeFence({ ...base, mode: "loop", loopLength: "60", loopWidth: "40", gateCount: "1" });
    assert.ok(r.valid);
    if (r.valid) {
      assert.equal(r.totalLength, 200);
      assert.equal(r.netLength, 196);
      assert.equal(r.sections, 25);
      assert.equal(r.posts, 26);
      assert.equal(r.rails, 50);
    }
  });
  it("pickets: 48 ft run, one 4 ft gate, 5.5 in pickets, 0.5 in gap, 10% waste", () => {
    const r = computeFence({
      ...base,
      runLength: "48",
      gateCount: "1",
      railsPerSection: "3",
      picketWidth: "5.5",
      picketGap: "0.5",
      wastePercent: "10",
    });
    assert.ok(r.valid);
    if (r.valid) {
      assert.equal(r.netLength, 44);
      assert.equal(r.sections, 6);
      assert.equal(r.posts, 8);
      assert.equal(r.rails, 18);
      assert.equal(r.railsWithWaste, 20);
      assert.equal(r.pickets, 88);
      assert.equal(r.picketsWithWaste, 97);
    }
  });
  it("exact multiple does not add a section", () => {
    const r = computeFence({ ...base, runLength: "80" });
    assert.ok(r.valid);
    if (r.valid) assert.equal(r.sections, 10);
  });
  it("rejects bad input", () => {
    assert.equal(computeFence({ ...base, runLength: "" }).valid, false);
    assert.equal(computeFence({ ...base, runLength: "abc" }).valid, false);
    assert.equal(computeFence({ ...base, postSpacing: "0" }).valid, false);
    assert.equal(computeFence({ ...base, wastePercent: "150" }).valid, false);
    assert.equal(computeFence({ ...base, runLength: "5", gateCount: "2", gateWidth: "4" }).valid, false);
    assert.equal(computeFence({ ...base, gateCount: "1.5" }).valid, false);
    assert.equal(computeFence({ ...base, runLength: "-10" }).valid, false);
  });
});

describe("fence worked examples and registry", () => {
  it("examples match the formulas", () => {
    const ex = EXAMPLES["fence-calculator"];
    assert.ok(ex.length >= 2 && ex.length <= 3);
    const a = computeFence(base);
    const b = computeFence({ ...base, mode: "loop", loopLength: "60", loopWidth: "40", gateCount: "1" });
    const c = computeFence({
      ...base, runLength: "48", gateCount: "1", railsPerSection: "3",
      picketWidth: "5.5", picketGap: "0.5", wastePercent: "10",
    });
    assert.ok(a.valid && b.valid && c.valid);
    if (a.valid && b.valid && c.valid) {
      assert.ok(ex[0].result.includes(`${a.sections} sections`) && ex[0].result.includes(`${a.posts} posts`));
      assert.ok(ex[1].result.includes(`${b.sections} sections`) && ex[1].result.includes(`${b.posts} posts`));
      assert.ok(ex[2].result.includes(`${c.sections} sections`) && ex[2].result.includes(`${c.posts} posts`));
      assert.ok(ex[2].result.includes(`${c.picketsWithWaste} pickets`));
    }
  });
  it("is registered in home with a title within the ladder", () => {
    const tool = TOOLS.find((t) => t.href === "/home/fence-calculator");
    assert.equal(tool?.category, "home");
    assert.equal(tool?.keyword, "fence calculator");
    assert.ok(keywordAlreadyPublished("fence calculator"));
    assert.ok(toolTitle("/home/fence-calculator").length <= 60);
  });
});
