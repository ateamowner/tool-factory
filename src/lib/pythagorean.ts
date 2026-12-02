export type Unknown = "a" | "b" | "c";

export type PythagoreanInput = {
  solveFor: Unknown;
  a?: number;
  b?: number;
  c?: number;
};

export type PythagoreanResult =
  | {
      valid: true;
      a: number;
      b: number;
      c: number;
      solvedFor: Unknown;
      steps: string[];
      area: number;
      perimeter: number;
    }
  | { valid: false; error: string };

const ok = (n: unknown): n is number => typeof n === "number" && Number.isFinite(n) && n > 0;

export function fmtNum(n: number, digits = 4): string {
  if (!Number.isFinite(n)) return "—";
  const r = Number(n.toFixed(digits));
  return r.toLocaleString("en-US", { maximumFractionDigits: digits });
}

/** Solve any side of a right triangle from the other two (c is the hypotenuse). */
export function solvePythagorean(input: PythagoreanInput): PythagoreanResult {
  const { solveFor } = input;
  const known = (["a", "b", "c"] as const).filter((k) => k !== solveFor);
  for (const k of known) {
    if (!ok(input[k])) return { valid: false, error: `Enter a positive number for side ${k}.` };
  }
  let a = input.a ?? 0;
  let b = input.b ?? 0;
  let c = input.c ?? 0;
  const steps: string[] = [];
  if (solveFor === "c") {
    steps.push("a² + b² = c²");
    steps.push(`${fmtNum(a)}² + ${fmtNum(b)}² = c²`);
    steps.push(`${fmtNum(a * a)} + ${fmtNum(b * b)} = ${fmtNum(a * a + b * b)}`);
    c = Math.sqrt(a * a + b * b);
    steps.push(`c = √${fmtNum(a * a + b * b)} = ${fmtNum(c)}`);
  } else {
    const [leg, name] = solveFor === "a" ? [b, "b"] : [a, "a"];
    const hyp = c;
    if (hyp <= leg) {
      return { valid: false, error: "The hypotenuse c must be longer than either leg." };
    }
    steps.push(`${solveFor}² = c² − ${name}²`);
    steps.push(`${solveFor}² = ${fmtNum(hyp)}² − ${fmtNum(leg)}²`);
    steps.push(`${solveFor}² = ${fmtNum(hyp * hyp)} − ${fmtNum(leg * leg)} = ${fmtNum(hyp * hyp - leg * leg)}`);
    const v = Math.sqrt(hyp * hyp - leg * leg);
    steps.push(`${solveFor} = √${fmtNum(hyp * hyp - leg * leg)} = ${fmtNum(v)}`);
    if (solveFor === "a") a = v;
    else b = v;
  }
  return { valid: true, a, b, c, solvedFor: solveFor, steps, area: (a * b) / 2, perimeter: a + b + c };
}

export type RightTriangleCheck =
  | { valid: true; kind: "right" | "acute" | "obtuse"; a2b2: number; c2: number; sorted: [number, number, number] }
  | { valid: false; error: string };

/** Check whether three side lengths form a right triangle (largest side treated as c). */
export function checkRightTriangle(x: number, y: number, z: number, tolerance = 1e-9): RightTriangleCheck {
  if (![x, y, z].every(ok)) return { valid: false, error: "Enter three positive side lengths." };
  const s = [x, y, z].sort((p, q) => p - q) as [number, number, number];
  if (s[0] + s[1] <= s[2]) return { valid: false, error: "These sides cannot form a triangle: the two shorter sides must add up to more than the longest." };
  const a2b2 = s[0] * s[0] + s[1] * s[1];
  const c2 = s[2] * s[2];
  const diff = Math.abs(a2b2 - c2);
  const kind = diff <= tolerance * Math.max(1, c2) ? "right" : a2b2 > c2 ? "acute" : "obtuse";
  return { valid: true, kind, a2b2, c2, sorted: s };
}
