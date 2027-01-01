import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { homePageJsonLd } from "./faq-schema.ts";
import {
  PUBLIC_SITE_ORIGIN,
  SITE_NAME,
  SITE_TAGLINE,
  resolveSiteUrl,
  toPublicUrl,
} from "./site.ts";
import { CATEGORIES, TOOLS, getFeaturedTools } from "./tools.ts";

describe("resolveSiteUrl", () => {
  it("falls back to the ateamkit.com canonical origin when env is empty", () => {
    assert.equal(PUBLIC_SITE_ORIGIN, "https://ateamkit.com");
    assert.equal(resolveSiteUrl({}), PUBLIC_SITE_ORIGIN);
  });

  it("uses NEXT_PUBLIC_SITE_URL when it is a valid origin", () => {
    assert.equal(
      resolveSiteUrl({ NEXT_PUBLIC_SITE_URL: "https://example.com/" }),
      "https://example.com",
    );
  });

  it("ignores invalid NEXT_PUBLIC_SITE_URL instead of throwing", () => {
    assert.equal(
      resolveSiteUrl({ NEXT_PUBLIC_SITE_URL: "not a url" }),
      PUBLIC_SITE_ORIGIN,
    );
  });
});

describe("toPublicUrl", () => {
  it("uses a trailing slash for the live homepage", () => {
    assert.equal(toPublicUrl("/"), "https://ateamkit.com/");
    assert.equal(toPublicUrl(""), "https://ateamkit.com/");
    assert.equal(toPublicUrl(" / "), "https://ateamkit.com/");
  });

  it("omits a trailing slash on hubs and tools to match live URLs", () => {
    assert.equal(toPublicUrl("/finance"), "https://ateamkit.com/finance");
    assert.equal(
      toPublicUrl("/finance/stock-average-calculator/"),
      "https://ateamkit.com/finance/stock-average-calculator",
    );
  });

  it("stays on https://ateamkit.com even if pathname looks host-like", () => {
    assert.equal(toPublicUrl("seo/utm-builder"), "https://ateamkit.com/seo/utm-builder");
  });

  it("covers the live sitemap set without the Vercel host", () => {
    const urls = [
      toPublicUrl("/"),
      ...Object.values(CATEGORIES).map((category) => toPublicUrl(category.href)),
      ...TOOLS.map((tool) => toPublicUrl(tool.href)),
    ];
    assert.equal(urls[0], "https://ateamkit.com/");
    assert.ok(urls.every((url) => url.startsWith("https://ateamkit.com")));
    assert.ok(urls.every((url) => !url.includes("vercel.app")));
    assert.equal(urls.length, 1 + Object.keys(CATEGORIES).length + TOOLS.length);
    assert.ok(urls.includes("https://ateamkit.com/dev/sql-formatter"));
    assert.ok(urls.includes("https://ateamkit.com/finance/straight-line-depreciation-calculator"));
    assert.ok(urls.includes("https://ateamkit.com/finance/markup-calculator"));
    assert.ok(urls.includes("https://ateamkit.com/finance/cd-rate-calculator"));
    assert.ok(urls.includes("https://ateamkit.com/finance/percent-off-calculator"));
    assert.ok(urls.includes("https://ateamkit.com/finance/discount-calculator"));
    assert.ok(urls.includes("https://ateamkit.com/finance/future-value-calculator"));
    assert.ok(urls.includes("https://ateamkit.com/convert/mm-to-inches-calculator"));
    assert.ok(urls.includes("https://ateamkit.com/convert/cubic-yard-calculator"));
    assert.ok(urls.includes("https://ateamkit.com/home/roofing-calculator"));
    assert.ok(urls.includes("https://ateamkit.com/seo/cpm-calculator"));
    assert.ok(urls.includes("https://ateamkit.com/finance/bottleneck-calculator"));
    assert.ok(urls.includes("https://ateamkit.com/finance/overtime-calculator"));
    assert.ok(urls.includes("https://ateamkit.com/finance/apr-calculator"));
    assert.ok(urls.includes("https://ateamkit.com/convert/json-to-csv"));
    assert.ok(urls.includes("https://ateamkit.com/finance/roi-calculator"));
    assert.ok(urls.includes("https://ateamkit.com/dev/json-formatter"));
    assert.ok(urls.includes("https://ateamkit.com/finance/time-card-calculator"));
    assert.ok(urls.includes("https://ateamkit.com/finance/tip-calculator"));
    assert.ok(urls.includes("https://ateamkit.com/finance/amortization-calculator"));
    assert.ok(urls.includes("https://ateamkit.com/finance/date-calculator"));
    assert.ok(urls.includes("https://ateamkit.com/home/concrete-calculator"));
    assert.ok(urls.includes("https://ateamkit.com/math"));
    assert.ok(urls.includes("https://ateamkit.com/math/ratio-calculator"));
    assert.ok(urls.includes("https://ateamkit.com/math/proportion-calculator"));
    assert.ok(urls.includes("https://ateamkit.com/math/gcf-calculator"));
    assert.ok(urls.includes("https://ateamkit.com/math/factoring-calculator"));
    assert.ok(urls.includes("https://ateamkit.com/math/slope-calculator"));
    assert.ok(urls.includes("https://ateamkit.com/math/standard-deviation-calculator"));
    assert.ok(urls.includes("https://ateamkit.com/math/percentage-calculator"));
    assert.ok(urls.includes("https://ateamkit.com/home/square-footage-calculator"));
    assert.ok(urls.includes("https://ateamkit.com/math/long-division-calculator"));
    assert.ok(urls.includes("https://ateamkit.com/home/drywall-calculator"));
    assert.ok(urls.includes("https://ateamkit.com/math/lcm-calculator"));
    assert.ok(urls.includes("https://ateamkit.com/home/sod-calculator"));
    assert.ok(urls.includes("https://ateamkit.com/home/fence-calculator"));
    assert.ok(urls.includes("https://ateamkit.com/home/deck-calculator"));
    assert.ok(urls.includes("https://ateamkit.com/home/flooring-calculator"));
    assert.ok(urls.includes("https://ateamkit.com/home/cfm-calculator"));
    assert.ok(urls.includes("https://ateamkit.com/home/tile-calculator"));
    assert.ok(urls.includes("https://ateamkit.com/finance/margin-calculator"));
    assert.ok(urls.includes("https://ateamkit.com/finance/simple-interest-calculator"));
    assert.ok(urls.includes("https://ateamkit.com/math/quadratic-formula-calculator"));
    assert.ok(urls.includes("https://ateamkit.com/math/square-root-calculator"));
    assert.ok(urls.includes("https://ateamkit.com/math/scientific-notation-calculator"));
    assert.ok(urls.includes("https://ateamkit.com/math/exponent-calculator"));
    assert.ok(urls.includes("https://ateamkit.com/math/rounding-calculator"));
    assert.ok(urls.includes("https://ateamkit.com/math/significant-figures-calculator"));
    assert.ok(urls.includes("https://ateamkit.com/home/btu-calculator"));
    assert.ok(urls.includes("https://ateamkit.com/home/stair-calculator"));
    assert.ok(urls.includes("https://ateamkit.com/math/circumference-calculator"));
    assert.ok(urls.includes("https://ateamkit.com/finance/rule-of-72-calculator"));
    assert.ok(urls.includes("https://ateamkit.com/finance/heloc-calculator"));
    assert.ok(urls.includes("https://ateamkit.com/finance/pay-raise-calculator"));
    assert.ok(urls.includes("https://ateamkit.com/finance/credit-card-payoff-calculator"));
    assert.ok(urls.includes("https://ateamkit.com/finance/dividend-calculator"));
    assert.ok(urls.includes("https://ateamkit.com/math/mean-median-mode-calculator"));
    assert.ok(urls.includes("https://ateamkit.com/math/system-of-equations-calculator"));
    assert.ok(urls.includes("https://ateamkit.com/finance/prorated-rent-calculator"));
    assert.ok(urls.includes("https://ateamkit.com/math/log-calculator"));
    assert.ok(urls.includes("https://ateamkit.com/home/wallpaper-calculator"));
    assert.ok(urls.includes("https://ateamkit.com/math/p-value-calculator"));
    assert.ok(urls.includes("https://ateamkit.com/math/iqr-calculator"));
    assert.ok(urls.includes("https://ateamkit.com/math/standard-form-calculator"));
    assert.ok(urls.includes("https://ateamkit.com/math/volume-calculator"));
    assert.ok(urls.includes("https://ateamkit.com/math/confidence-interval-calculator"));
    assert.ok(urls.includes("https://ateamkit.com/home/insulation-calculator"));
    assert.ok(urls.includes("https://ateamkit.com/finance/cap-rate-calculator"));
    assert.ok(urls.includes("https://ateamkit.com/math/gpa-calculator"));
    assert.ok(urls.includes("https://ateamkit.com/dev/xml-formatter"));
    assert.ok(urls.includes("https://ateamkit.com/home/roof-pitch-calculator"));
    assert.ok(urls.includes("https://ateamkit.com/dev/unix-timestamp-converter"));
    assert.ok(urls.includes("https://ateamkit.com/finance/net-worth-calculator"));
    assert.ok(urls.includes("https://ateamkit.com/finance/debt-payoff-calculator"));
    assert.ok(urls.includes("https://ateamkit.com/home/voltage-drop-calculator"));
    assert.ok(urls.includes("https://ateamkit.com/dev/html-formatter"));
    assert.ok(urls.includes("https://ateamkit.com/finance/present-value-calculator"));
    assert.ok(urls.includes("https://ateamkit.com/finance/apy-calculator"));
    assert.ok(urls.includes("https://ateamkit.com/finance/roth-ira-calculator"));
    assert.ok(urls.includes("https://ateamkit.com/finance/npv-calculator"));
    assert.ok(urls.includes("https://ateamkit.com/convert/watts-to-amps"));
    assert.ok(urls.includes("https://ateamkit.com/math/pythagorean-theorem-calculator"));
    assert.equal(urls.length, 118);
  });
});

