"use client";

import { useState } from "react";
import { computeCfm, formatCfm, type CfmInput, type CfmMode, type DuctShape } from "@/lib/cfm";

const MODES: { id: CfmMode; label: string }[] = [
  { id: "ach", label: "Room CFM from air changes" },
  { id: "cfm", label: "Air changes from fan CFM" },
  { id: "duct-velocity", label: "Duct CFM from air speed" },
  { id: "duct-cfm", label: "Duct air speed from CFM" },
];

function Field({
  id,
  label,
  unit,
  value,
  onChange,
  placeholder,
}: {
  id: string;
  label: string;
  unit?: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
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
          placeholder={placeholder}
          className="input-field font-mono"
        />
        {unit ? <span className="text-xs text-muted">{unit}</span> : null}
      </div>
    </label>
  );
}

export function CfmCalculator() {
  const [v, setV] = useState<CfmInput>({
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
  });
  const set = (patch: Partial<CfmInput>) => setV((prev) => ({ ...prev, ...patch }));
  const r = computeCfm(v);
  const room = v.mode === "ach" || v.mode === "cfm";

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(16rem,0.8fr)]">
      <form className="space-y-4 rounded-2xl border border-line bg-card p-4 sm:p-6" onSubmit={(e) => e.preventDefault()}>
        <fieldset>
          <legend className="mb-2 block text-xs text-muted">What do you want to find?</legend>
          <div className="grid gap-2 sm:grid-cols-2">
            {MODES.map((m) => (
              <label
                key={m.id}
                className={`flex cursor-pointer items-center gap-2 rounded-xl border px-3 py-2 text-sm ${
                  v.mode === m.id ? "border-mint text-text" : "border-line text-muted"
                }`}
              >
                <input
                  type="radio"
                  name="cfm-mode"
                  value={m.id}
                  checked={v.mode === m.id}
                  onChange={() => set({ mode: m.id })}
                />
                {m.label}
              </label>
            ))}
          </div>
        </fieldset>

        {room ? (
          <>
            <div className="grid gap-4 sm:grid-cols-3">
              <Field id="cfm-length" label="Room length" unit="ft" value={v.length} onChange={(x) => set({ length: x })} />
              <Field id="cfm-width" label="Room width" unit="ft" value={v.width} onChange={(x) => set({ width: x })} />
              <Field id="cfm-height" label="Ceiling height" unit="ft" value={v.height} onChange={(x) => set({ height: x })} />
            </div>
            {v.mode === "ach" ? (
              <div className="sm:w-1/2">
                <Field
                  id="cfm-ach"
                  label="Air changes per hour (ACH)"
                  value={v.ach}
                  onChange={(x) => set({ ach: x })}
                  placeholder="e.g. 6"
                />
              </div>
            ) : (
              <div className="sm:w-1/2">
                <Field id="cfm-fan" label="Fan airflow" unit="CFM" value={v.cfm} onChange={(x) => set({ cfm: x })} />
              </div>
            )}
          </>
        ) : (
          <>
            <fieldset>
              <legend className="mb-2 block text-xs text-muted">Duct shape</legend>
              <div className="flex gap-2">
                {(["round", "rectangular"] as DuctShape[]).map((s) => (
                  <label
                    key={s}
                    className={`flex cursor-pointer items-center gap-2 rounded-xl border px-3 py-2 text-sm capitalize ${
                      v.ductShape === s ? "border-mint text-text" : "border-line text-muted"
                    }`}
                  >
                    <input
                      type="radio"
                      name="cfm-duct-shape"
                      value={s}
                      checked={v.ductShape === s}
                      onChange={() => set({ ductShape: s })}
                    />
                    {s}
                  </label>
                ))}
              </div>
            </fieldset>
            {v.ductShape === "round" ? (
              <div className="sm:w-1/2">
                <Field id="cfm-diameter" label="Inside diameter" unit="in" value={v.diameter} onChange={(x) => set({ diameter: x })} />
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2">
                <Field id="cfm-duct-width" label="Inside width" unit="in" value={v.ductWidth} onChange={(x) => set({ ductWidth: x })} />
                <Field id="cfm-duct-height" label="Inside height" unit="in" value={v.ductHeight} onChange={(x) => set({ ductHeight: x })} />
              </div>
            )}
            {v.mode === "duct-velocity" ? (
              <div className="sm:w-1/2">
                <Field id="cfm-velocity" label="Air velocity" unit="ft/min" value={v.velocity} onChange={(x) => set({ velocity: x })} />
              </div>
            ) : (
              <div className="sm:w-1/2">
                <Field id="cfm-duct-cfm" label="Duct airflow" unit="CFM" value={v.ductCfm} onChange={(x) => set({ ductCfm: x })} />
              </div>
            )}
          </>
        )}
        <p className="text-sm leading-6 text-muted">
          Room sizes are in feet and duct sizes in inches. Numbers stay on this device and nothing is uploaded.
        </p>
      </form>

      <aside className="h-fit rounded-2xl border border-line bg-card p-5 lg:sticky lg:top-24" aria-live="polite">
        <h2 className="text-lg font-semibold">Airflow</h2>
        {!r.valid ? (
          <p className="mt-4 text-sm leading-6 text-muted">{r.error}</p>
        ) : (
          <div className="mt-4 space-y-3 text-sm">
            <p className="font-mono text-2xl font-medium tabular-nums text-mint">
              {r.kind === "room" && r.mode === "cfm"
                ? `${formatCfm(r.ach)} air changes/hour`
                : r.kind === "duct" && r.mode === "duct-cfm"
                  ? `${formatCfm(r.velocityFpm)} ft/min`
                  : `${formatCfm(r.cfm)} CFM`}
            </p>
            <dl className="grid grid-cols-2 gap-x-3 gap-y-1 font-mono tabular-nums">
              {r.kind === "room" ? (
                <>
                  <dt className="font-sans text-muted">Floor area</dt>
                  <dd className="text-right">{formatCfm(r.floorSqFt)} sq ft</dd>
                  <dt className="font-sans text-muted">Room volume</dt>
                  <dd className="text-right">{formatCfm(r.volumeCuFt)} cu ft</dd>
                  <dt className="font-sans text-muted">Air changes per hour</dt>
                  <dd className="text-right">{formatCfm(r.ach)}</dd>
                </>
              ) : (
                <>
                  <dt className="font-sans text-muted">Duct area</dt>
                  <dd className="text-right">{formatCfm(r.areaSqIn)} sq in</dd>
                  <dt className="font-sans text-muted">Duct area</dt>
                  <dd className="text-right">{formatCfm(r.areaSqFt, 4)} sq ft</dd>
                  <dt className="font-sans text-muted">Air velocity</dt>
                  <dd className="text-right">{formatCfm(r.velocityFpm)} ft/min</dd>
                </>
              )}
              <dt className="font-sans text-muted">Airflow</dt>
              <dd className="text-right">{formatCfm(r.cfm)} CFM</dd>
              <dt className="font-sans text-muted">Cubic meters per hour</dt>
              <dd className="text-right">{formatCfm(r.cubicMetersPerHour)} m³/h</dd>
              <dt className="font-sans text-muted">Liters per second</dt>
              <dd className="text-right">{formatCfm(r.litersPerSecond)} L/s</dd>
            </dl>
            <p className="text-xs leading-5 text-muted">
              {r.kind === "room"
                ? "Volume = length × width × height. CFM = volume × ACH ÷ 60. ACH = CFM × 60 ÷ volume."
                : "CFM = duct area in sq ft × velocity in ft/min. Velocity = CFM ÷ duct area."}
            </p>
          </div>
        )}
      </aside>
    </div>
  );
}
