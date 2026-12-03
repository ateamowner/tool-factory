import type { Metadata } from "next";
import Link from "next/link";
import { HeicToPngConverter } from "@/components/tools/HeicToPngConverter";
import { type FaqItem } from "@/lib/faq-schema";
import { ToolPageShell } from "@/components/ToolPageShell";
import { toolTitle } from "@/lib/seo";

const href = "/convert/heic-to-png";

const crumbs = [
  { name: "Home", href: "/" },
  { name: "Convert", href: "/convert" },
  { name: "HEIC to PNG Converter", href },
];

const faqs: FaqItem[] = [
  {
    question: "What is a HEIC to PNG converter?",
    answer:
      "A HEIC to PNG converter turns Apple HEIC or HEIF photos into PNG files so you can open them in browsers, docs, and design tools that do not read HEIC. This page does that conversion in your browser.",
  },
  {
    question: "Does this HEIC to PNG converter upload my photos?",
    answer:
      "No. Selected .heic and .heif files are decoded locally. Nothing is sent to a server or stored on our side, and there is no account.",
  },
  {
    question: "Why convert HEIC to PNG?",
    answer:
      "iPhones often save HEIC to save space. PNG is lossless and widely supported, so it is a reliable format for sharing, printing, or dropping a photo into a document that rejects HEIC.",
  },
  {
    question: "Can I convert more than one HEIC file at a time?",
    answer:
      "Yes. Choose multiple .heic or .heif files, convert them in the browser, then download each PNG or download all. Keep batches to 20 files so the tab stays responsive.",
  },
  {
    question: "What if the file is not HEIC or my browser cannot decode it?",
    answer:
      "The tool checks the file signature. If the file is not HEIC or HEIF, you get a clear error. If the format matches but this browser cannot decode it, you get a decode error instead of a broken download.",
  },
  {
    question: "What is the difference between HEIC and HEIF?",
    answer:
      "HEIF is the container format. HEIC is the common iPhone flavor that stores HEVC-compressed stills inside HEIF. This HEIC to PNG converter accepts both .heic and .heif.",
  },
];

export const metadata: Metadata = {
  title: { absolute: toolTitle(href) },
  description:
    "Free HEIC to PNG converter. Convert .heic and .heif photos to PNG in your browser. Batch convert and download locally. No upload, no signup.",
  alternates: { canonical: href },
};

export default function HeicToPngPage() {
  return (
    <ToolPageShell
      href={href}
      crumbs={crumbs}
      faqs={faqs}
      description={String(metadata.description)}
      heading={<>HEIC to PNG Converter</>}
      chips={
        <ul className="mt-3 flex flex-wrap gap-2">
        <li className="chip inline-flex">.heic / .heif</li>
        <li className="chip inline-flex">Batch download</li>
        </ul>
      }
      tool={<HeicToPngConverter />}
      howtoHeading={<>How to use the HEIC to PNG converter</>}
      howtoSteps={
        <>
        <ol className="steps">
          <li>Choose one or more .heic or .heif files from your device.</li>
          <li>Wait while this tab decodes each photo. Nothing is uploaded.</li>
          <li>Download a PNG for each success, or download all when you converted a batch.</li>
          <li>If a file is not HEIC or will not decode, read the error on that row and try another file.</li>
        </ol>
        </>
      }
    >
      <p className="mt-4 max-w-3xl text-base leading-7 text-muted">
        Convert HEIC photos to PNG in your browser. Files never leave the
        device — no upload, no account.
      </p>

      <section className="prose-tool mt-12 max-w-3xl space-y-4 text-[17px] leading-7 text-text/90">
        <p>
          A HEIC to PNG converter is for photos that will not open where you
          need them. iPhones often save HEIC. PNG is a lossless format almost
          every browser, editor, and printer accepts. This page is that
          converter: pick local files, decode them here, and download PNGs.
        </p>
        <p>
          Everything stays on your device. There is no upload, no queue, and no
          account. If a file is not HEIC or HEIF, or this browser cannot decode
          it, you get an error instead of a broken image. Batch convert up to
          20 files when you have a handful of shots to share.
        </p>
        <p>
          Need a printable document instead? Use the{" "}
          <Link className="text-mint underline" href="/convert/heic-to-pdf">
            HEIC to PDF converter
          </Link>
          . Need PNG as JPG? Use the{" "}
          <Link className="text-mint underline" href="/convert/png-to-jpg">
            PNG to JPG converter
          </Link>
          . Need a spreadsheet as a document? Use the{" "}
          <Link className="text-mint underline" href="/convert/excel-to-pdf">
            Excel to PDF converter
          </Link>
          . Browse more converters on the{" "}
          <Link className="text-mint underline" href="/convert">
            Convert
          </Link>{" "}
          hub. For campaign URLs, use the{" "}
          <Link className="text-mint underline" href="/seo/utm-builder">
            UTM builder
          </Link>
          . For crawl rules, open the{" "}
          <Link className="text-mint underline" href="/seo/robots-txt-builder">
            robots.txt builder
          </Link>
          . For cost basis, try the{" "}
          <Link className="text-mint underline" href="/finance/stock-average-calculator">
            stock average calculator
          </Link>
          . For gross pay, use the{" "}
          <Link className="text-mint underline" href="/finance/paycheck-calculator-hourly">
            paycheck calculator hourly
          </Link>
          . Need local identifiers? Use the{" "}
          <Link className="text-mint underline" href="/dev/uuid-generator">
            UUID generator
          </Link>
          .
        </p>
      </section>
    </ToolPageShell>
  );
}
