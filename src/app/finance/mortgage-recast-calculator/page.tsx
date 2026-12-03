import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqSection } from "@/components/FaqSection";
import { JsonLd } from "@/components/JsonLd";
import { RelatedTools } from "@/components/RelatedTools";
import { MortgageRecastCalculator } from "@/components/tools/MortgageRecastCalculator";
import { breadcrumbJsonLd, faqPageJsonLd } from "@/lib/faq-schema";
import { formatPercent, formatUsd } from "@/lib/future-value";
import {
  RECAST_CLUSTER_LINKS,
  RECAST_COMPARISON_BASE,
  recastComparisonRows,
  recastFaqs as faqs,
  recastWorkedExampleResults,
} from "@/lib/mortgage-recast-content";
import { getSiteUrl } from "@/lib/site";

const href = "/finance/mortgage-recast-calculator";

const crumbs = [
  { name: "Home", href: "/" },
  { name: "Finance", href: "/finance" },
  { name: "Mortgage Recast Calculator", href },
];

export const metadata: Metadata = {
  title: "Mortgage Recast Calculator — New Payment & Interest Savings",
  description:
    "Free mortgage recast calculator for a lump-sum principal payment. See the new monthly payment, payment drop, and interest savings with the same remaining term — not a refinance. Runs in your browser.",
  alternates: { canonical: href },
};

