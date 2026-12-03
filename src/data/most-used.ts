/**
 * Home "Most used" strip. Order comes from Tool Ops (Google Search Console,
 * Sep 1 – Dec 2 2026, sorted by impressions). Entries are `category/slug`.
 * The build fails on an unknown entry or more than 8 entries (see
 * `getMostUsedTools` in src/lib/nav.ts and src/lib/nav.test.ts).
 */
export const MOST_USED = {
  source: "gsc" as "placeholder" | "gsc",
  slugs: [
    "convert/mm-to-inches-calculator",
    "math/percentage-calculator",
    "finance/date-calculator",
    "finance/pay-raise-calculator",
    "finance/time-card-calculator",
    "convert/csv-to-excel",
    "finance/percent-off-calculator",
    "finance/future-value-calculator",
  ],
};
