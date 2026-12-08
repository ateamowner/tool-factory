"use client";

import { useState } from "react";
import { computeDeck, type DeckInput } from "@/lib/deck";
import { formatArea } from "@/lib/square-footage";

type FieldKey = Exclude<keyof DeckInput, "mode" | "attached">;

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

export function DeckCalculator() {
  const [input, setInput] = useState<DeckInput>({
    mode: "size",
    deckLength: "16",
    deckWidth: "12",
    deckArea: "192",
    joistSpacing: "16",
    boardWidth: "5.5",
    boardGap: "0.25",
    boardLength: "12",
    beamSpacing: "6",
    postSpacing: "8",
    attached: false,
    wastePercent: "10",
  });
  const set = (key: FieldKey) => (v: string) => setInput((prev) => ({ ...prev, [key]: v }));
  const r = computeDeck(input);

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(16rem,0.8fr)]">
      <form className="space-y-4 rounded-2xl border border-line bg-card p-4 sm:p-6" onSubmit={(e) => e.preventDefault()}>
        <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Deck size entry">
          {(
            [
              ["size", "Length and width"],
              ["area", "Known area (boards only)"],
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
        {input.mode === "size" ? (
          <div className="grid gap-4 sm:grid-cols-2">
            <Field id="deck-length" label="Deck length (the way boards run)" unit="ft" value={input.deckLength} onChange={set("deckLength")} />
            <Field id="deck-width" label="Deck width (the way joists run)" unit="ft" value={input.deckWidth} onChange={set("deckWidth")} />
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            <Field id="deck-area" label="Deck area" unit="sq ft" value={input.deckArea} onChange={set("deckArea")} />
          </div>
        )}
        <div className="grid gap-4 sm:grid-cols-3">
          <Field id="deck-board-width" label="Board width (actual)" unit="in" value={input.boardWidth} onChange={set("boardWidth")} />
          <Field id="deck-board-gap" label="Gap between boards" unit="in" value={input.boardGap} onChange={set("boardGap")} />
          <Field id="deck-board-length" label="Board length" unit="ft" value={input.boardLength} onChange={set("boardLength")} />
        </div>
        {input.mode === "size" ? (
          <div className="grid gap-4 sm:grid-cols-3">
            <Field id="deck-joist" label="Joist spacing (on center)" unit="in" value={input.joistSpacing} onChange={set("joistSpacing")} />
            <Field id="deck-beam" label="Beam spacing (joist span)" unit="ft" value={input.beamSpacing} onChange={set("beamSpacing")} />
            <Field id="deck-post" label="Post spacing along a beam" unit="ft" value={input.postSpacing} onChange={set("postSpacing")} />
          </div>
        ) : null}
        <div className="grid items-end gap-4 sm:grid-cols-3">
          <Field id="deck-waste" label="Extra for waste (boards)" unit="%" value={input.wastePercent} onChange={set("wastePercent")} />
          {input.mode === "size" ? (
            <label className="flex items-center gap-2 text-sm sm:col-span-2" htmlFor="deck-attached">
              <input
                id="deck-attached"
                type="checkbox"
                checked={input.attached}
                onChange={(e) => setInput((prev) => ({ ...prev, attached: e.target.checked }))}
              />
              <span className="text-muted">Attached to a house with a ledger board (no beam on that side)</span>
            </label>
          ) : null}
        </div>
        <p className="text-sm leading-6 text-muted">
          Joist, beam, and post spacing come from your plans, your decking product, and local code, so enter your own
          values. The numbers shown are samples. Numbers stay on this device.
        </p>
      </form>

      <aside className="h-fit rounded-2xl border border-line bg-card p-5 lg:sticky lg:top-24" aria-live="polite">
        <h2 className="text-lg font-semibold">Deck materials</h2>
        {!r.valid ? (
          <p className="mt-4 text-sm leading-6 text-muted">{r.error}</p>
        ) : (
          <div className="mt-4 space-y-3 text-sm">
            <p className="font-mono text-2xl font-medium tabular-nums text-mint">{r.boardsWithWaste} boards</p>
            <dl className="grid grid-cols-2 gap-x-3 gap-y-1 font-mono tabular-nums">
              <dt className="font-sans text-muted">Deck area</dt>
              <dd className="text-right">{formatArea(r.area, 1)} sq ft</dd>
              <dt className="font-sans text-muted">Board length needed</dt>
              <dd className="text-right">
                {formatArea(r.linearFeet, 1)} ft ({formatArea(r.linearFeetWithWaste, 1)} with waste)
              </dd>
              <dt className="font-sans text-muted">Decking boards</dt>
              <dd className="text-right">
                {r.boards} ({r.boardsWithWaste} with waste)
              </dd>
              {r.joists !== null && r.joistLinearFeet !== null ? (
                <>
                  <dt className="font-sans text-muted">Joists</dt>
                  <dd className="text-right">
                    {r.joists} ({formatArea(r.joistLinearFeet, 1)} ft total)
                  </dd>
                </>
              ) : null}
              {r.beamLines !== null ? (
                <>
                  <dt className="font-sans text-muted">Beam lines</dt>
                  <dd className="text-right">{r.beamLines}</dd>
                </>
              ) : null}
              {r.posts !== null && r.postsPerBeam !== null ? (
                <>
                  <dt className="font-sans text-muted">Posts</dt>
                  <dd className="text-right">
                    {r.posts} ({r.postsPerBeam} per beam)
                  </dd>
                </>
              ) : null}
            </dl>
            <p className="text-xs leading-5 text-muted">
              Board and joist counts are rounded up. Waste applies to decking boards only. Beam and post counts are
              layout estimates; confirm sizes, footings, and spans with your plans and local rules.
            </p>
          </div>
        )}
      </aside>
    </div>
  );
}
