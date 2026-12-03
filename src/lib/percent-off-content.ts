import type { FaqItem } from "./faq-schema.ts";
import {
  computePercentOff,
  computeStackedDiscount,
  type PercentOffResult,
  type StackedDiscountResult,
} from "./percent-off.ts";

export type PercentOffSingleExample = {
  id: string;
  title: string;
  story: string;
  input: { originalPrice: number; percentOff: number };
};

export const PERCENT_OFF_SINGLE_EXAMPLES: PercentOffSingleExample[] = [
  {
    id: "single-35",
    title: "35% off an $89.99 jacket",
    story: "One discount applied to the original price. Cents are shown rounded; the calculator keeps full precision.",
    input: { originalPrice: 89.99, percentOff: 35 },
  },
  {
    id: "single-25",
    title: "25% off $80",
    story: "A round-number check: a quarter off $80 is $20 off and a $60 sale price.",
    input: { originalPrice: 80, percentOff: 25 },
  },
];

export function percentOffSingleResults(): (PercentOffSingleExample & { result: PercentOffResult })[] {
  return PERCENT_OFF_SINGLE_EXAMPLES.map((example) => {
    const result = computePercentOff({
      mode: "price_percent",
      originalPrice: example.input.originalPrice,
      percentOff: example.input.percentOff,
      finalPrice: 0,
      discountAmount: 0,
    });
    if (!result.valid) throw new Error(`Percent off example ${example.id} is invalid`);
    return { ...example, result };
  });
}

export type PercentOffReverseExample = {
  id: string;
  title: string;
  story: string;
  input: { originalPrice: number; finalPrice: number };
};

export const PERCENT_OFF_REVERSE_EXAMPLE: PercentOffReverseExample = {
  id: "reverse",
  title: "What percent off is $120 down to $90?",
  story: "Use price + sale price mode: (120 − 90) / 120 × 100.",
  input: { originalPrice: 120, finalPrice: 90 },
};

export function percentOffReverseResult(): PercentOffResult {
  const result = computePercentOff({
    mode: "price_final",
    originalPrice: PERCENT_OFF_REVERSE_EXAMPLE.input.originalPrice,
    percentOff: 0,
    finalPrice: PERCENT_OFF_REVERSE_EXAMPLE.input.finalPrice,
    discountAmount: 0,
  });
  if (!result.valid) throw new Error("Reverse percent off example is invalid");
  return result;
}

export type PercentOffStackedExample = {
  id: string;
  title: string;
  story: string;
  input: { originalPrice: number; percents: number[] };
};

export const PERCENT_OFF_STACKED_EXAMPLES: PercentOffStackedExample[] = [
  {
    id: "stack-20-10",
    title: "20% off, then an extra 10% off a $100 item",
    story:
      "The second 10% applies to the $80.00 left after the first discount, not to the original $100. The total is 28% off, not 30%.",
    input: { originalPrice: 100, percents: [20, 10] },
  },
  {
    id: "stack-30-15",
    title: "30% off, then an extra 15% off a $250 jacket",
    story: "Two stacked discounts on a larger price: 40.5% off in total, not 45%.",
    input: { originalPrice: 250, percents: [30, 15] },
  },
  {
    id: "stack-three",
    title: "Three stacked discounts on $200: 20%, 10%, then 5%",
    story: "Each step shrinks the base for the next one. The total is 31.6% off, not 35%.",
    input: { originalPrice: 200, percents: [20, 10, 5] },
  },
];

export function percentOffStackedResults(): (PercentOffStackedExample & { result: StackedDiscountResult })[] {
  return PERCENT_OFF_STACKED_EXAMPLES.map((example) => {
    const result = computeStackedDiscount(example.input);
    if (!result.valid) throw new Error(`Stacked example ${example.id} is invalid`);
    return { ...example, result };
  });
}

export const percentOffFaqs: FaqItem[] = [
  {
    question: "Why is 20% off plus 10% off not 30% off?",
    answer:
      "Because the second discount is taken from the already-reduced price. On $100, 20% off leaves $80.00, and 10% of $80.00 is $8.00, so the final price is $72.00 and the total is 28% off. Taking 30% off the original would give $70.00. Use the stacked mode when a store says one discount applies after another.",
  },
  {
    question: "Does the order of stacked discounts matter?",
    answer:
      "Not for the final price. Each discount multiplies the price by (1 − percent/100), and multiplication gives the same product in any order: 100 × 0.80 × 0.90 = $72.00 and 100 × 0.90 × 0.80 = $72.00. The dollar amount taken off at each step does differ, which is why the steps table lists them in the order you enter.",
  },
  {
    question: "How do I find the sale price from a percent off?",
    answer:
      "Multiply the original price by (1 − percent off / 100). For 35% off $89.99, the discount is $31.50 (89.99 × 0.35 = 31.4965) and the sale price is $58.49. Percent off cannot exceed 100%, since that would make a negative price.",
  },
  {
    question: "How do I find the percent off when I only know two prices?",
    answer:
      "Subtract the sale price from the original, divide by the original, and multiply by 100. A price that falls from $120 to $90 is (120 − 90) / 120 × 100 = 25% off. If the sale price is higher than the original, that is a price increase, and the calculator rejects it.",
  },
  {
    question: "Why does the calculator show a few cents different from the receipt?",
    answer:
      "The calculator keeps full precision and rounds only the displayed dollars. Stores may round each discount line to the cent, so a stacked total can differ by a cent or so. In the three-step $200 example the exact price is $136.80, and rounding each step to the cent gives the same $136.80, but not every price works out that way.",
  },
  {
    question: "What if both discounts come off the original price instead?",
    answer:
      "Then they add: 20% and 10% both off the original $100 is a 30% discount and a $70.00 price. That is a single percent-off calculation with the sum, not stacking. Read the offer terms to see which one applies; this page does not know any store's rules.",
  },
  {
    question: "Does this calculator include sales tax, shipping or buy-one-get-one deals?",
    answer:
      "No. It covers percent-off and dollar-off discounts on one price. Sales tax is normally added after the discounted price and varies by place, and BOGO or bundle offers need their own math, so check the actual offer before relying on the total.",
  },
  {
    question: "What numbers can I enter?",
    answer:
      "The original price must be above $0, and percent values must be between 0% and 100%. In the single modes, a sale price or dollars-off amount cannot exceed the original price. Stacked mode accepts up to three percents, and blank extra fields are ignored.",
  },
  {
    question: "Does this upload my numbers, and is it advice?",
    answer:
      "No upload: it all runs in your browser. It is an educational estimate of discount math, not tax or pricing advice.",
  },
];
