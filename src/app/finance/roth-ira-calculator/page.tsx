import type { Metadata } from "next";
import Link from "next/link";
import { RothIraCalculator } from "@/components/tools/RothIraCalculator";
import { ToolPageShell } from "@/components/ToolPageShell";
import { IRS_SOURCE_LABEL, IRS_SOURCE_URL } from "@/lib/roth-ira";
import { type FaqItem } from "@/lib/faq-schema";
import { toolTitle } from "@/lib/seo";

const href = "/finance/roth-ira-calculator";

const crumbs = [
  { name: "Home", href: "/" },
  { name: "Finance", href: "/finance" },
  { name: "Roth IRA Calculator", href },
];

const faqs: FaqItem[] = [
  {
    question: "How does this Roth IRA calculator project my balance?",
    answer:
      "For each year from your current age to your retirement age, it adds your annual contribution to the balance at the start of the year, then multiplies by 1 plus your expected annual return. The ending balance carries into the next year.",
  },
  {
    question: "What is the IRA contribution limit for 2027?",
    answer:
      "The limit on annual contributions to an IRA remains $7,500 for 2027. Source: IRS news release IR-2026-136, Nov. 12, 2026, https://www.irs.gov/newsroom/401k-limit-increases-to-25500-for-2027-ira-limit-remains-7500",
  },
  {
    question: "How much can I contribute to a Roth IRA in 2027 at age 50 or older?",
    answer:
      "The 2027 IRA catch-up contribution limit for individuals aged 50 and over remains $1,100. Added to the $7,500 base limit, that is $8,600 for 2027. Source: IRS news release IR-2026-136, Nov. 12, 2026, https://www.irs.gov/newsroom/401k-limit-increases-to-25500-for-2027-ira-limit-remains-7500",
  },
  {
    question: "What are the 2027 Roth IRA income phase-out ranges?",
    answer:
      "For 2027, the Roth IRA income phase-out range is $158,000 to $173,000 for singles and heads of household, and $250,000 to $260,000 for married couples filing jointly. For a married individual filing a separate return, the range remains $0 to $10,000. Source: IRS news release IR-2026-136, Nov. 12, 2026, https://www.irs.gov/newsroom/401k-limit-increases-to-25500-for-2027-ira-limit-remains-7500",
  },
  {
    question: "Does this calculator reduce a contribution that is above the IRS limit?",
    answer:
      "No. It projects the annual contribution you enter. If that amount is above the 2027 IRA limit for your age in a given year, the row is marked Above 2027 limit. The 2027 amounts are used as a reference for every year, because later limits are not known.",
  },
  {
    question: "Are Roth IRA withdrawals tax-free?",
    answer:
      "Tax-free withdrawals depend on IRS qualification rules. This calculator projects a balance only. It does not decide whether a later withdrawal is a qualified distribution, and it is not tax advice.",
  },
  {
    question: "When is the contribution added, and how often does the balance compound?",
    answer:
      "The annual contribution is added once, at the start of each year, and the balance compounds once a year. If you spread the same contribution across the year, the result can be somewhat lower than this timing.",
  },
  {
    question: "Does the projected Roth IRA balance account for fees or inflation?",
    answer:
      "No. The projection is in future dollars before fees and inflation, and it uses one steady return every year. Real returns go up and down. Income limits can also reduce how much you are allowed to contribute.",
  },
  {
    question: "Is this Roth IRA calculator investment advice, and is my data saved?",
    answer:
      "No to both. The result is an educational estimate, and the sample inputs are not recommendations. The math runs in your browser and your numbers are not uploaded.",
  },
];

export const metadata: Metadata = {
  title: { absolute: toolTitle(href) },
  description:
    "Free Roth IRA calculator. Project your balance from current savings, yearly contributions, age, and return, with a year-by-year breakdown.",
  alternates: { canonical: href },
};

