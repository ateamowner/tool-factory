import { parseNumberInput } from "./square-footage.ts";

/**
 * CFM (cubic feet per minute) formulas.
 *
 * Room air changes:  volume = length × width × height (ft);
 *                    CFM = volume × ACH ÷ 60;  ACH = CFM × 60 ÷ volume.
 * Duct airflow:      area (sq ft) = duct cross-section;
 *                    CFM = area × air velocity (ft/min);
 *                    velocity = CFM ÷ area.
 * Round duct area = π × (diameter ÷ 24)². Rectangular duct area = width × height ÷ 144 (inches).
 */

export type CfmMode = "ach" | "cfm" | "duct-velocity" | "duct-cfm";
export type DuctShape = "round" | "rectangular";

export type CfmInput = {
  mode: CfmMode;
  /** Room length, width and ceiling height in feet. */
  length: string;
  width: string;
  height: string;
  /** Air changes per hour (room "ach" mode). */
  ach: string;
  /** Known fan or exhaust airflow in CFM (room "cfm" mode). */
  cfm: string;
  ductShape: DuctShape;
  /** Round duct inside diameter, inches. */
  diameter: string;
  /** Rectangular duct inside width and height, inches. */
  ductWidth: string;
  ductHeight: string;
  /** Air velocity in the duct, feet per minute ("duct-velocity" mode). */
  velocity: string;
  /** Known duct airflow, CFM ("duct-cfm" mode). */
  ductCfm: string;
};

export type CfmResult =
  | {
      valid: true;
      kind: "room";
      mode: "ach" | "cfm";
      floorSqFt: number;
      volumeCuFt: number;
      cfm: number;
      ach: number;
      cubicMetersPerHour: number;
      litersPerSecond: number;
    }
  | {
      valid: true;
      kind: "duct";
      mode: "duct-velocity" | "duct-cfm";
      shape: DuctShape;
      areaSqIn: number;
      areaSqFt: number;
      velocityFpm: number;
      cfm: number;
      cubicMetersPerHour: number;
      litersPerSecond: number;
    }
  | { valid: false; error: string };

/** 1 cubic foot = 0.028316846592 cubic meters. */
export const CU_FT_TO_CU_M = 0.028316846592;

export function cfmToCubicMetersPerHour(cfm: number): number {
  return cfm * CU_FT_TO_CU_M * 60;
}

export function cfmToLitersPerSecond(cfm: number): number {
  return cfm * CU_FT_TO_CU_M * 1000 / 60;
}

export function roundDuctAreaSqIn(diameterIn: number): number {
  return Math.PI * (diameterIn / 2) ** 2;
}

/** Parse a required positive number. Returns an error string on failure. */
function positive(raw: string, label: string): number | string {
  const text = (raw ?? "").trim();
  if (text === "") return `Enter the ${label}.`;
  const n = parseNumberInput(text);
  if (n === null) return `${label[0].toUpperCase()}${label.slice(1)} must be a number.`;
  if (n <= 0) return `${label[0].toUpperCase()}${label.slice(1)} must be greater than 0.`;
  return n;
}

export function computeCfm(input: CfmInput): CfmResult {
  if (input.mode === "ach" || input.mode === "cfm") {
    const length = positive(input.length, "room length");
    const width = positive(input.width, "room width");
    const height = positive(input.height, "ceiling height");
    for (const v of [length, width, height]) if (typeof v === "string") return { valid: false, error: v };
    const L = length as number;
    const W = width as number;
    const H = height as number;
    const floorSqFt = L * W;
    const volumeCuFt = floorSqFt * H;

    let cfm: number;
    let ach: number;
    if (input.mode === "ach") {
      const a = positive(input.ach, "air changes per hour");
      if (typeof a === "string") return { valid: false, error: a };
      ach = a;
      cfm = (volumeCuFt * ach) / 60;
    } else {
      const c = positive(input.cfm, "airflow in CFM");
      if (typeof c === "string") return { valid: false, error: c };
      cfm = c;
      ach = (cfm * 60) / volumeCuFt;
    }
    return {
      valid: true,
      kind: "room",
      mode: input.mode,
      floorSqFt,
      volumeCuFt,
      cfm,
      ach,
      cubicMetersPerHour: cfmToCubicMetersPerHour(cfm),
      litersPerSecond: cfmToLitersPerSecond(cfm),
    };
  }

  let areaSqIn: number;
  if (input.ductShape === "round") {
    const d = positive(input.diameter, "duct diameter");
    if (typeof d === "string") return { valid: false, error: d };
    areaSqIn = roundDuctAreaSqIn(d);
  } else {
    const w = positive(input.ductWidth, "duct width");
    const h = positive(input.ductHeight, "duct height");
    if (typeof w === "string") return { valid: false, error: w };
    if (typeof h === "string") return { valid: false, error: h };
    areaSqIn = w * h;
  }
  const areaSqFt = areaSqIn / 144;

  let cfm: number;
  let velocityFpm: number;
  if (input.mode === "duct-velocity") {
    const v = positive(input.velocity, "air velocity");
    if (typeof v === "string") return { valid: false, error: v };
    velocityFpm = v;
    cfm = areaSqFt * velocityFpm;
  } else {
    const c = positive(input.ductCfm, "airflow in CFM");
    if (typeof c === "string") return { valid: false, error: c };
    cfm = c;
    velocityFpm = cfm / areaSqFt;
  }
  return {
    valid: true,
    kind: "duct",
    mode: input.mode,
    shape: input.ductShape,
    areaSqIn,
    areaSqFt,
    velocityFpm,
    cfm,
    cubicMetersPerHour: cfmToCubicMetersPerHour(cfm),
    litersPerSecond: cfmToLitersPerSecond(cfm),
  };
}

export function formatCfm(n: number, digits = 2): string {
  if (!Number.isFinite(n)) return String(n);
  const rounded = Math.round(n * 10 ** digits) / 10 ** digits;
  if (rounded === 0) return "0";
  return rounded.toLocaleString("en-US", { maximumFractionDigits: digits });
}