export default function MortgageRecastCalculatorPage() {
  const siteUrl = getSiteUrl();
  const examples = recastWorkedExampleResults();
  const comparison = recastComparisonRows();

  return (
    <main id="main" className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
      <JsonLd data={faqPageJsonLd(faqs)} />
      <JsonLd data={breadcrumbJsonLd(crumbs, siteUrl)} />
      <Breadcrumbs items={crumbs} />
      <h1 className="mt-6 text-4xl font-[650] tracking-tight sm:text-5xl">
        Mortgage Recast Calculator
      </h1>
      <p className="mt-4 max-w-3xl text-base leading-7 text-muted">
        Apply a lump-sum principal payment, keep the remaining term, and see the
        new monthly payment, payment drop, and interest savings.
      </p>
      <ul className="mt-5 flex flex-wrap gap-2">
        <li className="chip inline-flex">Lump-sum recast</li>
        <li className="chip inline-flex">Same remaining term</li>
        <li className="chip inline-flex">Not a refinance</li>
      </ul>

      <div className="mt-8">
        <MortgageRecastCalculator />
      </div>

      <section className="prose-tool mt-12 max-w-3xl space-y-4 text-[17px] leading-7 text-text/90">
        <p>
          A mortgage recast calculator answers a practical question: if you put
          a lump sum toward principal, how much does the monthly payment fall
          when the lender re-amortizes the loan? Recast — sometimes searched as
          a recast mortgage calculator — keeps the same remaining term and the
          same rate. Only the balance and the payment change.
        </p>
        <p>
          That is different from sending extra principal without asking for a
          recast, which pays the loan off sooner while the payment stays put.
          It is also different from a refinance, which replaces the loan and
          can change the rate, term, and closing costs. This tool models the
          lump-sum recast only.
        </p>
        <p>
          Enter remaining balance, annual interest rate, remaining years and
          months, and the principal payment. The page shows the current payment,
          the new payment after recast, the drop, and interest you avoid versus
          continuing on the original schedule. Everything runs in your browser.
          Totals never leave the device, and there is no account.
        </p>
        <p>
          Browse more calculators on the{" "}
          <Link className="text-mint underline" href="/finance">
            Finance
          </Link>{" "}
          hub, or use the related loan pages below.
        </p>
      </section>

      <section className="mt-12 max-w-3xl" aria-labelledby="examples-heading">
        <h2 id="examples-heading" className="text-2xl font-semibold tracking-tight text-text">
          Worked mortgage recast examples
        </h2>
        <p className="mt-3 text-[15px] leading-7 text-muted">
          Figures come from the same calculation as the tool above. The new payment is
          the standard amortizing payment on the reduced balance, same rate, same
          remaining months. Cents may differ by one because each figure is rounded
          separately.
        </p>
        <div className="mt-4 space-y-6">
          {examples.map((example, index) => (
            <article key={example.id} className="rounded-2xl border border-line bg-card p-4 sm:p-5">
              <h3 className="text-lg font-semibold text-text">
                Example {index + 1}: {example.title}
              </h3>
              <p className="mt-2 text-[15px] leading-7 text-muted">{example.story}</p>
              <dl className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
                <div>
                  <dt className="text-xs text-muted">Remaining term</dt>
                  <dd className="tabular-nums">{example.result.remainingMonths} months</dd>
                </div>
                <div>
                  <dt className="text-xs text-muted">Balance after lump sum</dt>
                  <dd className="tabular-nums">{formatUsd(example.result.newBalance ?? 0)}</dd>
                </div>
                <div>
                  <dt className="text-xs text-muted">Payment before → after</dt>
                  <dd className="tabular-nums">
                    {formatUsd(example.result.currentMonthlyPayment ?? 0)} →{" "}
                    {formatUsd(example.result.newMonthlyPayment ?? 0)}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-muted">Payment drop</dt>
                  <dd className="tabular-nums">{formatUsd(example.result.paymentDrop ?? 0)}</dd>
                </div>
                <div>
                  <dt className="text-xs text-muted">Interest savings over the term</dt>
                  <dd className="tabular-nums">{formatUsd(example.result.interestSavings ?? 0)}</dd>
                </div>
              </dl>
            </article>
          ))}
        </div>

        <h3 className="mt-8 text-lg font-semibold text-text">
          Comparing lump sums on one loan
        </h3>
        <p className="mt-2 text-[15px] leading-7 text-muted">
          {formatUsd(RECAST_COMPARISON_BASE.remainingBalance)} balance at{" "}
          {formatPercent(RECAST_COMPARISON_BASE.annualRatePercent)} with{" "}
          {RECAST_COMPARISON_BASE.remainingYears} years left. The payment drop is the same
          share of the payment as the lump sum is of the balance.
        </p>
        <div className="mt-4 overflow-x-auto rounded-2xl border border-line">
          <table className="w-full min-w-[34rem] text-left text-sm">
            <caption className="sr-only">Recast results for different lump sums on one loan</caption>
            <thead className="bg-card text-xs text-muted">
              <tr>
                <th scope="col" className="px-4 py-3 font-medium">Lump sum</th>
                <th scope="col" className="px-4 py-3 font-medium">Share of balance</th>
                <th scope="col" className="px-4 py-3 font-medium">New payment</th>
                <th scope="col" className="px-4 py-3 font-medium">Payment drop</th>
                <th scope="col" className="px-4 py-3 font-medium">Interest savings</th>
              </tr>
            </thead>
            <tbody>
              {comparison.map((row) => (
                <tr key={row.lumpSum} className="border-t border-line">
                  <td className="px-4 py-2 tabular-nums">{formatUsd(row.lumpSum)}</td>
                  <td className="px-4 py-2 tabular-nums">{formatPercent(row.lumpPercentOfBalance)}</td>
                  <td className="px-4 py-2 tabular-nums">{formatUsd(row.newPayment)}</td>
                  <td className="px-4 py-2 tabular-nums">
                    {formatUsd(row.paymentDrop)} ({formatPercent(row.paymentDropPercent)})
                  </td>
                  <td className="px-4 py-2 tabular-nums">{formatUsd(row.interestSavings)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-12 max-w-3xl" aria-labelledby="cluster-heading">
        <h2 id="cluster-heading" className="text-2xl font-semibold tracking-tight text-text">
          Related loan and recast pages
        </h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 leading-7">
          {RECAST_CLUSTER_LINKS.map((link) => (
            <li key={link.href}>
              Use the{" "}
              <Link className="text-mint underline" href={link.href}>
                {link.label}
              </Link>{" "}
              {link.context}.
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12 max-w-3xl" aria-labelledby="howto-heading">
        <h2 id="howto-heading" className="text-2xl font-semibold tracking-tight text-text">
          How to use the mortgage recast calculator
        </h2>
        <ol className="mt-4 list-decimal space-y-2 pl-5 leading-7">
          <li>Enter the remaining loan balance (current principal, not the original amount).</li>
          <li>Enter the annual interest rate on the existing loan.</li>
          <li>Set the remaining term in years and extra months.</li>
          <li>Enter the lump-sum amount you would apply to principal.</li>
          <li>Read the new monthly payment, payment drop, and interest savings.</li>
        </ol>
      </section>

      <FaqSection faqs={faqs} />
      <RelatedTools currentHref={href} />
    </main>
  );
}
