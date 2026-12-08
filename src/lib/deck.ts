/** Parse a user-entered number, allowing commas and spaces. Blank returns 0; invalid returns null. */
function parseNumberInput(raw: unknown): number | null {
  const text = raw === null || raw === undefined ? "" : String(raw);
  const cleaned = text.replace(/[,\s]/g, "");
  if (cleaned === "") return 0;
  if (cleaned === "-" || cleaned === "+" || cleaned === ".") return null;
  const n = Number(cleaned);
  return Number.isFinite(n) ? n : null;
}

export type DeckInput = {
  /** "size" = length and width in feet; "area" = a known square footage (boards only). */
  mode: "size" | "area";
  /** Length is the direction the deck boards run. */
  deckLength: string;
  /** Width is the direction the joists run (boards lay across the joists). */
  deckWidth: string;
  deckArea: string;
  /** Joist center-to-center spacing in inches. Leave blank/0 to skip the joist count. */
  joistSpacing: string;
  /** Actual board face width in inches. */
  boardWidth: string;
  /** Gap between boards in inches. */
  boardGap: string;
  /** Stock board length in feet. */
  boardLength: string;
  /** Distance between beam lines in feet (the joist span). Blank/0 skips beams and posts. */
  beamSpacing: string;
  /** Distance between posts along a beam in feet. Blank/0 skips the post count. */
  postSpacing: string;
  /** True when one side is a ledger board on a house, so that side has no beam or posts. */
  attached: boolean;
  wastePercent: string;
};

export type DeckResult =
  | {
      valid: true;
      area: number;
      /** Linear feet of decking boards, before waste. */
      linearFeet: number;
      linearFeetWithWaste: number;
      boards: number;
      boardsWithWaste: number;
      joists: number | null;
      /** Total linear feet of joists (joist count × deck width). */
      joistLinearFeet: number | null;
      beamLines: number | null;
      postsPerBeam: number | null;
      posts: number | null;
    }
  | { valid: false; error: string };

/** Whole units needed, rounded up, tolerant of float noise. */
export function roundUpUnits(value: number): number {
  if (value <= 0) return 0;
  return Math.ceil(value - 1e-9);
}

/** Joists run across the length at a fixed spacing, with one at each end: ceil(length ÷ spacing) + 1. */
export function joistCount(lengthFt: number, spacingIn: number): number {
  if (lengthFt <= 0 || spacingIn <= 0) return 0;
  return roundUpUnits((lengthFt * 12) / spacingIn) + 1;
}

/**
 * Beam lines across the joist span: ceil(width ÷ beam spacing) + 1 for a freestanding deck.
 * A deck attached to a house with a ledger board has one fewer beam line.
 */
export function beamLineCount(widthFt: number, beamSpacingFt: number, attached: boolean): number {
  if (widthFt <= 0 || beamSpacingFt <= 0) return 0;
  const lines = roundUpUnits(widthFt / beamSpacingFt) + 1;
  return attached ? lines - 1 : lines;
}

/** Posts along one beam: ceil(length ÷ post spacing) + 1. */
export function postsPerBeamCount(lengthFt: number, postSpacingFt: number): number {
  if (lengthFt <= 0 || postSpacingFt <= 0) return 0;
  return roundUpUnits(lengthFt / postSpacingFt) + 1;
}

export function computeDeck(input: DeckInput): DeckResult {
  const length = parseNumberInput(input.deckLength);
  const width = parseNumberInput(input.deckWidth);
  const areaIn = parseNumberInput(input.deckArea);
  const joistSpacing = parseNumberInput(input.joistSpacing);
  const boardWidth = parseNumberInput(input.boardWidth);
  const boardGap = parseNumberInput(input.boardGap);
  const boardLength = parseNumberInput(input.boardLength);
  const beamSpacing = parseNumberInput(input.beamSpacing);
  const postSpacing = parseNumberInput(input.postSpacing);
  const waste = parseNumberInput(input.wastePercent);
  const all = [length, width, areaIn, joistSpacing, boardWidth, boardGap, boardLength, beamSpacing, postSpacing, waste];
  if (all.some((n) => n === null)) return { valid: false, error: "Enter numbers only." };
  if (all.some((n) => (n as number) < 0)) return { valid: false, error: "Values can't be negative." };
  if ((waste as number) > 100) return { valid: false, error: "Waste must be between 0 and 100%." };
  if ((boardWidth as number) <= 0) return { valid: false, error: "Board width must be more than 0 in." };
  if ((boardLength as number) <= 0) return { valid: false, error: "Board length must be more than 0 ft." };

  const area = input.mode === "size" ? (length as number) * (width as number) : (areaIn as number);
  if (area <= 0) {
    return {
      valid: false,
      error:
        input.mode === "size"
          ? "Enter the length and width of the deck."
          : "Enter the deck area in square feet.",
    };
  }

  const pitch = (boardWidth as number) + (boardGap as number);
  const linearFeet = (area * 12) / pitch;
  const wasteFactor = 1 + (waste as number) / 100;
  const linearFeetWithWaste = linearFeet * wasteFactor;

  let joists: number | null = null;
  let joistLinearFeet: number | null = null;
  let beamLines: number | null = null;
  let postsPerBeam: number | null = null;
  let posts: number | null = null;
  if (input.mode === "size") {
    if ((joistSpacing as number) > 0) {
      joists = joistCount(length as number, joistSpacing as number);
      joistLinearFeet = joists * (width as number);
    }
    if ((beamSpacing as number) > 0) {
      beamLines = beamLineCount(width as number, beamSpacing as number, input.attached);
      if ((postSpacing as number) > 0) {
        postsPerBeam = postsPerBeamCount(length as number, postSpacing as number);
        posts = beamLines * postsPerBeam;
      }
    }
  }

  return {
    valid: true,
    area,
    linearFeet,
    linearFeetWithWaste,
    boards: roundUpUnits(linearFeet / (boardLength as number)),
    boardsWithWaste: roundUpUnits(linearFeetWithWaste / (boardLength as number)),
    joists,
    joistLinearFeet,
    beamLines,
    postsPerBeam,
    posts,
  };
}
