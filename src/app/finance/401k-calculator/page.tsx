import type { Metadata } from "next";
import Link from "next/link";
import { FourOhOneKCalculator } from "@/components/tools/FourOhOneKCalculator";
import { ToolPageShell } from "@/components/ToolPageShell";
import { IRS_SOURCE_LABEL, IRS_SOURCE_URL } from "@/lib/401k";
import { type FaqItem } from "@/lib/faq-schema";
import { toolTitle } from "@/lib/seo";

const href = "/finance/401k-calculator";

const crumbs = [
  { name: "Home", href: "/" },
  { name: "Finance", href: "/finance" },
  { name: "401k Calculator", href },
];

const faqs: FaqItem[] = [
  {
    question: "How does this 401k calculator project my balance?",
    answer:
      "For each year from your current age to your retirement age, it adds your employee contribution and employer match to the balance at the start of the year, then multiplies by 1 plus your expected annual return. The ending balance carries into the next year.",
  },
  {
    question: "What is the 401(k) contribution limit for 2027?",
    answer:
      "The 2027 employee elective deferral limit for 401(k) plans is $25,500, up from $24,500 for 2026. Source: IRS news release IR-2026-136, Nov. 12, 2026, https://www.irs.gov/newsroom/401k-limit-increases-to-25500-for-2027-ira-limit-remains-7500",
  },
  {
    question: "How much can I contribute to a 401(k) in 2027 at age 50 or older?",
    answer:
      "For 2027, the catch-up limit that generally applies at age 50 and over is $8,500, up from $8,000 for 2026. With the $25,500 base limit, participants in most 401(k) plans who are 50 or older can generally contribute up to $34,000 in 2027. Source: IRS news release IR-2026-136, Nov. 12, 2026, https://www.irs.gov/newsroom/401k-limit-increases-to-25500-for-2027-ira-limit-remains-7500",
  },
  {
    question: "What is the 2027 401(k) catch-up limit for ages 60 to 63?",
    answer:
      "For 2027, employees aged 60, 61, 62, and 63 have a higher catch-up limit of $11,750 instead of $8,500. This calculator adds that to the $25,500 base limit for a cap of $37,250 in those years, and returns to $34,000 at age 64. Source: IRS news release IR-2026-136, Nov. 12, 2026, https://www.irs.gov/newsroom/401k-limit-increases-to-25500-for-2027-ira-limit-remains-7500",
  },
  {
    question: "How is the employer match calculated?",
    answer:
      "Match = the lesser of your contribution or the capped share of your salary, times the match rate. On a $60,000 salary with a 10% contribution and a 50% match up to 6% of salary, you put in $6,000, $3,600 is eligible, and the match is $1,800.",
  },
  {
    question: "Does the 401(k) deferral limit include my employer match?",
    answer:
      "In this calculator, the cap applies only to your employee contributions. The employer match is added on top. Other IRS limits and plan-specific rules are not modeled, so check with your plan administrator if you contribute near the maximum.",
  },
  {
    question: "When are contributions added and how often do they compound?",
    answer:
      "Contributions are added once a year, in full, at the start of each year, and the balance compounds once a year. Because most plans deposit money with each paycheck, this assumption produces a somewhat higher projection than spreading the same amount across the year.",
  },
  {
    question: "What happens if I enter a contribution above the IRS limit?",
    answer:
      "The calculator reduces your employee contribution to the 2027 limit for your age in that year and marks the row as Capped. The 2027 amounts stay flat for every future year, since later limits are not known.",
  },
  {
    question: "How do salary raises affect my 401(k) projection?",
    answer:
      "A raise applies starting in year 2. A percent-based contribution and the salary-based match cap grow with it. A flat dollar contribution stays the same each year.",
  },
  {
    question: "Does the projected 401(k) balance account for taxes, fees, or inflation?",
    answer:
      "No. The projection is in future dollars before taxes, fees, and inflation, and it assumes the full match is yours to keep. It also uses one steady return every year, while real returns go up and down.",
  },
  {
    question: "Is this 401k calculator investment advice, and is my data saved?",
    answer:
      "No to both. The result is an educational estimate, and the sample inputs are not recommendations. The math runs in your browser and your numbers are not uploaded.",
  },
];

