"use client";

import { useState } from "react";
import { convertWattsAmps, type CurrentType, type Direction, type ThreePhaseVoltage } from "@/lib/watts-to-amps";

function fmt(n: number, digits = 2): string {
  return n.toLocaleString("en-US", { maximumFractionDigits: digits });
}

export function WattsToAmpsCalculator() {
  const [direction, setDirection] = useState<Direction>("watts-to-amps");
  const [currentType, setCurrentType] = useState<CurrentType>("ac1");
  const [value, setValue] = useState("1500");
  const [volts, setVolts] = useState("120");
  const [powerFactor, setPowerFactor] = useState("1");
  const [threePhaseVoltage, setThreePhaseVoltage] = useState<ThreePhaseVoltage>("line-to-line");

  const isAc = currentType !== "dc";
  const toAmps = direction === "watts-to-amps";
  const result = convertWattsAmps({
    direction,
    currentType,
    value: Number(value),
    volts: Number(volts),
    powerFactor: isAc ? Number(powerFactor) : 1,
    threePhaseVoltage,
  });

  const presets: Array<[string, CurrentType, string]> = [
    ["12", "dc", "12 V DC"],
    ["120", "ac1", "120 V"],
    ["240", "ac1", "240 V"],
    ["208", "ac3", "208 V 3φ"],
    ["480", "ac3", "480 V 3φ"],
  ];

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,1fr)]">
      <form className="space-y-4 rounded-2xl border border-line bg-card p-4 sm:p-6" onSubmit={(e) => e.preventDefault()}>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Conversion direction">
          <button type="button" className={`chip inline-flex ${toAmps ? "border-mint text-mint" : ""}`} aria-pressed={toAmps} onClick={() => setDirection("watts-to-amps")}>
            Watts → Amps
          </button>
          <button type="button" className={`chip inline-flex ${!toAmps ? "border-mint text-mint" : ""}`} aria-pressed={!toAmps} onClick={() => setDirection("amps-to-watts")}>
            Amps → Watts
          </button>
        </div>
        <label className="block text-sm" htmlFor="wa-type">
          <span className="mb-2 block text-xs text-muted">Current type</span>
          <select id="wa-type" value={currentType} onChange={(e) => setCurrentType(e.target.value as CurrentType)} className="input-field">
            <option value="dc">DC</option>
            <option value="ac1">AC single phase</option>
            <option value="ac3">AC three phase</option>
          </select>
        </label>
        <div className="grid grid-cols-2 gap-3">
          <label className="block text-sm" htmlFor="wa-value">
            <span className="mb-2 block text-xs text-muted">{toAmps ? "Power (watts)" : "Current (amps)"}</span>
            <input id="wa-value" type="number" inputMode="decimal" min="0" step="any" value={value} onChange={(e) => setValue(e.target.value)} className="input-field" />
          </label>
          <label className="block text-sm" htmlFor="wa-volts">
            <span className="mb-2 block text-xs text-muted">Voltage (volts)</span>
            <input id="wa-volts" type="number" inputMode="decimal" min="0" step="any" value={volts} onChange={(e) => setVolts(e.target.value)} className="input-field" />
          </label>
        </div>
        {isAc ? (
          <label className="block text-sm" htmlFor="wa-pf">
            <span className="mb-2 block text-xs text-muted">Power factor (0–1, use 1 for heaters and incandescent lights)</span>
            <input id="wa-pf" type="number" inputMode="decimal" min="0" max="1" step="0.01" value={powerFactor} onChange={(e) => setPowerFactor(e.target.value)} className="input-field" />
          </label>
        ) : null}
        {currentType === "ac3" ? (
          <label className="block text-sm" htmlFor="wa-vtype">
            <span className="mb-2 block text-xs text-muted">Three-phase voltage entered</span>
            <select id="wa-vtype" value={threePhaseVoltage} onChange={(e) => setThreePhaseVoltage(e.target.value as ThreePhaseVoltage)} className="input-field">
              <option value="line-to-line">Line to line (e.g. 208, 480)</option>
              <option value="line-to-neutral">Line to neutral (e.g. 120, 277)</option>
            </select>
          </label>
        ) : null}
        <div className="flex flex-wrap gap-2">
          {presets.map(([v, t, label]) => (
            <button key={label} type="button" className="chip" onClick={() => { setVolts(v); setCurrentType(t); if (t === "ac3") setThreePhaseVoltage("line-to-line"); }}>
              {label}
            </button>
          ))}
        </div>
      </form>

      <div className="rounded-2xl border border-line bg-card p-4 sm:p-6" aria-live="polite">
        {result.valid ? (
          <>
            <p className="text-sm text-muted">{toAmps ? "Current" : "Power"}</p>
            <p className="mt-1 text-4xl font-[650] tracking-tight">
              {toAmps ? `${fmt(result.amps, 3)} A` : `${fmt(result.watts, 2)} W`}
            </p>
            <dl className="mt-5 grid grid-cols-2 gap-4 text-sm">
              <div>
                <dt className="text-muted">Watts</dt>
                <dd className="text-xl font-semibold">{fmt(result.watts)} W</dd>
              </div>
              <div>
                <dt className="text-muted">Amps</dt>
                <dd className="text-xl font-semibold">{fmt(result.amps, 3)} A</dd>
              </div>
              <div>
                <dt className="text-muted">Apparent power</dt>
                <dd className="text-xl font-semibold">{fmt(result.voltAmps)} VA</dd>
              </div>
              <div>
                <dt className="text-muted">Kilowatts</dt>
                <dd className="text-xl font-semibold">{fmt(result.watts / 1000, 3)} kW</dd>
              </div>
            </dl>
            <p className="mt-5 text-sm text-muted">Formula</p>
            <p className="mt-1 font-mono text-sm">{result.formula}</p>
            <p className="mt-4 text-xs text-muted">
              A planning estimate. Size wire and breakers from the equipment nameplate and the NEC, and have a licensed electrician confirm real work.
            </p>
          </>
        ) : (
          <p className="text-sm text-muted" role="alert">{result.error}</p>
        )}
      </div>
    </div>
  );
}
