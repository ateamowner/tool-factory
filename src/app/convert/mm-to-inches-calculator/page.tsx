import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqSection } from "@/components/FaqSection";
import { JsonLd } from "@/components/JsonLd";
import { RelatedTools } from "@/components/RelatedTools";
import { MmToInchesCalculator } from "@/components/tools/MmToInchesCalculator";
import { breadcrumbJsonLd, faqPageJsonLd } from "@/lib/faq-schema";
import { formatLength, MM_PER_INCH } from "@/lib/mm-to-inches";
import {
  formatInches4,
  mmChartRows,
  mmFaqs as faqs,
  mmWorkedExampleResults,
} from "@/lib/mm-to-inches-content";
import { getSiteUrl } from "@/lib/site";

const href = "/convert/mm-to-inches-calculator";

const crumbs = [
  { name: "Home", href: "/" },
  { name: "Convert", href: "/convert" },
  { name: "Mm to Inches Calculator", href },
];

export const metadata: Metadata = {
  title: "Mm to Inches Calculator — Millimeters to Inches",
  description:
    "Free mm to inches calculator. Convert millimeters to inches (and inches back to mm) with the exact 1 inch = 25.4 mm formula. Shows decimal and fractional inches. Runs in your browser.",
  alternates: { canonical: href },
};

