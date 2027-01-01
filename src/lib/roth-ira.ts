// IRS limits for tax year 2027, from IRS news release IR-2026-136 (Nov. 12, 2026).
export const IRS_LIMIT_YEAR = 2027;
export const IRS_SOURCE_URL =
  "https://www.irs.gov/newsroom/401k-limit-increases-to-25500-for-2027-ira-limit-remains-7500";
export const IRS_SOURCE_LABEL = "IRS news release IR-2026-136, Nov. 12, 2026";
export const IRA_LIMIT_2027 = 7_500;
export const IRA_CATCH_UP_2027 = 1_100;
export const ROTH_PHASEOUT_SINGLE_2027 = { start: 158_000, end: 173_000 } as const;
export const ROTH_PHASEOUT_JOINT_2027 = { start: 250_000, end: 260_000 } as const;
export const ROTH_PHASEOUT_SEPARATE_2027 = { start: 0, end: 10_000 } as const;

export const MIN_AGE = 16;
export const MAX_AGE = 90;
export const MAX_RETIRE_AGE = 100;
export const MAX_YEARS = 70;
export const MAX_RETURN = 50;
export const MAX_CONTRIBUTION = 1_000_000;

export type RothIraInput = {
  currentBalance: number;
  annualContribution: number;
  currentAge: number;
  retirementAge: number;
  returnPercent: number;
};

export type RothIraYear = {
  year: number;
  age: number;
  contribution: number;
  growth: number;
  endingBalance: number;
  limit: number;
  aboveLimit: boolean;
};

export type RothIraResult =
  | { valid: false; error: string }
  | {
      valid: true;
      yearsToRetirement: number;
      projectedBalance: number;
      totalContributions: number;
      totalGrowth: number;
      aboveLimitYears: number;
      years: RothIraYear[];
    };

export function parseRothIraNumber(value: string): number {
  const cleaned = value.replace(/[,$%\s]/g, "");
  if (cleaned === "") return Number.NaN;
  return Number(cleaned);
}

export function formatRothIraUsd(value: number): string {
  return value.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

/** 2027 IRA contribution limit for a given age, including the age 50+ catch-up. */
export function iraLimit2027(age: number): number {
  return age >= 50 ? IRA_LIMIT_2027 + IRA_CATCH_UP_2027 : IRA_LIMIT_2027;
}

const inRange = (value: number, min: number, max: number) =>
  Number.isFinite(value) && value >= min && value <= max;

function roundCents(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

const fail = (error: string): RothIraResult => ({ valid: false, error });

/**
 * Once a year, the annual contribution is added at the start of the year,
 * then the balance grows by the expected annual return.
 * The entered contribution is not reduced to the IRS limit. Years above the
 * 2027 limit for that age are flagged so the reader can adjust the input.
 */
export function computeRothIra(input: RothIraInput): RothIraResult {
  const { currentBalance, annualContribution, currentAge, retirementAge, returnPercent } = input;
  if (!inRange(currentBalance, 0, Number.MAX_SAFE_INTEGER)) {
    return fail("Enter a current balance of 0 or more.");
  }
  if (!inRange(annualContribution, 0, MAX_CONTRIBUTION)) {
    return fail("Enter an annual contribution of 0 or more.");
  }
  if (!Number.isInteger(currentAge) || !inRange(currentAge, MIN_AGE, MAX_AGE)) {
    return fail(`Enter a current age as a whole number from ${MIN_AGE} to ${MAX_AGE}.`);
  }
  if (!Number.isInteger(retirementAge) || retirementAge <= currentAge || retirementAge > MAX_RETIRE_AGE) {
    return fail(`Enter a retirement age as a whole number above your current age, up to ${MAX_RETIRE_AGE}.`);
  }
  const yearsToRetirement = retirementAge - currentAge;
  if (yearsToRetirement > MAX_YEARS) return fail(`Keep the projection to ${MAX_YEARS} years or fewer.`);
  if (!inRange(returnPercent, 0, MAX_RETURN)) {
    return fail(`Enter an expected annual return from 0% to ${MAX_RETURN}%.`);
  }

  const rate = returnPercent / 100;
  let balance = currentBalance;
  let totalContributions = 0;
  let totalGrowth = 0;
  let aboveLimitYears = 0;
  const years: RothIraYear[] = [];

  for (let index = 0; index < yearsToRetirement; index += 1) {
    const age = currentAge + index;
    const limit = iraLimit2027(age);
    const aboveLimit = annualContribution > limit;
    const invested = balance + annualContribution;
    const growth = roundCents(invested * rate);
    balance = roundCents(invested + growth);
    totalContributions += annualContribution;
    totalGrowth += growth;
    if (aboveLimit) aboveLimitYears += 1;
    years.push({
      year: index + 1,
      age,
      contribution: annualContribution,
      growth,
      endingBalance: balance,
      limit,
      aboveLimit,
    });
  }

  return {
    valid: true,
    yearsToRetirement,
    projectedBalance: balance,
    totalContributions,
    totalGrowth,
    aboveLimitYears,
    years,
  };
}
