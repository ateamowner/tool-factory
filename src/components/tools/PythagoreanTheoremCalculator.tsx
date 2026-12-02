"use client";

import { useState } from "react";
import { checkRightTriangle, fmtNum, solvePythagorean, type Unknown } from "@/lib/pythagorean";

const num = (s: string): number | undefined => (s.trim() === "" ? undefined : Number(s));

export function PythagoreanTheoremCalculator() {
  const [solveFor, setSolveFor] = useState<Unknown>("c");
  const [a, setA] = useState("3");
  const [b, setB] = useState("4");
  const [c, setC] = useState("5");
  const [x, setX] = useState("5");
  const [y, setY] = useState("12");
  const [z, setZ] = useState("13");

  const result = solvePythagorean({ solveFor, a: num(a), b: num(b), c: num(c) });
  const check = checkRightTriangle(Number(x), Number(y), Number(z));

  const field = (id: string, label: string, value: string, set: (v: string) => void, disabled = false) => (
    <label className="block text-sm" htmlFor={id}>
      <span className="mb-2 block text-xs text-muted">{label}</span>
      <input
        id={id}
        type="number"
        inputMode="decimal"
        min="0"
        step="any"
        value={disabled ? "" : value}
        placeholder={disabled ? "solving" : ""}
        disabled={disabled}
        onChange={(e) => set(e.target.value)}
        className="input-field"
      />
    </label>
  );

  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,1fr)]">
        <form className="space-y-4 rounded-2xl border border-line bg-card p-4 sm:p-6" onSubmit={(e) => e.preventDefault()}>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Side to solve for">
            {(["a", "b", "c"] as const).map((k) => (
              <button
                key={k}
                type="button"
                className={`chip inline-flex ${solveFor === k ? "border-mint text-mint" : ""}`}
                aria-pressed={solveFor === k}
                onClick={() => setSolveFor(k)}
              >
                Solve for {k}{k === "c" ? " (hypotenuse)" : " (leg)"}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-3 gap-3">
            {field("py-a", "Side a (leg)", a, setA, solveFor === "a")}
            {field("py-b", "Side b (leg)", b, setB, solveFor === "b")}
            {field("py-c", "Side c (hypotenuse)", c, setC, solveFor === "c")}
          </div>
          <p className="text-xs text-muted">Use the same unit for every side. The hypotenuse c is the side opposite the right angle.</p>
        </form>

        <div className="rounded-2xl border border-line bg-card p-4 sm:p-6" aria-live="polite">
          {result.valid ? (
            <>
              <p className="text-sm text-muted">Side {result.solvedFor}</p>
              <p className="mt-1 text-4xl font-[650] tracking-tight">{fmtNum(result[result.solvedFor])}</p>
              <dl className="mt-5 grid grid-cols-2 gap-4 text-sm">
                <div><dt className="text-muted">a</dt><dd className="text-xl font-semibold">{fmtNum(result.a)}</dd></div>
                <div><dt className="text-muted">b</dt><dd className="text-xl font-semibold">{fmtNum(result.b)}</dd></div>
                <div><dt className="text-muted">c</dt><dd className="text-xl font-semibold">{fmtNum(result.c)}</dd></div>
                <div><dt className="text-muted">Area</dt><dd className="text-xl font-semibold">{fmtNum(result.area)}</dd></div>
                <div><dt className="text-muted">Perimeter</dt><dd className="text-xl font-semibold">{fmtNum(result.perimeter)}</dd></div>
              </dl>
              <p className="mt-5 text-sm text-muted">Steps</p>
              <ol className="mt-1 space-y-1 font-mono text-sm">
                {result.steps.map((s, i) => (<li key={i}>{s}</li>))}
              </ol>
            </>
          ) : (
            <p className="text-sm text-muted" role="alert">{result.error}</p>
          )}
        </div>
      </div>

      <section className="rounded-2xl border border-line bg-card p-4 sm:p-6" aria-labelledby="rt-check-heading">
        <h2 id="rt-check-heading" className="text-xl font-semibold tracking-tight">Is it a right triangle?</h2>
        <p className="mt-1 text-sm text-muted">Enter three side lengths in any order. The longest side is tested as the hypotenuse.</p>
        <div className="mt-4 grid max-w-xl grid-cols-3 gap-3">
          {field("rt-x", "Side 1", x, setX)}
          {field("rt-y", "Side 2", y, setY)}
          {field("rt-z", "Side 3", z, setZ)}
        </div>
        <div className="mt-4" aria-live="polite">
          {check.valid ? (
            <>
              <p className="text-lg font-semibold">
                {check.kind === "right" ? "Yes, it is a right triangle." : check.kind === "acute" ? "No, it is an acute triangle." : "No, it is an obtuse triangle."}
              </p>
              <p className="mt-1 font-mono text-sm">
                {fmtNum(check.sorted[0])}² + {fmtNum(check.sorted[1])}² = {fmtNum(check.a2b2)} {check.kind === "right" ? "=" : check.kind === "acute" ? ">" : "<"} {fmtNum(check.sorted[2])}² = {fmtNum(check.c2)}
              </p>
            </>
          ) : (
            <p className="text-sm text-muted" role="alert">{check.error}</p>
          )}
        </div>
      </section>
    </div>
  );
}
