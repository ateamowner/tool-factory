import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { AdPlaceholder } from "@/components/AdSlot";
import { JsonLd } from "@/components/JsonLd";
import { PaletteTrigger } from "@/components/PaletteTrigger";
import { ToolCard } from "@/components/ToolCard";
import { homePageJsonLd } from "@/lib/faq-schema";
import { categoryCount, getMostUsed, toolCount } from "@/lib/nav";
import { HOME_DESCRIPTION, HOME_TITLE, PUBLIC_SITE_ORIGIN, SITE_NAME, SITE_TAGLINE, toPublicUrl } from "@/lib/site";
import { CATEGORIES, CATEGORY_ORDER, getToolsByCategory } from "@/lib/tools";

export const metadata: Metadata = {
  title: {
    absolute: HOME_TITLE,
  },
  description: HOME_DESCRIPTION,
  alternates: { canonical: toPublicUrl("/") },
  openGraph: {
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    url: toPublicUrl("/"),
    siteName: SITE_NAME,
    type: "website",
  },
};

const trustChips = [
  "No signup",
  "Nothing uploaded",
  "Everything stays on the device",
];

const mostUsed = getMostUsed();

/**
 * Per-section placeholder heights for content-visibility (1/2/3-column grid),
 * so skipped sections reserve about their real size and cards never overlap.
 */
function cvSizes(count: number): CSSProperties {
  const h = (cols: number) => `${Math.ceil(count / cols) * 120 + 48}px`;
  return { "--cv-1": h(1), "--cv-2": h(2), "--cv-3": h(3) } as CSSProperties;
}

export default function HomePage() {
  const total = toolCount();
  return (
    <main id="main" className="page-gutter py-8 sm:py-12">
      <JsonLd
        data={homePageJsonLd({
          siteOrigin: PUBLIC_SITE_ORIGIN,
          siteName: SITE_NAME,
          siteTagline: SITE_TAGLINE,
          featured: mostUsed.tools,
          listName: mostUsed.heading,
        })}
      />
      <div className="content-col">
        <section className="max-w-3xl">
          <p className="inline-flex items-center gap-2 rounded-full bg-mint px-3 py-1 text-xs font-semibold text-on-mint">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-ink" />
            On your device
          </p>
          <h1 className="t-display mt-5 text-text">
            Tools that stay{" "}
            <span className="sm:block">on your device.</span>
          </h1>
          <p className="mt-4 text-lg leading-7 text-muted">{SITE_TAGLINE}</p>
          <div className="mt-6 max-w-xl">
            <PaletteTrigger variant="hero" count={total} />
          </div>
          <ul className="mt-5 flex flex-wrap gap-2">
            {trustChips.map((chip) => (
              <li key={chip} className="chip">
                {chip}
              </li>
            ))}
          </ul>
          <p className="mt-4 font-mono text-sm text-muted">
            {total} tools · {categoryCount()} categories
          </p>
        </section>

        <nav aria-label="Jump to a category" className="mt-6 lg:hidden">
          <ul className="flex gap-2 overflow-x-auto pb-1">
            {CATEGORY_ORDER.map((id) => (
              <li key={id} className="shrink-0">
                <a href={`#${id}`} className="category-chip whitespace-nowrap">
                  {CATEGORIES[id].name}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <section className="mt-10 sm:mt-12" aria-labelledby="most-used-heading">
          <h2 id="most-used-heading" className="t-h2 text-text">
            {mostUsed.heading}
          </h2>
          <ul className="most-used mt-5" aria-label={mostUsed.heading}>
            {mostUsed.tools.map((tool) => (
              <li key={tool.href}>
                <ToolCard tool={tool} showCategory />
              </li>
            ))}
          </ul>
        </section>

        {CATEGORY_ORDER.map((categoryId, index) => {
          const category = CATEGORIES[categoryId];
          const tools = getToolsByCategory(categoryId);
          return (
            <div key={categoryId}>
              {index === 1 ? (
                <div className="mt-12">
                  <AdPlaceholder position="a" size="leader" />
                </div>
              ) : null}
              <section
                id={categoryId}
                className={`mt-12 lg:mt-16 ${index >= 2 ? "cv-auto" : ""}`}
                style={index >= 2 ? cvSizes(tools.length) : undefined}
                aria-labelledby={`${categoryId}-heading`}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h2 id={`${categoryId}-heading`} className="t-h2 text-text">
                    {category.name}{" "}
                    <span className="font-mono text-sm font-normal text-muted">{tools.length}</span>
                  </h2>
                  <Link
                    href={category.href}
                    className="inline-flex min-h-11 items-center text-sm font-medium text-mint hover:text-mint-hover"
                  >
                    All {category.name.toLowerCase()} →
                  </Link>
                </div>
                <ul className="card-grid mt-5">
                  {tools.map((tool) => (
                    <li key={tool.href}>
                      <ToolCard tool={tool} />
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          );
        })}
      </div>
    </main>
  );
}
