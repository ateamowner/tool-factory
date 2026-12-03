import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { webApplicationJsonLd } from "./faq-schema.ts";
import { hubTitle, toolTitle, toolTitleFor } from "./seo.ts";
import { CATEGORY_ORDER, TOOLS } from "./tools.ts";

const PATTERN = /^.+ \| (Free, No Sign-up|Free) \| ateamkit$/;

describe("toolTitle ladder", () => {
  it("uses the full form when it fits", () => {
    assert.equal(
      toolTitle("/convert/mm-to-inches-calculator"),
      "Mm to Inches Calculator | Free, No Sign-up | ateamkit",
    );
  });
  it("falls back to shortTitle, then the short suffix", () => {
    assert.equal(
      toolTitleFor({ title: "A".repeat(40), shortTitle: "Short" }),
      "Short | Free, No Sign-up | ateamkit",
    );
    assert.equal(
      toolTitleFor({ title: "A".repeat(40), shortTitle: "B".repeat(35) }),
      `${"A".repeat(40)} | Free | ateamkit`,
    );
  });
  it("throws above 65 characters", () => {
    assert.throws(() => toolTitleFor({ title: "A".repeat(60), shortTitle: "B".repeat(60) }));
  });
  it("every tool title matches the pattern, is unique and ≤ 65", () => {
    const titles = TOOLS.map((tool) => toolTitle(tool.href));
    for (const title of titles) {
      assert.match(title, PATTERN);
      assert.ok(title.length <= 65, title);
    }
    assert.equal(new Set(titles).size, titles.length);
  });
  it("hub titles use the new suffix", () => {
    assert.equal(hubTitle("convert"), "Convert Tools | Free, No Sign-up | ateamkit");
    assert.equal(new Set(CATEGORY_ORDER.map(hubTitle)).size, 6);
  });
});

describe("webApplicationJsonLd", () => {
  it("matches the spec example for mm to inches", () => {
    const tool = TOOLS.find((item) => item.href === "/convert/mm-to-inches-calculator")!;
    const data = webApplicationJsonLd(tool, "desc");
    assert.equal(data["@type"], "WebApplication");
    assert.equal(data["@id"], "https://ateamkit.com/convert/mm-to-inches-calculator#webapp");
    assert.equal(data.applicationCategory, "UtilitiesApplication");
    assert.deepEqual(data.offers, { "@type": "Offer", price: "0", priceCurrency: "USD" });
    assert.equal(data.isAccessibleForFree, true);
    assert.ok(!("aggregateRating" in data) && !("review" in data));
  });
  it("maps every category", () => {
    for (const tool of TOOLS) {
      assert.ok(webApplicationJsonLd(tool, "d").applicationCategory, tool.href);
    }
  });
});
