import type { Metadata } from "next";
import Link from "next/link";
import { PythagoreanTheoremCalculator } from "@/components/tools/PythagoreanTheoremCalculator";
import { type FaqItem } from "@/lib/faq-schema";
import { ToolPageShell } from "@/components/ToolPageShell";
import { toolTitle } from "@/lib/seo";

const href = "/math/pythagorean-theorem-calculator";

const crumbs = [
  { name: "Home", href: "/" },
  { name: "Math", href: "/math" },
  { name: "Pythagorean Theorem Calculator", href },
];

const faqs: FaqItem[] = [
  {
    question: "What is the Pythagorean theorem?",
    answer:
      "In a right triangle, the square of the hypotenuse equals the sum of the squares of the two legs: a² + b² = c². The hypotenuse c is the longest side, opposite the 90° angle.",
  },
  {
    question: "How do I find the hypotenuse?",
    answer:
      "Square both legs, add them, then take the square root: c = √(a² + b²). For legs 3 and 4, c = √(9 + 16) = √25 = 5.",
  },
  {
    question: "How do I find a missing leg?",
    answer:
      "Subtract the known leg's square from the hypotenuse's square, then take the square root: a = √(c² − b²). For c = 13 and b = 12, a = √(169 − 144) = √25 = 5. The hypotenuse must always be longer than the leg.",
  },
  {
    question: "How do I check if a triangle is a right triangle?",
    answer:
      "Put the longest side in for c and test whether a² + b² = c². If the sum is equal, the triangle is a right triangle. If a² + b² is greater than c² it is acute, and if it is less it is obtuse. The check above does this for any three sides in any order.",
  },
  {
    question: "What are Pythagorean triples?",
    answer:
      "Pythagorean triples are whole numbers that satisfy a² + b² = c², such as 3-4-5, 5-12-13, 8-15-17 and 7-24-25. Any multiple of a triple, like 6-8-10, is also a triple.",
  },
  {
    question: "Can I use the Pythagorean theorem on any triangle?",
    answer:
      "No. It only works for right triangles. For other triangles, use the law of cosines, c² = a² + b² − 2ab·cos(C), which reduces to the Pythagorean theorem when angle C is 90°.",
  },
  {
    question: "What units does the calculator use?",
    answer:
      "Any unit, as long as all sides use the same one. Inches, feet, centimeters and meters all work, and the answer comes back in the unit you entered. The area is in square units of that same unit.",
  },
  {
    question: "How is the theorem used in real life?",
    answer:
      "It gives straight-line distance from a horizontal and a vertical measurement. Examples are checking that a corner is square with the 3-4-5 method, finding the diagonal of a screen or room, and the length of a ladder or ramp. The square root calculator and slope calculator handle related steps.",
  },
];

export const metadata: Metadata = {
  title: { absolute: toolTitle(href) },
  description:
    "Free Pythagorean theorem calculator. Solve for the hypotenuse or a missing leg of a right triangle, see every step, and check whether three sides make a right triangle.",
  alternates: { canonical: href },
};

export default function PythagoreanTheoremCalculatorPage() {
  return (
    <ToolPageShell
      href={href}
      crumbs={crumbs}
      faqs={faqs}
      description={String(metadata.description)}
      heading={<>Pythagorean Theorem Calculator</>}
      chips={
        <ul className="mt-3 flex flex-wrap gap-2">
        <li className="chip inline-flex">Solve for a, b or c</li>
        <li className="chip inline-flex">Steps shown</li>
        <li className="chip inline-flex">Right triangle check</li>
        </ul>
      }
      tool={<PythagoreanTheoremCalculator />}
      howtoHeading={<>How to use the Pythagorean theorem calculator</>}
      howtoSteps={
        <>
        <ol className="steps">
          <li>Choose which side to solve for: a, b or the hypotenuse c.</li>
          <li>Enter the other two sides in the same unit.</li>
          <li>Read the answer, area, perimeter and the steps.</li>
          <li>To test a triangle, enter three sides in the check box below the calculator.</li>
        </ol>
        </>
      }
    >
      <p className="mt-4 max-w-3xl text-base leading-7 text-muted">
        Find the hypotenuse or a missing leg of a right triangle from the other
        two sides using a² + b² = c². See the step-by-step work, the area and
        perimeter, and test whether any three side lengths form a right
        triangle. Everything runs in your browser.
      </p>

      <section className="mt-12 max-w-3xl space-y-4 text-[17px] leading-7 text-text/90" aria-labelledby="formula-heading">
        <h2 id="formula-heading" className="text-2xl font-semibold tracking-tight text-text">
          Pythagorean theorem formulas
        </h2>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>Theorem:</strong> a² + b² = c², where c is the hypotenuse.</li>
          <li><strong>Hypotenuse:</strong> c = √(a² + b²).</li>
          <li><strong>Missing leg:</strong> a = √(c² − b²) or b = √(c² − a²).</li>
          <li><strong>Right triangle test:</strong> the triangle is right when the two shorter sides squared add up to the longest side squared.</li>
        </ul>
        <p>
          Example: legs of 3 and 4 give c = √(9 + 16) = 5. A hypotenuse of 13
          with one leg of 12 gives the other leg as √(169 − 144) = 5.
        </p>
        <p>
          Most answers are not whole numbers. Need a radical simplified or a
          cube root? Use the{" "}
          <Link className="text-mint underline" href="/math/square-root-calculator">
            square root calculator
          </Link>
          . Looking at a line instead of a triangle? The{" "}
          <Link className="text-mint underline" href="/math/slope-calculator">
            slope calculator
          </Link>{" "}
          finds rise over run between two points. Browse more on the{" "}
          <Link className="text-mint underline" href="/math">
            Math
          </Link>{" "}
          hub.
        </p>
      </section>
    </ToolPageShell>
  );
}
