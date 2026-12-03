/**
 * Hand-written fuzzy matcher for the ⌘K palette (no dependencies).
 * Every query token must match (AND). Each token scores its best field and
 * the token scores are summed. Ties: most-used rank, then alphabetical.
 */

export type SearchEntry = {
  /** title */
  t: string;
  /** href */
  h: string;
  /** category id, or "hub" for category hubs */
  c: string;
  /** aliases + keyword */
  a: string[];
  /** 1-based Most used rank, or null */
  r: number | null;
};

export type SearchIndex = {
  /** category id → display name */
  cats: Record<string, string>;
  items: SearchEntry[];
};

export type FuzzyHit = {
  entry: SearchEntry;
  score: number;
  /** [start, end) ranges in the original title to highlight */
  ranges: [number, number][];
};

export const MAX_RESULTS = 12;

export function normalize(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

export function tokenize(query: string): string[] {
  const n = normalize(query);
  return n ? n.split(" ") : [];
}

function words(value: string): string[] {
  return value ? value.split(" ") : [];
}

/** Score of an in-order subsequence of `token` in `text` (25 minus gap penalty), or 0. */
export function subsequenceScore(token: string, text: string): number {
  if (token.length < 3) return 0;
  const compact = text.replace(/ /g, "");
  let best = 0;
  for (let start = compact.indexOf(token[0]); start !== -1; start = compact.indexOf(token[0], start + 1)) {
    let pos = start;
    let ok = true;
    for (let i = 1; i < token.length; i += 1) {
      const next = compact.indexOf(token[i], pos + 1);
      if (next === -1) {
        ok = false;
        break;
      }
      pos = next;
    }
    if (!ok) break;
    const gaps = pos - start + 1 - token.length;
    const score = Math.max(1, 25 - gaps * 3);
    if (score > best) best = score;
  }
  return best;
}

type Prepared = {
  entry: SearchEntry;
  title: string;
  titleWords: string[];
  aliases: string[];
  category: string;
};

function prepare(index: SearchIndex): Prepared[] {
  return index.items.map((entry) => ({
    entry,
    title: normalize(entry.t),
    titleWords: words(normalize(entry.t)),
    aliases: entry.a.map(normalize).filter(Boolean),
    category: normalize(entry.c === "hub" ? "" : (index.cats[entry.c] ?? entry.c)),
  }));
}

export function scoreToken(token: string, item: Prepared): number {
  let score = 0;
  if (item.titleWords.some((word) => word.startsWith(token))) score = 100;
  else if (item.title.includes(token)) score = 70;
  else if (
    item.aliases.some(
      (alias) => alias.startsWith(token) || words(alias).some((word) => word.startsWith(token)),
    )
  )
    score = 60;
  else if (item.aliases.some((alias) => alias.includes(token))) score = 45;
  if (score === 0 && item.category && words(item.category).some((word) => word.startsWith(token))) {
    score = 20;
  }
  if (score === 0) score = subsequenceScore(token, item.title);
  return score;
}

/** Highlight ranges for query tokens inside the original title. */
export function highlightRanges(title: string, tokens: string[]): [number, number][] {
  // Length-preserving lowercase + punctuation→space (titles are ASCII).
  const lower = title.toLowerCase().replace(/[^a-z0-9]/g, " ");
  const ranges: [number, number][] = [];
  for (const token of tokens) {
    let at = -1;
    const wordStart = new RegExp(`(^| )${token.replace(/[^a-z0-9]/g, "")}`);
    const match = wordStart.exec(lower);
    if (match) at = match.index + match[1].length;
    else at = lower.indexOf(token);
    if (at !== -1) ranges.push([at, at + token.length]);
  }
  ranges.sort((a, b) => a[0] - b[0]);
  const merged: [number, number][] = [];
  for (const range of ranges) {
    const last = merged[merged.length - 1];
    if (last && range[0] <= last[1]) last[1] = Math.max(last[1], range[1]);
    else merged.push([range[0], range[1]]);
  }
  return merged;
}

const preparedCache = new WeakMap<SearchIndex, Prepared[]>();

export function fuzzySearch(query: string, index: SearchIndex, limit = MAX_RESULTS): FuzzyHit[] {
  const tokens = tokenize(query);
  if (tokens.length === 0) return [];
  let prepared = preparedCache.get(index);
  if (!prepared) {
    prepared = prepare(index);
    preparedCache.set(index, prepared);
  }
  const hits: FuzzyHit[] = [];
  for (const item of prepared) {
    let total = 0;
    let ok = true;
    for (const token of tokens) {
      const score = scoreToken(token, item);
      if (score === 0) {
        ok = false;
        break;
      }
      total += score;
    }
    if (ok) hits.push({ entry: item.entry, score: total, ranges: [] });
  }
  hits.sort(
    (a, b) =>
      b.score - a.score ||
      (a.entry.r ?? Number.POSITIVE_INFINITY) - (b.entry.r ?? Number.POSITIVE_INFINITY) ||
      a.entry.t.localeCompare(b.entry.t),
  );
  return hits.slice(0, limit).map((hit) => ({
    ...hit,
    ranges: highlightRanges(hit.entry.t, tokens),
  }));
}