export const metadata: Metadata = {
  title: { absolute: toolTitle(href) },
  description:
    "Free 401k calculator. Project your balance from salary, contributions, employer match, and return, with a yearly breakdown and 2027 IRS limits.",
  alternates: { canonical: href },
};

export default function FourOhOneKCalculatorPage() {
  return (
    <ToolPageShell
      href={href}
      crumbs={crumbs}
      faqs={faqs}
      description={String(metadata.description)}
      heading={<>401k Calculator</>}
      chips={
        <ul className="mt-3 flex flex-wrap gap-2">
          <li className="chip inline-flex">Employer match</li>
          <li className="chip inline-flex">Year-by-year breakdown</li>
          <li className="chip inline-flex">2027 IRS limits</li>
        </ul>
      }
      tool={<FourOhOneKCalculator />}
      howtoHeading={<>How to use the 401k calculator</>}
      howtoSteps={
        <ol className="steps">
          <li>Enter your current age and the age you plan to retire.</li>
          <li>Add your current 401(k) balance and annual salary.</li>
          <li>Enter your contribution as a percent of salary or a dollar amount per year.</li>
          <li>Add your employer match rate and the share of salary it applies to, or use 0.</li>
          <li>Set an expected annual return and an optional annual raise.</li>
          <li>Read your projected balance and the year-by-year breakdown.</li>
        </ol>
      }
    >
      <p className="mt-4 max-w-3xl text-base leading-7 text-muted">
        Estimate what your 401(k) could be worth at retirement from your current
        balance, contributions, employer match, and expected return.
      </p>

      <section className="prose-tool mt-12 max-w-3xl space-y-4 text-[17px] leading-7 text-text/90">
        <h2 className="text-2xl font-semibold tracking-tight text-text">How the 401(k) projection works</h2>
        <p>
          Each year uses one formula: ending balance = (starting balance +
          employee contribution + employer match) x (1 + annual return).
          Contributions go in once a year at the start of the year, and growth
          compounds annually. The age in each row is your age during that year.
        </p>
        <p>
          Employer match = the lesser of your contribution or salary x match
          cap, multiplied by the match rate. For example, a 50% match up to 6%
          of a $60,000 salary pays at most $60,000 x 6% x 50% = $1,800 a year.
          Check your plan documents for your actual formula.
        </p>

        <h2 className="text-2xl font-semibold tracking-tight text-text">2027 IRS 401(k) contribution limits</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>2027 employee elective deferral limit: $25,500, up from $24,500 for 2026 (<a className="text-mint underline" href={IRS_SOURCE_URL} rel="noopener noreferrer">{IRS_SOURCE_LABEL}</a>).</li>
          <li>2027 catch-up at age 50 and over: $8,500, up from $8,000 for 2026, so most participants 50 or older can generally contribute up to $34,000 in 2027 (<a className="text-mint underline" href={IRS_SOURCE_URL} rel="noopener noreferrer">{IRS_SOURCE_LABEL}</a>).</li>
          <li>2027 higher catch-up at ages 60, 61, 62, and 63: $11,750 instead of $8,500 (<a className="text-mint underline" href={IRS_SOURCE_URL} rel="noopener noreferrer">{IRS_SOURCE_LABEL}</a>).</li>
        </ul>
        <p>
          The calculator caps employee contributions at these 2027 amounts and
          holds them flat for every year. The match is added on top of that cap.
          Other IRS limits, plan rules, vesting, taxes, fees, and inflation are
          not modeled. The returns in the examples are illustrations only.
          Results are educational estimates, not tax or investment advice.
        </p>
        <p>
          Saving through a school or nonprofit plan? Use the{" "}
          <Link className="text-mint underline" href="/finance/403b-calculator">403b calculator</Link>. You can also try the{" "}
          <Link className="text-mint underline" href="/finance/pay-raise-calculator">pay raise calculator</Link>, the{" "}
          <Link className="text-mint underline" href="/finance/net-worth-calculator">net worth calculator</Link>, the{" "}
          <Link className="text-mint underline" href="/finance/purchasing-power-calculator">purchasing power calculator</Link>, or the{" "}
          <Link className="text-mint underline" href="/finance/rule-of-72-calculator">rule of 72 calculator</Link>, or browse the{" "}
          <Link className="text-mint underline" href="/finance">Finance</Link> hub.
        </p>
      </section>
    </ToolPageShell>
  );
}
