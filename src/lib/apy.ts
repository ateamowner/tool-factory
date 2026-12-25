export const MAX_RATE_PERCENT = 100;
export const MAX_PRINCIPAL = 1_000_000_000_000;

export type ApyCompounding =
  | "daily"
  | "monthly"
  | "quarterly"
  | "semiannual"
  | "annual"
  | "continuous";

export const COMPOUNDING_PERIODS = {
  daily: 365,
  monthly: 12,
  quarterly: 4,
  semiannual: 2,
  annual: 1,
} as const;

export const COMPOUNDING_OPTIONS: { id: ApyCompounding; label: string }[] = [
  { id: "annual", label: "Annual" },
  { id: "semiannual", label: "Semiannual" },
  { id: "quarterly", label: "Quarterly" },
  { id: "monthly", label: "Monthly" },
  { id: "daily", label: "Daily (365)" },
  { id: "continuous", label: "Continuous" },
];

export type ApyInput = {
  aprPercent: number;
  compounding: ApyCompounding;
  principal: number | null;
};

export type ApyResult = {
  valid: boolean;
  error: string | null;
  aprPercent: number | null;
  compounding: ApyCompounding | null;
  periodsPerYear: number | null;
  periodicRatePercent: number | null;
  growthFactor: number | null;
  apyPercent: number | null;
  principal: number | null;
  interestEarned: number | null;
  endingBalance: number | null;
};

const empty = (error: string): ApyResult => ({
  valid: false,
  error,
  aprPercent: null,
  compounding: null,
  periodsPerYear: null,
  periodicRatePercent: null,
  growthFactor: null,
  apyPercent: null,
  principal: null,
  interestEarned: null,
  endingBalance: null,
});

export function isApyCompounding(value: string): value is ApyCompounding {
  return COMPOUNDING_OPTIONS.some((option) => option.id === value);
}

export function compoundingLabel(compounding: ApyCompounding): string {
  return COMPOUNDING_OPTIONS.find((option) => option.id === compounding)?.label ?? compounding;
}

export function periodsPerYear(compounding: ApyCompounding): number | null {
  if (compounding === "continuous") return null;
  return COMPOUNDING_PERIODS[compounding];
}

/** Strip thousands separators and a trailing percent sign. Empty input is NaN. */
export function parseApyNumber(value: string): number {
  const cleaned = value.replace(/,/g, "").replace(/%/g, "").trim();
  if (cleaned === "") return Number.NaN;
  return Number(cleaned);
}

export function formatUsd(value: number): string {
  return value.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export function formatPercent(value: number, digits = 3): string {
  return `${value.toLocaleString("en-US", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  })}%`;
}

/**
 * APY from a nominal annual rate (APR) and a compounding frequency.
 * Discrete: APY = (1 + r/n)^n - 1.
 * Continuous: APY = e^r - 1.
 * Annual compounding leaves APY equal to the APR.
 */
export function computeApy(input: ApyInput): ApyResult {
  const { aprPercent, compounding, principal } = input;
  if (!Number.isFinite(aprPercent)) {
    return empty("Enter an APR as a percent, such as 5.");
  }
  if (aprPercent < 0 || aprPercent > MAX_RATE_PERCENT) {
    return empty("Enter an APR from 0% to 100%.");
  }
  if (!isApyCompounding(compounding)) {
    return empty("Choose a compounding frequency.");
  }
  if (principal !== null) {
    if (!Number.isFinite(principal) || principal < 0 || principal > MAX_PRINCIPAL) {
      return empty("Enter a starting balance of 0 or more, or leave it blank.");
    }
  }

  const r = aprPercent / 100;
  let growthFactor: number;
  let periods: number | null;
  let periodicRatePercent: number | null;

  if (compounding === "continuous") {
    growthFactor = Math.exp(r);
    periods = null;
    periodicRatePercent = null;
  } else if (compounding === "annual") {
    growthFactor = 1 + r;
    periods = 1;
    periodicRatePercent = aprPercent;
  } else {
    periods = COMPOUNDING_PERIODS[compounding];
    growthFactor = (1 + r / periods) ** periods;
    periodicRatePercent = aprPercent / periods;
  }

  const apyDecimal = compounding === "annual" ? r : growthFactor - 1;
  const apyPercent = compounding === "annual" ? aprPercent : apyDecimal * 100;
  const interestEarned = principal === null ? null : principal * apyDecimal;
  const endingBalance = principal === null ? null : principal + (interestEarned ?? 0);

  return {
    valid: true,
    error: null,
    aprPercent,
    compounding,
    periodsPerYear: periods,
    periodicRatePercent,
    growthFactor,
    apyPercent,
    principal,
    interestEarned,
    endingBalance,
  };
}
