import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { MOST_USED } from "../data/most-used.ts";
import { buildNav, getMostUsed, getRelatedToolsV2, mostUsedRank } from "./nav.ts";
import { buildSearchIndex } from "./search.ts";
import { CATEGORIES, CATEGORY_ORDER, TOOLS, getToolsByCategory } from "./tools.ts";

describe("Most used", () => {
  it("ships the Tool Ops GSC order under the 'Most used' heading", () => {
    const { heading, tools } = getMostUsed();
    assert.equal(heading, "Most used");
    assert.deepEqual(
      tools.map((tool) => tool.href),
      [
        "/convert/mm-to-inches-calculator",
        "/math/percentage-calculator",
        "/finance/date-calculator",
        "/finance/pay-raise-calculator",
        "/finance/time-card-calculator",
        "/convert/csv-to-excel",
        "/finance/percent-off-calculator",
        "/finance/future-value-calculator",
      ],
    );
    assert.equal(mostUsedRank("/convert/mm-to-inches-calculator"), 1);
    assert.equal(mostUsedRank("/finance/tip-calculator"), null);
  });
  it("fails on an unknown entry", () => {
    assert.throws(() => getMostUsed({ source: "gsc", slugs: ["convert/nope"] }), /unknown/);
  });
  it("fails on more than 8 entries", () => {
    assert.throws(
      () => getMostUsed({ source: "gsc", slugs: [...MOST_USED.slugs, "finance/tip-calculator"] }),
      /max is 8/,
    );
  });
  it("pads short lists from featured tools and says 'Quick picks'", () => {
    const result = getMostUsed({ source: "placeholder", slugs: ["mm-to-inches-calculator"] });
    assert.equal(result.heading, "Quick picks");
    assert.equal(result.tools[0].href, "/convert/mm-to-inches-calculator");
    assert.ok(result.tools.length >= 4);
  });
});

describe("sidebar nav", () => {
  it("counts match getToolsByCategory and the published totals", () => {
    const nav = buildNav();
    assert.deepEqual(nav.map((item) => item.id), CATEGORY_ORDER);
    for (const item of nav) {
      assert.equal(item.count, getToolsByCategory(item.id).length);
      assert.equal(item.tools.length, item.count);
    }
    const counts = Object.fromEntries(nav.map((item) => [item.id, item.count]));
    assert.equal(counts.finance + counts.seo + counts.dev + counts.convert + counts.home + counts.math, TOOLS.length);
  });
  it("stays small (no descriptions)", () => {
    assert.ok(JSON.stringify(buildNav()).length < 12_000);
  });
});

describe("related tools v2", () => {
  it("returns at most 6, same category first in TOOLS order, never the current tool", () => {
    for (const tool of TOOLS) {
      const related = getRelatedToolsV2(tool.href);
      assert.ok(related.length <= 6);
      assert.ok(related.every((item) => item.href !== tool.href));
      assert.equal(new Set(related.map((item) => item.href)).size, related.length);
      const sameCategory = getToolsByCategory(tool.category).filter((item) => item.href !== tool.href);
      assert.deepEqual(
        related.slice(0, Math.min(6, sameCategory.length)).map((item) => item.href),
        sameCategory.slice(0, 6).map((item) => item.href),
      );
    }
  });
  it("fills small categories from Most used", () => {
    const related = getRelatedToolsV2("/seo/utm-builder");
    assert.equal(related.length, 6);
    assert.equal(related.filter((item) => item.category === "seo").length, 4);
    assert.equal(related[4].href, "/convert/mm-to-inches-calculator");
  });
});

describe("search index", () => {
  it("has every tool plus 6 hubs and stays small", () => {
    const index = buildSearchIndex(CATEGORIES, CATEGORY_ORDER, TOOLS, mostUsedRank);
    assert.equal(index.items.length, TOOLS.length + 6);
    assert.equal(index.items.filter((item) => item.c === "hub").length, 6);
    assert.ok(JSON.stringify(index).length < 40_000);
  });
});
