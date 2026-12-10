import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, it } from "node:test";
import {
  checkBuildSeo,
  extractCanonical,
  extractMetaDescription,
  formatViolations,
  hasDisallowedTrailingSlash,
  hasFaqPageJsonLd,
  parseSitemapLocs,
  resolveBuiltPage,
} from "./build-seo-check.ts";

const HOME = "https://ateamkit.com/";
const FINANCE = "https://ateamkit.com/finance";
const TOOL = "https://ateamkit.com/finance/tip-calculator";

function pageHtml({
  canonical,
  faq = false,
  exampleFaqText = false,
}: {
  canonical?: string;
  faq?: boolean;
  exampleFaqText?: boolean;
}): string {
  const link = canonical
    ? `<link rel="canonical" href="${canonical}"/>`
    : "";
  const faqBlock = faq
    ? `<script type="application/ld+json">{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[]}</script>`
    : "";
  const example = exampleFaqText
    ? `<pre>{"@type":"FAQPage","mainEntity":[]}</pre>`
    : "";
  return `<!doctype html><html><head>${link}</head><body>${faqBlock}${example}<h1>Page</h1></body></html>`;
}

function sitemapXml(urls: string[]): string {
  const body = urls.map((url) => `<url><loc>${url}</loc></url>`).join("");
  return `<?xml version="1.0" encoding="UTF-8"?><urlset>${body}</urlset>`;
}

function writeBuild(
  files: Record<string, string>,
): string {
  const dir = mkdtempSync(join(tmpdir(), "build-seo-"));
  for (const [rel, contents] of Object.entries(files)) {
    const full = join(dir, rel);
    mkdirSync(join(full, ".."), { recursive: true });
    writeFileSync(full, contents);
  }
  return dir;
}

describe("parseSitemapLocs", () => {
  it("reads loc values and trims whitespace", () => {
    assert.deepEqual(parseSitemapLocs(sitemapXml([HOME, TOOL])), [HOME, TOOL]);
    assert.deepEqual(
      parseSitemapLocs(`<urlset><url><loc>\n  ${FINANCE}\n</loc></url></urlset>`),
      [FINANCE],
    );
  });
});

describe("extractCanonical", () => {
  it("reads rel/href in either order and either quote style", () => {
    assert.equal(
      extractCanonical(`<link rel="canonical" href="${TOOL}"/>`),
      TOOL,
    );
    assert.equal(
      extractCanonical(`<link href='${HOME}' rel='canonical'>`),
      HOME,
    );
  });

  it("ignores non-canonical link tags", () => {
    assert.equal(
      extractCanonical(`<link rel="stylesheet" href="/app.css"><link rel="icon" href="/icon.svg">`),
      null,
    );
  });
});

describe("hasFaqPageJsonLd", () => {
  it("detects FAQPage in a JSON-LD script, including @graph and array @type", () => {
    assert.equal(hasFaqPageJsonLd(pageHtml({ canonical: TOOL, faq: true })), true);
    assert.equal(
      hasFaqPageJsonLd(
        `<script type="application/ld+json">{"@context":"https://schema.org","@graph":[{"@type":["WebPage","FAQPage"]}]}</script>`,
      ),
      true,
    );
  });

  it("ignores FAQPage examples that are not JSON-LD", () => {
    assert.equal(
      hasFaqPageJsonLd(pageHtml({ canonical: TOOL, exampleFaqText: true })),
      false,
    );
  });
});

describe("extractMetaDescription", () => {
  it("reads and entity-decodes the description meta tag", () => {
    assert.equal(
      extractMetaDescription('<meta name="description" content="Tom&#x27;s 5 &amp; 6 &quot;tools&quot;"/>'),
      `Tom's 5 & 6 "tools"`,
    );
    assert.equal(extractMetaDescription('<meta property="og:description" content="x"/>'), null);
  });
});

describe("hasDisallowedTrailingSlash", () => {
  it("allows only the homepage URL to end with a slash", () => {
    assert.equal(hasDisallowedTrailingSlash(HOME), false);
    assert.equal(hasDisallowedTrailingSlash("https://ateamkit.com"), false);
    assert.equal(hasDisallowedTrailingSlash(FINANCE), false);
    assert.equal(hasDisallowedTrailingSlash("https://ateamkit.com/finance/"), true);
    assert.equal(hasDisallowedTrailingSlash("https://ateamkit.com/finance/tip-calculator/"), true);
  });
});

describe("resolveBuiltPage", () => {
  it("resolves homepage, directory index, and sibling html files", () => {
    const dir = writeBuild({
      "index.html": pageHtml({ canonical: HOME }),
      "finance/index.html": pageHtml({ canonical: FINANCE }),
      "dev/uuid-generator.html": pageHtml({
        canonical: "https://ateamkit.com/dev/uuid-generator",
      }),
    });
    assert.equal(resolveBuiltPage(dir, HOME), join(dir, "index.html"));
    assert.equal(resolveBuiltPage(dir, FINANCE), join(dir, "finance/index.html"));
    assert.equal(
      resolveBuiltPage(dir, "https://ateamkit.com/dev/uuid-generator"),
      join(dir, "dev/uuid-generator.html"),
    );
    assert.equal(resolveBuiltPage(dir, TOOL), null);
  });
});

