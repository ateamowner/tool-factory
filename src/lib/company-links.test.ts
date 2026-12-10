import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  COMPANY_DOMAINS,
  campaignSlugForPath,
  companyClickParams,
  companyDomainOf,
  isCompanyUrl,
  withCompanyUtm,
} from "./company-links.ts";

describe("companyDomainOf", () => {
  it("matches every owner domain, with or without www", () => {
    for (const domain of COMPANY_DOMAINS) {
      assert.equal(companyDomainOf(`https://${domain}/x`), domain);
      assert.equal(companyDomainOf(`https://www.${domain}/x`), domain);
    }
  });
  it("does not match ateamkit, lookalikes, or third parties", () => {
    assert.equal(companyDomainOf("https://ateamkit.com/"), null);
    assert.equal(companyDomainOf("https://fakeateamcontractings.com/"), null);
    assert.equal(companyDomainOf("https://ateamcontractings.com.evil.test/"), null);
    assert.equal(companyDomainOf("https://www.finra.org/investors"), null);
    assert.equal(companyDomainOf("/home/roofing-calculator"), null);
    assert.equal(companyDomainOf("mailto:someone@example.com"), null);
    assert.equal(isCompanyUrl("https://plumberlists.com/"), true);
  });
});

describe("campaignSlugForPath", () => {
  it("uses the tool slug, or homepage for /", () => {
    assert.equal(campaignSlugForPath("/home/soft-wash-mix-calculator"), "soft-wash-mix-calculator");
    assert.equal(campaignSlugForPath("/home/soft-wash-mix-calculator/"), "soft-wash-mix-calculator");
    assert.equal(campaignSlugForPath("/home/roofing-calculator.html"), "roofing-calculator");
    assert.equal(campaignSlugForPath("/"), "homepage");
    assert.equal(campaignSlugForPath(""), "homepage");
    assert.equal(campaignSlugForPath(null), "homepage");
  });
});

describe("withCompanyUtm", () => {
  it("adds the three UTM params to the six quote links", () => {
    const links: [string, string][] = [
      ["/home/house-sq-ft-estimator", "https://ateamcontractings.com/soft-washing-dayton-ohio/"],
      ["/home/soft-wash-mix-calculator", "https://ateamcontractings.com/soft-washing-dayton-ohio/"],
      ["/home/roofing-calculator", "https://ateamcontractings.com/roof-cleaning-dayton-ohio/"],
      ["/home/roof-pitch-calculator", "https://ateamcontractings.com/roof-cleaning-dayton-ohio/"],
      ["/home/vinyl-siding-cleanability", "https://ateamcontractings.com/house-washing-dayton-ohio/"],
      ["/home/roof-algae-severity", "https://ateamcontractings.com/roof-cleaning-dayton-ohio/"],
    ];
    for (const [page, url] of links) {
      const slug = campaignSlugForPath(page);
      assert.equal(withCompanyUtm(url, slug), `${url}?utm_source=ateamkit&utm_medium=referral&utm_campaign=${slug}`);
    }
  });
  it("keeps path, existing query, and hash", () => {
    const out = withCompanyUtm("https://plumberlists.com/dayton-oh/plumbers/?page=2&sort=name#top", "homepage");
    const url = new URL(out);
    assert.equal(url.pathname, "/dayton-oh/plumbers/");
    assert.equal(url.searchParams.get("page"), "2");
    assert.equal(url.searchParams.get("sort"), "name");
    assert.equal(url.hash, "#top");
    assert.equal(url.searchParams.get("utm_campaign"), "homepage");
  });
  it("does not overwrite existing UTM values or double-add", () => {
    const once = withCompanyUtm("https://hvaclists.com/", "btu-calculator");
    assert.equal(withCompanyUtm(once, "btu-calculator"), once);
    const preset = withCompanyUtm("https://treelist.ai/?utm_source=newsletter", "x");
    assert.equal(new URL(preset).searchParams.getAll("utm_source").length, 1);
    assert.equal(new URL(preset).searchParams.get("utm_source"), "newsletter");
  });
  it("leaves third-party and internal URLs unchanged", () => {
    for (const url of [
      "https://www.finra.org/investors",
      "https://search.google.com/search-console",
      "/home/roofing-calculator",
      "https://ateamkit.com/",
    ]) {
      assert.equal(withCompanyUtm(url, "x"), url);
    }
  });
});

describe("companyClickParams", () => {
  it("builds the company_click payload with beacon transport", () => {
    assert.deepEqual(
      companyClickParams(
        "https://www.ateamcontractings.com/roof-cleaning-dayton-ohio/?utm_source=ateamkit&utm_medium=referral&utm_campaign=roofing-calculator",
        "/home/roofing-calculator",
      ),
      {
        destination_domain: "ateamcontractings.com",
        source_page: "/home/roofing-calculator",
        link_url:
          "https://www.ateamcontractings.com/roof-cleaning-dayton-ohio/?utm_source=ateamkit&utm_medium=referral&utm_campaign=roofing-calculator",
        transport_type: "beacon",
      },
    );
  });
  it("normalizes a trailing slash on source_page", () => {
    assert.equal(companyClickParams("https://solarlists.com/", "/home/roof-pitch-calculator/")?.source_page, "/home/roof-pitch-calculator");
    assert.equal(companyClickParams("https://solarlists.com/", "/")?.source_page, "/");
  });
  it("returns null for non-company links", () => {
    assert.equal(companyClickParams("https://www.fdic.gov/", "/finance/emergency-fund-calculator"), null);
    assert.equal(companyClickParams("/finance", "/"), null);
  });
});
