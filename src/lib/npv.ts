/**
 * Net present value (NPV).
 *
 * The first cash flow is period 0 (today) and is not discounted.
 * Each later cash flow is one period further out.
 * PV of cash flow t = CF_t / (1 + r)^t
 * NPV = sum of those present values.
 * r is the discount rate per period, entered as a percent.
 */

export type NpvPeriod = {
  period: number;
  cashFlow: number;
  discountFactor: number;
  presentValue: number;
};

export type NpvResult = {
  valid: boolean;
  error: string | null;
  npv: number | null;
  futurePresentValue: number | null;
  undiscountedTotal: number | null;
  periods: NpvPeriod[];
};

const MAX_FLOWS = 120;
const MAX_ABS = 1_000_000_000_000;

export function formatUsd(value: number): string {
  const sign = value < 0 ? "-" : "";
  return (
    sign +
    "$" +
    Math.abs(value).toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })
  );
}

export function parseCashFlowSeries(
  text: string,
): { ok: true; values: number[] } | { ok: false; error: string } {
  const parts = text
    .split(/[\n;]+/)
    .map((part) => part.trim())
    .filter((part) => part.length > 0);
  if (parts.length === 0) {
    return { ok: false, error: "Enter at least one cash flow. The first line is period 0, today." };
  }
  if (parts.length > MAX_FLOWS) {
    return { ok: false, error: "Enter " + MAX_FLOWS + " cash flows or fewer." };
  }
  const values: number[] = [];
  for (const part of parts) {
    const cleaned = part.replace(/[$,\s]/g, "");
    if (!/^[+-]?(\d+\.?\d*|\.\d+)$/.test(cleaned)) {
      return {
        ok: false,
        error:
          'Could not read "' +
          part +
          '" as a cash flow. Use one number per line, and a minus sign for money going out.',
      };
    }
    const value = Number(cleaned);
    if (!Number.isFinite(value) || Math.abs(value) > MAX_ABS) {
      return { ok: false, error: "Each cash flow must be a finite amount." };
    }
    values.push(value);
  }
  return { ok: true, values };
}

const invalid = (error: string): NpvResult => ({
  valid: false,
  error,
  npv: null,
  futurePresentValue: null,
  undiscountedTotal: null,
  periods: [],
});

export function computeNpv(discountRatePercent: number, cashFlows: number[]): NpvResult {
  if (!Number.isFinite(discountRatePercent)) {
    return invalid("Enter a discount rate as a percent, such as 10.");
  }
  if (discountRatePercent <= -100) {
    return invalid("The discount rate must be greater than -100%.");
  }
  if (discountRatePercent > 1000) {
    return invalid("The discount rate must be 1,000% or less.");
  }
  if (cashFlows.length === 0) {
    return invalid("Enter at least one cash flow. The first line is period 0, today.");
  }
  if (cashFlows.length > MAX_FLOWS) {
    return invalid("Enter " + MAX_FLOWS + " cash flows or fewer.");
  }
  if (cashFlows.some((cf) => !Number.isFinite(cf) || Math.abs(cf) > MAX_ABS)) {
    return invalid("Each cash flow must be a finite amount.");
  }

  const rate = discountRatePercent / 100;
  const periods: NpvPeriod[] = cashFlows.map((cashFlow, period) => {
    const discountFactor = 1 / Math.pow(1 + rate, period);
    return {
      period,
      cashFlow,
      discountFactor,
      presentValue: cashFlow * discountFactor,
    };
  });
  const npv = periods.reduce((sum, row) => sum + row.presentValue, 0);
  const futurePresentValue = periods.slice(1).reduce((sum, row) => sum + row.presentValue, 0);
  const undiscountedTotal = cashFlows.reduce((sum, cf) => sum + cf, 0);
  return {
    valid: true,
    error: null,
    npv,
    futurePresentValue,
    undiscountedTotal,
    periods,
  };
}
