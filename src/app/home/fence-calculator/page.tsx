import type { Metadata } from "next";
import Link from "next/link";
import { FenceCalculator } from "@/components/tools/FenceCalculator";
import { type FaqItem } from "@/lib/faq-schema";
import { ToolPageShell } from "@/components/ToolPageShell";
import { toolTitle } from "@/lib/seo";

const href = "/home/fence-calculator";

const crumbs = [
  { name: "Home", href: "/" },
  { name: "Household", href: "/home" },
  { name: "Fence Calculator", href },
];

const faqs: FaqItem[] = [
  {
    question: "How do I calculate how many fence posts I need?",
    answer:
      "Subtract the width of any gates from the total fence length, divide by your post spacing, and round up to get the number of sections. An open run needs one more post than sections. A closed loop needs the same number of posts as sections. Each gate adds one more post, because a gate opening needs its own pair. A 100 ft run at 8 ft spacing is 100 ÷ 8 = 12.5, so 13 sections and 14 posts.",
  },
  {
    question: "How do I find the length of fence for a rectangular yard?",
    answer:
      "Add the length and width, then double it: 2 × (length + width). A 60 × 40 ft yard is 2 × (60 + 40) = 200 ft. If one side is already fenced or is a wall, switch to the straight run mode and enter only the sides you are building.",
  },
  {
    question: "How far apart should fence posts be?",
    answer:
      "It depends on the fence style, the panel or rail length, and local rules, so this calculator does not assume a value for you. Use the section width stated by your fence panel or rail manufacturer, or the spacing your local building department requires, and type it in. The 8 ft in the examples is only a sample number.",
  },
  {
    question: "Do gates change the post count?",
    answer:
      "Yes, in two ways. The gate opening is not fenced, so the gate width is subtracted from the fence length. Each gate also needs a post on both sides of the opening, which adds one post beyond the normal count. A 4 ft gate on a 60 × 40 ft yard takes the fenced length from 200 ft to 196 ft and adds one post.",
  },
  {
    question: "How many fence pickets do I need?",
    answer:
      "Enter the picket width and the gap between pickets. Each picket takes up its width plus one gap, so the count is fenced length in inches ÷ (picket width + gap), rounded up. 44 ft is 528 in, and with 5.5 in pickets and a 0.5 in gap that is 528 ÷ 6 = 88 pickets. Leave the picket width blank for panel or rail-only fences.",
  },
  {
    question: "How many rails do I need?",
    answer:
      "Multiply the number of sections by the rails per section. Rail count per section depends on the fence style and height, so enter what your plan or product calls for. With 13 sections and 2 rails each you need 26 rails, before waste.",
  },
  {
    question: "How much extra should I order for waste?",
    answer:
      "The waste box adds a percent to rails and pickets and rounds up. It is your choice: a small percent covers cutting mistakes and damaged boards, and a larger one suits complex layouts. Posts are not increased, since they are counted at exact positions.",
  },
  {
    question: "Does this calculator include corners, slopes, or cost?",
    answer:
      "No. It counts posts at every section end plus gate posts, so corners and ends that fall on a post position are already included. If a corner lands between positions, a fence ends at a different point, or the ground changes, add posts yourself. It does not estimate prices; ask suppliers for current quotes using the quantities it gives you.",
  },
];

export const metadata: Metadata = {
  title: { absolute: toolTitle(href) },
  description:
    "Free fence calculator. Enter fence length or a rectangular yard, gates, and post spacing to get posts, sections, rails, and pickets. Runs in your browser.",
  alternates: { canonical: href },
};

export default function FenceCalculatorPage() {
  return (
    <ToolPageShell
      href={href}
      crumbs={crumbs}
      faqs={faqs}
      description={String(metadata.description)}
      heading={<>Fence Calculator</>}
      chips={
        <ul className="mt-3 flex flex-wrap gap-2">
          <li className="chip inline-flex">Posts &amp; sections</li>
          <li className="chip inline-flex">Rails &amp; pickets</li>
          <li className="chip inline-flex">Gates</li>
        </ul>
      }
      tool={<FenceCalculator />}
      howtoHeading={<>How to use the fence calculator</>}
      howtoSteps={
        <ol className="steps">
          <li>Choose a straight run, or enclose a rectangle and enter its length and width.</li>
          <li>Enter the number of gates and the width of each gate opening.</li>
          <li>Enter your post spacing, the section width for your fence style.</li>
          <li>Set the rails per section. Add picket width and gap if you are building a picket fence.</li>
          <li>Add a waste percent for rails and pickets.</li>
          <li>Read the posts, sections, rails, and pickets. Counts are rounded up.</li>
        </ol>
      }
    >
      <p className="mt-4 max-w-3xl text-base leading-7 text-muted">
        Work out how many posts, rails, and pickets a fence needs. Enter the
        length of the run, or the sides of a rectangular yard, subtract the
        gates, and set your post spacing. Everything runs in the browser.
      </p>

      <section className="prose-tool mt-12 max-w-3xl space-y-4 text-[17px] leading-7 text-text/90">
        <p>
          The math is the same for any fence style. Fenced length = total length
          − (gates × gate width). Sections = fenced length ÷ post spacing,
          rounded up. Posts = sections + 1 for an open run, or sections for a
          closed loop, plus one more for every gate. Rails = sections × rails
          per section.
        </p>
        <p>
          Example: a 60 × 40 ft yard has a 200 ft perimeter. One 4 ft gate leaves
          196 ft to fence. At 8 ft spacing that is 196 ÷ 8 = 24.5, so 25
          sections and 25 + 1 = 26 posts.
        </p>
        <p>
          Not sure of the yard&apos;s length and width? Measure it with the{" "}
          <Link className="text-mint underline" href="/home/square-footage-calculator">
            square footage calculator
          </Link>
          . Building a deck inside the fence? The{" "}
          <Link className="text-mint underline" href="/home/deck-calculator">
            deck calculator
          </Link>{" "}
          counts boards, joists, beams, and posts. Setting posts in concrete? Use the{" "}
          <Link className="text-mint underline" href="/home/concrete-calculator">
            concrete calculator
          </Link>
          , and for the lawn inside the fence, the{" "}
          <Link className="text-mint underline" href="/home/sod-calculator">
            sod calculator
          </Link>
          . Browse more tools on the{" "}
          <Link className="text-mint underline" href="/home">
            Household
          </Link>{" "}
          hub.
        </p>
        <p>
          Results are estimates for planning. Fence spacing, height, and permit
          rules vary by product and location, so confirm with your supplier and
          local building department before buying materials.
        </p>
      </section>
    </ToolPageShell>
  );
}
