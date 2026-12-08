import type { Metadata } from "next";
import Link from "next/link";
import { DeckCalculator } from "@/components/tools/DeckCalculator";
import { type FaqItem } from "@/lib/faq-schema";
import { ToolPageShell } from "@/components/ToolPageShell";
import { toolTitle } from "@/lib/seo";

const href = "/home/deck-calculator";

const crumbs = [
  { name: "Home", href: "/" },
  { name: "Household", href: "/home" },
  { name: "Deck Calculator", href },
];

const faqs: FaqItem[] = [
  {
    question: "How many deck boards do I need?",
    answer:
      "Work out the deck area, then the total length of board that covers it. Each board covers its width plus one gap, so board length in feet = area × 12 ÷ (board width + gap). Divide by the length of one board and round up. A 16 × 12 ft deck is 192 sq ft. With 5.5 in boards and a 0.25 in gap, that is 192 × 12 ÷ 5.75 = 400.7 ft, or 34 boards at 12 ft each.",
  },
  {
    question: "Which way do the boards and joists run in this calculator?",
    answer:
      "Length is the direction the deck boards run, and width is the direction the joists run, so the boards lay across the joists. Joists are spaced along the length. If your boards run the other way on your plan, swap the length and width you type in.",
  },
  {
    question: "How do I find the number of joists?",
    answer:
      "Convert the deck length to inches, divide by the joist spacing, round up, and add one for the joist at the far end. A 16 ft deck is 192 in. At 16 in on center, 192 ÷ 16 = 12, so 13 joists. Each joist is as long as the deck width, and the results panel also shows the total joist length.",
  },
  {
    question: "How are beams and posts counted?",
    answer:
      "Beam lines are the deck width divided by the beam spacing (the joist span), rounded up, plus one. A 12 ft width with beams 6 ft apart is 12 ÷ 6 = 2, plus 1 = 3 beam lines. Posts per beam are the deck length divided by the post spacing, rounded up, plus one. At 8 ft spacing on a 16 ft deck that is 16 ÷ 8 = 2, plus 1 = 3 posts per beam, so 3 × 3 = 9 posts.",
  },
  {
    question: "What does the ledger board option do?",
    answer:
      "A deck fastened to a house can hang its joists from a ledger board on the wall instead of a beam on posts. Tick the option and the calculator removes one beam line, and the posts that go with it. A 20 × 10 ft deck with beams 10 ft apart has 10 ÷ 10 = 1, plus 1 = 2 beam lines, and 1 once the ledger replaces one of them.",
  },
  {
    question: "What spacing should I use for joists, beams, and posts?",
    answer:
      "This calculator does not assume a value, because the right spacing depends on your decking product, the lumber size and species, the load, and local building code. Use the maximum spacing from your decking manufacturer and your plans or building department, and type it in. The 16 in, 6 ft, and 8 ft in the examples are only sample numbers.",
  },
  {
    question: "How much extra decking should I order for waste?",
    answer:
      "The waste box adds a percent to the board length and rounds the board count up. It covers end cuts, damaged boards, and pattern layouts such as diagonals, so use a larger number for a complex layout. With 640 ft of board and 10% waste you need 704 ft, which is 44 boards at 16 ft. Joists, beams, and posts are counted exactly and do not get the waste percent.",
  },
  {
    question: "Does this calculator include cost, railings, stairs, or footings?",
    answer:
      "No. It counts decking boards, joists, beam lines, and posts only. It does not estimate prices, so ask suppliers for current quotes using the quantities shown. Railings, stairs, hardware, fasteners, and footing sizes depend on your design and local code, so plan those separately and confirm them with your building department.",
  },
];

export const metadata: Metadata = {
  title: { absolute: toolTitle(href) },
  description:
    "Free deck calculator. Enter deck size, board width and gap, and joist spacing to get decking boards, board length, joists, beams, and posts. Runs in your browser.",
  alternates: { canonical: href },
};

export default function DeckCalculatorPage() {
  return (
    <ToolPageShell
      href={href}
      crumbs={crumbs}
      faqs={faqs}
      description={String(metadata.description)}
      heading={<>Deck Calculator</>}
      chips={
        <ul className="mt-3 flex flex-wrap gap-2">
          <li className="chip inline-flex">Decking boards</li>
          <li className="chip inline-flex">Joists</li>
          <li className="chip inline-flex">Beams &amp; posts</li>
        </ul>
      }
      tool={<DeckCalculator />}
      howtoHeading={<>How to use the deck calculator</>}
      howtoSteps={
        <ol className="steps">
          <li>Enter the deck length (the way boards run) and width (the way joists run), or switch to a known area.</li>
          <li>Enter the actual board width, the gap between boards, and the length of the boards you plan to buy.</li>
          <li>Enter your joist spacing on center, in inches, from your plans.</li>
          <li>Enter the beam spacing and the post spacing along each beam, in feet. Tick the ledger option if one side attaches to a house.</li>
          <li>Add a waste percent for the decking boards.</li>
          <li>Read the boards, joists, beam lines, and posts. Counts are rounded up.</li>
        </ol>
      }
    >
      <p className="mt-4 max-w-3xl text-base leading-7 text-muted">
        Work out how many decking boards, joists, and posts a deck needs. Enter
        the deck size, the board width and gap, and your framing spacing, and
        get a materials count in your browser. Nothing is uploaded.
      </p>

      <section className="prose-tool mt-12 max-w-3xl space-y-4 text-[17px] leading-7 text-text/90">
        <p>
          The math follows the layout. Deck area = length × width. Each board
          covers its width plus one gap, so board length in feet = area × 12 ÷
          (board width + gap in inches). Boards = board length ÷ stock length,
          rounded up. Joists = length in inches ÷ joist spacing, rounded up,
          plus one. Beam lines = width ÷ beam spacing, rounded up, plus one.
          Posts = beam lines × (length ÷ post spacing, rounded up, plus one).
        </p>
        <p>
          Example: a 16 × 12 ft deck is 192 sq ft. With 5.5 in boards and a 0.25
          in gap, 192 × 12 ÷ 5.75 = 400.7 ft of board, which is 34 boards at 12
          ft. Joists 16 in on center give 192 ÷ 16 = 12, plus 1 = 13 joists.
        </p>
        <p>
          Not sure of the deck area? Measure it with the{" "}
          <Link className="text-mint underline" href="/home/square-footage-calculator">
            square footage calculator
          </Link>
          . Fencing the yard around the deck? The{" "}
          <Link className="text-mint underline" href="/home/fence-calculator">
            fence calculator
          </Link>{" "}
          counts posts, rails, and pickets. Setting posts in concrete? Use the{" "}
          <Link className="text-mint underline" href="/home/concrete-calculator">
            concrete calculator
          </Link>
          . Browse more tools on the{" "}
          <Link className="text-mint underline" href="/home">
            Household
          </Link>{" "}
          hub.
        </p>
        <p>
          Results are estimates for planning. Spans, spacing, footings, and
          permit rules vary by product and location, so confirm with your
          supplier and local building department before buying materials.
        </p>
      </section>
    </ToolPageShell>
  );
}
