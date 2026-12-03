#!/usr/bin/env node
/**
 * Redesign QA (plan v2 items 12–18). Run after `npm run build`:
 *   node scripts/verify-redesign.mjs <baseline-out-dir> [out-dir]
 * The baseline is a `next build` output of `main` captured before the change.
 * Exits 1 when any hard check fails. No dependencies.
 */
import { readFile, readdir, stat } from "node:fs/promises";
import { join, relative } from "node:path";
import { gzipSync } from "node:zlib";

const BASE = process.argv[2];
const OUT = process.argv[3] ?? "out";
if (!BASE) {
  console.error("usage: node scripts/verify-redesign.mjs <baseline-out-dir> [out-dir]");
  process.exit(2);
}

const ORIGIN = "https://ateamkit.com";
const GUIDE = "/seo/best-free-seo-tools-2027";
const FILE_TOOLS = new Set([
  "/convert/png-to-jpg",
  "/convert/heic-to-png",
  "/convert/heic-to-pdf",
  "/convert/excel-to-pdf",
  "/convert/csv-to-excel",
  "/convert/json-to-csv",
]);
const results = [];
function check(name, ok, detail = "") {
  results.push({ name, ok, detail });
}

async function walk(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await walk(full)));
    else out.push(full);
  }
  return out;
}

const decode = (s) =>
  s
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&");
const textOf = (html) =>
  decode(
    html
      .replace(/<script[\s\S]*?<\/script>/gi, " ")
      .replace(/<style[\s\S]*?<\/style>/gi, " ")
      .replace(/<svg[\s\S]*?<\/svg>/gi, " ")
      .replace(/<!--[\s\S]*?-->/g, " ")
      .replace(/<[^>]+>/g, " "),
  )
    .replace(/\s+/g, " ")
    .trim();
const words = (t) => (t ? t.split(" ").filter((w) => /[\p{L}\p{N}]/u.test(w)).length : 0);

function routeOf(file, root) {
  const rel = "/" + relative(root, file).replace(/\\/g, "/");
  if (rel === "/index.html") return "/";
  return rel.replace(/\.html$/, "");
}

async function pages(root) {
  const files = (await walk(root)).filter((f) => f.endsWith(".html"));
  const all = files.map((f) => "/" + relative(root, f));
  const map = new Map();
  for (const f of files) {
    const rel = "/" + relative(root, f);
    if (rel !== "/index.html" && rel.endsWith("/index.html")) continue; // GitHub Pages copies
    if (rel === "/404.html" || rel.startsWith("/_not-found")) continue;
    if (/^\/google[0-9a-f]+\.html$/.test(rel)) continue; // Search Console verification file
    map.set(routeOf(f, root), await readFile(f, "utf8"));
  }
  return { all: all.sort(), map };
}

function parse(html) {
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1] ?? null;
  const title = decode(html.match(/<title>([\s\S]*?)<\/title>/)?.[1] ?? "");
  const description = decode(html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? "");
  const robots = html.match(/<meta name="robots" content="([^"]*)"/)?.[1] ?? null;
  const main = html.match(/<main[\s\S]*?<\/main>/)?.[0] ?? "";
  const ld = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  const jsonld = [];
  let jsonOk = true;
  for (const raw of ld) {
    try {
      jsonld.push(JSON.parse(raw));
    } catch {
      jsonOk = false;
    }
  }
  const types = jsonld.flatMap((d) => (d["@graph"] ? d["@graph"] : [d])).map((d) => d["@type"]);
  const faq = jsonld.find((d) => d["@type"] === "FAQPage");
  const headings = [...html.matchAll(/<h([1-6])\b/g)].map((m) => Number(m[1]));
  const hrefs = [...html.matchAll(/<a\b[^>]*\shref="([^"]+)"/g)].map((m) => decode(m[1]));
  const scripts = [...html.matchAll(/<script\b[^>]*\ssrc="([^"]+)"/g)].map((m) => m[1]);
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  return { canonical, title, description, robots, main, jsonld, jsonOk, types, faq, headings, hrefs, scripts, ids, html };
}

const base = await pages(BASE);
const next = await pages(OUT);

