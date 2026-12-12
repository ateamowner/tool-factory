import type { Metadata } from "next";
import Link from "next/link";
import { FlooringCalculator } from "@/components/tools/FlooringCalculator";
import { type FaqItem } from "@/lib/faq-schema";
import { ToolPageShell } from "@/components/ToolPageShell";
import { toolTitle } from "@/lib/seo";

const href = "/home/flooring-calculator";

const crumbs = [
  { name: "Home", href: "/" },
  { name: "Household", href: "/home" },
  { name: "Flooring Calculator", href },
];

const faqs: FaqItem[] = [
  {
    question: "How do I calculate how much flooring I need?",
    answer:
      "Measure each room's length and width in feet and multiply them to get square feet. Add the rooms together, then multiply by 1 plus the waste percent divided by 100. A 12 × 10 ft room is 120 sq ft. With 10% waste, 120 × 1.10 = 132 sq ft of flooring to buy.",
  },
  {
    question: "How much extra flooring should I add for waste?",
    answer:
      "The waste box starts at 10%, which covers cuts along the walls for a straight layout in a simple room. Use a higher number for diagonal or herringbone layouts, rooms with many corners, alcoves, or closets, and products with a pattern that must line up. Check the waste allowance your flooring maker recommends for the layout you plan.",
  },
  {
    question: "How many boxes of flooring do I need?",
    answer:
      "Enter the square feet per box printed on the carton. The calculator divides the area with waste by that number and rounds up, because boxes are sold whole. For 252 sq ft with 10% waste, 277.2 ÷ 23.5 = 11.8, which rounds up to 12 boxes.",
  },
  {
    question: "How do I calculate flooring for several rooms at once?",
    answer:
      "Add a row for each room or area, or set the quantity if several rooms are the same size. Each room's area is length × width, and the total is the sum of the rooms before waste is added. A 15 × 12 ft bedroom (180 sq ft) plus a 9 × 8 ft hallway (72 sq ft) is 252 sq ft, or 277.2 sq ft with 10% waste.",
  },
  {
    question: "Can I enter room sizes in feet and inches?",
    answer:
      "Yes. Each length and width has a feet box and an inches box. Inches are divided by 12 and added to the feet, so 14 ft 6 in is 14.5 ft and 11 ft 3 in is 11.25 ft. That room is 14.5 × 11.25 = 163.125 sq ft.",
  },
  {
    question: "How do I measure an L-shaped room or a room with a closet for flooring?",
    answer:
      "Split the space into rectangles that do not overlap, such as the main room and the closet or the two arms of the L. Enter each rectangle as its own room, and the calculator adds them. Add a little more waste if the shape creates many extra cuts.",
  },
  {
    question: "Does this flooring calculator work for laminate, vinyl plank, hardwood, and carpet?",
    answer:
      "Yes. The area and waste math is the same for any floor covering sold by the square foot or by the box. For carpet sold by the roll or the square yard, use the square yards with waste shown in the results. The calculator does not size carpet rolls or seams, so plan the roll layout separately.",
  },
  {
    question: "How is the flooring calculator different from the square footage and tile calculators?",
    answer:
      "The square footage calculator measures rooms and shapes such as triangles, circles, and L-shapes and converts the area to other units. The tile calculator counts individual tiles from tile size and grout gap. This flooring calculator adds rooms, applies a waste percent, and turns the total into boxes from the square feet per box.",
  },
];

export const metadata: Metadata = {
  title: { absolute: toolTitle(href) },
  description:
    "Free flooring calculator. Enter room length and width in feet and inches, add rooms, and set waste % to get floor area, area with waste, and boxes of flooring.",
  alternates: { canonical: href },
};

export default function FlooringCalculatorPage() {
  return (
    <ToolPageShell
      href={href}
      crumbs={crumbs}
      faqs={faqs}
      description={String(metadata.description)}
      heading={<>Flooring Calculator</>}
      chips={
        <ul className="mt-3 flex flex-wrap gap-2">
          <li className="chip inline-flex">Multiple rooms</li>
          <li className="chip inline-flex">Feet + inches</li>
          <li className="chip inline-flex">Waste + boxes</li>
        </ul>
      }
      tool={<FlooringCalculator />}
      howtoHeading={<>How to use the flooring calculator</>}
      howtoSteps={
        <ol className="steps">
          <li>Enter the length and width of the first room, in feet and optional inches.</li>
          <li>Select Add another room or area for each extra room, closet, or hallway. Use quantity for identical rooms.</li>
          <li>Set the waste percent. It starts at 10%.</li>
          <li>Enter the square feet per box from the carton if you want a box count.</li>
          <li>Read the floor area, the area with waste, and the boxes to buy.</li>
        </ol>
      }
    >
      <p className="mt-4 max-w-3xl text-base leading-7 text-muted">
        Work out how much flooring to buy for one room or a whole floor. Enter
        each room&apos;s length and width, add a waste percent, and get the
        floor area, the area with waste, and the boxes needed in your browser.
        Nothing is uploaded.
      </p>

      <section className="prose-tool mt-12 max-w-3xl space-y-4 text-[17px] leading-7 text-text/90">
        <p>
          Flooring is sold by area, so the math starts with the floor. Floor
          area = length × width for each room. Total area = the sum of the
          rooms. Area with waste = total area × (1 + waste% ÷ 100). Boxes =
          area with waste ÷ square feet per box, rounded up to a whole box.
        </p>
        <p>
          Example: a 15 × 12 ft bedroom is 180 sq ft and a 9 × 8 ft hallway is
          72 sq ft, so the floor area is 252 sq ft. With 10% waste, 252 × 1.10
          = 277.2 sq ft. At 23.5 sq ft per box, 277.2 ÷ 23.5 = 11.8, which
          rounds up to 12 boxes.
        </p>
        <p>
          Room with an odd shape? Measure each part with the{" "}
          <Link className="text-mint underline" href="/home/square-footage-calculator">
            square footage calculator
          </Link>{" "}
          and add the parts here as separate rooms. Laying tile instead of
          plank or laminate? The{" "}
          <Link className="text-mint underline" href="/home/tile-calculator">
            tile calculator
          </Link>{" "}
          counts tiles and boxes from tile size and grout gap. Browse more tools
          on the{" "}
          <Link className="text-mint underline" href="/home">
            Household
          </Link>{" "}
          hub.
        </p>
        <p>
          Results are estimates for planning. Box coverage and recommended
          waste vary by product, so check the carton and your installer before
          you order.
        </p>
      </section>
    </ToolPageShell>
  );
}
