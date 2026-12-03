import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqSection } from "@/components/FaqSection";
import { JsonLd } from "@/components/JsonLd";
import { RelatedTools } from "@/components/RelatedTools";
import { PercentOffCalculator } from "@/components/tools/PercentOffCalculator";
import { breadcrumbJsonLd, faqPageJsonLd } from "@/lib/faq-schema";
import { formatPercent, formatUsd } from "@/lib/percent-off";
import {
  PERCENT_OFF_REVERSE_EXAMPLE,
  percentOffFaqs as faqs,
  percentOffReverseResult,
  percentOffSingleResults,
  percentOffStackedResults,
} from "@/lib/percent-off-content";
import { getSiteUrl } from "@/lib/site";

const href = "/finance/percent-off-calculator";

const crumbs = [
  { name: "Home", href: "/" },
  { name: "Finance", href: "/finance" },
  { name: "Percent Off Calculator", href },
];

export const metadata: Metadata = {
  title: "Percent Off Calculator — Discount Amount & Sale Price",
  description:
    "Free percent off calculator. Enter original price and percent off (or sale price or dollars off) to see the discount amount and final price. Runs in your browser.",
  alternates: { canonical: href },
};

export default function PercentOffCalculatorPage() {
  const siteUrl = getSiteUrl();
  const singles = percentOffSingleResults();
  const reverse = percentOffReverseResult();
  const stackedExamples = percentOffStackedResults();

  return (
    <main id="main" className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
      <JsonLd data={faqPageJsonLd(faqs)} />
      <JsonLd data={breadcrumbJsonLd(crumbs, siteUrl)} />
      <Breadcrumbs items={crumbs} />
      <h1 className="mt-6 text-4xl font-[650] tracking-tight sm:text-5xl">
        Percent Off Calculator
      </h1>
      <p className="mt-4 max-w-3xl text-base leading-7 text-muted">
        Turn an original price and a percent off into the discount amount and
        sale price — or start from the sale price or dollars off to see the
        matching percent. Everything runs in the browser.
      </p>
      <ul className="mt-5 flex flex-wrap gap-2">
        <li className="chip inline-flex">Discount + sale price</li>
        <li className="chip inline-flex">Price, %, or $ off</li>
        <li className="chip inline-flex">Stays on your device</li>
      </ul>

      <div className="mt-8">
        <PercentOffCalculator />
      </div>

      <section className="prose-tool mt-12 max-w-3xl space-y-4 text-[17px] leading-7 text-text/90">
        <p>
          A percent off calculator answers a shopping or pricing question: if
          this item is listed at a known price, what do you pay after a percent
          discount, and how many dollars come off? Enter original price plus
          percent off, or original plus sale price. A third mode starts from
          dollars off and returns the matching percent and sale price, and a
          fourth stacks up to three percents one after another.
        </p>
        <p>
          The formula is percent off = ((original − sale price) / original) ×
          100. Discount dollars = original × (percent off / 100). Sale price =
          original − discount. Example: $80 and 25% off is $20 off and a $60
          sale price. People also search this as a percentage off calculator or
          percent discount calculator; there is no second URL for those aliases.
          For general percentages, such as X% of Y, what percent one number is
          of another, or percent increase and decrease, use the{" "}
          <Link className="text-mint underline" href="/math/percentage-calculator">
            percentage calculator
          </Link>
          .
        </p>
        <p>
          Results are educational estimates, not tax or pricing advice.
          Tax and shipping can differ, and back-to-back discounts need the
          Stacked % off mode. Everything runs in
          your browser. Totals never leave the device, and there is no account.
        </p>
        <p>
          Browse more calculators on the{" "}
          <Link className="text-mint underline" href="/finance">
            Finance
          </Link>{" "}
          hub, or open the{" "}
          <Link className="text-mint underline" href="/finance/markup-calculator">
            markup calculator
          </Link>
          ,{" "}
          <Link className="text-mint underline" href="/finance/break-even-sales-calculator">
            break even sales calculator
          </Link>
          ,{" "}
          <Link className="text-mint underline" href="/finance/straight-line-depreciation-calculator">
            straight line depreciation calculator
          </Link>
          , and{" "}
          <Link className="text-mint underline" href="/finance/monthly-budget-template">
            monthly budget template
          </Link>
          . For campaign URLs, use the{" "}
          <Link className="text-mint underline" href="/seo/utm-builder">
            UTM builder
          </Link>
          .
        </p>
      </section>

      <section className="mt-12 max-w-3xl" aria-labelledby="stacked-heading">
        <h2 id="stacked-heading" className="text-2xl font-semibold tracking-tight text-text">
          Stacked discounts: 20% then 10% is 28% off, not 30%
        </h2>
        <p className="mt-3 text-[15px] leading-7 text-muted">
          When a second discount applies to the already-reduced price, multiply the
          remaining fractions: total off = 1 − (1 − 0.20) × (1 − 0.10) = 28%. Choose
          Stacked % off in the calculator to see every step. These examples use the same
          calculation.
        </p>
        <div className="mt-4 space-y-6">
          {stackedExamples.map((example, index) => (
            <article key={example.id} className="rounded-2xl border border-line bg-card p-4 sm:p-5">
              <h3 className="text-lg font-semibold text-text">
                Stacked example {index + 1}: {example.title}
              </h3>
              <p className="mt-2 text-[15px] leading-7 text-muted">{example.story}</p>
              <div className="mt-3 overflow-x-auto rounded-xl border border-line">
                <table className="w-full min-w-[26rem] text-left text-sm">
                  <caption className="sr-only">Step-by-step stacked discount for {example.title}</caption>
                  <thead className="text-xs text-muted">
                    <tr>
                      <th scope="col" className="px-3 py-2 font-medium">Step</th>
                      <th scope="col" className="px-3 py-2 font-medium">Price before</th>
                      <th scope="col" className="px-3 py-2 font-medium">Percent off</th>
                      <th scope="col" className="px-3 py-2 font-medium">Dollars off</th>
                      <th scope="col" className="px-3 py-2 font-medium">Price after</th>
                    </tr>
                  </thead>
                  <tbody>
                    {example.result.steps.map((step) => (
                      <tr key={step.step} className="border-t border-line">
                        <td className="px-3 py-2 tabular-nums">{step.step}</td>
                        <td className="px-3 py-2 tabular-nums">{formatUsd(step.priceBefore)}</td>
                        <td className="px-3 py-2 tabular-nums">{formatPercent(step.percentOff)}</td>
                        <td className="px-3 py-2 tabular-nums">{formatUsd(step.discountAmount)}</td>
                        <td className="px-3 py-2 tabular-nums">{formatUsd(step.priceAfter)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-[15px] font-medium text-text">
                Final price {formatUsd(example.result.finalPrice ?? 0)}; total{" "}
                {formatUsd(example.result.totalDiscount ?? 0)} off ={" "}
                {formatPercent(example.result.effectivePercentOff ?? 0)} (the percents sum to{" "}
                {formatPercent(example.result.naiveSumPercent ?? 0)}).
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-12 max-w-3xl" aria-labelledby="examples-heading">
        <h2 id="examples-heading" className="text-2xl font-semibold tracking-tight text-text">
          Worked percent off examples
        </h2>
        <div className="mt-4 space-y-6">
          {singles.map((example) => (
            <article key={example.id} className="rounded-2xl border border-line bg-card p-4 sm:p-5">
              <h3 className="text-lg font-semibold text-text">{example.title}</h3>
              <p className="mt-2 text-[15px] leading-7 text-muted">{example.story}</p>
              <p className="mt-3 text-[15px] font-medium text-text">
                {formatUsd(example.result.originalPrice ?? 0)} × {formatPercent(example.result.percentOff ?? 0)} ={" "}
                {formatUsd(example.result.discountAmount ?? 0)} off, so the sale price is{" "}
                {formatUsd(example.result.finalPrice ?? 0)}.
              </p>
            </article>
          ))}
          <article className="rounded-2xl border border-line bg-card p-4 sm:p-5">
            <h3 className="text-lg font-semibold text-text">{PERCENT_OFF_REVERSE_EXAMPLE.title}</h3>
            <p className="mt-2 text-[15px] leading-7 text-muted">{PERCENT_OFF_REVERSE_EXAMPLE.story}</p>
            <p className="mt-3 text-[15px] font-medium text-text">
              ({formatUsd(reverse.originalPrice ?? 0)} − {formatUsd(reverse.finalPrice ?? 0)}) /{" "}
              {formatUsd(reverse.originalPrice ?? 0)} × 100 = {formatPercent(reverse.percentOff ?? 0)} off (
              {formatUsd(reverse.discountAmount ?? 0)}).
            </p>
          </article>
        </div>
      </section>

      <section className="mt-12 max-w-3xl" aria-labelledby="howto-heading">
        <h2 id="howto-heading" className="text-2xl font-semibold tracking-tight text-text">
          How to use the percent off calculator
        </h2>
        <ol className="mt-4 list-decimal space-y-2 pl-5 leading-7">
          <li>Choose a mode: original + % off, original + sale price, or original + $ off.</li>
          <li>Enter an original price greater than 0.</li>
          <li>Enter the matching second number for that mode (percent off, sale price, or dollars off).</li>
          <li>Read sale price, discount dollars, and percent off.</li>
          <li>Remember percent off is on the original price. For back-to-back discounts use Stacked % off; tax is not included.</li>
        </ol>
      </section>

      <FaqSection faqs={faqs} />
      <RelatedTools currentHref={href} />
    </main>
  );
}
