import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { checkRightTriangle, solvePythagorean } from "./pythagorean.ts";

const close = (a: number, b: number) => assert.ok(Math.abs(a - b) < 1e-9, `${a} != ${b}`);

describe("solvePythagorean", () => {
  it("3-4 gives hypotenuse 5 with steps", () => {
    const r = solvePythagorean({ solveFor: "c", a: 3, b: 4 });
    assert.ok(r.valid);
    if (r.valid) {
      close(r.c, 5);
      close(r.area, 6);
      close(r.perimeter, 12);
      assert.equal(r.steps[0], "a² + b² = c²");
      assert.ok(r.steps.at(-1)?.includes("c = √25 = 5"));
    }
  });
  it("solves leg a from b and c", () => {
    const r = solvePythagorean({ solveFor: "a", b: 12, c: 13 });
    assert.ok(r.valid);
    if (r.valid) close(r.a, 5);
  });
  it("solves leg b from a and c", () => {
    const r = solvePythagorean({ solveFor: "b", a: 8, c: 17 });
    assert.ok(r.valid);
    if (r.valid) close(r.b, 15);
  });
  it("rejects hypotenuse not longer than leg", () => {
    assert.equal(solvePythagorean({ solveFor: "a", b: 5, c: 5 }).valid, false);
    assert.equal(solvePythagorean({ solveFor: "a", b: 6, c: 5 }).valid, false);
  });
  it("rejects missing, zero, or negative input", () => {
    assert.equal(solvePythagorean({ solveFor: "c", a: 3 }).valid, false);
    assert.equal(solvePythagorean({ solveFor: "c", a: 0, b: 4 }).valid, false);
    assert.equal(solvePythagorean({ solveFor: "c", a: -3, b: 4 }).valid, false);
    assert.equal(solvePythagorean({ solveFor: "c", a: NaN, b: 4 }).valid, false);
  });
  it("irrational result", () => {
    const r = solvePythagorean({ solveFor: "c", a: 1, b: 1 });
    assert.ok(r.valid);
    if (r.valid) close(r.c, Math.SQRT2);
  });
});

describe("checkRightTriangle", () => {
  it("detects 5-12-13 in any order", () => {
    const r = checkRightTriangle(13, 5, 12);
    assert.ok(r.valid);
    if (r.valid) assert.equal(r.kind, "right");
  });
  it("detects acute and obtuse", () => {
    const acute = checkRightTriangle(4, 5, 6);
    const obtuse = checkRightTriangle(2, 3, 4);
    assert.ok(acute.valid && obtuse.valid);
    if (acute.valid && obtuse.valid) {
      assert.equal(acute.kind, "acute");
      assert.equal(obtuse.kind, "obtuse");
    }
  });
  it("rejects impossible triangles and bad input", () => {
    assert.equal(checkRightTriangle(1, 2, 3).valid, false);
    assert.equal(checkRightTriangle(0, 4, 5).valid, false);
  });
});