// ---------- URLs / canonicals / content ----------
const setA = JSON.stringify(base.all);
const setB = JSON.stringify(next.all);
check("Built HTML route set identical to baseline", setA === setB, setA === setB ? `${next.all.length} html files` : `added: ${next.all.filter((x) => !base.all.includes(x)).join(", ")} removed: ${base.all.filter((x) => !next.all.includes(x)).join(", ")}`);
{
  const a = await readFile(join(BASE, "robots.txt"));
  const b = await readFile(join(OUT, "robots.txt"));
  check("robots.txt byte-identical", a.equals(b));
  // sitemap.ts stamps <lastmod> with the build time, so compare with it masked.
  const mask = (t) => t.replace(/<lastmod>[^<]*<\/lastmod>/g, "<lastmod>BUILD_TIME</lastmod>");
  const sa = await readFile(join(BASE, "sitemap.xml"), "utf8");
  const sb = await readFile(join(OUT, "sitemap.xml"), "utf8");
  check("sitemap.xml byte-identical (build-time <lastmod> masked)", mask(sa) === mask(sb), `${(sb.match(/<loc>/g) ?? []).length} URLs`);
}

const parsedBase = new Map([...base.map].map(([r, h]) => [r, parse(h)]));
const parsedNext = new Map([...next.map].map(([r, h]) => [r, parse(h)]));
const routes = [...parsedNext.keys()].sort();
const routeSet = new Set([...parsedBase.keys()]);
const toolRoutes = routes.filter((r) => r.split("/").length === 3 && r !== GUIDE && parsedBase.get(r)?.faq);

const canonDiff = routes.filter((r) => parsedBase.get(r)?.canonical !== parsedNext.get(r).canonical);
check("Every canonical identical to baseline", canonDiff.length === 0, canonDiff.slice(0, 5).join(", "));
const badCanon = routes.filter((r) => {
  const c = parsedNext.get(r).canonical;
  if (!c) return true;
  if (!c.startsWith(ORIGIN)) return true;
  return r === "/" ? c !== `${ORIGIN}/` : c.endsWith("/");
});
check("Canonicals absolute https://ateamkit.com, slashless (home keeps /)", badCanon.length === 0, badCanon.join(", "));

const badLinks = new Set();
for (const r of routes) {
  for (const href of parsedNext.get(r).hrefs) {
    if (!href.startsWith("/") || href.startsWith("//")) continue;
    const path = href.split("#")[0].split("?")[0];
    if (!path) continue;
    if ((path !== "/" && path.endsWith("/")) || !routeSet.has(path)) badLinks.add(`${r} → ${href}`);
  }
}
check("No internal <a href> adds a new path or trailing slash", badLinks.size === 0, [...badLinks].slice(0, 8).join(" | "));

// Page content = <main> minus tool-card link lists (home/hub grids and
// related tools). Related tools is capped at 6 and card CTA buttons are removed
// by the spec, so those are reported separately rather than counted as "cut".
const contentOf = (main) =>
  main
    .replace(/<section[^>]*aria-labelledby="related-heading"[\s\S]*?<\/section>/g, " ")
    .replace(/<article[\s\S]*?<\/article>/g, " ")
    .replace(/<a[^>]*class="tool-card"[\s\S]*?<\/a>/g, " ");
const wc = [];
for (const r of routes) {
  const a = words(textOf(contentOf(parsedBase.get(r).main)));
  const b = words(textOf(contentOf(parsedNext.get(r).main)));
  const fa = words(textOf(parsedBase.get(r).main));
  const fb = words(textOf(parsedNext.get(r).main));
  wc.push({ r, a, b, pct: a ? b / a : 1, fa, fb });
}
const lowWc = wc.filter((x) => x.pct < 0.98);
check("Page content word count ≥ 98% of baseline on every page (excl. card lists)", lowWc.length === 0, lowWc.map((x) => `${x.r} ${x.b}/${x.a} (${(x.pct * 100).toFixed(1)}%)`).join(" | "));
{
  const sumA = wc.reduce((n, x) => n + x.fa, 0);
  const sumB = wc.reduce((n, x) => n + x.fb, 0);
  const minFull = wc.reduce((m, x) => (x.fa && x.fb / x.fa < m.p ? { p: x.fb / x.fa, r: x.r } : m), { p: 1, r: "" });
  check("Full <main> word count incl. card lists (info: related capped at 6, CTA buttons removed)", true, `total ${sumB}/${sumA} (${((sumB / sumA) * 100).toFixed(1)}%), lowest ${minFull.r} ${(minFull.p * 100).toFixed(1)}%`);
}
const faqDiff = toolRoutes.filter((r) => {
  const q = (p) => JSON.stringify((p.faq?.mainEntity ?? []).map((e) => e.name).sort());
  return q(parsedBase.get(r)) !== q(parsedNext.get(r));
});
check("FAQ question set identical per page", faqDiff.length === 0, faqDiff.join(", "));

