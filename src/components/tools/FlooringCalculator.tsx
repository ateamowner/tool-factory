"use client";

import { useState } from "react";
import { computeFlooring, DEFAULT_WASTE_PERCENT, type FlooringRoom } from "@/lib/flooring";
import { formatArea } from "@/lib/square-footage";

type Room = FlooringRoom & { id: number; name: string };

let nextId = 2;

const newRoom = (id: number, name: string): Room => ({
  id,
  name,
  length: { ft: "", in: "" },
  width: { ft: "", in: "" },
  quantity: "1",
});

export function FlooringCalculator() {
  const [rooms, setRooms] = useState<Room[]>([
    { id: 1, name: "Room 1", length: { ft: "12", in: "" }, width: { ft: "10", in: "" }, quantity: "1" },
  ]);
  const [waste, setWaste] = useState(String(DEFAULT_WASTE_PERCENT));
  const [sqFtPerBox, setSqFtPerBox] = useState("");

  const updateRoom = (id: number, patch: Partial<Room>) =>
    setRooms((prev) => prev.map((r) => (r.id === id ? { ...r, ...patch } : r)));

  const updateDim = (id: number, key: "length" | "width", part: "ft" | "in", value: string) =>
    setRooms((prev) =>
      prev.map((r) => (r.id === id ? { ...r, [key]: { ...r[key], [part]: value } } : r)),
    );

  const addRoom = () => {
    const id = nextId++;
    setRooms((prev) => [...prev, newRoom(id, `Room ${prev.length + 1}`)]);
  };

  const removeRoom = (id: number) => setRooms((prev) => (prev.length > 1 ? prev.filter((r) => r.id !== id) : prev));

  const r = computeFlooring({ rooms, wastePercent: waste, sqFtPerBox });

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(16rem,0.8fr)]">
      <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
        {rooms.map((room, index) => {
          const label = room.name || `Room ${index + 1}`;
          return (
            <fieldset key={room.id} className="space-y-4 rounded-2xl border border-line bg-card p-4 sm:p-6">
              <legend className="sr-only">{label}</legend>
              <div className="flex flex-wrap items-end gap-3">
                <label className="block min-w-0 flex-1 text-sm" htmlFor={`flooring-name-${room.id}`}>
                  <span className="mb-2 block text-xs text-muted">Room or area name</span>
                  <input
                    id={`flooring-name-${room.id}`}
                    value={room.name}
                    onChange={(e) => updateRoom(room.id, { name: e.target.value })}
                    autoComplete="off"
                    className="input-field"
                  />
                </label>
                <label className="block w-24 text-sm" htmlFor={`flooring-qty-${room.id}`}>
                  <span className="mb-2 block text-xs text-muted">Quantity</span>
                  <input
                    id={`flooring-qty-${room.id}`}
                    value={room.quantity ?? ""}
                    onChange={(e) => updateRoom(room.id, { quantity: e.target.value })}
                    inputMode="decimal"
                    autoComplete="off"
                    className="input-field font-mono"
                  />
                </label>
                {rooms.length > 1 ? (
                  <button
                    type="button"
                    onClick={() => removeRoom(room.id)}
                    className="rounded-full border border-line px-3 py-2 text-sm text-muted hover:text-text"
                  >
                    Remove
                  </button>
                ) : null}
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {(["length", "width"] as const).map((key) => (
                  <div key={key} className="text-sm">
                    <span className="mb-2 block text-xs text-muted">{key === "length" ? "Length" : "Width"}</span>
                    <div className="grid grid-cols-2 gap-2">
                      <label className="block" htmlFor={`flooring-${room.id}-${key}-ft`}>
                        <span className="sr-only">{`${label} ${key} feet`}</span>
                        <div className="flex items-center gap-1">
                          <input
                            id={`flooring-${room.id}-${key}-ft`}
                            value={room[key].ft}
                            onChange={(e) => updateDim(room.id, key, "ft", e.target.value)}
                            inputMode="decimal"
                            autoComplete="off"
                            placeholder="0"
                            className="input-field font-mono"
                          />
                          <span className="text-xs text-muted">ft</span>
                        </div>
                      </label>
                      <label className="block" htmlFor={`flooring-${room.id}-${key}-in`}>
                        <span className="sr-only">{`${label} ${key} inches`}</span>
                        <div className="flex items-center gap-1">
                          <input
                            id={`flooring-${room.id}-${key}-in`}
                            value={room[key].in}
                            onChange={(e) => updateDim(room.id, key, "in", e.target.value)}
                            inputMode="decimal"
                            autoComplete="off"
                            placeholder="0"
                            className="input-field font-mono"
                          />
                          <span className="text-xs text-muted">in</span>
                        </div>
                      </label>
                    </div>
                  </div>
                ))}
              </div>
              {r.valid && r.rooms.length > 1 ? (
                <RoomArea room={room} index={index} />
              ) : null}
            </fieldset>
          );
        })}
        <div className="flex flex-wrap items-end gap-4 rounded-2xl border border-line bg-card p-4 sm:p-6">
          <button
            type="button"
            onClick={addRoom}
            className="rounded-full border border-mint px-4 py-2 text-sm text-mint hover:bg-mint/10"
          >
            Add another room or area
          </button>
          <label className="block w-36 text-sm" htmlFor="flooring-waste">
            <span className="mb-2 block text-xs text-muted">Extra for waste (%)</span>
            <input
              id="flooring-waste"
              value={waste}
              onChange={(e) => setWaste(e.target.value)}
              inputMode="decimal"
              autoComplete="off"
              className="input-field font-mono"
            />
          </label>
          <label className="block w-44 text-sm" htmlFor="flooring-box">
            <span className="mb-2 block text-xs text-muted">Sq ft per box (optional)</span>
            <input
              id="flooring-box"
              value={sqFtPerBox}
              onChange={(e) => setSqFtPerBox(e.target.value)}
              inputMode="decimal"
              autoComplete="off"
              placeholder="From the carton"
              className="input-field font-mono"
            />
          </label>
          <p className="w-full text-sm leading-6 text-muted">
            Inches are optional. Leave a new room blank to skip it. Numbers stay on this device and nothing is uploaded.
          </p>
        </div>
      </form>

      <aside className="h-fit rounded-2xl border border-line bg-card p-5 lg:sticky lg:top-24" aria-live="polite">
        <h2 className="text-lg font-semibold">Flooring needed</h2>
        {!r.valid ? (
          <p className="mt-4 text-sm leading-6 text-muted">{r.error}</p>
        ) : (
          <div className="mt-4 space-y-3 text-sm">
            <p className="font-mono text-2xl font-medium tabular-nums text-mint">
              {formatArea(r.areaWithWasteSqFt)} sq ft with waste
            </p>
            <dl className="grid grid-cols-2 gap-x-3 gap-y-1 font-mono tabular-nums">
              <dt className="font-sans text-muted">Floor area</dt>
              <dd className="text-right">{formatArea(r.areaSqFt)} sq ft</dd>
              <dt className="font-sans text-muted">With {formatArea(r.wastePercent)}% waste</dt>
              <dd className="text-right">{formatArea(r.areaWithWasteSqFt)} sq ft</dd>
              <dt className="font-sans text-muted">Square yards with waste</dt>
              <dd className="text-right">{formatArea(r.areaWithWasteSqFt / 9)} sq yd</dd>
              {r.boxes !== null && r.sqFtPerBox !== null ? (
                <>
                  <dt className="font-sans text-muted">Boxes ({formatArea(r.sqFtPerBox)} sq ft each)</dt>
                  <dd className="text-right">{r.boxes}</dd>
                </>
              ) : null}
            </dl>
            <p className="text-xs leading-5 text-muted">
              Floor area = length × width for each room, added together. With waste = floor area × (1 + waste% ÷ 100).
              Boxes = area with waste ÷ sq ft per box, rounded up.
            </p>
          </div>
        )}
      </aside>
    </div>
  );
}

/** Per-room area line, shown only when more than one room is counted. */
function RoomArea({ room, index }: { room: Room; index: number }) {
  const isBlank = [room.length.ft, room.length.in, room.width.ft, room.width.in].every(
    (p) => String(p ?? "").trim() === "",
  );
  if (isBlank) return null;
  const result = computeFlooring({ rooms: [room], wastePercent: "0", sqFtPerBox: "" });
  if (!result.valid) return null;
  const area = result.rooms[0];
  return (
    <p className="text-sm text-muted">
      {room.name || `Room ${index + 1}`} area: <span className="font-mono text-text">{formatArea(area.areaSqFt)} sq ft</span>
      {area.quantity !== 1 ? ` (${formatArea(area.eachSqFt)} sq ft × ${formatArea(area.quantity)})` : null}
    </p>
  );
}
