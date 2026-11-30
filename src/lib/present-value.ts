import {
  COMPOUNDING_OPTIONS,
  COMPOUNDING_PERIODS,
  CONTRIBUTION_FREQUENCY_OPTIONS,
  CONTRIBUTION_PERIODS,
  MAX_AMOUNT,
  MAX_RATE_PERCENT,
  MAX_YEARS,
  compoundingLabel,
  contributionFrequencyLabel,
  contributionPeriodRate,
  formatPercent,
  formatUsd,
  lumpSumFactor,
  type FvCompounding,
  type FvContributionFrequency,
  type FvContributionTiming,
} from "./future-value.ts";

export {
  COMPOUNDING_OPTIONS,
  CONTRIBUTION_FREQUENCY_OPTIONS,
  formatPercent,
  formatUsd,
  type FvCompounding as PvCompounding,
  type FvContributionFrequency as PvPaymentFrequency,
  type FvContributionTiming as PvPaymentTiming,
};

export type PresentValueInput = {
  futureAmount: number;
  ratePercent: number;
  years: number;
  compounding: FvCompounding;
  payment: number;
  paymentFrequency: FvContributionFrequency;
  paymentTiming: FvContributionTiming;
};

export type PresentValueStep = { label: string; formula: string; value: string };

export type PresentValueResult = {
  valid: boolean;
  error: string | null;
  presentValue: number | null;
  lumpSumPresentValue: number | null;
  paymentsPresentValue: number | null;
  discountFactor: number | null;
  periodsPerYear: number | null;
  periodCount: number | null;
  totalPayments: number | null;
  discountAmount: number | null;
  steps: PresentValueStep[];
  summary: string | null;
};

const invalid = (error: string): PresentValueResult => ({
  valid: false,
  error,
  presentValue: null,
  lumpSumPresentValue: null,
  paymentsPresentValue: null,
  discountFactor: null,
  periodsPerYear: null,
  periodCount: null,
  totalPayments: null,
  discountAmount: null,
  steps: [],
  summary: null,
});

/** Present value of a lump sum: FV / (1 + r/n)^(n*t). */
export function lumpSumPresentValue(
  futureAmount: number,
  annualDecimal: number,
  compoundingPeriods: number,
  years: number,
): number {
  return futureAmount / lumpSumFactor(annualDecimal, compoundingPeriods, years);
}

/** Present value of an ordinary annuity: PMT x [1 - (1 + i)^-N] / i (x (1 + i) if due). */
export function annuityPresentValue(
  payment: number,
  periodRate: number,
  periods: number,
  timing: FvContributionTiming,
): number {
  if (payment === 0 || periods === 0) return 0;
  if (Math.abs(periodRate) < 1e-15) return payment * periods;
  const ordinary = payment * ((1 - (1 + periodRate) ** -periods) / periodRate);
  return timing === "beginning" ? ordinary * (1 + periodRate) : ordinary;
}

function plain(value: number): string {
  return value.toLocaleString("en-US", { maximumFractionDigits: 6, minimumFractionDigits: 0 });
}

export function computePresentValue(input: PresentValueInput): PresentValueResult {
  const { futureAmount, ratePercent, years, compounding, payment, paymentFrequency, paymentTiming } =
    input;
  if (![futureAmount, ratePercent, years, payment].every(Number.isFinite)) {
    return invalid("Enter numbers for future amount, discount rate, and years.");
  }
  if (futureAmount < 0 || payment < 0) {
    return invalid("Future amount and periodic payment cannot be negative.");
  }
  if (futureAmount === 0 && payment === 0) {
    return invalid("Enter a future amount or a periodic payment greater than 0.");
  }
  if (futureAmount > MAX_AMOUNT || payment > MAX_AMOUNT) {
    return invalid("Amounts must be $1 trillion or less.");
  }
  if (ratePercent < 0 || ratePercent > MAX_RATE_PERCENT) {
    return invalid("Discount rate must be between 0% and 100%.");
  }
  if (years <= 0 || years > MAX_YEARS) {
    return invalid(`Years must be greater than 0 and no more than ${MAX_YEARS}.`);
  }

  const r = ratePercent / 100;
  const n = COMPOUNDING_PERIODS[compounding];
  const m = CONTRIBUTION_PERIODS[paymentFrequency];
  const factor = lumpSumFactor(r, n, years);
  const lump = lumpSumPresentValue(futureAmount, r, n, years);
  const i = contributionPeriodRate(r, n, m);
  const paymentCount = m * years;
  const annuity = annuityPresentValue(payment, i, paymentCount, paymentTiming);
  const total = lump + annuity;
  const totalPayments = payment * paymentCount;
  const discountAmount = futureAmount + totalPayments - total;

  const steps: PresentValueStep[] = [
    {
      label: "Periods",
      formula: `n × t = ${plain(n)} × ${plain(years)}`,
      value: plain(n * years),
    },
    {
      label: "Growth factor",
      formula: `(1 + r/n)^(n×t) = (1 + ${plain(r)}/${plain(n)})^${plain(n * years)}`,
      value: plain(Number(factor.toPrecision(10))),
    },
    {
      label: "Present value of future amount",
      formula: `PV = FV ÷ factor = ${formatUsd(futureAmount)} ÷ ${plain(Number(factor.toPrecision(10)))}`,
      value: formatUsd(lump),
    },
  ];
  if (payment > 0) {
    steps.push(
      {
        label: "Rate per payment period",
        formula: `i = (1 + r/n)^(n/m) − 1, m = ${m}`,
        value: formatPercent(i * 100),
      },
      {
        label: "Present value of payments",
        formula: `PV = PMT × [1 − (1 + i)^−N] ÷ i, N = ${plain(paymentCount)}${paymentTiming === "beginning" ? ", × (1 + i) for start-of-period" : ""}`,
        value: formatUsd(annuity),
      },
    );
  }
  steps.push({
    label: "Total present value",
    formula: payment > 0 ? "lump sum PV + payments PV" : "lump sum PV",
    value: formatUsd(total),
  });

  const base = `${formatUsd(futureAmount)} in ${plain(years)} ${years === 1 ? "year" : "years"} at a ${formatPercent(ratePercent)} discount rate (${compoundingLabel(compounding).toLowerCase()} compounding)`;
  const summary =
    payment > 0
      ? `${base}, plus ${formatUsd(payment)} ${contributionFrequencyLabel(paymentFrequency).toLowerCase()}, is worth ${formatUsd(total)} today.`
      : `${base} is worth ${formatUsd(total)} today.`;

  return {
    valid: true,
    error: null,
    presentValue: total,
    lumpSumPresentValue: lump,
    paymentsPresentValue: annuity,
    discountFactor: 1 / factor,
    periodsPerYear: n,
    periodCount: n * years,
    totalPayments,
    discountAmount,
    steps,
    summary,
  };
}
