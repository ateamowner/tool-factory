import { ToolCard } from "@/components/ToolCard";
import { getRelatedToolsV2 } from "@/lib/nav";

/** Max 6: same category first, then Most used to fill. */
export function RelatedTools({ currentHref }: { currentHref: string }) {
  const related = getRelatedToolsV2(currentHref);
  if (related.length === 0) return null;
  return (
    <section id="related" data-section="related" className="mt-12" aria-labelledby="related-heading">
      <h2 id="related-heading" className="t-h2 text-text">
        Related tools
      </h2>
      <ul className="card-grid mt-5">
        {related.map((tool) => (
          <li key={tool.href}>
            <ToolCard tool={tool} showCategory headingLevel="p" />
          </li>
        ))}
      </ul>
    </section>
  );
}
