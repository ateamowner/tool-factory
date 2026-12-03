import type { FaqItem } from "./faq-schema.ts";
import {
  computeMortgageRecast,
  type MortgageRecastInput,
  type MortgageRecastResult,
} from "./mortgage-recast.ts";

export const RECAST_HREF = "/finance/mortgage-recast-calculator";

/** Pages in the recast cluster. Every page here must link back to the recast calculator. */
export const RECAST_CLUSTER_LINKS: { href: string; label: string; context: string }[] = [
  {
    href: "/finance/amortization-calculator",
    label: "amortization calculator",
    context:
      "to see the full month-by-month schedule for the loan before or after you recast it",
  },
  {
    href: "/finance/apr-calculator",
    label: "APR calculator",
    context: "to compare what a loan really costs once fees are included",
  },
  {
    href: "/finance/heloc-calculator",
    label: "HELOC calculator",
    context: "if you are weighing a home equity line against paying down the mortgage",
  },
  {
    href: "/finance/auto-loan-refinance-calculator",
    label: "auto loan refinance calculator",
    context: "for the same recast-versus-refinance question on a car loan",
  },
  {
    href: "/finance/student-loan-refinance-calculator",
    label: "student loan refinance calculator",
    context: "when a refinance, not a recast, is the option on the table",
  },
];

export type RecastWorkedExample = {
  id: string;
  title: string;
  story: string;
  input: MortgageRecastInput;
};

export const RECAST_WORKED_EXAMPLES: RecastWorkedExample[] = [
  {
    id: "classic",
    title: "$50,000 lump sum on a $250,000 balance at 6% with 25 years left",
    story:
      "The balance drops to $200,000 and is re-amortized at the same 6% over the same 300 months, so the payment falls but the payoff date does not move.",
    input: {
      remainingBalance: 250000,
      annualRatePercent: 6,
      remainingYears: 25,
      remainingExtraMonths: 0,
      lumpSum: 50000,
    },
  },
  {
    id: "months",
    title: "$30,000 lump sum on $180,000 at 4% with 20 years 6 months left",
    story:
      "A remaining term that is not a whole number of years: 20 years and 6 months is 246 months. The recast still keeps all 246.",
    input: {
      remainingBalance: 180000,
      annualRatePercent: 4,
      remainingYears: 20,
      remainingExtraMonths: 6,
      lumpSum: 30000,
    },
  },
];

export type RecastWorkedExampleResult = RecastWorkedExample & { result: MortgageRecastResult };

export function recastWorkedExampleResults(): RecastWorkedExampleResult[] {
  return RECAST_WORKED_EXAMPLES.map((example) => {
    const result = computeMortgageRecast(example.input);
    if (!result.valid) throw new Error(`Recast example ${example.id} is invalid`);
    return { ...example, result };
  });
}

/** Lump-sum comparison on one loan: $300,000 at 7%, 28 years left. */
export const RECAST_COMPARISON_BASE = {
  remainingBalance: 300000,
  annualRatePercent: 7,
  remainingYears: 28,
  remainingExtraMonths: 0,
} as const;
export const RECAST_COMPARISON_LUMPS = [25000, 50000, 100000] as const;

export type RecastComparisonRow = {
  lumpSum: number;
  lumpPercentOfBalance: number;
  newBalance: number;
  currentPayment: number;
  newPayment: number;
  paymentDrop: number;
  paymentDropPercent: number;
  interestSavings: number;
};

export function recastComparisonRows(): RecastComparisonRow[] {
  return RECAST_COMPARISON_LUMPS.map((lumpSum) => {
    const r = computeMortgageRecast({ ...RECAST_COMPARISON_BASE, lumpSum });
    if (!r.valid) throw new Error(`Recast comparison ${lumpSum} is invalid`);
    return {
      lumpSum,
      lumpPercentOfBalance: (lumpSum / RECAST_COMPARISON_BASE.remainingBalance) * 100,
      newBalance: r.newBalance!,
      currentPayment: r.currentMonthlyPayment!,
      newPayment: r.newMonthlyPayment!,
      paymentDrop: r.paymentDrop!,
      paymentDropPercent: (r.paymentDrop! / r.currentMonthlyPayment!) * 100,
      interestSavings: r.interestSavings!,
    };
  });
}

export const recastFaqs: FaqItem[] = [
  {
    question: "How much will my payment drop after a recast?",
    answer:
      "In proportion to the balance you pay down. On a $250,000 balance at 6% with 25 years left, a $50,000 lump sum cuts the balance by 20% and the payment from $1,610.75 to $1,288.60, a drop of $322.15 (20%). The rate and remaining months do not change, so the payment moves with the balance.",
  },
  {
    question: "Is the interest savings figure from a recast the same as paying extra principal?",
    answer:
      "No. A recast keeps the original payoff date, so the savings come only from the lower balance accruing interest. In the $250,000 example that is $46,645.21 over 300 months. Putting the same $50,000 in as extra principal while keeping the old $1,610.75 payment would pay the loan off sooner, which this page does not model.",
  },
  {
    question: "Does the calculator handle a remaining term that isn't whole years?",
    answer:
      "Yes. Enter years and extra months. 20 years and 6 months is 246 months, and the recast keeps 246 months. On $180,000 at 4% with a $30,000 lump sum, the payment falls from $1,073.41 to $894.51, a $178.90 drop.",
  },
  {
    question: "What is the difference between a recast and a refinance?",
    answer:
      "A recast keeps your loan, rate and remaining term and only re-amortizes a smaller balance. A refinance replaces the loan, so the rate and term can change and closing costs usually apply. For loans where a refinance is the realistic option, use the auto loan or student loan refinance calculators; for the cost of a rate including fees, use the APR calculator.",
  },
  {
    question: "Where can I see the actual month-by-month schedule after a recast?",
    answer:
      "Use the amortization calculator with the new balance, the same rate and the same remaining months from this page. For example, a $200,000 balance at 6% for 300 months produces the same $1,288.60 payment shown here, and the schedule shows how each payment splits between interest and principal.",
  },
  {
    question: "Should I recast or open a home equity line instead?",
    answer:
      "They solve different problems. A recast lowers the payment on your existing mortgage using cash you already have. A HELOC borrows against equity and adds a second payment. The HELOC calculator estimates that second payment so you can compare it with the drop shown here.",
  },
  {
    question: "What does a recast cost, and what lump sum will my lender accept?",
    answer:
      "That is set by your lender, not this page. Lenders can set a minimum lump sum and charge a fee, and not every loan can be recast, so ask your servicer. The calculator ignores fees and approval rules; if you plan to pay a fee, subtract it from the interest savings yourself.",
  },
  {
    question: "What inputs are rejected?",
    answer:
      "The balance must be above zero, the rate cannot be negative, the remaining term must be between 1 month and 50 years, and the lump sum cannot exceed the balance. If the lump sum equals the balance, the loan is paid off and the new payment is $0.",
  },
  {
    question: "Does this calculator upload my loan numbers, and is it advice?",
    answer:
      "No upload: it runs in your browser. It is an educational estimate of a recast, not lending advice, and your servicer's quote controls.",
  },
];
