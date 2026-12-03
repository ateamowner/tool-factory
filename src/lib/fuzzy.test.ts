import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { fuzzySearch, highlightRanges, normalize, subsequenceScore, tokenize } from "./fuzzy.ts";
import { mostUsedRank } from "./nav.ts";
import { buildSearchIndex } from "./search.ts";
import { CATEGORIES, CATEGORY_ORDER, TOOLS } from "./tools.ts";

const index = buildSearchIndex(CATEGORIES, CATEGORY_ORDER, TOOLS, mostUsedRank);
const hrefs = (query: string) => fuzzySearch(query, index).map((hit) => hit.entry.h);

describe("fuzzy palette search (required cases)", () => {
  it("`mm in` → mm to inches first", () => {
    assert.equal(hrefs("mm in")[0], "/convert/mm-to-inches-calculator");
  });
  it("`mm to inches` → mm to inches first", () => {
    assert.equal(hrefs("mm to inches")[0], "/convert/mm-to-inches-calculator");
  });
  it("`jsn` → JSON Formatter in the top 3", () => {
    assert.ok(hrefs("jsn").slice(0, 3).includes("/dev/json-formatter"), hrefs("jsn").join(","));
  });
  it("`watts amps` → watts to amps first", () => {
    assert.equal(hrefs("watts amps")[0], "/convert/watts-to-amps");
  });
  it("`heic` → HEIC to PNG and HEIC to PDF", () => {
    const top = hrefs("heic").slice(0, 2).sort();
    assert.deepEqual(top, ["/convert/heic-to-pdf", "/convert/heic-to-png"]);
  });
  it("`tip` → Tip Calculator first", () => {
    assert.equal(hrefs("tip")[0], "/finance/tip-calculator");
  });
  it("`xyzzy` → empty state", () => {
    assert.deepEqual(hrefs("xyzzy"), []);
  });
});

describe("fuzzy helpers", () => {
  it("normalizes case, diacritics and punctuation", () => {
    assert.equal(normalize("  Café — 403(b)! "), "cafe 403 b");
    assert.deepEqual(tokenize("MM→in"), ["mm", "in"]);
    assert.deepEqual(tokenize("   "), []);
  });
  it("requires every token to match (AND)", () => {
    assert.deepEqual(hrefs("tip xyzzy"), []);
  });
  it("caps results at 12", () => {
    assert.ok(hrefs("calculator").length <= 12);
    assert.equal(hrefs("calculator").length, 12);
  });
  it("scores subsequences only for tokens of 3+ chars", () => {
    assert.equal(subsequenceScore("js", "json formatter"), 0);
    assert.ok(subsequenceScore("jsn", "json formatter") > 0);
    assert.equal(subsequenceScore("zzz", "json formatter"), 0);
  });
  it("finds hubs by name", () => {
    assert.equal(hrefs("finance tools")[0], "/finance");
  });
  it("highlights matched title characters", () => {
    assert.deepEqual(highlightRanges("Mm to Inches Calculator", ["mm", "in"]), [
      [0, 2],
      [6, 8],
    ]);
  });
  it("breaks ties by most-used rank", () => {
    const hits = fuzzySearch("calculator", index);
    assert.equal(hits[0].entry.h, "/convert/mm-to-inches-calculator");
  });
});