export default function MmToInchesCalculatorPage() {
  const siteUrl = getSiteUrl();
  const chartRows = mmChartRows();
  const examples = mmWorkedExampleResults();

  return (
    <main id="main" className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
      <JsonLd data={faqPageJsonLd(faqs)} />
      <JsonLd data={breadcrumbJsonLd(crumbs, siteUrl)} />
      <Breadcrumbs items={crumbs} />
      <h1 className="mt-6 text-4xl font-[650] tracking-tight sm:text-5xl">
        Mm to Inches Calculator
      </h1>
      <p className="mt-4 max-w-3xl text-base leading-7 text-muted">
        Convert millimeters to inches — and inches back to millimeters — with
        the exact 1 inch = 25.4 mm formula. See decimal inches plus a nearest
        1/64 inch fraction. Everything runs in the browser.
      </p>
      <ul className="mt-5 flex flex-wrap gap-2">
        <li className="chip inline-flex">1 in = 25.4 mm</li>
        <li className="chip inline-flex">mm ↔ inches</li>
        <li className="chip inline-flex">Stays on your device</li>
      </ul>

      <div className="mt-8">
        <MmToInchesCalculator />
      </div>

      <section className="prose-tool mt-12 max-w-3xl space-y-4 text-[17px] leading-7 text-text/90">
        <p>
          An mm to inches calculator answers a length question: if a part,
          drawing, or product is listed in millimeters, what is that size in
          inches? Enter millimeters to see decimal inches, or switch directions
          and enter inches to see millimeters. The same international inch is
          used both ways.
        </p>
        <p>
          The formula is inches = millimeters ÷ 25.4 and millimeters = inches ×
          25.4. Example: 25.4 mm is exactly 1 in. 12.7 mm is 0.5 in (1/2 in).
          10 mm is about 0.393701 in, shown as 25/64 in when rounded to the
          nearest sixty-fourth. Use the decimal result when a 1/64 step is not
          tight enough.
        </p>
        <p>
          Results are educational conversions, not a calibrated measurement or
          an engineering spec. Tape marks, shop drawings, and tolerances can
          differ. Everything runs in your browser. Totals never leave the
          device, and there is no account.
        </p>
        <p>
          Working with wire gauges? See how wire size affects losses in the{" "}
          <Link className="text-mint underline" href="/home/voltage-drop-calculator">
            voltage drop calculator
          </Link>
          .
        </p>
        <p>
          Browse more converters on the{" "}
          <Link className="text-mint underline" href="/convert">
            Convert
          </Link>{" "}
          hub, or open the{" "}
          <Link className="text-mint underline" href="/convert/png-to-jpg">
            PNG to JPG converter
          </Link>
          ,{" "}
          <Link className="text-mint underline" href="/convert/excel-to-pdf">
            Excel to PDF converter
          </Link>
          ,{" "}
          <Link className="text-mint underline" href="/convert/heic-to-png">
            HEIC to PNG converter
          </Link>
          , and{" "}
          <Link className="text-mint underline" href="/convert/heic-to-pdf">
            HEIC to PDF converter
          </Link>
          . For envelope square feet, use the{" "}
          <Link className="text-mint underline" href="/home/house-sq-ft-estimator">
            house sq-ft estimator
          </Link>
          . For campaign URLs, use the{" "}
          <Link className="text-mint underline" href="/seo/utm-builder">
            UTM builder
          </Link>
          .
        </p>
      </section>

      <section className="mt-12 max-w-3xl" aria-labelledby="chart-heading">
        <h2 id="chart-heading" className="text-2xl font-semibold tracking-tight text-text">
          Common mm to inches values, 0.1 mm to 25 mm
        </h2>
        <p className="mt-3 text-[15px] leading-7 text-muted">
          Decimal inches are millimeters ÷ 25.4, shown to 4 places. Fractions are
          rounded to the nearest 1/32 in and to the nearest 1/64 in (the precision
          the calculator above uses). Where a value is smaller than half a fraction
          step, the cell says so instead of showing zero.
        </p>
        <div className="mt-4 overflow-x-auto rounded-2xl border border-line">
          <table className="w-full min-w-[30rem] text-left text-sm">
            <caption className="sr-only">Millimeters to decimal and fractional inches</caption>
            <thead className="bg-card text-xs text-muted">
              <tr>
                <th scope="col" className="px-4 py-3 font-medium">Millimeters</th>
                <th scope="col" className="px-4 py-3 font-medium">Decimal inches</th>
                <th scope="col" className="px-4 py-3 font-medium">Nearest 1/32 in</th>
                <th scope="col" className="px-4 py-3 font-medium">Nearest 1/64 in</th>
              </tr>
            </thead>
            <tbody>
              {chartRows.map((row) => (
                <tr key={row.millimeters} className="border-t border-line">
                  <td className="px-4 py-2 tabular-nums">
                    {row.millimeters.toLocaleString("en-US", { minimumFractionDigits: row.millimeters < 1 || row.millimeters % 1 !== 0 ? 2 : 0 })} mm
                  </td>
                  <td className="px-4 py-2 tabular-nums">{formatInches4(row.inches)} in</td>
                  <td className="px-4 py-2">{row.nearest32}</td>
                  <td className="px-4 py-2">{row.nearest64}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-12 max-w-3xl" aria-labelledby="examples-heading">
        <h2 id="examples-heading" className="text-2xl font-semibold tracking-tight text-text">
          Worked mm to inches examples
        </h2>
        <div className="mt-4 space-y-6">
          {examples.map((example) => {
            const isMm = example.input.mode === "mm_to_in";
            return (
              <article key={example.id} className="rounded-2xl border border-line bg-card p-4 sm:p-5">
                <h3 className="text-lg font-semibold text-text">{example.title}</h3>
                <p className="mt-2 text-[15px] leading-7 text-muted">{example.story}</p>
                <p className="mt-3 text-[15px] font-medium text-text">
                  {isMm
                    ? `${formatLength(example.result.millimeters ?? 0, "mm")} ÷ ${MM_PER_INCH} = ${formatLength(example.result.inches ?? 0, "in")}`
                    : `${formatLength(example.result.inches ?? 0, "in")} × ${MM_PER_INCH} = ${formatLength(example.result.millimeters ?? 0, "mm")}`}
                </p>
                {isMm ? (
                  <p className="mt-1 text-sm text-muted">
                    Nearest 1/32 in: {example.fraction32}. Nearest 1/64 in: {example.fraction64}.
                  </p>
                ) : null}
              </article>
            );
          })}
        </div>
      </section>

      <section className="mt-12 max-w-3xl space-y-4 text-[17px] leading-7 text-text/90" aria-labelledby="who-heading">
        <h2 id="who-heading" className="text-2xl font-semibold tracking-tight text-text">
          Who the mm to inches calculator is for
        </h2>
        <p>
          Use this page when a length is listed in millimeters and you need inches,
          or the other way around. Woodworkers and fabricators use it to read a
          metric drawing or a product spec. Students use it to check homework that
          converts SI lengths to inches. Shoppers use it to compare a millimeter
          measurement on a listing with a tape that reads in inches. The conversion
          runs in your browser, and the numbers stay on the device.
        </p>
      </section>

      <section className="mt-12 max-w-3xl space-y-4 text-[17px] leading-7 text-text/90" aria-labelledby="example-heading">
        <h2 id="example-heading" className="text-2xl font-semibold tracking-tight text-text">
          Worked example
        </h2>
        <p>
          The formula is inches = millimeters ÷ 25.4, because one international
          inch is defined as exactly 25.4 millimeters. A 19 mm board is
          19 ÷ 25.4 = 0.748031 in (rounded to six decimal places). The calculator
          also shows the nearest 1/64 inch fraction, which is 3/4 in. That fraction
          is 0.0019685 in larger than the exact decimal, so use the decimal result
          when a sixty-fourth step is not tight enough.
        </p>
        <p>
          A 610 mm shelf is 610 ÷ 25.4 = 24.015748 in, shown as 24 1/64 in. Exact
          inch values convert cleanly the other way too: 20 in × 25.4 = 508 mm, and
          0.5 in × 25.4 = 12.7 mm.
        </p>
      </section>

      <section className="mt-12 max-w-3xl space-y-4 text-[17px] leading-7 text-text/90" aria-labelledby="edge-heading">
        <h2 id="edge-heading" className="text-2xl font-semibold tracking-tight text-text">
          Edge cases
        </h2>
        <p>
          Millimeters and inches must be finite and 0 or more. Empty, infinite, or
          negative values are rejected. Commas in thousands (1,000) are accepted.
          Zero is a valid length and converts to zero. The page uses the
          international inch (exactly 25.4 mm). Older U.S. survey inches differed
          slightly and are not used here.
        </p>
        <p>
          The 1/64 inch fraction is a rounded nearest step, not a tighter
          tolerance. Results are an educational conversion from the numbers you
          enter, not a calibrated measurement or an engineering spec. Check the
          drawing or a qualified spec before you cut or order material. Nothing is
          uploaded.
        </p>
      </section>

      <section className="mt-12 max-w-3xl" aria-labelledby="howto-heading">
        <h2 id="howto-heading" className="text-2xl font-semibold tracking-tight text-text">
          How to use the mm to inches calculator
        </h2>
        <ol className="mt-4 list-decimal space-y-2 pl-5 leading-7">
          <li>Choose millimeters → inches (default) or inches → millimeters.</li>
          <li>Enter a length of 0 or more in the selected unit.</li>
          <li>Read the converted decimal value and the nearest 1/64 inch fraction.</li>
          <li>Remember 1 inch = 25.4 mm exactly — there is no extra rounding in the formula.</li>
          <li>Use the decimal inches when a sixty-fourth step is not precise enough.</li>
        </ol>
      </section>

      <FaqSection faqs={faqs} />
      <RelatedTools currentHref={href} />
    </main>
  );
}
