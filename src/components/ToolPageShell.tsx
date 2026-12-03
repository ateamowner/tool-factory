import type { ReactNode } from "react";
import { AdPlaceholder } from "@/components/AdSlot";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import { FaqSection } from "@/components/FaqSection";
import { HowTo } from "@/components/HowTo";
import { JsonLd } from "@/components/JsonLd";
import { RelatedTools } from "@/components/RelatedTools";
import { ServiceQuoteLink } from "@/components/ServiceQuoteLink";
import { ToolBadge } from "@/components/ToolBadge";
import { WorkedExamples } from "@/components/WorkedExamples";
import { breadcrumbJsonLd, faqPageJsonLd, webApplicationJsonLd, type FaqItem } from "@/lib/faq-schema";
import { PUBLIC_SITE_ORIGIN, getSiteUrl } from "@/lib/site";
import { TOOLS, type Tool } from "@/lib/tools";

const PANEL_LABEL: Record<Tool["cta"], string> = {
  Calculate: "Calculator",
  Convert: "Converter",
  Format: "Formatter",
  Generate: "Generator",
  Decode: "Decoder",
  Validate: "Validator",
  "Copy URL": "Builder",
};

/**
 * Tool page template. DOM order: breadcrumb → H1 + summary → #tool-panel →
 * #runs-in-browser → #howto → ad A → #examples → #faq → ad B → #related.
 * Optional quoteHref adds one A Team service link just before #faq.
 */
export function ToolPageShell({
  href,
  crumbs,
  faqs,
  description,
  heading,
  chips,
  tool,
  howtoHeading,
  howtoSteps,
  quoteHref,
  children,
}: {
  href: string;
  crumbs: Crumb[];
  faqs: FaqItem[];
  /** The page's meta description (reused for WebApplication). */
  description: string;
  heading: ReactNode;
  chips?: ReactNode;
  tool: ReactNode;
  howtoHeading?: ReactNode;
  howtoSteps?: ReactNode;
  /** Matching ateamcontractings.com service page. Omitted on unrelated tools. */
  quoteHref?: string;
  children: ReactNode;
}) {
  const meta = TOOLS.find((item) => item.href === href);
  if (!meta) throw new Error(`ToolPageShell: unknown tool ${href}`);

  return (
    <main id="main" className="page-gutter pt-3 pb-10 sm:pt-5">
      <JsonLd data={faqPageJsonLd(faqs)} />
      <JsonLd data={breadcrumbJsonLd(crumbs, getSiteUrl())} />
      <JsonLd data={webApplicationJsonLd(meta, description, PUBLIC_SITE_ORIGIN)} />
      <div className="tool-col">
        <Breadcrumbs items={crumbs} />
        <div data-section="intro" className="mt-1.5 sm:mt-2">
          <h1 className="t-h1 text-text">{heading}</h1>
          <p className="mt-1.5 text-sm leading-5 text-muted sm:text-[15px] sm:leading-[22px]">{meta.summary}</p>
          {chips ? (
            // One scrollable row on phones keeps the tool panel near the top.
            <div className="intro-chips" role="region" aria-label="Key facts" tabIndex={0}>
              {chips}
            </div>
          ) : null}
        </div>

        <section
          id="tool-panel"
          data-section="tool-panel"
          className="tool-panel mt-2.5 sm:mt-4"
          aria-label={meta.title}
        >
          <div className="tool-panel-head">
            <h2 className="mono-label">{PANEL_LABEL[meta.cta]}</h2>
          </div>
          <div className="tool-panel-body">{tool}</div>
        </section>

        <ToolBadge />

        <HowTo heading={howtoHeading} steps={howtoSteps}>
          {children}
        </HowTo>

        <div className="mt-12">
          <AdPlaceholder position="a" size="rect" />
        </div>

        <WorkedExamples slug={meta.slug} toolTitle={meta.title} />

        {quoteHref ? <ServiceQuoteLink href={quoteHref} /> : null}

        <FaqSection faqs={faqs} />

        <div className="mt-12">
          <AdPlaceholder position="b" size="leader" />
        </div>

        <RelatedTools currentHref={href} />
      </div>
    </main>
  );
}
