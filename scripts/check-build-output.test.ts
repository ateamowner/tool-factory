import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { describe, it } from "node:test";
import {
  checkBuildSeo,
  formatViolations,
  type SeoRule,
  type SeoViolation,
} from "../src/lib/build-seo-check.ts";
import { TOOLS } from "../src/lib/tools.ts";

function requireOut() {
  assert.ok(
    existsSync("out/sitemap.xml") && existsSync("out/index.html"),
    "Build output is missing. Run `npm run build` before `npm run test:build`.",
  );
}

function violations(): SeoViolation[] {
  requireOut();
  return checkBuildSeo({
    outDir: "out",
    toolPathnames: TOOLS.map((tool) => tool.href),
  });
}

function assertRuleClean(rule: SeoRule) {
  const found = violations().filter((item) => item.rule === rule);
  assert.equal(found.length, 0, formatViolations(found));
}

describe("build output SEO", () => {
  it("finds the static export in out/", () => {
    requireOut();
  });

  it("allows a trailing slash only on the homepage URL", () => {
    assertRuleClean("trailing-slash");
  });

  it("has a built page file for every sitemap URL", () => {
    assertRuleClean("missing-file");
  });

  it("matches every page canonical to its sitemap URL exactly", () => {
    assertRuleClean("canonical-mismatch");
  });

  it("includes FAQPage JSON-LD on every tool page", () => {
    assertRuleClean("missing-faq");
  });

  it("keeps every tool meta description at 160 characters or less", () => {
    assertRuleClean("description-too-long");
  });
});
