import type { Metadata } from "next";
import Link from "next/link";
import { NpvCalculator } from "@/components/tools/NpvCalculator";
import { type FaqItem } from "@/lib/faq-schema";
import { ToolPageShell } from "@/components/ToolPageShell";
import { toolTitle } from "@/lib/seo";

const href = "/finance/npv-calculator";

const crumbs = [
  { name: "Home", href: "/" },
  { name: "Finance", href: "/finance" },
  { name: "NPV Calculator", href },
];

const faqs: FaqItem[] = [
  {
    question: "What is net present value?",
    answer:
      "Net present value is the sum of a series of cash flows after each one is discounted back to today. Cash flows that arrive later are worth less today, because money today could earn a return in the meantime. A positive NPV means the discounted inflows outweigh the outflows at the discount rate you chose. A negative NPV means they do not.",
  },
  {
    question: "What is the NPV formula?",
    answer:
      "NPV = CF_0 + CF_1 / (1 + r)^1 + CF_2 / (1 + r)^2 + ... + CF_n / (1 + r)^n. CF_t is the cash flow in period t, and r is the discount rate per period written as a decimal. Period 0 is today, so CF_0 is not discounted. This calculator uses that convention: the first cash flow you enter is period 0.",
  },
  {
    question: "How do I calculate NPV by hand?",
    answer:
      "Write each cash flow next to its period, starting at 0. Divide each later cash flow by (1 + r) raised to its period number. Add those present values, including the period 0 cash flow as entered. Example: -$10,000 today, then $3,000, $4,000 and $5,000, at 10%. The present values are -$10,000.00, $2,727.27, $3,305.79 and $3,756.57. Their sum is -$210.37.",
  },
  {
    question: "Which cash flow is period 0?",
    answer:
      "Period 0 is the cash flow that happens today, before any discounting. On this page it is the first line of the cash-flow list. If you invest $10,000 today, enter -10000 on the first line, then the later cash flows on the lines below it. If the first line is instead the cash flow at the end of the first period, the result will be discounted one period too few.",
  },
  {
    question: "What does a negative NPV mean?",
    answer:
      "A negative NPV means the present value of the later cash flows is smaller than the amount put in at period 0, using the discount rate you entered. In the example of -$10,000 today followed by $3,000, $4,000 and $5,000 at 10%, the later cash flows are worth $9,789.63 today, so NPV is -$210.37. Changing the discount rate can change the sign.",
  },
  {
    question: "How is NPV different from present value?",
    answer:
      "Present value discounts one future amount, or a level payment stream, back to today. Net present value adds the present values of a whole series of cash flows, including today's outflow, so the result can be positive or negative. Use the present value calculator for a single future sum. Use this NPV calculator when each period can have a different cash flow.",
  },
  {
    question: "Does the discount rate have to be annual?",
    answer:
      "The discount rate is the rate for one period in your list. If you enter one cash flow per year, the rate is an annual rate. If you enter one cash flow per month, enter the rate for one month. Mixing an annual rate with monthly cash flows discounts each month as if it were a year, which understates later cash flows.",
  },
  {
    question: "Can a cash flow be negative after period 0?",
    answer:
      "Yes. A later outflow, such as a repair or an extra investment, is entered with a minus sign. Its present value is negative and reduces NPV. For example, -$2,000 in period 3 at 12% has a present value of -$2,000 / 1.12^3 = -$2,000 / 1.404928 = -$1,423.56.",
  },
  {
    question: "Does this NPV calculator upload my numbers?",
    answer:
      "No. The discount rate and the cash-flow series are calculated in your browser. Nothing is sent to a server or stored on our side, and there is no account.",
  },
  {
    question: "Is this NPV calculator financial advice?",
    answer:
      "No. The result is an educational estimate based only on the cash flows and the discount rate you enter. Taxes, inflation, timing within a period, and risk can change a real decision. Check the assumptions or a qualified advisor before relying on the number.",
  },
];