const h1Bad = routes.filter((r) => parsedNext.get(r).headings.filter((h) => h === 1).length !== 1);
check("Exactly one <h1> per page", h1Bad.length === 0, h1Bad.join(", "));
const skips = (hs) => hs.some((h, i) => i > 0 && h > hs[i - 1] + 1) || hs[0] !== 1;
const skipNew = routes.filter((r) => skips(parsedNext.get(r).headings));
const skipBase = routes.filter((r) => skips(parsedBase.get(r).headings));
check("Heading levels never skip", skipNew.length === 0, `new: ${skipNew.length} (${skipNew.slice(0, 6).join(", ")}) · baseline had ${skipBase.length}`);

// ---------- Titles ----------
const titlePattern = /^.+ \| (Free, No Sign-up|Free) \| ateamkit$/;
const badTitles = toolRoutes.filter((r) => !titlePattern.test(parsedNext.get(r).title) || parsedNext.get(r).title.length > 65);
check("Tool titles match pattern and ≤ 65 chars", badTitles.length === 0, badTitles.join(", "));
const allTitles = routes.map((r) => parsedNext.get(r).title);
check("All titles unique", new Set(allTitles).size === allTitles.length);
const over60 = toolRoutes.filter((r) => parsedNext.get(r).title.length > 60).map((r) => `${parsedNext.get(r).title} (${parsedNext.get(r).title.length})`);
check("Tool titles > 60 chars (listed, not a failure)", true, over60.length ? over60.join(" | ") : "none");
const descDiff = routes.filter((r) => parsedBase.get(r).description !== parsedNext.get(r).description);
check("Meta descriptions identical to baseline", descDiff.length === 0, descDiff.join(", "));

// ---------- Schema ----------
const schemaBad = [];
for (const r of toolRoutes) {
  const p = parsedNext.get(r);
  const app = p.jsonld.find((d) => d["@type"] === "WebApplication");
  const ok =
    p.jsonOk &&
    app &&
    app.offers?.["@type"] === "Offer" &&
    app.offers?.price === "0" &&
    app.offers?.priceCurrency === "USD" &&
    app.url === `${ORIGIN}${r}` &&
    p.types.includes("BreadcrumbList") &&
    p.types.includes("FAQPage");
  if (!ok) schemaBad.push(r);
}
check(`Each tool page has WebApplication(+Offer 0 USD), BreadcrumbList, FAQPage (${toolRoutes.length} pages)`, schemaBad.length === 0, schemaBad.join(", "));
const jsonBad = routes.filter((r) => !parsedNext.get(r).jsonOk);
check("All JSON-LD parses", jsonBad.length === 0, jsonBad.join(", "));
const ratingFiles = routes.filter((r) => /aggregateRating|"review"/.test(parsedNext.get(r).jsonld.map((d) => JSON.stringify(d)).join("")));
check("No aggregateRating / review anywhere", ratingFiles.length === 0, ratingFiles.join(", "));
const faqVisBad = [];
for (const r of toolRoutes) {
  const p = parsedNext.get(r);
  const sec = p.html.match(/<section id="faq"[\s\S]*?<\/section>/)?.[0] ?? "";
  const qs = [...sec.matchAll(/<h3[^>]*>([\s\S]*?)<\/h3>\s*<p[^>]*>([\s\S]*?)<\/p>/g)].map((m) => [textOf(m[1]), textOf(m[2])]);
  const ld = (p.faq?.mainEntity ?? []).map((e) => [e.name.replace(/\s+/g, " ").trim(), e.acceptedAnswer.text.replace(/\s+/g, " ").trim()]);
  if (JSON.stringify(qs) !== JSON.stringify(ld)) faqVisBad.push(r);
}
check("FAQPage Q&A equals visible FAQ text on every tool page", faqVisBad.length === 0, faqVisBad.join(", "));
const pairs = new Map();
const dupPairs = [];
for (const r of toolRoutes) {
  for (const e of parsedNext.get(r).faq?.mainEntity ?? []) {
    const key = `${e.name}\u0000${e.acceptedAnswer.text}`;
    if (pairs.has(key) && pairs.get(key) !== r) dupPairs.push(`${pairs.get(key)} & ${r}: ${e.name}`);
    else pairs.set(key, r);
  }
}
{
  // FAQ text is locked for this PR; flag pairs that already existed on main.
  const basePairs = new Map();
  for (const r of toolRoutes) for (const e of parsedBase.get(r).faq?.mainEntity ?? []) {
    const key = `${e.name}\u0000${e.acceptedAnswer.text}`;
    basePairs.set(key, (basePairs.get(key) ?? 0) + 1);
  }
  const preExisting = [...basePairs.values()].filter((n) => n > 1).length;
  check("No two tools share an identical FAQ question+answer pair", dupPairs.length === 0, `${dupPairs.length} duplicate pair(s) (${preExisting} already on main; FAQ text is locked in this PR): ${dupPairs.slice(0, 5).join(" | ")}`);
}
{
  const home = parsedNext.get("/");
  const list = home.jsonld.flatMap((d) => d["@graph"] ?? [d]).find((d) => d["@type"] === "ItemList");
  const strip = home.html.match(/<section[^>]*aria-labelledby="most-used-heading"[\s\S]*?<\/section>/)?.[0] ?? "";
  const heading = textOf(strip.match(/<h2[^>]*>([\s\S]*?)<\/h2>/)?.[1] ?? "");
  const visible = [...strip.matchAll(/<a[^>]*href="([^"]+)"/g)].map((m) => `${ORIGIN}${m[1]}`);
  const ld = (list?.itemListElement ?? []).map((i) => i.url);
  check("Home ItemList equals visible Most used strip (name = heading)", list && list.name === heading && JSON.stringify(ld) === JSON.stringify(visible), `heading "${heading}", ${visible.length} items`);
}

