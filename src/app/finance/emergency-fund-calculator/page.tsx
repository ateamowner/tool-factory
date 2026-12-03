import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqSection } from "@/components/FaqSection";
import { JsonLd } from "@/components/JsonLd";
import { RelatedTools } from "@/components/RelatedTools";
import { EmergencyFundCalculator } from "@/components/tools/EmergencyFundCalculator";
import { formatUsd } from "@/lib/future-value";
import {
  EMERGENCY_FUND_SOURCES,
  EMERGENCY_FUND_SOURCES_VERIFIED,
  emergencyFundFaqs as faqs,
  householdExampleResults,
} from "@/lib/emergency-fund-content";
import { EXPENSE_LINE_ITEMS } from "@/lib/emergency-fund";
import { breadcrumbJsonLd, faqPageJsonLd } from "@/lib/faq-schema";
import { getSiteUrl } from "@/lib/site";

const href = "/finance/emergency-fund-calculator";

const crumbs = [
  { name: "Home", href: "/" },
  { name: "Finance", href: "/finance" },
  { name: "Emergency Fund Calculator", href },
];

export const metadata: Metadata = {
  title: "Emergency Fund Calculator — Target Savings, Gap & Months to Fund",
  description:
    "Free emergency fund calculator for a 3–12 month cash cushion. Enter monthly essential expenses, current savings, and an optional contribution to see your target, gap, and months to fully fund. Runs in your browser.",
  alternates: { canonical: href },
};