export const metadata: Metadata = {
  title: { absolute: toolTitle(href) },
  description:
    "Free NPV calculator. Enter a discount rate and a cash-flow series to see net present value and each period's present value, with the formula and examples.",
  alternates: { canonical: href },
};

export default function NpvCalculatorPage() {
  return (
    <ToolPageShell
      href={href}
      crumbs={crumbs}
      faqs={faqs}
      description={String(metadata.description)}
      heading={<>NPV Calculator</>}
      chips={
        <ul className="mt-3 flex flex-wrap gap-2">
          <li className="chip inline-flex">Discount rate + cash flows</li>
          <li className="chip inline-flex">Per-period PV breakdown</li>
        </ul>
      }
      tool={<NpvCalculator />}
      howtoHeading={<>How to use the NPV calculator</>}
      howtoSteps={
        <ol className="steps">
          <li>Enter the discount rate per period, as a percent. Use the annual rate if each cash flow is one year apart.</li>
          <li>Enter the cash flows, one per line. The first line is period 0, today.</li>
          <li>Use a minus sign for money going out, including the initial investment.</li>
          <li>Read net present value, the present value of the later cash flows, and the undiscounted total.</li>
          <li>Check the table for each period&apos;s cash flow, discount factor, and present value.</li>
        </ol>
      }
    >
      <p className="mt-4 max-w-3xl text-base leading-7 text-muted">
        Find the net present value of a cash-flow series from a discount rate.
        See the present value of each period, including period 0, which is not
        discounted. Everything runs in the browser.
      </p>

      <section className="prose-tool mt-12 max-w-3xl space-y-4 text-[17px] leading-7 text-text/90">
        <p>
          An NPV calculator answers a time-value-of-money question: if money
          moves in and out over several periods, what is that whole series worth
          today at a stated discount rate? Enter the discount rate and one cash
          flow per line. The first line is period 0.
        </p>
        <p>
          The formula is NPV = CF_0 + CF_1 / (1 + r)^1 + CF_2 / (1 + r)^2 + ...
          + CF_n / (1 + r)^n. Example: -$10,000 today, then $3,000, $4,000 and
          $5,000, at 10%. Period 1 is $3,000 / 1.10 = $2,727.27. Period 2 is
          $4,000 / 1.21 = $3,305.79. Period 3 is $5,000 / 1.331 = $3,756.57.
          Adding those to -$10,000 gives NPV = -$210.37.
        </p>
        <p>
          A second series, -$5,000 today and $2,000 at the end of each of the
          next 4 periods, at 8%, has present values of $1,851.85, $1,714.68,
          $1,587.66 and $1,470.06. Those add to $6,624.25, so NPV = $1,624.25.
        </p>
        <p>
          A later outflow still counts. -$20,000 today, then $8,000, $8,000,
          -$2,000 and $9,000, at 12%, discounts to $7,142.86, $6,377.55,
          -$1,423.56 and $5,719.66. Those add to $17,816.51, so NPV =
          -$2,183.49.
        </p>
        <p>
          Results are educational estimates, not financial advice. The discount
          rate is your assumption. Everything runs in your browser, and there is
          no account.
        </p>
        <p>
          Discounting one future amount instead of a series? Use the{" "}
          <Link className="text-mint underline" href="/finance/present-value-calculator">
            present value calculator
          </Link>
          . Growing money forward? Use the{" "}
          <Link className="text-mint underline" href="/finance/future-value-calculator">
            future value calculator
          </Link>
          . Browse more calculators on the{" "}
          <Link className="text-mint underline" href="/finance">
            Finance
          </Link>{" "}
          hub, or open the{" "}
          <Link className="text-mint underline" href="/finance/roi-calculator">
            ROI calculator
          </Link>
          ,{" "}
          <Link className="text-mint underline" href="/finance/rule-of-72-calculator">
            rule of 72 calculator
          </Link>
          , and{" "}
          <Link className="text-mint underline" href="/finance/apr-calculator">
            APR calculator
          </Link>
          .
        </p>
      </section>
    </ToolPageShell>
  );
}