export default function RothIraCalculatorPage() {
  return (
    <ToolPageShell
      href={href}
      crumbs={crumbs}
      faqs={faqs}
      description={String(metadata.description)}
      heading={<>Roth IRA Calculator</>}
      chips={
        <ul className="mt-3 flex flex-wrap gap-2">
          <li className="chip inline-flex">Year-by-year breakdown</li>
          <li className="chip inline-flex">2027 IRS limits</li>
          <li className="chip inline-flex">Contribution and growth</li>
        </ul>
      }
      tool={<RothIraCalculator />}
      howtoHeading={<>How to use the Roth IRA calculator</>}
      howtoSteps={
        <ol className="steps">
          <li>Enter your current Roth IRA balance.</li>
          <li>Enter the amount you plan to contribute each year.</li>
          <li>Enter your current age and the age you plan to retire.</li>
          <li>Set an expected annual return.</li>
          <li>Read the projected balance, total contributions, growth, and the year-by-year breakdown.</li>
        </ol>
      }
    >
      <p className="mt-4 max-w-3xl text-base leading-7 text-muted">
        Estimate what your Roth IRA could be worth at retirement from your current
        balance, annual contribution, ages, and expected return.
      </p>

      <section className="prose-tool mt-12 max-w-3xl space-y-4 text-[17px] leading-7 text-text/90">
        <h2 className="text-2xl font-semibold tracking-tight text-text">How the Roth IRA projection works</h2>
        <p>
          Each year uses one formula: ending balance = (starting balance +
          annual contribution) x (1 + annual return). The contribution goes in
          once at the start of the year, and growth compounds annually. The age
          in each row is your age during that year. Total contributions are the
          yearly amount times the number of years. Growth is the projected
          balance minus the starting balance and those contributions.
        </p>

        <h2 className="text-2xl font-semibold tracking-tight text-text">2027 IRS IRA limits and Roth IRA income ranges</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>2027 IRA contribution limit: $7,500, unchanged from 2026. (<a className="text-mint underline" href={IRS_SOURCE_URL} rel="noopener noreferrer">{IRS_SOURCE_LABEL}</a>).</li>
          <li>2027 IRA catch-up at age 50 and over: $1,100, so the age 50+ total is $8,600 (<a className="text-mint underline" href={IRS_SOURCE_URL} rel="noopener noreferrer">{IRS_SOURCE_LABEL}</a>).</li>
          <li>2027 Roth IRA income phase-out: $158,000 to $173,000 for singles and heads of household, up from $153,000 to $168,000 for 2026 (<a className="text-mint underline" href={IRS_SOURCE_URL} rel="noopener noreferrer">{IRS_SOURCE_LABEL}</a>).</li>
          <li>2027 Roth IRA income phase-out for married couples filing jointly: $250,000 to $260,000, up from $242,000 to $252,000 for 2026 (<a className="text-mint underline" href={IRS_SOURCE_URL} rel="noopener noreferrer">{IRS_SOURCE_LABEL}</a>).</li>
          <li>2027 Roth IRA income phase-out for a married individual filing separately: $0 to $10,000, which is not adjusted for inflation (<a className="text-mint underline" href={IRS_SOURCE_URL} rel="noopener noreferrer">{IRS_SOURCE_LABEL}</a>).</li>
        </ul>
        <p>
          Tax-free withdrawals depend on IRS qualification rules. A projected
          balance is not a statement that every dollar can be withdrawn tax-free.
          The calculator does not model income phase-outs, fees, or inflation.
          The returns in the examples are illustrations only. Results are
          educational estimates, not tax or investment advice.
        </p>
        <p>
          Comparing a workplace plan? Use the{" "}
          <Link className="text-mint underline" href="/finance/403b-calculator">403b calculator</Link>. To project a lump sum plus growth another way, use the{" "}
          <Link className="text-mint underline" href="/finance/future-value-calculator">future value calculator</Link>, or browse the{" "}
          <Link className="text-mint underline" href="/finance">Finance</Link> hub.
        </p>
      </section>
    </ToolPageShell>
  );
}
