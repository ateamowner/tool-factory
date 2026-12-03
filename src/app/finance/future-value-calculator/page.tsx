import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqSection } from "@/components/FaqSection";
import { JsonLd } from "@/components/JsonLd";
import { RelatedTools } from "@/components/RelatedTools";
import { FutureValueCalculator } from "@/components/tools/FutureValueCalculator";
import { breadcrumbJsonLd, faqPageJsonLd } from "@/lib/faq-schema";
import { formatPercent, formatUsd } from "@/lib/future-value";
import { fvFaqs as faqs, fvWorkedExampleResults } from "@/lib/future-value-content";
import { getSiteUrl } from "@/lib/site";

const href = "/finance/future-value-calculator";

const crumbs = [
  { name: "Home", href: "/" },
  { name: "Finance", href: "/finance" },
  { name: "Future Value Calculator", href },
];

export const metadata: Metadata = {
  title: "Future Value Calculator — Compound Interest & Growth",
  description:
    "Free future value calculator. Enter an initial investment, optional periodic contribution, annual interest rate, compounding frequency, and years to see future value and interest earned. Runs in your browser.",
  alternates: { canonical: href },
};

export default function FutureValueCalculatorPage() {
  const siteUrl = getSiteUrl();
  const examples = fvWorkedExampleResults();

  return (
    <main id="main" className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
      <JsonLd data={faqPageJsonLd(faqs)} />
      <JsonLd data={breadcrumbJsonLd(crumbs, siteUrl)} />
      <Breadcrumbs items={crumbs} />
      <h1 className="mt-6 text-4xl font-[650] tracking-tight sm:text-5xl">
        Future Value Calculator
      </h1>
      <p className="mt-4 max-w-3xl text-base leading-7 text-muted">
        Estimate what an initial investment is worth later — plus optional
        periodic contributions — from an annual interest rate, compounding
        frequency, and number of years. Everything runs in the browser.
      </p>
      <ul className="mt-5 flex flex-wrap gap-2">
        <li className="chip inline-flex">PV + contributions</li>
        <li className="chip inline-flex">Compound interest</li>
        <li className="chip inline-flex">Stays on your device</li>
      </ul>

      <div className="mt-8">
        <FutureValueCalculator />
      </div>

      <section className="prose-tool mt-12 max-w-3xl space-y-4 text-[17px] leading-7 text-text/90">
        <p>
          A future value calculator answers a time-value-of-money question: if
          you invest a known amount today, and maybe add a regular contribution,
          what is that money worth after a stated number of years at a given
          annual rate? Enter present value, an optional deposit, how often you
          contribute, the rate, compounding, and years.
        </p>
        <p>
          The lump-sum formula is FV = PV × (1 + r/n)^(n × t). Optional
          end-of-period deposits add PMT × [((1 + i)^N − 1) / i]. Example:
          $10,000 at 5% compounded annually for one year is $10,500. The same
          5% compounded monthly is about $10,511.62. $10,000 plus $200 a month
          at 7% monthly for 10 years is about $54,700.
        </p>
        <p>
          Results are educational estimates, not financial advice. Posted rates,
          fees, and taxes can differ. Everything runs in your browser. Totals
          never leave the device, and there is no account.
        </p>
        <p>
          Browse more calculators on the{" "}
          <Link className="text-mint underline" href="/finance">
            Finance
          </Link>{" "}
          hub, or open the{" "}
          <Link className="text-mint underline" href="/finance/dividend-calculator">
            dividend calculator
          </Link>
          ,{" "}
          <Link className="text-mint underline" href="/finance/cd-rate-calculator">
            CD rate calculator
          </Link>
          ,{" "}
          <Link className="text-mint underline" href="/finance/403b-calculator">
            403b calculator
          </Link>
          ,{" "}
          <Link className="text-mint underline" href="/finance/discount-calculator">
            discount calculator
          </Link>
          ,{" "}
          <Link className="text-mint underline" href="/finance/stock-average-calculator">
            stock average calculator
          </Link>
          , and{" "}
          <Link className="text-mint underline" href="/finance/emergency-fund-calculator">
            emergency fund calculator
          </Link>
          . Working backward from a target? The{" "}
          <Link className="text-mint underline" href="/finance/present-value-calculator">
            present value calculator
          </Link>{" "}
          discounts a future amount to today. Quick doubling-time estimates live on the{" "}
          <Link className="text-mint underline" href="/finance/rule-of-72-calculator">
            rule of 72 calculator
          </Link>
          . For campaign URLs, use the{" "}
          <Link className="text-mint underline" href="/seo/utm-builder">
            UTM builder
          </Link>
          .
        </p>
      </section>

      <section className="mt-12 max-w-3xl" aria-labelledby="examples-heading">
        <h2 id="examples-heading" className="text-2xl font-semibold tracking-tight text-text">
          Worked future value examples
        </h2>
        <p className="mt-3 text-[15px] leading-7 text-muted">
          Every figure below is produced by the same calculation as the tool above.
        </p>
        <div className="mt-4 space-y-6">
          {examples.map((example, index) => (
            <article key={example.id} className="rounded-2xl border border-line bg-card p-4 sm:p-5">
              <h3 className="text-lg font-semibold text-text">
                Example {index + 1}: {example.title}
              </h3>
              <p className="mt-2 text-[15px] leading-7 text-muted">{example.story}</p>
              <dl className="mt-3 grid gap-2 text-sm sm:grid-cols-3">
                <div>
                  <dt className="text-xs text-muted">Future value</dt>
                  <dd className="tabular-nums">{formatUsd(example.result.futureValue ?? 0)}</dd>
                </div>
                <div>
                  <dt className="text-xs text-muted">Total put in</dt>
                  <dd className="tabular-nums">{formatUsd(example.result.totalContributions ?? 0)}</dd>
                </div>
                <div>
                  <dt className="text-xs text-muted">Interest earned</dt>
                  <dd className="tabular-nums">{formatUsd(example.result.interestEarned ?? 0)}</dd>
                </div>
              </dl>
              <p className="mt-3 text-sm leading-6 text-muted">{example.summary}</p>
              {example.showTable ? (
                <div className="mt-4 overflow-x-auto rounded-xl border border-line">
                  <table className="w-full min-w-[32rem] text-left text-sm">
                    <caption className="sr-only">Year-by-year compounding for {example.title}</caption>
                    <thead className="text-xs text-muted">
                      <tr>
                        <th scope="col" className="px-3 py-2 font-medium">Year</th>
                        <th scope="col" className="px-3 py-2 font-medium">Starting balance</th>
                        <th scope="col" className="px-3 py-2 font-medium">Deposits</th>
                        <th scope="col" className="px-3 py-2 font-medium">Interest</th>
                        <th scope="col" className="px-3 py-2 font-medium">Ending balance</th>
                      </tr>
                    </thead>
                    <tbody>
                      {example.result.schedule.map((row) => (
                        <tr key={row.year} className="border-t border-line">
                          <td className="px-3 py-2 tabular-nums">{row.year}</td>
                          <td className="px-3 py-2 tabular-nums">{formatUsd(row.beginningBalance)}</td>
                          <td className="px-3 py-2 tabular-nums">{formatUsd(row.contributions)}</td>
                          <td className="px-3 py-2 tabular-nums">{formatUsd(row.interest)}</td>
                          <td className="px-3 py-2 tabular-nums">{formatUsd(row.endingBalance)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : null}
              <p className="mt-3 text-xs text-muted">
                Rate {formatPercent(example.input.ratePercent)}, {example.input.compounding} compounding,{" "}
                {example.input.years} years.
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-12 max-w-3xl" aria-labelledby="howto-heading">
        <h2 id="howto-heading" className="text-2xl font-semibold tracking-tight text-text">
          How to use the future value calculator
        </h2>
        <ol className="mt-4 list-decimal space-y-2 pl-5 leading-7">
          <li>Enter the initial investment (present value). Use 0 if you will only contribute over time.</li>
          <li>Optionally enter a periodic contribution and how often you add it (monthly is common).</li>
          <li>Choose end-of-period deposits (ordinary annuity) or start-of-period (annuity due).</li>
          <li>Enter the annual interest rate % and compounding frequency (annual, monthly, or daily).</li>
          <li>Enter the number of years, then read future value, total contributions, interest, and the schedule.</li>
        </ol>
      </section>

      <FaqSection faqs={faqs} />
      <RelatedTools currentHref={href} />
    </main>
  );
}
