import type { Metadata } from "next";
import Link from "next/link";
import { PercentageCalculator } from "@/components/tools/PercentageCalculator";
import { type FaqItem } from "@/lib/faq-schema";
import { ToolDeepDive } from "@/components/ToolDeepDive";
import { ToolPageShell } from "@/components/ToolPageShell";
import { deepDiveFaqs } from "@/data/deep-dives";
import { toolTitle } from "@/lib/seo";

const href = "/math/percentage-calculator";

const crumbs = [
  { name: "Home", href: "/" },
  { name: "Math", href: "/math" },
  { name: "Percentage Calculator", href },
];

const faqs: FaqItem[] = [
  {
    question: "How do I calculate a percentage of a number?",
    answer:
      "Divide the percent by 100 to turn it into a decimal, then multiply by the number. For example, 20% of 150 is 0.20 × 150 = 30. Pick the \"What is X% of Y?\" mode, enter 20 and 150, and the calculator shows the answer and each step.",
  },
  {
    question: "How do I find what percent one number is of another?",
    answer:
      "Divide the part by the whole and multiply by 100. For example, 30 out of 150 is 30 ÷ 150 = 0.2, and 0.2 × 100 = 20%. Use the \"X is what % of Y?\" mode for this.",
  },
  {
    question: "How do I calculate percent change?",
    answer:
      "Subtract the starting value from the new value, divide by the starting value, and multiply by 100. Going from 50 to 75 is (75 − 50) ÷ 50 × 100 = a 50% increase. Going from 80 to 60 is (60 − 80) ÷ 80 × 100 = −25%, a 25% decrease.",
  },
  {
    question: "What is the percentage formula?",
    answer:
      "The core formula is Part = Percent ÷ 100 × Whole. Rearrange it to find any missing piece: Percent = Part ÷ Whole × 100, and Whole = Part ÷ (Percent ÷ 100). Percent change uses (New − Old) ÷ |Old| × 100.",
  },
  {
    question: "What is the difference between percent change and percentage points?",
    answer:
      "Percent change is relative to the starting value, while percentage points are a simple subtraction of two percentages. A rate that goes from 10% to 15% rose 5 percentage points, but that is a 50% increase in the rate itself.",
  },
  {
    question: "Why isn't a 50% increase followed by a 50% decrease back to the start?",
    answer:
      "Each percent is applied to a different base. 100 increased by 50% is 150, but 50% of 150 is 75, so a 50% decrease lands at 75. To undo a 50% increase you need a 33.33% decrease.",
  },
  {
    question: "Can a percentage be more than 100% or negative?",
    answer:
      "Yes. A part bigger than the whole gives more than 100% (150 is 150% of 100), and a value that more than doubles shows a percent increase over 100%. A negative percent change means the value went down. Percent change from a starting value of 0 is undefined.",
  },
  {
    question: "Is this the same as a percent off or discount calculator?",
    answer:
      "No. This is a general percentage calculator for percents of numbers, part-to-whole percentages, and percent change. To find a sale price after a discount, use the percent off calculator, which handles original price, percent off, and dollars off.",
  },
  ...deepDiveFaqs("percentage-calculator"),
];

export const metadata: Metadata = {
  title: { absolute: toolTitle(href) },
  description:
    "Free percentage calculator. Find X% of Y, what percent X is of Y, and the percent increase or decrease from X to Y, with step-by-step work.",
  alternates: { canonical: href },
};

export default function PercentageCalculatorPage() {
  return (
    <ToolPageShell
      href={href}
      crumbs={crumbs}
      faqs={faqs}
      description={String(metadata.description)}
      heading={<>Percentage Calculator</>}
      chips={
        <ul className="mt-3 flex flex-wrap gap-2">
        <li className="chip inline-flex">X% of Y</li>
        <li className="chip inline-flex">X is what % of Y</li>
        <li className="chip inline-flex">Percent change</li>
        </ul>
      }
      tool={<PercentageCalculator />}
      howtoHeading={<>How to use the percentage calculator</>}
      howtoSteps={
        <>
        <ol className="steps">
          <li>Pick a calculation: X% of Y, X is what percent of Y, or percent change from X to Y.</li>
          <li>Enter the two numbers. Decimals, negatives, commas, and a trailing % sign are fine.</li>
          <li>Read the answer in the result panel; it updates as you type.</li>
          <li>Follow the step-by-step work to see how the answer was found.</li>
        </ol>
        </>
      }
    >
      <p className="mt-4 max-w-3xl text-base leading-7 text-muted">
        Work out any everyday percentage: what X% of a number is, what percent
        one number is of another, and the percent increase or decrease between
        two values, with every step shown. Everything runs in the browser.
      </p>

      <section className="prose-tool mt-12 max-w-3xl space-y-4 text-[17px] leading-7 text-text/90">
        <p>
          A percentage is a number out of 100. To find X% of Y, multiply Y by X
          ÷ 100. To find what percent X is of Y, divide X by Y and multiply by
          100. To find the percent change from X to Y, divide the difference
          (Y − X) by the starting value X and multiply by 100. A positive result
          is an increase and a negative result is a decrease.
        </p>
        <p>
          Examples: 20% of 150 is 30. 30 is 20% of 150. Going from 50 to 75 is a
          50% increase, and going from 80 to 60 is a 25% decrease. People also
          search this as a percent calculator, a percentage increase calculator,
          or a percent change calculator; they all live on this one page.
        </p>
        <p>
          Shopping for a sale price instead? The{" "}
          <Link className="text-mint underline" href="/finance/percent-off-calculator">
            percent off calculator
          </Link>{" "}
          finds the discount and final price from an original price. Simplify a
          ratio or see it as a percentage with the{" "}
          <Link className="text-mint underline" href="/math/ratio-calculator">
            ratio calculator
          </Link>
          , solve A / B = C / D with the{" "}
          <Link className="text-mint underline" href="/math/proportion-calculator">
            proportion calculator
          </Link>
          , find the greatest common factor with the{" "}
          <Link className="text-mint underline" href="/math/gcf-calculator">
            GCF calculator
          </Link>
          , break a number into primes with the{" "}
          <Link className="text-mint underline" href="/math/factoring-calculator">
            factoring calculator
          </Link>
          , find the slope between two points with the{" "}
          <Link className="text-mint underline" href="/math/slope-calculator">
            slope calculator
          </Link>
          , measure the spread of a data set with the{" "}
          <Link className="text-mint underline" href="/math/standard-deviation-calculator">
            standard deviation calculator
          </Link>
          , find the mean, median, mode, and range of a list with the{" "}
          <Link className="text-mint underline" href="/math/mean-median-mode-calculator">
            mean median mode calculator
          </Link>
          , or divide step by step with remainders and decimals using the{" "}
          <Link className="text-mint underline" href="/math/long-division-calculator">
            long division calculator
          </Link>
          , turn grades into a semester or cumulative average with the{" "}
          <Link className="text-mint underline" href="/math/gpa-calculator">
            GPA calculator
          </Link>
          . Browse more tools in the{" "}
          <Link className="text-mint underline" href="/math">
            Math
          </Link>{" "}
          hub.
        </p>
      </section>
      <ToolDeepDive slug="percentage-calculator" />
    </ToolPageShell>
  );
}
