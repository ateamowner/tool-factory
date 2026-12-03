import type { FaqItem } from "./faq-schema.ts";
import { computeRoi, formatPercent, formatUsd, type RoiInput, type RoiResult } from "./roi.ts";

/** Break-even to 3x scenarios on the default $1,000 investment. Values run through computeRoi. */
export const ROI_SCENARIO_INITIAL = 1000;
export const ROI_SCENARIO_FINAL_VALUES = [0, 250, 500, 750, 1000, 1250, 1500, 2000, 3000] as const;

export type RoiScenarioRow = {
  initialInvestment: number;
  finalValue: number;
  netProfit: number;
  roiPercent: number;
};

export function roiScenarioRows(): RoiScenarioRow[] {
  return ROI_SCENARIO_FINAL_VALUES.map((finalValue) => {
    const result = computeRoi({
      mode: "cost_final",
      initialInvestment: ROI_SCENARIO_INITIAL,
      finalValue,
      netProfit: 0,
    });
    if (!result.valid || result.netProfit === null || result.roiPercent === null) {
      throw new Error(`ROI scenario failed for final value ${finalValue}`);
    }
    return {
      initialInvestment: ROI_SCENARIO_INITIAL,
      finalValue,
      netProfit: result.netProfit,
      roiPercent: result.roiPercent,
    };
  });
}

export type RoiWorkedExample = {
  id: string;
  title: string;
  story: string;
  input: RoiInput;
};

export const ROI_WORKED_EXAMPLES: RoiWorkedExample[] = [
  {
    id: "shares",
    title: "Shares bought and sold",
    story:
      "You buy shares for $5,000 and later sell them for $6,200 (cost + final value mode).",
    input: { mode: "cost_final", initialInvestment: 5000, finalValue: 6200, netProfit: 0 },
  },
  {
    id: "rental-rehab",
    title: "Rental rehab with a known gain",
    story:
      "You put $40,000 into a property (purchase plus rehab) and your accountant says the net gain is $9,000 (cost + net profit mode).",
    input: { mode: "cost_gain", initialInvestment: 40000, finalValue: 0, netProfit: 9000 },
  },
  {
    id: "ad-campaign",
    title: "Ad campaign that lost money",
    story:
      "You spend $2,500 on a campaign and track a $600 net loss after counting the revenue it produced (cost + net profit mode, negative gain).",
    input: { mode: "cost_gain", initialInvestment: 2500, finalValue: 0, netProfit: -600 },
  },
];

export type RoiWorkedExampleResult = RoiWorkedExample & { result: RoiResult };

export function roiWorkedExampleResults(): RoiWorkedExampleResult[] {
  return ROI_WORKED_EXAMPLES.map((example) => {
    const result = computeRoi(example.input);
    if (!result.valid) throw new Error(`ROI example ${example.id} is invalid`);
    return { ...example, result };
  });
}

/** Annualised rate for a total return held `years` years: (1 + total)^(1/years) − 1, as a percent. */
export function annualizedPercent(totalRoiPercent: number, years: number): number {
  return (Math.pow(1 + totalRoiPercent / 100, 1 / years) - 1) * 100;
}

const annual3y = annualizedPercent(50, 3);

export const roiFaqs: FaqItem[] = [
  {
    question: "How is ROI calculated, step by step?",
    answer: `Subtract what you put in from what you ended with to get net profit, then divide by what you put in and multiply by 100. For $5,000 in and $6,200 out: $6,200 − $5,000 = $1,200 net profit, and $1,200 / $5,000 = 0.24, so the ROI is 24%. The calculator runs this same formula; use "cost + net profit" mode when you already know the gain instead of the ending value.`,
  },
  {
    question: "Why does a 50% loss need a 100% gain to recover?",
    answer: `ROI is measured against the amount you started that period with. Lose half of $1,000 and you hold $500 (−50% ROI). To get back to $1,000 you must earn $500 on a $500 base, which is a 100% ROI. The $500 row in the scenario table shows the −50%; entering $500 as the initial investment and $1,000 as the final value shows the 100% climb back.`,
  },
  {
    question: "Does ROI include the time I held the investment?",
    answer: `No. ROI is a total return with no time axis. A 50% ROI earned in 1 year and a 50% ROI earned in 3 years look identical on this page. To compare them, annualise: for 3 years, 1.5^(1/3) − 1 ≈ ${annual3y.toFixed(2)}% a year. This calculator does not annualise for you, so do that extra step by hand or with a compound-growth tool before comparing investments held for different lengths of time.`,
  },
  {
    question: "What should I count as the initial investment?",
    answer: `Count every dollar you spent to get the position: purchase price, rehab or setup costs, closing costs, and fees. In the rental example, $40,000 includes purchase and rehab, so a $9,000 gain is 22.5% ROI. If you left out $5,000 of rehab and used $35,000, the same gain would read as 25.71%, which flatters the result.`,
  },
  {
    question: "How do I handle ongoing income like rent or dividends?",
    answer: `Fold it into the gain. Net profit = ending value + income received − initial investment − costs. If a $10,000 holding is now worth $10,400 and paid you $300 in income, enter a net profit of $700 in "cost + net profit" mode for a 7% ROI. Leaving the income out would report 4%.`,
  },
  {
    question: "Why is my ROI different from my profit margin?",
    answer: `ROI divides profit by cost; margin divides profit by selling price. A $500 profit on a $1,000 cost is a 50% ROI, but if $1,500 was the sale price the margin is 33.33%. Use the markup and margin calculators for pricing products and this page for judging a single investment.`,
  },
  {
    question: "What inputs does the calculator reject?",
    answer: `Initial investment must be above $0 because the formula divides by it. Final value must be $0 or more, so the worst possible result is −100%. In cost + net profit mode, a loss larger than the initial investment is rejected because it would imply a negative ending value. Blank or non-numeric fields return an error instead of a result.`,
  },
  {
    question: "Does this calculator send or store my numbers?",
    answer: `No. The math runs in your browser and nothing is uploaded or saved. This is an educational calculation, not investment advice; taxes, fees, and risk are not modelled.`,
  },
];

export function formatScenarioRow(row: RoiScenarioRow) {
  return {
    final: formatUsd(row.finalValue),
    profit: formatUsd(row.netProfit),
    roi: formatPercent(row.roiPercent),
  };
}
