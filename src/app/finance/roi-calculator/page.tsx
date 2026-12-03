import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqSection } from "@/components/FaqSection";
import { JsonLd } from "@/components/JsonLd";
import { RelatedTools } from "@/components/RelatedTools";
import { RoiCalculator } from "@/components/tools/RoiCalculator";
import { breadcrumbJsonLd, faqPageJsonLd } from "@/lib/faq-schema";
import { formatPercent, formatUsd } from "@/lib/roi";
import {
  formatScenarioRow,
  roiFaqs as faqs,
  roiScenarioRows,
  roiWorkedExampleResults,
} from "@/lib/roi-content";
import { getSiteUrl } from "@/lib/site";

const href = "/finance/roi-calculator";

const crumbs = [
  { name: "Home", href: "/" },
  { name: "Finance", href: "/finance" },
  { name: "ROI Calculator", href },
];

export const metadata: Metadata = {
  title: "ROI Calculator — Return on Investment % & Profit",
  description:
    "Free ROI calculator. Enter an initial investment and final value (or net profit) to see ROI percent and gain. Runs in your browser.",
  alternates: { canonical: href },
};

export default function RoiCalculatorPage() {
  const siteUrl = getSiteUrl();
  const scenarios = roiScenarioRows();
  const examples = roiWorkedExampleResults();

  return (
    <main id="main" className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
      <JsonLd data={faqPageJsonLd(faqs)} />
      <JsonLd data={breadcrumbJsonLd(crumbs, siteUrl)} />
      <Breadcrumbs items={crumbs} />
      <h1 className="mt-6 text-4xl font-[650] tracking-tight sm:text-5xl">
        ROI Calculator
      </h1>
      <p className="mt-4 max-w-3xl text-base leading-7 text-muted">
        Measure return on investment from an initial cost and a final value — or
        from cost plus net profit. See ROI %, gain or loss, and ending value.
        Everything runs in the browser.
      </p>
      <ul className="mt-5 flex flex-wrap gap-2">
        <li className="chip inline-flex">ROI %</li>
        <li className="chip inline-flex">Net profit</li>
        <li className="chip inline-flex">Stays on your device</li>
      </ul>

      <div className="mt-8">
        <RoiCalculator />
      </div>

      <section className="prose-tool mt-12 max-w-3xl space-y-4 text-[17px] leading-7 text-text/90">
        <p>
          An ROI calculator answers a simple investing question: relative to what
          you put in, how much did you make or lose? Enter the initial investment
          and either the final value of the asset or the net profit (gain). The
          page returns ROI percent, net profit, and final value.
        </p>
        <p>
          The formula is ROI % = ((final value − initial investment) / initial
          investment) × 100. Net profit = final − initial. Example: $1,000
          invested and $1,500 final value is $500 profit and a 50% ROI. The same
          $1,000 with a $0 final value is a total loss and −100% ROI.
        </p>
        <p>
          Results are educational estimates, not investment advice. Fees, taxes,
          and holding period can differ. Everything runs in your browser. Totals
          never leave the device, and there is no account.
        </p>
        <p>
          Browse more calculators on the{" "}
          <Link className="text-mint underline" href="/finance">
            Finance
          </Link>{" "}
          hub, check a rental with the{" "}
          <Link className="text-mint underline" href="/finance/cap-rate-calculator">
            cap rate calculator
          </Link>
          , or open the{" "}
          <Link className="text-mint underline" href="/finance/future-value-calculator">
            future value calculator
          </Link>
          ,{" "}
          <Link className="text-mint underline" href="/finance/markup-calculator">
            markup calculator
          </Link>
          ,{" "}
          <Link className="text-mint underline" href="/finance/stock-average-calculator">
            stock average calculator
          </Link>
          ,{" "}
          <Link className="text-mint underline" href="/finance/break-even-sales-calculator">
            break even sales calculator
          </Link>
          , and{" "}
          <Link className="text-mint underline" href="/finance/discount-calculator">
            discount calculator
          </Link>
          . For campaign URLs, use the{" "}
          <Link className="text-mint underline" href="/seo/utm-builder">
            UTM builder
          </Link>
          .
        </p>
      </section>

      <section className="mt-12 max-w-3xl" aria-labelledby="scenarios-heading">
        <h2 id="scenarios-heading" className="text-2xl font-semibold tracking-tight text-text">
          ROI scenario table: $1,000 invested
        </h2>
        <p className="mt-3 text-[15px] leading-7 text-muted">
          Each row holds the initial investment at $1,000 and changes only the final
          value. The figures come from the same formula the calculator uses.
        </p>
        <div className="mt-4 overflow-x-auto rounded-2xl border border-line">
          <table className="w-full min-w-[28rem] text-left text-sm">
            <caption className="sr-only">ROI for a $1,000 investment at different final values</caption>
            <thead className="bg-card text-xs text-muted">
              <tr>
                <th scope="col" className="px-4 py-3 font-medium">Final value</th>
                <th scope="col" className="px-4 py-3 font-medium">Net profit</th>
                <th scope="col" className="px-4 py-3 font-medium">ROI</th>
              </tr>
            </thead>
            <tbody>
              {scenarios.map((row) => {
                const f = formatScenarioRow(row);
                return (
                  <tr key={row.finalValue} className="border-t border-line">
                    <td className="px-4 py-2 tabular-nums">{f.final}</td>
                    <td className="px-4 py-2 tabular-nums">{f.profit}</td>
                    <td className="px-4 py-2 tabular-nums">{f.roi}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-12 max-w-3xl" aria-labelledby="examples-heading">
        <h2 id="examples-heading" className="text-2xl font-semibold tracking-tight text-text">
          Three worked ROI examples
        </h2>
        <div className="mt-4 space-y-6">
          {examples.map((example, index) => (
            <article key={example.id} className="rounded-2xl border border-line bg-card p-4 sm:p-5">
              <h3 className="text-lg font-semibold text-text">
                Example {index + 1}: {example.title}
              </h3>
              <p className="mt-2 text-[15px] leading-7 text-muted">{example.story}</p>
              <dl className="mt-3 grid gap-2 text-sm sm:grid-cols-3">
                <div>
                  <dt className="text-xs text-muted">Initial investment</dt>
                  <dd className="tabular-nums">{formatUsd(example.result.initialInvestment ?? 0)}</dd>
                </div>
                <div>
                  <dt className="text-xs text-muted">Net profit</dt>
                  <dd className="tabular-nums">{formatUsd(example.result.netProfit ?? 0)}</dd>
                </div>
                <div>
                  <dt className="text-xs text-muted">Final value</dt>
                  <dd className="tabular-nums">{formatUsd(example.result.finalValue ?? 0)}</dd>
                </div>
              </dl>
              <p className="mt-3 text-[15px] font-medium text-text">
                ROI = {formatUsd(example.result.netProfit ?? 0)} / {formatUsd(example.result.initialInvestment ?? 0)} × 100 ={" "}
                {formatPercent(example.result.roiPercent ?? 0)}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-12 max-w-3xl" aria-labelledby="howto-heading">
        <h2 id="howto-heading" className="text-2xl font-semibold tracking-tight text-text">
          How to use the ROI calculator
        </h2>
        <ol className="mt-4 list-decimal space-y-2 pl-5 leading-7">
          <li>Choose a mode: cost + final value, or cost + net profit.</li>
          <li>Enter an initial investment greater than 0.</li>
          <li>Enter the final value (0 or more) or the net profit (negative for a loss).</li>
          <li>Read ROI %, net profit, and final value in the results panel.</li>
          <li>Remember ROI is on cost — use the markup calculator if you need margin on price.</li>
        </ol>
      </section>

      <FaqSection faqs={faqs} />
      <RelatedTools currentHref={href} />
    </main>
  );
}
