import type { Metadata } from "next";
import Link from "next/link";
import { WattsToAmpsCalculator } from "@/components/tools/WattsToAmpsCalculator";
import { type FaqItem } from "@/lib/faq-schema";
import { ToolPageShell } from "@/components/ToolPageShell";
import { toolTitle } from "@/lib/seo";

const href = "/convert/watts-to-amps";

const crumbs = [
  { name: "Home", href: "/" },
  { name: "Convert", href: "/convert" },
  { name: "Watts to Amps", href },
];

const faqs: FaqItem[] = [
  {
    question: "How do I convert watts to amps?",
    answer:
      "Divide watts by volts. For DC, amps = watts ÷ volts. For AC single phase, amps = watts ÷ (power factor × volts). For AC three phase with line-to-line voltage, amps = watts ÷ (1.732 × power factor × volts). Pick the current type above and the calculator applies the right formula.",
  },
  {
    question: "How many amps is 1,500 watts at 120 volts?",
    answer:
      "1,500 W ÷ 120 V = 12.5 A for a resistive load such as a space heater, where the power factor is 1. At 240 V the same 1,500 W draws 6.25 A.",
  },
  {
    question: "How do I convert amps to watts?",
    answer:
      "Multiply instead of divide. DC watts = volts × amps. AC single phase watts = power factor × volts × amps. AC three phase watts = 1.732 × power factor × line-to-line volts × amps. Switch the calculator to Amps → Watts to do it both ways on one page.",
  },
  {
    question: "What is power factor and what should I enter?",
    answer:
      "Power factor is the ratio of real power (watts) to apparent power (volt-amps) in an AC circuit. Heaters, toasters and incandescent bulbs are close to 1. Motors, compressors and some LED drivers are often 0.8 to 0.95. Use the value on the equipment nameplate if it is listed, otherwise 1 gives the lowest current and a lower PF gives a more conservative estimate.",
  },
  {
    question: "Why does three phase use 1.732?",
    answer:
      "1.732 is the square root of 3. In a balanced three-phase system, line-to-line voltage is √3 times line-to-neutral voltage, so total power is √3 × V L-L × I × PF. If you only know line-to-neutral voltage, such as 120 V or 277 V, total power is 3 × V L-N × I × PF, and the calculator handles that option too.",
  },
  {
    question: "Can I convert watts to amps without knowing the voltage?",
    answer:
      "No. Watts are volts times amps (times power factor for AC), so the same wattage draws different current at different voltages. In the US, household outlets are about 120 V, large appliances use 240 V, cars and RVs use 12 V DC, and commercial buildings often use 208 V or 480 V three phase.",
  },
  {
    question: "What size breaker or wire do I need for my watts?",
    answer:
      "This converter gives the running current only. The NEC generally sizes conductors and breakers for continuous loads at 125% of that current, and long runs may also need a larger wire to limit voltage drop. Check the voltage drop calculator for wire length, follow the equipment instructions, and have a licensed electrician confirm.",
  },
  {
    question: "What is the difference between watts and volt-amps?",
    answer:
      "Watts measure real power that does work. Volt-amps (VA) measure apparent power, volts times amps. For DC and purely resistive AC loads they are equal. For motors and other loads with a power factor below 1, VA is higher than watts, which is why UPS units and generators often list both.",
  },
];

export const metadata: Metadata = {
  title: { absolute: toolTitle(href) },
  description:
    "Free watts to amps calculator. Convert watts to amps or amps to watts for DC, AC single phase, and AC three phase with voltage and power factor. Shows the formula.",
  alternates: { canonical: href },
};

export default function WattsToAmpsPage() {
  return (
    <ToolPageShell
      href={href}
      crumbs={crumbs}
      faqs={faqs}
      description={String(metadata.description)}
      heading={<>Watts to Amps Calculator</>}
      chips={
        <ul className="mt-3 flex flex-wrap gap-2">
        <li className="chip inline-flex">Watts → amps</li>
        <li className="chip inline-flex">Amps → watts</li>
        <li className="chip inline-flex">DC, 1φ, 3φ</li>
        <li className="chip inline-flex">Power factor</li>
        </ul>
      }
      tool={<WattsToAmpsCalculator />}
      howtoHeading={<>How to use the watts to amps calculator</>}
      howtoSteps={
        <>
        <ol className="steps">
          <li>Choose Watts → Amps or Amps → Watts.</li>
          <li>Pick DC, AC single phase, or AC three phase.</li>
          <li>Enter the watts (or amps) and the voltage.</li>
          <li>For AC, enter the power factor. For three phase, say whether the voltage is line to line or line to neutral.</li>
          <li>Read the result and the formula used.</li>
        </ol>
        </>
      }
    >
      <p className="mt-4 max-w-3xl text-base leading-7 text-muted">
        Convert watts to amps, or amps to watts, for DC, AC single phase, and AC
        three phase circuits. Enter the voltage and, for AC, the power factor.
        See the current, power, apparent power in VA, and the exact formula
        used. Everything runs in your browser.
      </p>

      <section className="mt-12 max-w-3xl space-y-4 text-[17px] leading-7 text-text/90" aria-labelledby="formula-heading">
        <h2 id="formula-heading" className="text-2xl font-semibold tracking-tight text-text">
          Watts to amps formulas
        </h2>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>DC:</strong> I (A) = P (W) ÷ V (V). Amps to watts: P = V × I.</li>
          <li><strong>AC single phase:</strong> I (A) = P (W) ÷ (PF × V). Amps to watts: P = PF × V × I.</li>
          <li><strong>AC three phase, line-to-line voltage:</strong> I (A) = P (W) ÷ (√3 × PF × V L-L). Amps to watts: P = √3 × PF × V L-L × I.</li>
          <li><strong>AC three phase, line-to-neutral voltage:</strong> I (A) = P (W) ÷ (3 × PF × V L-N). Amps to watts: P = 3 × PF × V L-N × I.</li>
        </ul>
        <p>
          Examples: 1,500 W at 120 V with a power factor of 1 is 12.5 A. 1,200 W
          on a 12 V DC system is 100 A. A 10 kW three-phase load at 480 V with a
          0.85 power factor draws about 14.15 A per line.
        </p>
        <p>
          Results are running current from the numbers you enter. Breakers and
          wire are usually sized with extra margin, and motor starting current
          can be several times higher. Use the equipment nameplate and have a
          licensed electrician confirm real wiring work.
        </p>
        <p>
          Running that current a long way? Check the wire size with the{" "}
          <Link className="text-mint underline" href="/home/voltage-drop-calculator">
            voltage drop calculator
          </Link>
          . Sizing a heater or AC unit first? Try the{" "}
          <Link className="text-mint underline" href="/home/btu-calculator">
            BTU calculator
          </Link>
          . Browse more converters on the{" "}
          <Link className="text-mint underline" href="/convert">
            Convert
          </Link>{" "}
          hub.
        </p>
      </section>
    </ToolPageShell>
  );
}
