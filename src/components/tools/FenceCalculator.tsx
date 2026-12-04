"use client";

import { useState } from "react";
import { computeFence, type FenceInput } from "@/lib/fence";
import { formatArea } from "@/lib/square-footage";

type FieldKey = Exclude<keyof FenceInput, "mode">;

function Field({
  id,
  label,
  unit,
  value,
  onChange,
}: {
  id: string;
  label: string;
  unit: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <label className="block text-sm" htmlFor={id}>
      <span className="mb-2 block text-xs text-muted">{label}</span>
      <div className="flex items-center gap-1">
        <input
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          inputMode="decimal"
          autoComplete="off"
          placeholder="0"
          className="input-field font-mono"
        />
        {unit ? <span className="text-xs text-muted">{unit}</span> : null}
      </div>
    </label>
  );
}

export function FenceCalculator() {
  const [input, setInput] = useState<FenceInput>({
    mode: "run",
    runLength: "100",
    loopLength: "60",
    loopWidth: "40",
    gateCount: "1",
    gateWidth: "4",
    postSpacing: "8",
    railsPerSection: "2",
    picketWidth: "",
    picketGap: "",
    wastePercent: "5",
  });
  const set = (key: FieldKey) => (v: string) => setInput((prev) => ({ ...prev, [key]: v }));
  const r = computeFence(input);

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(16rem,0.8fr)]">
      <form className="space-y-4 rounded-2xl border border-line bg-card p-4 sm:p-6" onSubmit={(e) => e.preventDefault()}>
        <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Fence layout">
          {(
            [
              ["run", "Straight run (open)"],
              ["loop", "Enclose a rectangle"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              role="radio"
              aria-checked={input.mode === id}
              onClick={() => setInput((prev) => ({ ...prev, mode: id }))}
              className={`rounded-full border px-3 py-1.5 text-sm transition ${
                input.mode === id ? "border-mint bg-mint/10 text-mint" : "border-line text-muted hover:text-text"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        {input.mode === "run" ? (
          <div className="grid gap-4 sm:grid-cols-2">
            <Field id="fence-run" label="Fence length" unit="ft" value={input.runLength} onChange={set("runLength")} />
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            <Field id="fence-length" label="Area length" unit="ft" value={input.loopLength} onChange={set("loopLength")} />
            <Field id="fence-width" label="Area width" unit="ft" value={input.loopWidth} onChange={set("loopWidth")} />
          </div>
        )}
        <div className="grid gap-4 sm:grid-cols-3">
          <Field id="fence-gates" label="Number of gates" unit="" value={input.gateCount} onChange={set("gateCount")} />
          <Field id="fence-gate-width" label="Width of each gate" unit="ft" value={input.gateWidth} onChange={set("gateWidth")} />
          <Field id="fence-spacing" label="Post spacing (section width)" unit="ft" value={input.postSpacing} onChange={set("postSpacing")} />
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          <Field id="fence-rails" label="Rails per section" unit="" value={input.railsPerSection} onChange={set("railsPerSection")} />
          <Field id="fence-picket-width" label="Picket width (optional)" unit="in" value={input.picketWidth} onChange={set("picketWidth")} />
          <Field id="fence-picket-gap" label="Gap between pickets" unit="in" value={input.picketGap} onChange={set("picketGap")} />
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          <Field id="fence-waste" label="Extra for waste (rails, pickets)" unit="%" value={input.wastePercent} onChange={set("wastePercent")} />
        </div>
        <p className="text-sm leading-6 text-muted">
          Post spacing, rails per section, and picket sizes come from your fence style and product, so check the
          manufacturer or your local rules and enter your own values. Numbers stay on this device.
        </p>
      </form>

      <aside className="h-fit rounded-2xl border border-line bg-card p-5 lg:sticky lg:top-24" aria-live="polite">
        <h2 className="text-lg font-semibold">Fence materials</h2>
        {!r.valid ? (
          <p className="mt-4 text-sm leading-6 text-muted">{r.error}</p>
        ) : (
          <div className="mt-4 space-y-3 text-sm">
            <p className="font-mono text-2xl font-medium tabular-nums text-mint">{r.posts} posts</p>
            <dl className="grid grid-cols-2 gap-x-3 gap-y-1 font-mono tabular-nums">
              <dt className="font-sans text-muted">Total fence line</dt>
              <dd className="text-right">{formatArea(r.totalLength, 1)} ft</dd>
              <dt className="font-sans text-muted">Gate openings</dt>
              <dd className="text-right">{formatArea(r.gateLength, 1)} ft</dd>
              <dt className="font-sans text-muted">Fenced length</dt>
              <dd className="text-right">{formatArea(r.netLength, 1)} ft</dd>
              <dt className="font-sans text-muted">Sections / panels</dt>
              <dd className="text-right">{r.sections}</dd>
              <dt className="font-sans text-muted">Posts</dt>
              <dd className="text-right">{r.posts}</dd>
              <dt className="font-sans text-muted">Rails</dt>
              <dd className="text-right">
                {r.rails} ({r.railsWithWaste} with waste)
              </dd>
              {r.pickets !== null && r.picketsWithWaste !== null ? (
                <>
                  <dt className="font-sans text-muted">Pickets</dt>
                  <dd className="text-right">
                    {r.pickets} ({r.picketsWithWaste} with waste)
                  </dd>
                </>
              ) : null}
            </dl>
            <p className="text-xs leading-5 text-muted">
              Counts are rounded up. Posts include one at each section end and a pair for each gate; add extra for
              corners, ends, or terrain changes if your layout needs them.
            </p>
          </div>
        )}
      </aside>
    </div>
  );
}