export default function EmergencyFundCalculatorPage() {
  const siteUrl = getSiteUrl();
  const households = householdExampleResults();

  return (
    <main id="main" className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
      <JsonLd data={faqPageJsonLd(faqs)} />
      <JsonLd data={breadcrumbJsonLd(crumbs, siteUrl)} />
      <Breadcrumbs items={crumbs} />
      <h1 className="mt-6 text-4xl font-[650] tracking-tight sm:text-5xl">
        Emergency Fund Calculator
      </h1>
      <p className="mt-4 max-w-3xl text-base leading-7 text-muted">
        Size a 3–12 month cash cushion from monthly essential expenses, see the
        gap versus what you have saved, and estimate months to fully fund.
      </p>
      <ul className="mt-5 flex flex-wrap gap-2">
        <li className="chip inline-flex">3–12 month target</li>
        <li className="chip inline-flex">Gap vs savings</li>
        <li className="chip inline-flex">Stays on your device</li>
      </ul>

      <div className="mt-8">
        <EmergencyFundCalculator />
      </div>

      <section className="prose-tool mt-12 max-w-3xl space-y-4 text-[17px] leading-7 text-text/90">
        <p>
          An emergency fund calculator answers a practical question: how much
          cash should sit aside so a job loss, medical bill, or car repair does
          not become high-interest debt? Start with monthly essential expenses —
          housing, food, utilities, insurance, transport, and debt minimums —
          then multiply by the number of months you want covered.
        </p>
        <p>
          Six months is the default on this page. FINRA and the FDIC both
          describe three to six months of expenses as a common recommendation
          (sources below), and FINRA notes that people with variable income
          might need more. Enter current emergency savings to see the gap, and
          an optional monthly contribution to see how long full funding takes.
          The results also compare a 3-month fund with a 6-month fund side by
          side.
        </p>
        <p>
          Everything runs in your browser. Totals never leave the device, and
          there is no account. Browse more calculators on the{" "}
          <Link className="text-mint underline" href="/finance">
            Finance
          </Link>{" "}
          hub, or open the{" "}
          <Link className="text-mint underline" href="/finance/stock-average-calculator">
            stock average calculator
          </Link>
          ,{" "}
          <Link className="text-mint underline" href="/finance/paycheck-calculator-hourly">
            paycheck calculator hourly
          </Link>
          , or{" "}
          <Link className="text-mint underline" href="/finance/mortgage-recast-calculator">
            mortgage recast calculator
          </Link>
          . To see the full picture of what you own and owe, use the{" "}
          <Link className="text-mint underline" href="/finance/net-worth-calculator">
            net worth calculator
          </Link>
          . For campaign URLs, use the{" "}
          <Link className="text-mint underline" href="/seo/utm-builder">
            UTM builder
          </Link>
          .           Need a photo converted locally? Try the{" "}
          <Link className="text-mint underline" href="/convert/heic-to-png">
            HEIC to PNG converter
          </Link>
          . For a house-wash mix estimate, use the{" "}
          <Link className="text-mint underline" href="/home/soft-wash-mix-calculator">
            soft wash mix calculator
          </Link>
          .
        </p>
      </section>

      <section className="mt-12 max-w-3xl" aria-labelledby="households-heading">
        <h2 id="households-heading" className="text-2xl font-semibold tracking-tight text-text">
          Emergency fund examples by household size
        </h2>
        <p className="mt-3 text-[15px] leading-7 text-muted">
          The formula does not change with household size; your essential expenses
          do. The monthly amounts below are made-up inputs to show the math, not
          averages or benchmarks. Replace them with your own bills. Each target uses
          6 months, and every result comes from the calculator above.
        </p>
        <div className="mt-4 space-y-6">
          {households.map((example) => (
            <article key={example.id} className="rounded-2xl border border-line bg-card p-4 sm:p-5">
              <h3 className="text-lg font-semibold text-text">{example.title}</h3>
              <p className="mt-2 text-[15px] leading-7 text-muted">{example.story}</p>
              <ul className="mt-3 grid gap-1 text-sm sm:grid-cols-2">
                {EXPENSE_LINE_ITEMS.map((item) => (
                  <li key={item.id} className="flex justify-between gap-4 border-b border-line py-1">
                    <span className="text-muted">{item.label}</span>
                    <span className="tabular-nums">{formatUsd(example.lines[item.id] ?? 0)}</span>
                  </li>
                ))}
              </ul>
              <dl className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
                <div>
                  <dt className="text-xs text-muted">Monthly essentials</dt>
                  <dd className="tabular-nums">{formatUsd(example.monthlyExpenses)}</dd>
                </div>
                <div>
                  <dt className="text-xs text-muted">{example.targetMonths}-month target</dt>
                  <dd className="tabular-nums">{formatUsd(example.result.targetFund ?? 0)}</dd>
                </div>
                <div>
                  <dt className="text-xs text-muted">Gap after {formatUsd(example.currentSavings)} saved</dt>
                  <dd className="tabular-nums">{formatUsd(example.result.gap ?? 0)}</dd>
                </div>
                <div>
                  <dt className="text-xs text-muted">
                    Months to fund at {formatUsd(example.monthlyContribution)} a month
                  </dt>
                  <dd className="tabular-nums">{example.result.monthsToFund} months</dd>
                </div>
                <div>
                  <dt className="text-xs text-muted">3-month target (gap)</dt>
                  <dd className="tabular-nums">
                    {formatUsd(example.result.threeMonthTarget ?? 0)} ({formatUsd(example.result.threeMonthGap ?? 0)})
                  </dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-12 max-w-3xl" aria-labelledby="sources-heading">
        <h2 id="sources-heading" className="text-2xl font-semibold tracking-tight text-text">
          Sources for the 3 to 6 month rule of thumb
        </h2>
        <ul className="mt-4 list-disc space-y-3 pl-5 text-[15px] leading-7">
          {EMERGENCY_FUND_SOURCES.map((source) => (
            <li key={source.id}>
              <a className="text-mint underline" href={source.url} rel="noopener noreferrer">
                {source.publisher}: {source.title}
              </a>
              . “{source.quote}”
            </li>
          ))}
        </ul>
        <p className="mt-3 text-sm text-muted">
          Wording checked on {EMERGENCY_FUND_SOURCES_VERIFIED}. These are general
          recommendations, not advice for your situation.
        </p>
      </section>

      <section className="mt-12 max-w-3xl" aria-labelledby="howto-heading">
        <h2 id="howto-heading" className="text-2xl font-semibold tracking-tight text-text">
          How to use the emergency fund calculator
        </h2>
        <ol className="mt-4 list-decimal space-y-2 pl-5 leading-7">
          <li>Enter monthly essential expenses, or fill the optional line items.</li>
          <li>Choose a target of 3 to 12 months of expenses (default 6).</li>
          <li>Add current emergency savings if you already have a balance.</li>
          <li>Optionally enter a monthly contribution to see months to fully fund.</li>
          <li>Read the target, gap, and the 3-month vs 6-month comparison.</li>
        </ol>
      </section>

      <FaqSection faqs={faqs} />
      <RelatedTools currentHref={href} />
    </main>
  );
}
