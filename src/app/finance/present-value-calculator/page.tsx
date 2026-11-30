import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqSection } from "@/components/FaqSection";
import { JsonLd } from "@/components/JsonLd";
import { RelatedTools } from "@/components/RelatedTools";
import { PresentValueCalculator } from "@/components/tools/PresentValueCalculator";
import { breadcrumbJsonLd, faqPageJsonLd, type FaqItem } from "@/lib/faq-schema";
import { getSiteUrl } from "@/lib/site";

const href = "/finance/present-value-calculator";

const crumbs = [
  { name: "Home", href: "/" },
  { name: "Finance", href: "/finance" },
  { name: "Present Value Calculator", href },
];

const faqs: FaqItem[] = [
  {
    question: "What is present value?",
    answer:
      "Present value is what a future amount of money is worth today, after discounting it at a rate that reflects the time value of money. A dollar received in the future is worth less than a dollar today because today's dollar could earn interest. This calculator discounts a future amount, plus optional periodic payments, back to today's dollars.",
  },
  {
    question: "What is the present value formula?",
    answer:
      "For a lump sum, PV = FV ÷ (1 + r/n)^(n × t), where FV is the future amount, r is the annual discount rate, n is compounding periods per year, and t is years. For level payments, PV = PMT × [1 − (1 + i)^−N] ÷ i, where i is the rate per payment period and N is the number of payments. Payments at the start of each period (annuity due) multiply that result by (1 + i).",
  },
  {
    question: "What discount rate should I use?",
    answer:
      "The discount rate is your assumption, not a fixed number. People often use an expected investment return, an interest rate on savings or debt, or a required rate of return for a project. A higher rate lowers present value and a lower rate raises it, so it is worth trying a few rates to see how sensitive the answer is.",
  },
  {
    question: "How does compounding frequency change present value?",
    answer:
      "The same nominal annual rate compounding more often produces a larger growth factor, so the present value of a given future amount is slightly lower. For example, $10,000 in 10 years at 5% is about $6,139.13 with annual compounding and about $6,071.61 with monthly compounding.",
  },
  {
    question: "How do periodic payments affect present value?",
    answer:
      "Each payment is discounted back over the time until it is received, and the calculator adds those values to the present value of the future amount. Level payments received monthly, quarterly, semiannually, or annually are valued as an annuity. Payments at the start of each period are worth slightly more than payments at the end because they arrive sooner.",
  },
  {
    question: "How is present value different from future value?",
    answer:
      "They are two directions of the same math. Future value grows money forward from today at a rate, and present value discounts money back from the future to today. Use the future value calculator to see what savings could grow to, and this page to see what a future sum or payment stream is worth now.",
  },
  {
    question: "Does this present value calculator upload my numbers?",
    answer:
      "No. The future amount, discount rate, years, compounding, and payments are calculated in your browser. Nothing is sent to a server or stored on our side.",
  },
  {
    question: "Is this present value calculator financial advice?",
    answer:
      "No. Results are an educational estimate based only on the numbers and the discount rate you enter. Real rates, taxes, fees, and risk can differ. Check the terms or a qualified advisor before making a financial decision.",
  },
];

export const metadata: Metadata = {
  title: "Present Value Calculator — Discount a Future Amount",
  description:
    "Free present value calculator. Enter a future amount, discount rate, years, compounding frequency, and an optional periodic payment to see present value, the formula, and each step. Runs in your browser.",
  alternates: { canonical: href },
};

export default function PresentValueCalculatorPage() {
  const siteUrl = getSiteUrl();

  return (
    <main id="main" className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
      <JsonLd data={faqPageJsonLd(faqs)} />
      <JsonLd data={breadcrumbJsonLd(crumbs, siteUrl)} />
      <Breadcrumbs items={crumbs} />
      <h1 className="mt-6 text-4xl font-[650] tracking-tight sm:text-5xl">
        Present Value Calculator
      </h1>
      <p className="mt-4 max-w-3xl text-base leading-7 text-muted">
        Find what a future amount — plus optional periodic payments — is worth today from a
        discount rate, compounding frequency, and number of years. See the formula and every
        step. Everything runs in the browser.
      </p>
      <ul className="mt-5 flex flex-wrap gap-2">
        <li className="chip inline-flex">Discount a future amount</li>
        <li className="chip inline-flex">Formula and steps</li>
        <li className="chip inline-flex">Stays on your device</li>
      </ul>

      <div className="mt-8">
        <PresentValueCalculator />
      </div>

      <section className="prose-tool mt-12 max-w-3xl space-y-4 text-[17px] leading-7 text-text/90">
        <p>
          A present value calculator answers a time-value-of-money question: if you will receive
          a known amount later, and maybe a regular payment along the way, what is that worth in
          today&apos;s dollars at a stated discount rate? Enter the future amount, rate, years,
          compounding, and any periodic payment.
        </p>
        <p>
          The lump-sum formula is PV = FV ÷ (1 + r/n)^(n × t). Optional end-of-period payments
          add PMT × [1 − (1 + i)^−N] ÷ i. Example: $10,000 in 10 years at 5% compounded annually
          is about $6,139.13 today. The same 5% compounded monthly is about $6,071.61.
        </p>
        <p>
          Results are educational estimates, not financial advice. The discount rate is your
          assumption. Everything runs in your browser, and there is no account.
        </p>
        <p>
          Going the other way? Use the{" "}
          <Link className="text-mint underline" href="/finance/future-value-calculator">
            future value calculator
          </Link>{" "}
          to grow money forward. Browse more calculators on the{" "}
          <Link className="text-mint underline" href="/finance">
            Finance
          </Link>{" "}
          hub, or open the{" "}
          <Link className="text-mint underline" href="/finance/rule-of-72-calculator">
            rule of 72 calculator
          </Link>
          ,{" "}
          <Link className="text-mint underline" href="/finance/cd-rate-calculator">
            CD rate calculator
          </Link>
          ,{" "}
          <Link className="text-mint underline" href="/finance/purchasing-power-calculator">
            purchasing power calculator
          </Link>
          ,{" "}
          <Link className="text-mint underline" href="/finance/roi-calculator">
            ROI calculator
          </Link>
          , and{" "}
          <Link className="text-mint underline" href="/finance/amortization-calculator">
            amortization calculator
          </Link>
          .
        </p>
      </section>

      <section className="mt-12 max-w-3xl" aria-labelledby="howto-heading">
        <h2 id="howto-heading" className="text-2xl font-semibold tracking-tight text-text">
          How to use the present value calculator
        </h2>
        <ol className="mt-4 list-decimal space-y-2 pl-5 leading-7">
          <li>Enter the future amount you expect to receive or need. Use 0 if you only have payments.</li>
          <li>Enter the annual discount rate % you want to apply.</li>
          <li>Enter the number of years and choose a compounding frequency.</li>
          <li>Optionally enter a periodic payment, how often it is paid, and whether it falls at the start or end of each period.</li>
          <li>Read the present value, the split between lump sum and payments, and the formula steps.</li>
        </ol>
      </section>

      <FaqSection faqs={faqs} />
      <RelatedTools currentHref={href} />
    </main>
  );
}
