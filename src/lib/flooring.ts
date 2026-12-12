import { parseNumberInput, toFeet, type FeetInches } from "./square-footage.ts";

export type FlooringRoom = {
  length: FeetInches;
  width: FeetInches;
  /** How many identical rooms or areas. Blank counts as 1. */
  quantity?: string;
};

export type FlooringInput = {
  rooms: FlooringRoom[];
  wastePercent: string;
  /** Square feet covered by one box, from the carton. Blank or 0 skips the box count. */
  sqFtPerBox: string;
};

export type FlooringRoomArea = {
  /** Area of one room, length × width. */
  eachSqFt: number;
  quantity: number;
  /** eachSqFt × quantity. */
  areaSqFt: number;
};

export type FlooringResult =
  | {
      valid: true;
      rooms: FlooringRoomArea[];
      /** Sum of all room areas, before waste. */
      areaSqFt: number;
      wastePercent: number;
      /** areaSqFt × (1 + waste% ÷ 100). */
      areaWithWasteSqFt: number;
      sqFtPerBox: number | null;
      /** ceil(areaWithWasteSqFt ÷ sqFtPerBox), or null when no box size is entered. */
      boxes: number | null;
    }
  | { valid: false; error: string };

export const DEFAULT_WASTE_PERCENT = 10;

/** Whole boxes needed, rounded up, tolerant of float noise. */
export function boxesNeeded(areaWithWasteSqFt: number, sqFtPerBox: number): number {
  if (areaWithWasteSqFt <= 0 || sqFtPerBox <= 0) return 0;
  return Math.ceil(areaWithWasteSqFt / sqFtPerBox - 1e-9);
}

function isBlankRoom(room: FlooringRoom): boolean {
  const parts = [room.length?.ft, room.length?.in, room.width?.ft, room.width?.in];
  return parts.every((p) => p === undefined || p === null || String(p).trim() === "");
}

export function computeFlooring(input: FlooringInput): FlooringResult {
  const waste = parseNumberInput(input.wastePercent);
  if (waste === null) return { valid: false, error: "Enter numbers only." };
  if (waste < 0 || waste > 100) return { valid: false, error: "Waste must be between 0 and 100%." };

  const boxRaw = (input.sqFtPerBox ?? "").trim();
  const perBox = parseNumberInput(boxRaw);
  if (perBox === null) return { valid: false, error: "Enter numbers only." };
  if (perBox < 0) return { valid: false, error: "Square feet per box can't be negative." };

  const rooms: FlooringRoomArea[] = [];
  let counted = 0;
  for (const room of input.rooms) {
    counted += 1;
    if (isBlankRoom(room)) continue;
    const length = toFeet(room.length);
    const width = toFeet(room.width);
    if (length === null || width === null) {
      return { valid: false, error: `Room ${counted}: length and width must be numbers of 0 or more.` };
    }
    const qtyText = (room.quantity ?? "").trim();
    const qty = qtyText === "" ? 1 : parseNumberInput(qtyText);
    if (qty === null || qty <= 0) return { valid: false, error: `Room ${counted}: quantity must be greater than 0.` };
    if (length <= 0 || width <= 0) {
      return { valid: false, error: `Room ${counted}: enter both the length and the width.` };
    }
    const eachSqFt = length * width;
    rooms.push({ eachSqFt, quantity: qty, areaSqFt: eachSqFt * qty });
  }

  if (rooms.length === 0) return { valid: false, error: "Enter the length and width of at least one room." };

  const areaSqFt = rooms.reduce((sum, r) => sum + r.areaSqFt, 0);
  const areaWithWasteSqFt = areaSqFt * (1 + waste / 100);
  const hasBox = boxRaw !== "" && perBox > 0;

  return {
    valid: true,
    rooms,
    areaSqFt,
    wastePercent: waste,
    areaWithWasteSqFt,
    sqFtPerBox: hasBox ? perBox : null,
    boxes: hasBox ? boxesNeeded(areaWithWasteSqFt, perBox) : null,
  };
}
