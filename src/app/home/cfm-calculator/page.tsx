import type { Metadata } from "next";
import Link from "next/link";
import { CfmCalculator } from "@/components/tools/CfmCalculator";
import { type FaqItem } from "@/lib/faq-schema";
import { ToolPageShell } from "@/components/ToolPageShell";
import { toolTitle } from "@/lib/seo";

const href = "/home/cfm-calculator";

const crumbs = [
  { name: "Home", href: "/" },
  { name: "Household", href: "/home" },
  { name: "CFM Calculator", href },
];

const faqs: FaqItem[] = [
  {
    question: "How do I calculate CFM for a room?",
    answer:
      "Multiply the room's length, width and ceiling height to get its volume in cubic feet. Multiply the volume by the air changes per hour you want, then divide by 60. A 12 × 10 ft room with an 8 ft ceiling is 960 cu ft. At 6 air changes per hour, 960 × 6 = 5,760, and 5,760 ÷ 60 = 96 CFM.",
  },
  {
    question: "What does CFM mean?",
    answer:
      "CFM means cubic feet per minute, a measure of how much air moves through a fan, vent or duct each minute. A fan rated at 100 CFM moves 100 cubic feet of air every minute. In metric units that is about 169.9 cubic meters per hour, or about 47.2 liters per second.",
  },
  {
    question: "How do I convert CFM to air changes per hour?",
    answer:
      "Multiply the CFM by 60 and divide by the room volume in cubic feet. A 50 CFM bathroom fan in an 8 × 5 ft bathroom with an 8 ft ceiling (320 cu ft) gives 50 × 60 = 3,000, and 3,000 ÷ 320 = 9.375 air changes per hour.",
  },
  {
    question: "How do I calculate CFM in a duct?",
    answer:
      "Multiply the duct's cross-section area in square feet by the air velocity in feet per minute. A 12 × 8 in rectangular duct has an area of 96 sq in, or 96 ÷ 144 = 0.6667 sq ft. At 600 ft/min, 0.6667 × 600 = 400 CFM.",
  },
  {
    question: "How do I find the duct area for a round duct?",
    answer:
      "Use π × radius², with the radius in inches, then divide by 144 to get square feet. A 6 in round duct has a radius of 3 in, so its area is π × 9 = 28.27 sq in, or 0.1963 sq ft. At 700 ft/min, 0.1963 × 700 = 137.44 CFM.",
  },
  {
    question: "How do I find air velocity from CFM and duct size?",
    answer:
      "Divide the CFM by the duct area in square feet. A 10 in round duct has an area of π × 5² = 78.54 sq in, or 0.5454 sq ft. Moving 300 CFM, the air speed is 300 ÷ 0.5454 = 550.04 ft/min.",
  },
  {
    question: "How many air changes per hour should I use?",
    answer:
      "Air changes per hour describe how many times the air in a room is replaced in an hour. The right target depends on the room's use, and ventilation codes and fan makers publish their own guidance for bathrooms, kitchens, garages and workshops. Enter the target that applies to your room, and the calculator turns it into CFM.",
  },
  {
    question: "Is CFM the same as BTU?",
    answer:
      "No. CFM measures how much air moves, while BTU measures heat. They are related in heating and cooling equipment, but this calculator works only with airflow. To size heating or cooling for a room, use the BTU calculator, which starts from the same room measurements.",
  },
];

export const metadata: Metadata = {
  title: { absolute: toolTitle(href) },
  description:
    "Free CFM calculator. Get airflow in CFM from room size and air changes per hour, find ACH from fan CFM, or work out duct CFM and air velocity from duct size.",
  alternates: { canonical: href },
};

export default function CfmCalculatorPage() {
  return (
    <ToolPageShell
      href={href}
      crumbs={crumbs}
      faqs={faqs}
      description={String(metadata.description)}
      heading={<>CFM Calculator</>}
      chips={
        <ul className="mt-3 flex flex-wrap gap-2">
          <li className="chip inline-flex">Room volume + ACH</li>
          <li className="chip inline-flex">Round + rectangular ducts</li>
          <li className="chip inline-flex">CFM, m³/h, L/s</li>
        </ul>
      }
      tool={<CfmCalculator />}
      howtoHeading={<>How to use the CFM calculator</>}
      howtoSteps={
        <ol className="steps">
          <li>Pick what you want to find: room CFM, air changes per hour, duct CFM, or duct air speed.</li>
          <li>For a room, enter its length, width and ceiling height in feet.</li>
          <li>Enter the target air changes per hour, or the fan&apos;s CFM if you want air changes.</li>
          <li>For a duct, choose round or rectangular, enter the inside size in inches, then the velocity or CFM.</li>
          <li>Read the result, plus the room volume or duct area and the airflow in m³/h and L/s.</li>
        </ol>
      }
    >
      <p className="mt-4 max-w-3xl text-base leading-7 text-muted">
        Work out airflow in cubic feet per minute for a room or a duct. Size a
        fan from room volume and air changes per hour, see how many air changes
        a fan gives, or find duct CFM and air velocity from duct size. It all
        runs in your browser. Nothing is uploaded.
      </p>

      <section className="prose-tool mt-12 max-w-3xl space-y-4 text-[17px] leading-7 text-text/90">
        <p>
          Room airflow comes from volume. Room volume = length × width ×
          ceiling height. CFM = volume × air changes per hour ÷ 60. The other
          way round, air changes per hour = CFM × 60 ÷ volume.
        </p>
        <p>
          Example: a 12 × 10 ft bedroom with an 8 ft ceiling has a volume of
          12 × 10 × 8 = 960 cu ft. At 6 air changes per hour, 960 × 6 = 5,760,
          and 5,760 ÷ 60 = 96 CFM, which is about 163.11 m³/h.
        </p>
        <p>
          Duct airflow comes from area and speed. CFM = duct area in square
          feet × air velocity in feet per minute. A round duct&apos;s area is
          π × radius², and a rectangular duct&apos;s area is width × height.
          Divide square inches by 144 to get square feet.
        </p>
        <p>
          Example: a 6 in round duct has an area of π × 3² = 28.27 sq in, or
          0.1963 sq ft. At 700 ft/min, 0.1963 × 700 = 137.44 CFM. A 12 × 8 in
          rectangular duct is 96 ÷ 144 = 0.6667 sq ft, so at 600 ft/min it
          carries 0.6667 × 600 = 400 CFM.
        </p>
        <p>
          Sizing heating or cooling too? The{" "}
          <Link className="text-mint underline" href="/home/btu-calculator">
            BTU calculator
          </Link>{" "}
          turns room size, ceiling height and sun into cooling and heating
          BTUs. Not sure of the room size? Measure it with the{" "}
          <Link className="text-mint underline" href="/home/square-footage-calculator">
            square footage calculator
          </Link>
          , which handles feet and inches and L-shaped rooms. For the volume of
          other shapes, use the{" "}
          <Link className="text-mint underline" href="/math/volume-calculator">
            volume calculator
          </Link>
          . Browse more tools on the{" "}
          <Link className="text-mint underline" href="/home">
            Household
          </Link>{" "}
          hub.
        </p>
        <p>
          Results are planning estimates. Real airflow depends on duct runs,
          fittings, filters and fan performance, so check the fan&apos;s rated
          CFM at its installed static pressure and follow local ventilation
          rules.
        </p>
      </section>
    </ToolPageShell>
  );
}
