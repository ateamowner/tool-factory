// Watts ↔ amps for DC, AC single-phase, and AC three-phase circuits.
// DC:            I = P ÷ V                 P = V × I
// AC 1-phase:    I = P ÷ (PF × V)          P = PF × V × I
// AC 3-phase LL: I = P ÷ (√3 × PF × V_LL)  P = √3 × PF × V_LL × I
// AC 3-phase LN: I = P ÷ (3 × PF × V_LN)   P = 3 × PF × V_LN × I
export type CurrentType = "dc" | "ac1" | "ac3";
export type ThreePhaseVoltage = "line-to-line" | "line-to-neutral";
export type Direction = "watts-to-amps" | "amps-to-watts";

export const SQRT3 = Math.sqrt(3);

export type WattsAmpsInput = {
  direction: Direction;
  currentType: CurrentType;
  /** Watts when direction is watts-to-amps, amps when amps-to-watts. */
  value: number;
  volts: number;
  /** Power factor 0–1. Ignored for DC. */
  powerFactor?: number;
  threePhaseVoltage?: ThreePhaseVoltage;
};

export type WattsAmpsResult =
  | {
      valid: true;
      watts: number;
      amps: number;
      /** Apparent power in VA (equals watts for DC). */
      voltAmps: number;
      /** Multiplier k so that watts = k × volts × amps. */
      factor: number;
      formula: string;
    }
  | { valid: false; error: string };

export function powerFactorMultiplier(currentType: CurrentType, threePhaseVoltage: ThreePhaseVoltage = "line-to-line"): number {
  if (currentType === "ac3") return threePhaseVoltage === "line-to-neutral" ? 3 : SQRT3;
  return 1;
}

export function formulaFor(direction: Direction, currentType: CurrentType, threePhaseVoltage: ThreePhaseVoltage = "line-to-line"): string {
  const toAmps = direction === "watts-to-amps";
  if (currentType === "dc") return toAmps ? "I (A) = P (W) ÷ V (V)" : "P (W) = V (V) × I (A)";
  if (currentType === "ac1") return toAmps ? "I (A) = P (W) ÷ (PF × V (V))" : "P (W) = PF × V (V) × I (A)";
  if (threePhaseVoltage === "line-to-neutral") {
    return toAmps ? "I (A) = P (W) ÷ (3 × PF × V L-N (V))" : "P (W) = 3 × PF × V L-N (V) × I (A)";
  }
  return toAmps ? "I (A) = P (W) ÷ (√3 × PF × V L-L (V))" : "P (W) = √3 × PF × V L-L (V) × I (A)";
}

export function convertWattsAmps(input: WattsAmpsInput): WattsAmpsResult {
  const { direction, currentType, value, volts } = input;
  const threePhaseVoltage = input.threePhaseVoltage ?? "line-to-line";
  const pf = currentType === "dc" ? 1 : (input.powerFactor ?? 1);
  const label = direction === "watts-to-amps" ? "watts" : "amps";
  if (!Number.isFinite(value) || !Number.isFinite(volts)) return { valid: false, error: `Enter numbers for ${label} and volts.` };
  if (value < 0) return { valid: false, error: `${label[0].toUpperCase()}${label.slice(1)} cannot be negative.` };
  if (volts <= 0) return { valid: false, error: "Volts must be greater than zero." };
  if (!Number.isFinite(pf) || pf <= 0 || pf > 1) return { valid: false, error: "Power factor must be greater than 0 and at most 1." };

  const k = powerFactorMultiplier(currentType, threePhaseVoltage);
  const factor = k * pf;
  const watts = direction === "watts-to-amps" ? value : factor * volts * value;
  const amps = direction === "watts-to-amps" ? value / (factor * volts) : value;
  return {
    valid: true,
    watts,
    amps,
    voltAmps: k * volts * amps,
    factor,
    formula: formulaFor(direction, currentType, threePhaseVoltage),
  };
}
