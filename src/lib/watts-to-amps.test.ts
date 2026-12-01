import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { convertWattsAmps, formulaFor, powerFactorMultiplier, SQRT3 } from "./watts-to-amps.ts";

const close = (a: number, b: number) => assert.ok(Math.abs(a - b) < 1e-9, `${a} != ${b}`);

describe("convertWattsAmps", () => {
  it("DC: 1200 W at 12 V is 100 A and ignores power factor", () => {
    const r = convertWattsAmps({ direction: "watts-to-amps", currentType: "dc", value: 1200, volts: 12, powerFactor: 0.5 });
    assert.ok(r.valid);
    if (r.valid) {
      close(r.amps, 100);
      close(r.voltAmps, 1200);
      assert.equal(r.formula, "I (A) = P (W) ÷ V (V)");
    }
  });
  it("AC single phase: 1500 W at 120 V, PF 1 is 12.5 A", () => {
    const r = convertWattsAmps({ direction: "watts-to-amps", currentType: "ac1", value: 1500, volts: 120, powerFactor: 1 });
    assert.ok(r.valid);
    if (r.valid) close(r.amps, 12.5);
  });
  it("AC single phase: 1000 W at 120 V, PF 0.8 is 10.4167 A and 1250 VA", () => {
    const r = convertWattsAmps({ direction: "watts-to-amps", currentType: "ac1", value: 1000, volts: 120, powerFactor: 0.8 });
    assert.ok(r.valid);
    if (r.valid) {
      close(r.amps, 1000 / 96);
      close(r.voltAmps, 1250);
    }
  });
  it("AC three phase line-to-line: 10 kW at 480 V, PF 0.85", () => {
    const r = convertWattsAmps({ direction: "watts-to-amps", currentType: "ac3", value: 10000, volts: 480, powerFactor: 0.85 });
    assert.ok(r.valid);
    if (r.valid) {
      close(r.amps, 10000 / (SQRT3 * 0.85 * 480));
      assert.ok(Math.abs(r.amps - 14.151) < 0.001);
    }
  });
  it("AC three phase line-to-neutral uses 3 × V L-N", () => {
    const r = convertWattsAmps({ direction: "watts-to-amps", currentType: "ac3", value: 9000, volts: 120, powerFactor: 1, threePhaseVoltage: "line-to-neutral" });
    assert.ok(r.valid);
    if (r.valid) close(r.amps, 25);
  });
  it("line-to-line and line-to-neutral agree for a 208Y/120 system", () => {
    const ll = convertWattsAmps({ direction: "watts-to-amps", currentType: "ac3", value: 5000, volts: 120 * SQRT3, powerFactor: 0.9 });
    const ln = convertWattsAmps({ direction: "watts-to-amps", currentType: "ac3", value: 5000, volts: 120, powerFactor: 0.9, threePhaseVoltage: "line-to-neutral" });
    assert.ok(ll.valid && ln.valid);
    if (ll.valid && ln.valid) close(ll.amps, ln.amps);
  });
  it("amps to watts: DC, single phase, three phase", () => {
    const dc = convertWattsAmps({ direction: "amps-to-watts", currentType: "dc", value: 10, volts: 24 });
    const ac1 = convertWattsAmps({ direction: "amps-to-watts", currentType: "ac1", value: 15, volts: 120, powerFactor: 0.9 });
    const ac3 = convertWattsAmps({ direction: "amps-to-watts", currentType: "ac3", value: 20, volts: 208, powerFactor: 0.8 });
    assert.ok(dc.valid && ac1.valid && ac3.valid);
    if (dc.valid && ac1.valid && ac3.valid) {
      close(dc.watts, 240);
      close(ac1.watts, 1620);
      close(ac3.watts, SQRT3 * 0.8 * 208 * 20);
      assert.equal(ac3.formula, "P (W) = √3 × PF × V L-L (V) × I (A)");
    }
  });
  it("round trips watts → amps → watts", () => {
    const a = convertWattsAmps({ direction: "watts-to-amps", currentType: "ac3", value: 7500, volts: 400, powerFactor: 0.92 });
    assert.ok(a.valid);
    if (a.valid) {
      const w = convertWattsAmps({ direction: "amps-to-watts", currentType: "ac3", value: a.amps, volts: 400, powerFactor: 0.92 });
      assert.ok(w.valid);
      if (w.valid) close(w.watts, 7500);
    }
  });
  it("defaults power factor to 1 when omitted", () => {
    const r = convertWattsAmps({ direction: "watts-to-amps", currentType: "ac1", value: 2400, volts: 240 });
    assert.ok(r.valid);
    if (r.valid) close(r.amps, 10);
  });
  it("rejects bad input", () => {
    assert.equal(convertWattsAmps({ direction: "watts-to-amps", currentType: "dc", value: 100, volts: 0 }).valid, false);
    assert.equal(convertWattsAmps({ direction: "watts-to-amps", currentType: "dc", value: -5, volts: 12 }).valid, false);
    assert.equal(convertWattsAmps({ direction: "watts-to-amps", currentType: "ac1", value: 100, volts: 120, powerFactor: 1.2 }).valid, false);
    assert.equal(convertWattsAmps({ direction: "watts-to-amps", currentType: "ac1", value: 100, volts: 120, powerFactor: 0 }).valid, false);
    assert.equal(convertWattsAmps({ direction: "amps-to-watts", currentType: "ac3", value: NaN, volts: 480 }).valid, false);
  });
  it("multipliers and formulas", () => {
    assert.equal(powerFactorMultiplier("dc"), 1);
    assert.equal(powerFactorMultiplier("ac1"), 1);
    close(powerFactorMultiplier("ac3"), SQRT3);
    assert.equal(powerFactorMultiplier("ac3", "line-to-neutral"), 3);
    assert.equal(formulaFor("watts-to-amps", "ac1"), "I (A) = P (W) ÷ (PF × V (V))");
  });
});