// ---------- Template ----------
const orderBad = [];
for (const r of toolRoutes) {
  const ids = parsedNext.get(r).ids;
  const seq = ["tool-panel", "runs-in-browser", "howto", "examples", "faq", "related"].map((id) => ids.indexOf(id));
  const present = seq.filter((i, k) => !(k === 3 && i === -1));
  const ok = present.every((i) => i !== -1) && present.every((i, k) => k === 0 || i > present[k - 1]);
  if (!ok) orderBad.push(r);
}
check("DOM order #tool-panel < #runs-in-browser < #howto < #examples? < #faq < #related", orderBad.length === 0, orderBad.join(", "));
const adCount = routes.map((r) => [r, (parsedNext.get(r).html.match(/data-ad-slot="placeholder"/g) ?? []).length]);
const adBad = adCount.filter(([, n]) => n > 3);
check("≤ 3 ad placeholders per page", adBad.length === 0, adBad.map(([r, n]) => `${r}:${n}`).join(", "));
{
  const files = await walk(OUT);
  const hits = [];
  for (const f of files) {
    if (!/\.(html|js|txt|json|css)$/.test(f)) continue;
    const t = await readFile(f, "utf8");
    for (const bad of ["ca-pub-", "adsbygoogle", "pagead", "googlesyndication"]) if (t.includes(bad)) hits.push(`${relative(OUT, f)}:${bad}`);
  }
  check("No ca-pub-/adsbygoogle/pagead/googlesyndication in any built file", hits.length === 0, hits.slice(0, 5).join(", "));
}
const relBad = toolRoutes.filter((r) => {
  const sec = parsedNext.get(r).html.match(/<section id="related"[\s\S]*?<\/section>/)?.[0] ?? "";
  const n = (sec.match(/class="tool-card"/g) ?? []).length;
  return n < 1 || n > 6;
});
check("Related tools 1–6 per tool page", relBad.length === 0, relBad.join(", "));

