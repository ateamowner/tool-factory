/** Parse a user-entered number, allowing commas and spaces. Blank returns 0; invalid returns null. */
function parseNumberInput(raw: unknown): number | null {
  const text = raw === null || raw === undefined ? "" : String(raw);
  const cleaned = text.replace(/[,\s]/g, "");
  if (cleaned === "") return 0;
  if (cleaned === "-" || cleaned === "+" || cleaned === ".") return null;
  const n = Number(cleaned);
  return Number.isFinite(n) ? n : null;
}

export type FenceInput = {
  /** "run" = one open run of fence; "loop" = closed perimeter around a rectangle. */
  mode: "run" | "loop";
  runLength: string;
  loopLength: string;
  loopWidth: string;
  gateCount: string;
  gateWidth: string;
  postSpacing: string;
  railsPerSection: string;
  /** Leave picket width blank/0 to skip the picket count. */
  picketWidth: string;
  picketGap: string;
  wastePercent: string;
};

export type FenceResult =
  | {
      valid: true;
      totalLength: number;
      gateLength: number;
      netLength: number;
      sections: number;
      posts: number;
      rails: number;
      railsWithWaste: number;
      pickets: number | null;
      picketsWithWaste: number | null;
    }
  | { valid: false; error: string };

export function loopPerimeter(length: number, width: number): number {
  return 2 * (length + width);
}

/** Whole units needed, rounded up, tolerant of float noise. */
export function roundUpUnits(value: number): number {
  if (value <= 0) return 0;
  return Math.ceil(value - 1e-9);
}

/**
 * Posts at every section end. An open run of N sections has N + 1 posts; a closed loop of N sections has N.
 * Each gate opening needs its own pair of posts, which adds one post beyond that.
 */
export function postCount(sections: number, mode: "run" | "loop", gates: number): number {
  if (sections <= 0) return 0;
  return (mode === "run" ? sections + 1 : sections) + gates;
}

export function computeFence(input: FenceInput): FenceResult {
  const run = parseNumberInput(input.runLength);
  const length = parseNumberInput(input.loopLength);
  const width = parseNumberInput(input.loopWidth);
  const gates = parseNumberInput(input.gateCount);
  const gateWidth = parseNumberInput(input.gateWidth);
  const spacing = parseNumberInput(input.postSpacing);
  const rails = parseNumberInput(input.railsPerSection);
  const picketWidth = parseNumberInput(input.picketWidth);
  const picketGap = parseNumberInput(input.picketGap);
  const waste = parseNumberInput(input.wastePercent);
  const all = [run, length, width, gates, gateWidth, spacing, rails, picketWidth, picketGap, waste];
  if (all.some((n) => n === null)) return { valid: false, error: "Enter numbers only." };
  if (all.some((n) => (n as number) < 0)) return { valid: false, error: "Values can't be negative." };
  if ((waste as number) > 100) return { valid: false, error: "Waste must be between 0 and 100%." };
  if ((gates as number) !== Math.floor(gates as number)) {
    return { valid: false, error: "Number of gates must be a whole number." };
  }
  if ((rails as number) !== Math.floor(rails as number)) {
    return { valid: false, error: "Rails per section must be a whole number." };
  }
  if ((spacing as number) <= 0) return { valid: false, error: "Post spacing must be more than 0 ft." };

  const totalLength =
    input.mode === "run" ? (run as number) : loopPerimeter(length as number, width as number);
  if (totalLength <= 0) {
    return {
      valid: false,
      error:
        input.mode === "run"
          ? "Enter the length of the fence run."
          : "Enter the length and width of the area to fence.",
    };
  }
  const gateLength = (gates as number) * (gateWidth as number);
  const netLength = totalLength - gateLength;
  if (netLength < 0) return { valid: false, error: "Gates are longer than the fence line." };

  const sections = roundUpUnits(netLength / (spacing as number));
  const posts = postCount(sections, input.mode, gates as number);
  const railsBase = sections * (rails as number);
  const wasteFactor = 1 + (waste as number) / 100;

  let pickets: number | null = null;
  let picketsWithWaste: number | null = null;
  if ((picketWidth as number) > 0) {
    const pitch = (picketWidth as number) + (picketGap as number);
    pickets = roundUpUnits((netLength * 12) / pitch);
    picketsWithWaste = roundUpUnits(((netLength * 12) / pitch) * wasteFactor);
  }

  return {
    valid: true,
    totalLength,
    gateLength,
    netLength,
    sections,
    posts,
    rails: railsBase,
    railsWithWaste: roundUpUnits(railsBase * wasteFactor),
    pickets,
    picketsWithWaste,
  };
}
