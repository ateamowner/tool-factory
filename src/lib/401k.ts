// IRS limits for tax year 2027, from IRS news release IR-2026-136 (Nov. 12, 2026).
export const IRS_LIMIT_YEAR = 2027;
export const IRS_SOURCE_URL =
  "https://www.irs.gov/newsroom/401k-limit-increases-to-25500-for-2027-ira-limit-remains-7500";
export const IRS_SOURCE_LABEL = "IRS news release IR-2026-136, Nov. 12, 2026";
export const DEFERRAL_LIMIT_2027 = 25_500;
export const CATCH_UP_2027 = 8_500;
export const CATCH_UP_60_TO_63_2027 = 11_750;

export const MIN_AGE = 16;
export const MAX_AGE = 90;
export const MAX_RETIRE_AGE = 100;
export const MAX_YEARS = 60;
export const MAX_RETURN = 50;
export const MAX_RAISE = 50;
export const MAX_MATCH = 200;

export type FourOhOneKInput = {
  currentAge: number;
  retirementAge: number;
  currentBalance: number;
  annualSalary: number;
  contributionMode: "percent" | "dollars";
  contribution: number;
  matchPercent: number;
  matchCapPercent: number;
  returnPercent: number;
  raisePercent: number;
};

export type FourOhOneKYear = {
  year: number;
  age: number;
  salary: number;
  limit: number;
  employee: number;
  employer: number;
  growth: number;
  endingBalance: number;
  capped: boolean;
};

export type FourOhOneKResult =
  | { valid: false; error: string }
  | {
      valid: true;
      workingYears: number;
      projectedBalance: number;
      totalEmployee: number;
      totalEmployer: number;
      totalGrowth: number;
      cappedYears: number;
      years: FourOhOneKYear[];
    };

export function parseFourOhOneKNumber(value: string): number {
  const cleaned = value.replace(/[,$%\s]/g, "");
  if (cleaned === "") return Number.NaN;
  return Number(cleaned);
}

export function formatFourOhOneKUsd(value: number): string {
  return value.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

/** 2027 employee deferral limit for a given age, including catch-up. */
export function deferralLimit2027(age: number): number {
  if (age >= 60 && age <= 63) return DEFERRAL_LIMIT_2027 + CATCH_UP_60_TO_63_2027;
  if (age >= 50) return DEFERRAL_LIMIT_2027 + CATCH_UP_2027;
  return DEFERRAL_LIMIT_2027;
}

const inRange = (value: number, min: number, max: number) =>
  Number.isFinite(value) && value >= min && value <= max;

const fail = (error: string): FourOhOneKResult => ({ valid: false, error });

/**
 * Once a year, the full employee contribution and employer match are added
 * at the start of the year, then the balance grows by the annual return.
 */
export function computeFourOhOneK(input: FourOhOneKInput): FourOhOneKResult {
  const { currentAge, retirementAge, currentBalance, annualSalary, contribution } = input;
  if (!Number.isInteger(currentAge) || !inRange(currentAge, MIN_AGE, MAX_AGE)) {
    return fail(`Enter a current age as a whole number from ${MIN_AGE} to ${MAX_AGE}.`);
  }
  if (!Number.isInteger(retirementAge) || retirementAge <= currentAge || retirementAge > MAX_RETIRE_AGE) {
    return fail(`Enter a retirement age as a whole number above your current age, up to ${MAX_RETIRE_AGE}.`);
  }
  const workingYears = retirementAge - currentAge;
  if (workingYears > MAX_YEARS) return fail(`Keep the projection to ${MAX_YEARS} years or fewer.`);
  if (!inRange(currentBalance, 0, Number.MAX_SAFE_INTEGER)) return fail("Enter a current balance of 0 or more.");
  if (!Number.isFinite(annualSalary) || annualSalary <= 0) return fail("Enter an annual salary above 0.");
  if (input.contributionMode === "percent" && !inRange(contribution, 0, 100)) {
    return fail("Enter an employee contribution from 0% to 100% of salary.");
  }
  if (input.contributionMode === "dollars" && !inRange(contribution, 0, annualSalary)) {
    return fail("Enter an annual employee contribution from $0 up to your salary.");
  }
  if (!inRange(input.matchPercent, 0, MAX_MATCH)) return fail(`Enter an employer match from 0% to ${MAX_MATCH}%.`);
  if (!inRange(input.matchCapPercent, 0, 100)) return fail("Enter a match cap from 0% to 100% of salary.");
  if (!inRange(input.returnPercent, 0, MAX_RETURN)) return fail(`Enter an expected annual return from 0% to ${MAX_RETURN}%.`);
  if (!inRange(input.raisePercent, 0, MAX_RAISE)) return fail(`Enter an annual raise from 0% to ${MAX_RAISE}%.`);

  const rate = input.returnPercent / 100;
  let balance = currentBalance;
  let salary = annualSalary;
  let totalEmployee = 0;
  let totalEmployer = 0;
  let totalGrowth = 0;
  let cappedYears = 0;
  const years: FourOhOneKYear[] = [];

  for (let index = 0; index < workingYears; index += 1) {
    if (index > 0) salary *= 1 + input.raisePercent / 100;
    const age = currentAge + index;
    const limit = deferralLimit2027(age);
    const requested = input.contributionMode === "percent" ? salary * (contribution / 100) : contribution;
    const capped = requested > limit;
    const employee = Math.min(requested, limit);
    const employer = Math.min(employee, salary * (input.matchCapPercent / 100)) * (input.matchPercent / 100);
    const invested = balance + employee + employer;
    const growth = invested * rate;
    balance = invested + growth;
    totalEmployee += employee;
    totalEmployer += employer;
    totalGrowth += growth;
    if (capped) cappedYears += 1;
    years.push({ year: index + 1, age, salary, limit, employee, employer, growth, endingBalance: balance, capped });
  }

  return { valid: true, workingYears, projectedBalance: balance, totalEmployee, totalEmployer, totalGrowth, cappedYears, years };
}
