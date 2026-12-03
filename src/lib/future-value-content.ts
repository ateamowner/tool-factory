import type { FaqItem } from "./faq-schema.ts";
import {
  computeFutureValue,
  formatFutureValueSummary,
  type FutureValueInput,
  type FutureValueResult,
} from "./future-value.ts";

export type FvWorkedExample = {
  id: string;
  title: string;
  story: string;
  input: FutureValueInput;
  /** Show the year-by-year compounding table for this example. */
  showTable: boolean;
};

export const FV_WORKED_EXAMPLES: FvWorkedExample[] = [
  {
    id: "lump-sum",
    title: "Lump sum: $10,000 at 6% for 10 years",
    story:
      "One deposit, no contributions, interest compounded once a year. Each year's interest is 6% of the balance at the start of that year, which is why the interest column grows.",
    input: {
      presentValue: 10000,
      contribution: 0,
      contributionFrequency: "monthly",
      contributionTiming: "end",
      ratePercent: 6,
      compounding: "annual",
      years: 10,
    },
    showTable: true,
  },
  {
    id: "start-plus-monthly",
    title: "$10,000 plus $200 a month at 7% for 10 years",
    story:
      "A starting balance plus end-of-month deposits, compounded monthly. Total put in is the $10,000 start plus 120 deposits of $200.",
    input: {
      presentValue: 10000,
      contribution: 200,
      contributionFrequency: "monthly",
      contributionTiming: "end",
      ratePercent: 7,
      compounding: "monthly",
      years: 10,
    },
    showTable: true,
  },
  {
    id: "saver-from-zero",
    title: "Start at $0, save $300 a month at 6% for 20 years",
    story:
      "No starting balance, $300 deposited at the end of each month, compounded monthly. Twenty years of deposits total $72,000.",
    input: {
      presentValue: 0,
      contribution: 300,
      contributionFrequency: "monthly",
      contributionTiming: "end",
      ratePercent: 6,
      compounding: "monthly",
      years: 20,
    },
    showTable: false,
  },
];

export type FvWorkedExampleResult = FvWorkedExample & {
  result: FutureValueResult;
  summary: string;
};

export function fvWorkedExampleResults(): FvWorkedExampleResult[] {
  return FV_WORKED_EXAMPLES.map((example) => {
    const result = computeFutureValue(example.input);
    if (!result.valid || result.futureValue === null || result.interestEarned === null) {
      throw new Error(`Future value example ${example.id} is invalid`);
    }
    return {
      ...example,
      result,
      summary: formatFutureValueSummary({
        ...example.input,
        futureValue: result.futureValue,
        interestEarned: result.interestEarned,
      }),
    };
  });
}

export const fvFaqs: FaqItem[] = [
  {
    question: "How do I read the year-by-year compounding table?",
    answer:
      "Each row starts with the balance at the beginning of the year, adds that year's deposits, and shows the interest earned during the year; the ending balance is the next row's starting balance. In the $10,000 at 6% example, year 1 earns $600.00 and year 10 earns $1,013.69 on a larger starting balance of $16,894.79, which is compounding at work.",
  },
  {
    question: "What is the future value formula, with real numbers?",
    answer:
      "For a lump sum, FV = PV × (1 + r/n)^(n × t). With PV = $10,000, r = 6%, n = 1 and t = 10, FV = 10,000 × 1.06^10 = $17,908.48. Regular deposits use the ordinary-annuity formula FV = PMT × [((1 + i)^N − 1) / i], where i is the rate per deposit period and N is the number of deposits.",
  },
  {
    question: "How much does compounding frequency change the answer?",
    answer:
      "On $10,000 at 5% for one year, annual compounding gives $10,500.00, monthly gives $10,511.62 and daily (365 periods) gives $10,512.67. The gap is small over one year and widens with longer terms and higher rates, so compare options at the same frequency.",
  },
  {
    question: "How much of the result comes from my deposits versus interest?",
    answer:
      "In the $10,000 start plus $200 a month example at 7% for 10 years, the future value is $54,713.58. You put in $34,000 ($10,000 plus 120 × $200), so interest is $20,713.58. The same $10,000 left alone for the same 10 years at 7% compounded monthly grows to only $20,096.61, so most of the difference comes from the deposits.",
  },
  {
    question: "Do deposits at the start of the month beat deposits at the end?",
    answer:
      "Slightly. Using the same $10,000 start, $200 a month, 7% compounded monthly and 10 years, end-of-month deposits give $54,713.58 and beginning-of-month deposits give $54,915.51, a $201.93 difference. Each deposit earns one extra month of interest. Switch the timing option to see this on your own numbers.",
  },
  {
    question: "How sensitive is the result to the interest rate?",
    answer:
      "Change only the rate on the $10,000 plus $200 a month, 10 year example. At 6% the future value is $50,969.84, at 7% it is $54,713.58 and at 8% it is $58,785.61. Because your deposits stay the same, each extra point of rate adds a few thousand dollars here. Try your own rate rather than assuming any particular market return.",
  },
  {
    question: "Does future value include inflation, taxes or fees?",
    answer:
      "No. The result is a nominal dollar amount at the rate you type in. Inflation reduces what that money buys, and taxes and fees reduce the growth. The calculator does not model any of them, so treat the answer as a what-if for a fixed rate, not a forecast.",
  },
  {
    question: "How is this different from the present value and CD rate calculators?",
    answer:
      "Future value grows money forward from today at a rate; the present value calculator works backward from a target amount to what it is worth today. The CD rate calculator handles a single certificate-of-deposit with APY and a term. This page also accepts recurring deposits, a compounding frequency and a year-by-year table.",
  },
  {
    question: "Does this calculator upload my numbers, and is it advice?",
    answer:
      "No upload: everything is computed in your browser. It is an educational estimate of compound interest, not financial advice. Check the actual account terms before you invest.",
  },
];
