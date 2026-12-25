import type { Metadata } from "next";
import Link from "next/link";
import { ApyCalculator } from "@/components/tools/ApyCalculator";
import { type FaqItem } from "@/lib/faq-schema";
import { ToolPageShell } from "@/components/ToolPageShell";
import { toolTitle } from "@/lib/seo";

const href = "/finance/apy-calculator";

const crumbs = [
  { name: "Home", href: "/" },
  { name: "Finance", href: "/finance" },
  { name: "APY Calculator", href },
];

const faqs: FaqItem[] = [
  {
    question: "What is APY?",
    answer:
      "APY is the annual percentage yield: the effective yearly return after compounding. It is higher than the nominal annual rate, often called the APR on a savings quote, whenever interest is added more than once a year. With annual compounding, APY and the APR are the same.",
  },
  {
    question: "What is the APY formula?",
    answer:
      "APY = (1 + r/n)^n - 1, where r is the APR written as a decimal and n is the number of compounding periods in a year. Monthly compounding uses n = 12, quarterly uses n = 4, semiannual uses n = 2, annual uses n = 1, and daily uses n = 365. Continuous compounding uses APY = e^r - 1.",
  },
  {
    question: "How do I convert APR to APY by hand?",
    answer:
      "Divide the APR by the number of compounding periods, add 1, raise that to the number of periods, then subtract 1. Example: 5% APR compounded monthly. r/n = 0.05 / 12 = 0.0041666667. Then 1.0041666667^12 = 1.05116190, so APY = 5.116%.",
  },
  {
    question: "Why is APY higher than APR?",
    answer:
      "Each time interest is credited, later interest is earned on the interest already added. A 5% APR compounded monthly credits about 0.416667% each month, and those credits compound, so the year ends at 5.116% APY. The gap grows as compounding happens more often, and it is zero when interest compounds once a year.",
  },
  {
    question: "Does daily compounding use 365 or 360 days?",
    answer:
      "This calculator uses 365 compounding periods for daily compounding, the same convention as the CD rate calculator on this site. Some accounts use a 360-day year or compound on the actual calendar. If the agreement uses a different day count, the APY can differ slightly from this result.",
  },
  {
    question: "How is APY different from APR on a loan?",
    answer:
      "On a deposit, APY describes the yield after compounding a nominal rate. On a loan, APR is a borrowing cost that can include fees, and it is not the same calculation as converting a savings APR into APY. This page converts a nominal annual rate and a compounding frequency into APY. It does not add loan fees.",
  },
  {
    question: "Can I see interest earned from the APY?",
    answer:
      "Yes, if you enter an optional starting balance. Interest over one year is the balance times the APY. Example: $10,000 at 5.116190% APY earns $10,000 x 0.05116190 = $511.62, so the balance after one year is $10,511.62. Deposits, withdrawals, fees, and taxes are not included.",
  },
  {
    question: "What happens with annual compounding?",
    answer:
      "Annual compounding adds interest once at the end of the year, so APY equals the APR. A 5% APR compounded annually is 5% APY, and $10,000 earns $500 in one year. Compounding more often than once a year is what makes APY larger than the APR.",
  },
  {
    question: "Does this APY calculator upload my numbers?",
    answer:
      "No. The APR, compounding frequency, and optional starting balance are calculated in your browser. Nothing is sent to a server or stored on our side.",
  },
  {
    question: "Is this APY calculator financial advice?",
    answer:
      "No. Results are an educational estimate from the APR and compounding frequency you enter. Posted yields, fees, minimum balances, promotional rates, and taxes can differ. Check the account terms or a qualified advisor before making a financial decision.",
  },
];

export const metadata: Metadata = {
  title: { absolute: toolTitle(href) },
  description:
    "Free APY calculator. Enter an APR and compounding frequency to see annual percentage yield, the formula steps, and one-year interest.",
  alternates: { canonical: href },
};

export default function ApyCalculatorPage() {
  return (
    <ToolPageShell
      href={href}
      crumbs={crumbs}
      faqs={faqs}
      description={String(metadata.description)}
      heading={<>APY Calculator</>}
      chips={
        <ul className="mt-3 flex flex-wrap gap-2">
          <li className="chip inline-flex">APR to APY</li>
          <li className="chip inline-flex">Formula and steps</li>
        </ul>
      }
      tool={<ApyCalculator />}
      howtoHeading={<>How to use the APY calculator</>}
      howtoSteps={
        <ol className="steps">
          <li>Enter the APR, the nominal annual rate, as a percent.</li>
          <li>Choose how often interest compounds: annual, semiannual, quarterly, monthly, daily, or continuous.</li>
          <li>Optionally enter a starting balance to see interest earned over one year.</li>
          <li>Read the APY, the periodic rate, and the one-year growth factor.</li>
          <li>Check the formula steps, then compare the worked examples below.</li>
        </ol>
      }
    >
      <p className="mt-4 max-w-3xl text-base leading-7 text-muted">
        Convert an APR and a compounding frequency into APY. See the formula,
        the periodic rate, and optional one-year interest. Everything runs in
        the browser.
      </p>

      <section className="prose-tool mt-12 max-w-3xl space-y-4 text-[17px] leading-7 text-text/90">
        <p>
          An APY calculator answers a yield question: if a nominal annual rate
          compounds during the year, what effective annual yield does that
          produce? Enter the APR and the compounding frequency. An optional
          starting balance shows the interest that APY would earn in one year.
        </p>
        <p>
          The formula is APY = (1 + r/n)^n - 1. Example: 5% APR compounded
          monthly. The monthly rate is 0.05 / 12 = 0.0041666667. Then
          1.0041666667^12 = 1.05116190, so APY = 5.116%. On $10,000, one year
          of interest is $10,000 x 0.05116190 = $511.62, and the balance is
          $10,511.62.
        </p>
        <p>
          A second case, 6% APR compounded daily with 365 periods, has a daily
          rate of 0.06 / 365 = 0.0001643836. Then 1.0001643836^365 =
          1.06183131, so APY = 6.183%. On $5,000, interest is $5,000 x
          0.06183131 = $309.16, and the balance is $5,309.16.
        </p>
        <p>
          A third case, 4% APR compounded quarterly, has a quarterly rate of
          0.04 / 4 = 0.01. Then 1.01^4 = 1.04060401, so APY = 4.060%. On
          $2,000, interest is $2,000 x 0.04060401 = $81.21, and the balance is
          $2,081.21.
        </p>
        <p>
          Results are educational estimates, not financial advice. The APR and
          compounding frequency are the numbers you enter. Everything runs in
          your browser, and there is no account.
        </p>
        <p>
          Growing a balance forward over several years? Use the{" "}
          <Link className="text-mint underline" href="/finance/future-value-calculator">
            future value calculator
          </Link>
          . Discounting a future amount back to today? Use the{" "}
          <Link className="text-mint underline" href="/finance/present-value-calculator">
            present value calculator
          </Link>
          . Browse more calculators on the{" "}
          <Link className="text-mint underline" href="/finance">
            Finance
          </Link>{" "}
          hub, or open the{" "}
          <Link className="text-mint underline" href="/finance/cd-rate-calculator">
            CD rate calculator
          </Link>
          ,{" "}
          <Link className="text-mint underline" href="/finance/apr-calculator">
            APR calculator
          </Link>
          , and{" "}
          <Link className="text-mint underline" href="/finance/rule-of-72-calculator">
            rule of 72 calculator
          </Link>
          .
        </p>
      </section>
    </ToolPageShell>
  );
}
