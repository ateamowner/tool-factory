import type { FaqItem } from "./faq-schema.ts";
import {
  convertMmInches,
  inchesToNearestFraction,
  mmToInches,
  type MmToInchesResult,
} from "./mm-to-inches.ts";

/** Millimeter values shown in the common-values chart, 0.1 mm through 25 mm. */
export const MM_CHART_VALUES = [
  0.1, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.7, 0.75, 0.8, 0.9, 1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10, 12,
  15, 20, 25,
] as const;

export type MmChartRow = {
  millimeters: number;
  inches: number;
  nearest32: string;
  nearest64: string;
};

/** Fraction label at a given denominator. A value that rounds to zero is flagged, not shown as "0 in". */
export function fractionCell(inches: number, maxDenominator: 32 | 64): string {
  const f = inchesToNearestFraction(inches, maxDenominator);
  if (f.whole === 0 && f.numerator === 0 && inches > 0) {
    return `under 1/${maxDenominator * 2} in`;
  }
  return f.label;
}

export function formatInches4(inches: number): string {
  return inches.toFixed(4);
}

export function mmChartRows(): MmChartRow[] {
  return MM_CHART_VALUES.map((millimeters) => {
    const result = convertMmInches({ mode: "mm_to_in", millimeters, inches: 0 });
    if (!result.valid || result.inches === null) {
      throw new Error(`mm chart conversion failed for ${millimeters}`);
    }
    return {
      millimeters,
      inches: result.inches,
      nearest32: fractionCell(result.inches, 32),
      nearest64: fractionCell(result.inches, 64),
    };
  });
}

export type MmWorkedExample = {
  id: string;
  title: string;
  story: string;
  input: { mode: "mm_to_in" | "in_to_mm"; millimeters: number; inches: number };
};

export const MM_WORKED_EXAMPLES: MmWorkedExample[] = [
  {
    id: "half-mm",
    title: "0.50 mm to inches",
    story:
      "A part is specified as 0.50 mm thick. Divide by 25.4 to get decimal inches, then read the nearest fraction.",
    input: { mode: "mm_to_in", millimeters: 0.5, inches: 0 },
  },
  {
    id: "ten-mm",
    title: "10 mm to inches",
    story: "A 10 mm bolt shank or socket size becomes 0.393701 in, between 3/8 in and 7/16 in.",
    input: { mode: "mm_to_in", millimeters: 10, inches: 0 },
  },
  {
    id: "hundred-mm",
    title: "100 mm to inches",
    story: "A 100 mm length is just under 4 in, so it reads as a mixed number.",
    input: { mode: "mm_to_in", millimeters: 100, inches: 0 },
  },
  {
    id: "three-quarter",
    title: "3/4 in back to mm",
    story: "A 3/4 in measurement is 0.75 in. Multiply by 25.4 to get millimeters (inches → mm mode).",
    input: { mode: "in_to_mm", millimeters: 0, inches: 0.75 },
  },
];

export type MmWorkedExampleResult = MmWorkedExample & {
  result: MmToInchesResult;
  fraction32: string;
  fraction64: string;
};

export function mmWorkedExampleResults(): MmWorkedExampleResult[] {
  return MM_WORKED_EXAMPLES.map((example) => {
    const result = convertMmInches(example.input);
    if (!result.valid || result.inches === null) {
      throw new Error(`mm example ${example.id} is invalid`);
    }
    return {
      ...example,
      result,
      fraction32: fractionCell(result.inches, 32),
      fraction64: fractionCell(result.inches, 64),
    };
  });
}

export const mmFaqs: FaqItem[] = [
  {
    question: "How do I convert millimeters to inches?",
    answer:
      "Divide the millimeters by 25.4, because one inch is defined as exactly 25.4 mm. For 10 mm: 10 ÷ 25.4 = 0.393701 in. For 0.50 mm: 0.5 ÷ 25.4 = 0.019685 in. The page then also gives the nearest fraction of an inch.",
  },
  {
    question: "What is 0.50 mm in inches?",
    answer:
      "0.50 mm is 0.019685 in (0.5 ÷ 25.4). The nearest 1/64 in mark is 1/64 in (0.015625 in) and the nearest 1/32 in mark is 1/32 in (0.03125 in), so 1/64 in understates the size and 1/32 in overstates it; use the decimal value.",
  },
  {
    question: "Which fraction does the calculator round to, and why do the chart columns differ?",
    answer:
      "The live calculator rounds to the nearest 1/64 in and reduces the fraction. The common-values chart shows both the nearest 1/32 in and the nearest 1/64 in (what the calculator returns). They can differ: 10 mm is 25/64 in at 1/64 precision but 13/32 in at 1/32 precision, because 0.393701 in sits between two 1/32 marks.",
  },
  {
    question: "Why do tiny values like 0.1 mm show \"under 1/64 in\" or \"under 1/128 in\" in the chart?",
    answer:
      "0.1 mm is 0.003937 in, which is less than half of the smallest fraction step, so the nearest mark is zero. In the 1/32 in column that means under 1/64 in; in the 1/64 in column it means under 1/128 in. Rather than print \"0 in\", the chart says so. The decimal inch column is the accurate figure.",
  },
  {
    question: "How many millimeters are in an inch, and is that exact?",
    answer:
      "Exactly 25.4. The international inch was fixed at 25.4 mm, so the factor is a definition, not a rounded measurement. Going the other way, 3/4 in = 0.75 in × 25.4 = 19.05 mm.",
  },
  {
    question: "Can I convert inches or fractions back to millimeters?",
    answer:
      "Yes. Switch to inches → mm and enter the decimal inches, such as 0.75 for 3/4 in or 0.5 for 1/2 in (12.7 mm). Convert a fraction to a decimal first by dividing the top by the bottom.",
  },
  {
    question: "Why can my converted value differ slightly from a printed table?",
    answer:
      "Printed tables round decimals at different places. This page keeps six decimal places in the result and 4 in the chart, so 25 mm shows 0.9843 in in the chart and 0.984252 in in the calculator. Both come from the same 25 ÷ 25.4.",
  },
  {
    question: "Does this calculator send my numbers anywhere, and is it a spec?",
    answer:
      "No upload: the conversion runs in your browser. It is a unit conversion, not a machining tolerance or engineering spec, so check the drawing before cutting or ordering material.",
  },
];

export { mmToInches };