// ---------- Sidebar ----------
{
  const p = parsedNext.get("/convert/mm-to-inches-calculator").html;
  const aside = p.match(/<aside class="site-sidebar"[\s\S]*?<\/aside>/)?.[0] ?? "";
  const counts = [...aside.matchAll(/<span class="nav-count">(\d+)/g)].map((m) => Number(m[1]));
  const expanded = /aria-current="page"[^>]*>Mm to Inches/.test(aside) || /href="\/convert\/mm-to-inches-calculator"[^>]*aria-current="page"/.test(aside) || /aria-current="page"[^>]*href="\/convert\/mm-to-inches-calculator"/.test(aside);
  check("Sidebar counts in static HTML (finance/seo/dev/convert/home/math)", counts.length === 6, counts.join("/"));
  check("Active category expanded + aria-current in static HTML", expanded && /aria-current="true"[^>]*>|href="\/convert"[^>]*aria-current="true"|aria-current="true"[^>]*href="\/convert"/.test(aside));
}

// ---------- Drop zone scope ----------
{
  const withZone = routes.filter((r) => parsedNext.get(r).html.includes('class="dropzone"'));
  const ok = withZone.length === FILE_TOOLS.size && withZone.every((r) => FILE_TOOLS.has(r));
  check("Drop zone only on the 6 /convert file tools", ok, withZone.join(", "));
}

// ---------- Robots ----------
{
  const noindex = routes.filter((r) => /noindex/.test(parsedNext.get(r).robots ?? ""));
  const preview = process.env.NEXT_PUBLIC_PREVIEW === "1";
  check(preview ? "Preview build: every page noindex" : "Production build: no page noindex", preview ? noindex.length === routes.length : noindex.length === 0, `${noindex.length} noindex pages`);
}

// ---------- Sizes ----------
async function gz(root, src) {
  try {
    const buf = await readFile(join(root, src.replace(/^\//, "").split("?")[0]));
    return gzipSync(buf).length;
  } catch {
    return 0;
  }
}
async function jsFor(root, parsed, r) {
  let total = 0;
  for (const s of parsed.get(r).scripts) total += await gz(root, s);
  return total;
}
const sizeRows = [];
for (const [label, r] of [["home", "/"], ["hub", "/finance"], ["tool", "/convert/mm-to-inches-calculator"], ["tool (file)", "/convert/png-to-jpg"], ["tool", "/dev/json-formatter"], ["tool", "/finance/tip-calculator"]]) {
  sizeRows.push({ label, r, base: await jsFor(BASE, parsedBase, r), next: await jsFor(OUT, parsedNext, r) });
}
const jsBad = sizeRows.filter((x) => x.next > x.base);
check("First-load JS per page ≤ baseline", jsBad.length === 0, sizeRows.map((x) => `${x.r}: ${(x.base / 1024).toFixed(1)} → ${(x.next / 1024).toFixed(1)} KB gz`).join(" | "));
{
  const idx = gzipSync(await readFile(join(OUT, "search-index.json"))).length;
  check("search-index.json ≤ 8 KB gz", idx <= 8192, `${(idx / 1024).toFixed(2)} KB gz`);
  const chunks = (await walk(join(OUT, "_next"))).filter((f) => f.endsWith(".js"));
  let paletteChunk = null;
  for (const f of chunks) {
    const t = await readFile(f, "utf8");
    if (t.includes("search-index.json") && t.includes("No tool matches")) paletteChunk = f;
  }
  const firstLoad = new Set(routes.flatMap((r) => parsedNext.get(r).scripts.map((s) => s.split("?")[0])));
  const rel = paletteChunk ? "/" + relative(OUT, paletteChunk) : null;
  const size = paletteChunk ? gzipSync(await readFile(paletteChunk)).length : 0;
  check("Palette chunk lazy (not in any page's <script src>) and ≤ 8 KB gz", rel && !firstLoad.has(rel) && size <= 8192, `${rel} ${(size / 1024).toFixed(2)} KB gz`);
  const css = (await walk(join(OUT, "_next"))).filter((f) => f.endsWith(".css"));
  let cssGz = 0;
  for (const f of css) cssGz += gzipSync(await readFile(f)).length;
  check("CSS ≤ 12 KB gz (one file)", cssGz <= 12288 && css.length === 1, `${css.length} file(s), ${(cssGz / 1024).toFixed(2)} KB gz`);
  const tools = await stat(join(OUT, "search-index.json"));
  void tools;
}

// ---------- Report ----------
let failed = 0;
for (const r of results) {
  if (!r.ok) failed += 1;
  console.log(`${r.ok ? "PASS" : "FAIL"}  ${r.name}${r.detail ? `\n      ${r.detail}` : ""}`);
}
console.log(`\n${results.length - failed}/${results.length} checks passed`);
process.exit(failed ? 1 : 0);
