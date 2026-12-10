import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";

export const PUBLIC_SITE_ORIGIN = "https://ateamkit.com";
export const HOMEPAGE_URL = `${PUBLIC_SITE_ORIGIN}/`;

export type SeoRule =
  | "trailing-slash"
  | "missing-file"
  | "canonical-mismatch"
  | "missing-faq"
  | "description-too-long";

/** Longest meta description a tool page may ship (Google truncates longer snippets). */
export const MAX_META_DESCRIPTION = 160;

export type SeoViolation = {
  rule: SeoRule;
  url: string;
  detail: string;
};

export type BuiltPage = {
  pathname: string;
  file: string;
};

export function parseSitemapLocs(xml: string): string[] {
  const locs: string[] = [];
  const re = /<loc>\s*([^<]+?)\s*<\/loc>/gi;
  let match: RegExpExecArray | null;
  while ((match = re.exec(xml))) {
    locs.push(match[1].trim());
  }
  return locs;
}

export function extractCanonical(html: string): string | null {
  const tags = html.match(/<link\b[^>]*>/gi) ?? [];
  for (const tag of tags) {
    const rel = tag.match(/\brel\s*=\s*(["'])([^"']*)\1/i);
    if (!rel || rel[2].toLowerCase() !== "canonical") continue;
    const href = tag.match(/\bhref\s*=\s*(["'])([^"']*)\1/i);
    if (href) return href[2].trim();
  }
  return null;
}

function decodeHtmlEntities(text: string): string {
  return text
    .replace(/&#x([0-9a-f]+);/gi, (_, hex: string) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec: string) => String.fromCodePoint(Number(dec)))
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");
}

/** The page's `<meta name="description">` content, entity-decoded, or null. */
export function extractMetaDescription(html: string): string | null {
  const tags = html.match(/<meta\b[^>]*>/gi) ?? [];
  for (const tag of tags) {
    const name = tag.match(/\bname\s*=\s*(["'])([^"']*)\1/i);
    if (!name || name[2].toLowerCase() !== "description") continue;
    const content = tag.match(/\bcontent\s*=\s*"([^"]*)"/i) ?? tag.match(/\bcontent\s*=\s*'([^']*)'/i);
    if (content) return decodeHtmlEntities(content[1]);
  }
  return null;
}

export function hasFaqPageJsonLd(html: string): boolean {
  const re =
    /<script\b[^>]*type\s*=\s*(["'])application\/ld\+json\1[^>]*>([\s\S]*?)<\/script>/gi;
  let match: RegExpExecArray | null;
  while ((match = re.exec(html))) {
    const raw = match[2].trim();
    if (!raw) continue;
    try {
      if (containsType(JSON.parse(raw), "FAQPage")) return true;
    } catch {
      // Ignore malformed JSON-LD blocks and keep scanning.
    }
  }
  return false;
}

function containsType(data: unknown, type: string): boolean {
  if (data == null) return false;
  if (Array.isArray(data)) return data.some((item) => containsType(item, type));
  if (typeof data !== "object") return false;
  const record = data as Record<string, unknown>;
  const value = record["@type"];
  if (value === type) return true;
  if (Array.isArray(value) && value.includes(type)) return true;
  if (record["@graph"] != null) return containsType(record["@graph"], type);
  return false;
}

/** True when a sitemap or canonical URL uses a trailing slash other than the homepage. */
export function hasDisallowedTrailingSlash(
  url: string,
  homepageUrl = HOMEPAGE_URL,
): boolean {
  if (url === homepageUrl) return false;
  try {
    const parsed = new URL(url);
    return parsed.pathname.length > 1 && parsed.pathname.endsWith("/");
  } catch {
    return false;
  }
}

export function pathnameFromSiteUrl(url: string, origin = PUBLIC_SITE_ORIGIN): string {
  const parsed = new URL(url, origin);
  if (parsed.pathname === "/" || parsed.pathname === "") return "/";
  return parsed.pathname.replace(/\/+$/, "");
}

export function publicUrlForPath(pathname: string, origin = PUBLIC_SITE_ORIGIN): string {
  if (pathname === "/" || pathname === "") return `${origin}/`;
  const path = pathname.startsWith("/") ? pathname : `/${pathname}`;
  return `${origin}${path.replace(/\/+$/, "")}`;
}

export function resolveBuiltPage(outDir: string, siteUrl: string): string | null {
  let pathname: string;
  try {
    pathname = pathnameFromSiteUrl(siteUrl);
  } catch {
    return null;
  }
  const candidates =
    pathname === "/"
      ? [join(outDir, "index.html")]
      : [
          join(outDir, pathname.slice(1), "index.html"),
          join(outDir, `${pathname.slice(1)}.html`),
        ];
  return candidates.find((file) => existsSync(file)) ?? null;
}


/** True for exported Next.js pages; false for tokens like Google HTML verification files. */
export function isHtmlDocument(html: string): boolean {
  return /<!doctype\s+html|<html[\s>]/i.test(html);
}

export function listBuiltPages(outDir: string): BuiltPage[] {
  const byPath = new Map<string, string>();

  function consider(pathname: string, file: string) {
    const existing = byPath.get(pathname);
    if (!existing) {
      byPath.set(pathname, file);
      return;
    }
    // Prefer directory/index.html — that is what GitHub Pages serves at the path.
    if (file.endsWith("index.html") && !existing.endsWith("index.html")) {
      byPath.set(pathname, file);
    }
  }

  function walk(dir: string) {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      if (entry.name === "_next" || entry.name.startsWith(".")) continue;
      const full = join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(full);
        continue;
      }
      if (!entry.name.endsWith(".html")) continue;
      const rel = relative(outDir, full).replaceAll("\\", "/");
      if (
        rel === "404.html" ||
        rel === "404/index.html" ||
        rel === "_not-found.html" ||
        rel === "_not-found/index.html"
      ) {
        continue;
      }
      let pathname: string;
      if (rel === "index.html") pathname = "/";
      else if (rel.endsWith("/index.html")) pathname = `/${rel.slice(0, -"/index.html".length)}`;
      else pathname = `/${rel.slice(0, -".html".length)}`;
      if (!isHtmlDocument(readFileSync(full, "utf8"))) continue;
      consider(pathname, full);
    }
  }

  walk(outDir);
  return [...byPath.entries()]
    .map(([pathname, file]) => ({ pathname, file }))
    .sort((a, b) => a.pathname.localeCompare(b.pathname));
}

export function formatViolations(violations: SeoViolation[]): string {
  return violations.map((item) => `[${item.rule}] ${item.url}: ${item.detail}`).join("\n");
}

function normalizeToolPath(path: string): string {
  const trimmed = path.trim() || "/";
  const withSlash = trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
  return withSlash === "/" ? "/" : withSlash.replace(/\/+$/, "");
}

export function checkBuildSeo({
  outDir,
  toolPathnames,
  origin = PUBLIC_SITE_ORIGIN,
  homepageUrl = HOMEPAGE_URL,
}: {
  outDir: string;
  toolPathnames: Iterable<string>;
  origin?: string;
  homepageUrl?: string;
}): SeoViolation[] {
  const toolPaths = new Set([...toolPathnames].map(normalizeToolPath));
  const sitemapPath = join(outDir, "sitemap.xml");
  const violations: SeoViolation[] = [];

  if (!existsSync(sitemapPath)) {
    violations.push({
      rule: "missing-file",
      url: `${origin}/sitemap.xml`,
      detail: `${sitemapPath} is missing; run npm run build first`,
    });
    return violations;
  }

  const locs = parseSitemapLocs(readFileSync(sitemapPath, "utf8"));
  const sitemapSet = new Set(locs);

  for (const loc of locs) {
    if (hasDisallowedTrailingSlash(loc, homepageUrl)) {
      violations.push({
        rule: "trailing-slash",
        url: loc,
        detail: "sitemap URL has a trailing slash",
      });
    }

    const file = resolveBuiltPage(outDir, loc);
    if (!file) {
      violations.push({
        rule: "missing-file",
        url: loc,
        detail: "no built HTML file for this sitemap path (would not 200)",
      });
    }
  }

  for (const page of listBuiltPages(outDir)) {
    const expectedUrl = publicUrlForPath(page.pathname, origin);
    const html = readFileSync(page.file, "utf8");
    const canonical = extractCanonical(html);

    if (canonical && hasDisallowedTrailingSlash(canonical, homepageUrl)) {
      violations.push({
        rule: "trailing-slash",
        url: canonical,
        detail: "page canonical has a trailing slash",
      });
    }

    if (canonical !== expectedUrl || !sitemapSet.has(expectedUrl)) {
      const detail = !canonical
        ? "page is missing a canonical tag that matches its sitemap URL"
        : !sitemapSet.has(expectedUrl)
          ? `canonical ${JSON.stringify(canonical)} does not exactly match a sitemap URL`
          : `canonical ${JSON.stringify(canonical)} does not exactly match sitemap URL`;
      violations.push({
        rule: "canonical-mismatch",
        url: expectedUrl,
        detail,
      });
    }

    if (toolPaths.has(page.pathname) && !hasFaqPageJsonLd(html)) {
      violations.push({
        rule: "missing-faq",
        url: expectedUrl,
        detail: "tool page is missing FAQPage JSON-LD",
      });
    }

    if (toolPaths.has(page.pathname)) {
      const description = extractMetaDescription(html);
      if (description !== null && [...description].length > MAX_META_DESCRIPTION) {
        violations.push({
          rule: "description-too-long",
          url: expectedUrl,
          detail: `meta description is ${[...description].length} characters (max ${MAX_META_DESCRIPTION})`,
        });
      }
    }
  }

  return dedupeViolations(violations);
}

function dedupeViolations(violations: SeoViolation[]): SeoViolation[] {
  const seen = new Set<string>();
  const unique: SeoViolation[] = [];
  for (const item of violations) {
    const key = `${item.rule}\0${item.url}\0${item.detail}`;
    if (seen.has(key)) continue;
    seen.add(key);
    unique.push(item);
  }
  return unique;
}
