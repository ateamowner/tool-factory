import { mostUsedRank } from "@/lib/nav";
import { buildSearchIndex } from "@/lib/search";
import { CATEGORIES, CATEGORY_ORDER, TOOLS } from "@/lib/tools";

export const dynamic = "force-static";

/** Static `out/search-index.json` for the lazy ⌘K palette. Not in the sitemap. */
export function GET() {
  return Response.json(buildSearchIndex(CATEGORIES, CATEGORY_ORDER, TOOLS, mostUsedRank));
}
