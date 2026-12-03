import { MOST_USED } from "../data/most-used.ts";
import {
  CATEGORIES,
  CATEGORY_ORDER,
  FEATURED_TOOL_SLUGS,
  TOOLS,
  type CategoryId,
  type Tool,
} from "./tools.ts";

export const MOST_USED_MAX = 8;
export const MOST_USED_MIN = 6;
export const RELATED_MAX = 6;

export type NavCategory = {
  id: CategoryId;
  name: string;
  href: string;
  count: number;
  tools: [shortTitle: string, href: string][];
};

/** Tiny precomputed sidebar data (no descriptions) built from TOOLS at build time. */
export function buildNav(): NavCategory[] {
  return CATEGORY_ORDER.map((id) => {
    const tools = TOOLS.filter((tool) => tool.category === id);
    return {
      id,
      name: CATEGORIES[id].name,
      href: CATEGORIES[id].href,
      count: tools.length,
      tools: tools.map((tool) => [tool.shortTitle, tool.href] as [string, string]),
    };
  });
}

export function toolCount(): number {
  return TOOLS.length;
}

export function categoryCount(): number {
  return CATEGORY_ORDER.length;
}

function resolveMostUsedEntry(entry: string): Tool {
  const href = entry.startsWith("/") ? entry : `/${entry}`;
  const tool =
    TOOLS.find((item) => item.href === href) ??
    (entry.includes("/") ? undefined : TOOLS.find((item) => item.slug === entry));
  if (!tool) throw new Error(`MOST_USED has an unknown tool: ${entry}`);
  return tool;
}

/** Visible Most used / Quick picks list. Throws (fails the build) on bad data. */
export function getMostUsed(data: typeof MOST_USED = MOST_USED): {
  heading: "Most used" | "Quick picks";
  tools: Tool[];
} {
  if (data.slugs.length > MOST_USED_MAX) {
    throw new Error(`MOST_USED has ${data.slugs.length} entries; max is ${MOST_USED_MAX}`);
  }
  const tools = data.slugs.map(resolveMostUsedEntry);
  if (new Set(tools.map((tool) => tool.href)).size !== tools.length) {
    throw new Error("MOST_USED has a duplicate entry");
  }
  let padded = false;
  if (tools.length < MOST_USED_MIN) {
    for (const slug of FEATURED_TOOL_SLUGS) {
      if (tools.length >= MOST_USED_MIN) break;
      const tool = TOOLS.find((item) => item.slug === slug);
      if (tool && !tools.some((item) => item.href === tool.href)) {
        tools.push(tool);
        padded = true;
      }
    }
  }
  const heading = data.source === "gsc" && !padded ? "Most used" : "Quick picks";
  return { heading, tools };
}

/** 1-based rank in the Most used list, or null. */
export function mostUsedRank(href: string): number | null {
  const index = getMostUsed().tools.findIndex((tool) => tool.href === href);
  return index === -1 ? null : index + 1;
}

/**
 * Related tools: at most 6. Same category first (TOOLS order, excluding the
 * current tool), then Most used to fill.
 */
export function getRelatedToolsV2(href: string, limit = RELATED_MAX): Tool[] {
  const current = TOOLS.find((tool) => tool.href === href);
  if (!current) return [];
  const picks = TOOLS.filter(
    (tool) => tool.category === current.category && tool.href !== href,
  ).slice(0, limit);
  for (const tool of getMostUsed().tools) {
    if (picks.length >= limit) break;
    if (tool.href !== href && !picks.some((item) => item.href === tool.href)) {
      picks.push(tool);
    }
  }
  return picks;
}
