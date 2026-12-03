import { AdPlaceholder } from "@/components/AdSlot";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { ToolCard } from "@/components/ToolCard";
import { breadcrumbJsonLd } from "@/lib/faq-schema";
import { getSiteUrl } from "@/lib/site";
import { CATEGORIES, getToolsByCategory, type CategoryId } from "@/lib/tools";

/** Hub ad only on grids of 12+ tools (avoids ad-heavy small hubs). */
export const HUB_AD_MIN_TOOLS = 12;

export function CategoryPage({ categoryId }: { categoryId: CategoryId }) {
  const category = CATEGORIES[categoryId];
  const tools = getToolsByCategory(categoryId);
  const crumbs = [
    { name: "Home", href: "/" },
    { name: category.name, href: category.href },
  ];

  return (
    <main id="main" className="page-gutter py-8 sm:py-10">
      <JsonLd data={breadcrumbJsonLd(crumbs, getSiteUrl())} />
      <div className="content-col">
        <Breadcrumbs items={crumbs} />
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <h1 className="t-h1 text-text">{category.name} tools</h1>
          <span className="chip font-mono">
            {tools.length}
            <span className="sr-only">&nbsp;tools</span>
          </span>
        </div>
        <p className="prose-col mt-4 text-base leading-7 text-muted">{category.description}</p>
        <section className="mt-10" aria-labelledby="directory-heading">
          <h2 id="directory-heading" className="mono-label text-mint">
            Directory
          </h2>
          <ul className="card-grid mt-5">
            {tools.map((tool) => (
              <li key={tool.href}>
                <ToolCard tool={tool} />
              </li>
            ))}
          </ul>
        </section>
        {tools.length >= HUB_AD_MIN_TOOLS ? (
          <div className="mt-12">
            <AdPlaceholder position="a" size="leader" />
          </div>
        ) : null}
      </div>
    </main>
  );
}
