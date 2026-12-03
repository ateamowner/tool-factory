import Link from "next/link";
import type { Tool } from "@/lib/tools";
import { CATEGORIES } from "@/lib/tools";

/** Compact tool card: the whole card is one link. */
export function ToolCard({
  tool,
  showCategory = false,
  headingLevel = "h3",
}: {
  tool: Tool;
  showCategory?: boolean;
  headingLevel?: "h3" | "p";
}) {
  const Title = headingLevel;
  return (
    <Link href={tool.href} className="tool-card">
      <span className="min-w-0 flex-1">
        {showCategory ? (
          <span className="mono-label mb-1 block text-muted">{CATEGORIES[tool.category].name}</span>
        ) : null}
        <Title className="tool-card-title">{tool.title}</Title>
        <span className="tool-card-desc">{tool.description}</span>
      </span>
      <svg aria-hidden="true" viewBox="0 0 20 20" className="tool-card-arrow size-5" fill="none">
        <path d="M4 10h11m-4-4 4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </Link>
  );
}
