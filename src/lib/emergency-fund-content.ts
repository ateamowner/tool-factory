import type { FaqItem } from "./faq-schema.ts";
import {
  computeEmergencyFund,
  sumExpenseLines,
  type EmergencyFundInput,
  type EmergencyFundResult,
} from "./emergency-fund.ts";

/** Sources for the "three to six months" rule of thumb. Each URL was fetched and the quoted wording confirmed on 2026-12-02. */
export const EMERGENCY_FUND_SOURCES = [
  {
    id: "finra",
    publisher: "FINRA",
    title: "Financial Foundations",
    url: "https://www.finra.org/investors/investing/investing-basics/financial-foundations",
    quote:
      "Financial planners often recommend the equivalent of three to six months of living expenses, though those with variable income or specialized careers might need a larger reserve than those with stable jobs.",
  },
  {
    id: "fdic",
    publisher: "FDIC",
    title: "Preparing for Tax Season?",
    url: "https://www.fdic.gov/consumer-resource-center/2025-02/preparing-tax-season",
    quote:
      "The amount to set aside for your emergency fund will depend on factors such as your income, expenses, and the number of people in your household. A general recommendation is to try to keep three to six months’ worth of expenses in your emergency savings fund.",
  },
] as const;

export const EMERGENCY_FUND_SOURCES_VERIFIED = "December 2, 2026";

export type HouseholdExample = {
  id: string;
  title: string;
  story: string;
  /** Illustrative monthly essentials the reader would replace with their own. Not averages or benchmarks. */
  lines: Record<string, number>;
  targetMonths: number;
  currentSavings: number;
  monthlyContribution: number;
};

export const HOUSEHOLD_EXAMPLES: HouseholdExample[] = [
  {
    id: "one-person",
    title: "Household of 1",
    story:
      "One person covering every bill. Essentials add up to $2,200 a month, $3,000 is saved, and $300 a month goes toward the fund.",
    lines: { housing: 1100, food: 350, utilities: 150, insurance: 200, transport: 250, debt: 150 },
    targetMonths: 6,
    currentSavings: 3000,
    monthlyContribution: 300,
  },
  {
    id: "two-people",
    title: "Household of 2",
    story:
      "Two adults sharing costs. Essentials add up to $3,320 a month, $8,000 is saved, and $400 a month goes toward the fund.",
    lines: { housing: 1500, food: 600, utilities: 220, insurance: 350, transport: 450, debt: 200 },
    targetMonths: 6,
    currentSavings: 8000,
    monthlyContribution: 400,
  },
  {
    id: "four-people",
    title: "Household of 4",
    story:
      "Two adults and two children. Essentials add up to $4,900 a month, $12,000 is saved, and $500 a month goes toward the fund.",
    lines: { housing: 2000, food: 1000, utilities: 300, insurance: 600, transport: 700, debt: 300 },
    targetMonths: 6,
    currentSavings: 12000,
    monthlyContribution: 500,
  },
];

export type HouseholdExampleResult = HouseholdExample & {
  monthlyExpenses: number;
  input: EmergencyFundInput;
  result: EmergencyFundResult;
};

export function householdExampleResults(): HouseholdExampleResult[] {
  return HOUSEHOLD_EXAMPLES.map((example) => {
    const monthlyExpenses = sumExpenseLines(example.lines);
    const input: EmergencyFundInput = {
      monthlyExpenses,
      targetMonths: example.targetMonths,
      currentSavings: example.currentSavings,
      monthlyContribution: example.monthlyContribution,
    };
    const result = computeEmergencyFund(input);
    if (!result.valid) throw new Error(`Household example ${example.id} is invalid`);
    return { ...example, monthlyExpenses, input, result };
  });
}

export const emergencyFundFaqs: FaqItem[] = [
  {
    question: "How many months of expenses should an emergency fund cover?",
    answer:
      "Two published sources give the same rule of thumb. FINRA says financial planners often recommend the equivalent of three to six months of living expenses, and that people with variable income or specialized careers might need a larger reserve (finra.org/investors/investing/investing-basics/financial-foundations). The FDIC calls three to six months' worth of expenses a general recommendation (fdic.gov/consumer-resource-center/2025-02/preparing-tax-season). This calculator lets you pick 3 to 12 months and defaults to 6, within that range; the choice is yours.",
  },
  {
    question: "Does household size change the formula?",
    answer:
      "No, but it changes your inputs. The target is always monthly essential expenses × months. A household with more people usually has higher essentials, which is why the FDIC says the amount depends on factors such as income, expenses and the number of people in your household. In the examples above, essentials of $2,200, $3,320 and $4,900 a month give 6-month targets of $13,200, $19,920 and $29,400. Those expense figures are illustrative inputs, not averages.",
  },
  {
    question: "What should I include in monthly essential expenses?",
    answer:
      "Count what you would still have to pay if income stopped: housing, food, utilities, insurance, transport and minimum debt payments. Leave out spending you could pause. Enter one monthly total or fill the six line items, which are added up for you. In the household of 1 example, $1,100 + $350 + $150 + $200 + $250 + $150 = $2,200.",
  },
  {
    question: "How is the gap calculated, and what if I'm already above the target?",
    answer:
      "Gap = target fund − current savings, never below zero. For the household of 2 example, 6 × $3,320 = $19,920, and with $8,000 saved the gap is $11,920. If savings already meet or exceed the target, the gap is $0 and the page shows the surplus instead.",
  },
  {
    question: "How are the months to fully fund calculated?",
    answer:
      "Months to fund = gap ÷ monthly contribution, rounded up. A household of 4 with a $17,400 gap saving $500 a month needs 34.8 months, shown as 35. The estimate assumes a fixed contribution and ignores interest, so a savings account that pays interest would shorten it slightly.",
  },
  {
    question: "Why does the page show both a 3-month and a 6-month target?",
    answer:
      "So you can see two milestones whatever target you chose. For the household of 1, 3 months is $6,600 (gap $3,600) and 6 months is $13,200 (gap $10,200). Reaching the 3-month figure first is a way to track progress; it is not a claim about what is enough for your situation.",
  },
  {
    question: "Where should the money be kept?",
    answer:
      "FINRA says an emergency fund should be in a liquid, interest-bearing account such as a bank or credit union savings account where you can withdraw at any time without penalty. This calculator does not recommend a product; check the account's terms and insurance status yourself.",
  },
  {
    question: "Does this calculator upload my numbers, and is it financial advice?",
    answer:
      "No upload: expenses, savings and contributions are calculated in your browser. The results are an educational estimate of a savings target, not financial advice. Your own income stability, dependents and obligations decide how much cushion fits.",
  },
];
