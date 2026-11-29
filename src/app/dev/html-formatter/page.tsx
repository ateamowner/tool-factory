import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqSection } from "@/components/FaqSection";
import { JsonLd } from "@/components/JsonLd";
import { RelatedTools } from "@/components/RelatedTools";
import { HtmlFormatter } from "@/components/tools/HtmlFormatter";
import { breadcrumbJsonLd, faqPageJsonLd, type FaqItem } from "@/lib/faq-schema";
import { getSiteUrl } from "@/lib/site";

const href = "/dev/html-formatter";

const crumbs = [
  { name: "Home", href: "/" },
  { name: "Developer", href: "/dev" },
  { name: "HTML Formatter", href },
];

const faqs: FaqItem[] = [
  {
    "question": "What does an HTML formatter do?",
    "answer": "An HTML formatter re-indents markup so every nested element sits on its own line at the right depth. It turns a minified or messy page into code you can read, without changing the tags, attributes, or text."
  },
  {
    "question": "How do I format HTML online?",
    "answer": "Paste your HTML into the box, choose Beautify, pick 2 spaces, 4 spaces, or a tab, and press Format. The result appears below with a copy button and a download button."
  },
  {
    "question": "How do I minify HTML?",
    "answer": "Switch the output to Minify. The tool removes comments and the whitespace between tags and collapses runs of spaces in text, which shrinks the file. Scripts, styles, and pre blocks are kept as written."
  },
  {
    "question": "What is the difference between beautify and minify?",
    "answer": "Beautify adds line breaks and indentation so people can read the code. Minify strips that extra whitespace so the file is smaller to send. Both produce the same page in a browser."
  },
  {
    "question": "Does formatting change how my page looks?",
    "answer": "It should not. Tags, attributes, and text stay as you wrote them. Whitespace inside script, style, pre, and textarea blocks is left alone, and text outside them is collapsed to single spaces, which browsers already do when they render."
  },
  {
    "question": "Will it fix broken HTML?",
    "answer": "No. It is a formatter, not a validator. Unclosed or stray tags are tolerated and left as they are, so use a validator to find markup errors."
  },
  {
    "question": "Which indent should I use?",
    "answer": "Use whatever your project uses. Two spaces is common for web code, four spaces is common in many style guides, and tabs let each person set their own display width."
  },
  {
    "question": "Is my HTML sent anywhere?",
    "answer": "No. Formatting runs in your browser. Nothing you paste is uploaded or stored, so it is safe for internal templates and drafts."
  }
];

export const metadata: Metadata = {
  title: "HTML Formatter — Free Online XML Validator & Beautifier",
  description:
    "Free HTML formatter. Paste HTML to beautify it with 2 or 4 spaces or tabs, or minify it. Runs in your browser, nothing is uploaded.",
  alternates: { canonical: href },
};

export default function HtmlFormatterPage() {
  const siteUrl = getSiteUrl();

  return (
    <main id="main" className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
      <JsonLd data={faqPageJsonLd(faqs)} />
      <JsonLd data={breadcrumbJsonLd(crumbs, siteUrl)} />
      <Breadcrumbs items={crumbs} />
      <h1 className="mt-6 text-4xl font-[650] tracking-tight sm:text-5xl">
        HTML Formatter
      </h1>
      <p className="mt-4 max-w-3xl text-base leading-7 text-muted">
        Paste HTML to beautify or minify it in your browser. Pick 2 spaces, 4
        spaces, or a tab for the indent. Nothing is uploaded.
      </p>
      <ul className="mt-5 flex flex-wrap gap-2">
        <li className="chip inline-flex">Beautify</li>
        <li className="chip inline-flex">Minify</li>
        <li className="chip inline-flex">Indent: 2, 4, or tab</li>
      </ul>

      <div className="mt-8">
        <HtmlFormatter />
      </div>

      <section className="mt-12 max-w-3xl space-y-4 text-[17px] leading-7 text-text/90">
        <p>
          An HTML formatter turns a minified or messy page into readable,
          indented markup. Every nested element gets its own line and level, so
          you can scan the structure, spot a missing closing tag, and copy a
          clean version back into your editor.
        </p>
        <p>
          Beautify adds the indentation. Minify does the opposite: it drops
          comments and the whitespace between tags to make the file smaller.
          Script, style, pre, and textarea content is left exactly as written,
          and the output shows its element count, attribute count, nesting
          depth, and size in bytes.
        </p>
        <p>
          Everything stays in this tab, with no upload and no account. Working
          with data instead? Use the{" "}
          <Link className="text-mint underline" href="/dev/json-formatter">
            JSON formatter
          </Link>{" "}
          or the{" "}
          <Link className="text-mint underline" href="/dev/xml-formatter">
            XML formatter
          </Link>
          . Tidy a query with the{" "}
          <Link className="text-mint underline" href="/dev/sql-formatter">
            SQL formatter
          </Link>
          , or check structured data with the{" "}
          <Link className="text-mint underline" href="/seo/schema-markup-validator">
            schema markup validator
          </Link>
          . More utilities live on the{" "}
          <Link className="text-mint underline" href="/dev">
            Developer
          </Link>{" "}
          hub.
        </p>
      </section>

      <section className="mt-12 max-w-3xl" aria-labelledby="howto-heading">
        <h2 id="howto-heading" className="text-2xl font-semibold tracking-tight text-text">
          How to use the XML formatter
        </h2>
        <ol className="mt-4 list-decimal space-y-2 pl-5 leading-7">
          <li>Paste HTML into the box, or load the sample.</li>
          <li>Choose Beautify or Minify.</li>
          <li>Pick 2 spaces, 4 spaces, or a tab for the indent.</li>
          <li>Copy the result or download it as a .html file.</li>
          <li>Clear the box when you are done. Nothing is stored.</li>
        </ol>
      </section>

      <FaqSection faqs={faqs} />
      <RelatedTools currentHref={href} />
    </main>
  );
}