describe("checkBuildSeo", () => {
  it("passes a homepage, hub, and tool page that follow the URL rules", () => {
    const dir = writeBuild({
      "sitemap.xml": sitemapXml([HOME, FINANCE, TOOL]),
      "index.html": pageHtml({ canonical: HOME }),
      "finance/index.html": pageHtml({ canonical: FINANCE }),
      "finance/tip-calculator/index.html": pageHtml({ canonical: TOOL, faq: true }),
    });
    assert.deepEqual(
      checkBuildSeo({ outDir: dir, toolPathnames: ["/finance/tip-calculator"] }),
      [],
    );
  });

  it("fails sitemap or canonical trailing slashes except the homepage", () => {
    const dir = writeBuild({
      "sitemap.xml": sitemapXml([HOME, "https://ateamkit.com/finance/"]),
      "index.html": pageHtml({ canonical: HOME }),
      "finance/index.html": pageHtml({ canonical: "https://ateamkit.com/finance/" }),
    });
    const violations = checkBuildSeo({ outDir: dir, toolPathnames: [] });
    const rules = violations.map((item) => item.rule);
    assert.ok(rules.includes("trailing-slash"), formatViolations(violations));
    assert.ok(
      violations.some((item) => item.url === "https://ateamkit.com/finance/"),
      formatViolations(violations),
    );
  });

  it("fails when a sitemap URL has no built file", () => {
    const dir = writeBuild({
      "sitemap.xml": sitemapXml([HOME, TOOL]),
      "index.html": pageHtml({ canonical: HOME }),
    });
    const violations = checkBuildSeo({
      outDir: dir,
      toolPathnames: ["/finance/tip-calculator"],
    });
    assert.ok(
      violations.some(
        (item) => item.rule === "missing-file" && item.url === TOOL,
      ),
      formatViolations(violations),
    );
  });

  it("fails when a page canonical does not exactly match its sitemap URL", () => {
    const dir = writeBuild({
      "sitemap.xml": sitemapXml([HOME, TOOL]),
      "index.html": pageHtml({ canonical: HOME }),
      "finance/tip-calculator/index.html": pageHtml({
        canonical: "https://ateamkit.com/finance/tip-calculator/",
        faq: true,
      }),
    });
    const violations = checkBuildSeo({
      outDir: dir,
      toolPathnames: ["/finance/tip-calculator"],
    });
    assert.ok(
      violations.some((item) => item.rule === "canonical-mismatch" && item.url === TOOL),
      formatViolations(violations),
    );
  });

  it("fails when a built page is missing from the sitemap", () => {
    const dir = writeBuild({
      "sitemap.xml": sitemapXml([HOME]),
      "index.html": pageHtml({ canonical: HOME }),
      "finance/index.html": pageHtml({ canonical: FINANCE }),
    });
    const violations = checkBuildSeo({ outDir: dir, toolPathnames: [] });
    assert.ok(
      violations.some(
        (item) => item.rule === "canonical-mismatch" && item.url === FINANCE,
      ),
      formatViolations(violations),
    );
  });

  it("fails when a tool page lacks FAQPage JSON-LD, but not a hub", () => {
    const dir = writeBuild({
      "sitemap.xml": sitemapXml([HOME, FINANCE, TOOL]),
      "index.html": pageHtml({ canonical: HOME }),
      "finance/index.html": pageHtml({ canonical: FINANCE }),
      "finance/tip-calculator/index.html": pageHtml({
        canonical: TOOL,
        exampleFaqText: true,
      }),
    });
    const violations = checkBuildSeo({
      outDir: dir,
      toolPathnames: ["/finance/tip-calculator"],
    });
    assert.deepEqual(
      violations.filter((item) => item.rule === "missing-faq"),
      [
        {
          rule: "missing-faq",
          url: TOOL,
          detail: "tool page is missing FAQPage JSON-LD",
        },
      ],
    );
  });

  it("fails a tool meta description over 160 characters, but not a hub", () => {
    const long = "x".repeat(161);
    const withDesc = (canonical: string, text: string) =>
      pageHtml({ canonical, faq: true }).replace("</head>", `<meta name="description" content="${text}"/></head>`);
    const dir = writeBuild({
      "sitemap.xml": sitemapXml([HOME, FINANCE, TOOL]),
      "index.html": pageHtml({ canonical: HOME }),
      "finance/index.html": withDesc(FINANCE, long),
      "finance/tip-calculator/index.html": withDesc(TOOL, long),
    });
    const found = checkBuildSeo({ outDir: dir, toolPathnames: ["/finance/tip-calculator"] }).filter(
      (item) => item.rule === "description-too-long",
    );
    assert.deepEqual(found, [
      { rule: "description-too-long", url: TOOL, detail: "meta description is 161 characters (max 160)" },
    ]);

    const okDir = writeBuild({
      "sitemap.xml": sitemapXml([HOME, TOOL]),
      "index.html": pageHtml({ canonical: HOME }),
      "finance/tip-calculator/index.html": withDesc(TOOL, "x".repeat(160)),
    });
    assert.equal(
      checkBuildSeo({ outDir: okDir, toolPathnames: ["/finance/tip-calculator"] }).filter(
        (item) => item.rule === "description-too-long",
      ).length,
      0,
    );
  });

  it("ignores Next.js 404, _not-found, and HTML verification tokens", () => {
    const dir = writeBuild({
      "sitemap.xml": sitemapXml([HOME]),
      "index.html": pageHtml({ canonical: HOME }),
      "404.html": pageHtml({}),
      "_not-found.html": pageHtml({}),
      "_not-found/index.html": pageHtml({}),
      "googled3ae2edf58b5b2f8.html": "google-site-verification: googled3ae2edf58b5b2f8.html\n",
    });
    assert.deepEqual(checkBuildSeo({ outDir: dir, toolPathnames: [] }), []);
  });

  it("reports a missing sitemap as a missing-file violation", () => {
    const dir = writeBuild({
      "index.html": pageHtml({ canonical: HOME }),
    });
    const violations = checkBuildSeo({ outDir: dir, toolPathnames: [] });
    assert.equal(violations.length, 1);
    assert.equal(violations[0]?.rule, "missing-file");
  });
});