describe("homePageJsonLd", () => {
  const featured = getFeaturedTools();
  const data = homePageJsonLd({
    siteOrigin: PUBLIC_SITE_ORIGIN,
    siteName: SITE_NAME,
    siteTagline: SITE_TAGLINE,
    featured,
  });
  const graph = data["@graph"] as Array<{
    "@type"?: string;
    name?: string;
    url?: string;
    numberOfItems?: number;
    publisher?: { "@id"?: string };
    potentialAction?: {
      "@type"?: string;
      target?: string;
    };
    itemListElement?: { name?: string; url?: string }[];
  }>;

  it("emits Organization and WebSite for ateamkit on ateamkit.com", () => {
    const organization = graph.find((node) => node["@type"] === "Organization");
    const website = graph.find((node) => node["@type"] === "WebSite");

    assert.equal(organization?.name, "ateamkit");
    assert.equal(organization?.url, "https://ateamkit.com/");
    assert.equal(website?.name, "ateamkit");
    assert.equal(website?.url, "https://ateamkit.com/");
    assert.equal(website?.publisher?.["@id"], "https://ateamkit.com/#organization");
  });

  it("lists the three featured tools and stays off the Vercel host", () => {
    const itemList = graph.find((node) => node["@type"] === "ItemList");
    assert.equal(itemList?.numberOfItems, 3);
    assert.deepEqual(
      itemList?.itemListElement?.map((item) => item.name),
      ["Stock Average Calculator", "UTM Builder", "HEIC to PNG Converter"],
    );
    assert.deepEqual(
      itemList?.itemListElement?.map((item) => item.url),
      [
        "https://ateamkit.com/finance/stock-average-calculator",
        "https://ateamkit.com/seo/utm-builder",
        "https://ateamkit.com/convert/heic-to-png",
      ],
    );
    const serialized = JSON.stringify(data);
    assert.ok(serialized.includes("https://ateamkit.com"));
    assert.equal(serialized.includes("vercel.app"), false);
  });

  it("points SearchAction at the live ?q= header search URL", () => {
    const website = graph.find((node) => node["@type"] === "WebSite");
    const action = website?.potentialAction;
    assert.equal(action?.["@type"], "SearchAction");
    assert.equal(action?.target, "https://ateamkit.com/?q={search_term_string}");
  });
});
