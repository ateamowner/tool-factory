import { CATEGORIES, TOOLS, type CategoryId } from "./tools.ts";

export const TITLE_BRAND = "ateamkit";
export const TITLE_SUFFIX = ` | Free, No Sign-up | ${TITLE_BRAND}`;
export const TITLE_SUFFIX_SHORT = ` | Free | ${TITLE_BRAND}`;
export const TITLE_TARGET = 60;
export const TITLE_HARD_MAX = 65;

/**
 * Tool `<title>` ladder:
 * 1. `{title} | Free, No Sign-up | ateamkit` if ≤ 60
 * 2. `{shortTitle} | Free, No Sign-up | ateamkit` if ≤ 60
 * 3. `{title} | Free | ateamkit`
 * Throws (fails the build) if the result is still over 65 characters.
 */
export function toolTitleFor(tool: { title: string; shortTitle: string; href?: string }): string {
  const full = `${tool.title}${TITLE_SUFFIX}`;
  let result = full;
  if (full.length > TITLE_TARGET) {
    const short = `${tool.shortTitle}${TITLE_SUFFIX}`;
    result = short.length <= TITLE_TARGET ? short : `${tool.title}${TITLE_SUFFIX_SHORT}`;
  }
  if (result.length > TITLE_HARD_MAX) {
    throw new Error(`Title over ${TITLE_HARD_MAX} chars for ${tool.href ?? tool.title}: ${result}`);
  }
  return result;
}

export function toolTitle(href: string): string {
  const tool = TOOLS.find((item) => item.href === href);
  if (!tool) throw new Error(`toolTitle: unknown tool ${href}`);
  return toolTitleFor(tool);
}

export function hubTitle(categoryId: CategoryId): string {
  return `${CATEGORIES[categoryId].name} Tools${TITLE_SUFFIX}`;
}
