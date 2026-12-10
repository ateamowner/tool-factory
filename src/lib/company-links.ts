/**
 * The owner's own sites linked from ateamkit. Clicks on links to these domains
 * get UTM tracking and fire the GA4 `company_click` event.
 */
export const COMPANY_DOMAINS: readonly string[] = [
  "ateamcontractings.com",
  "plumberlists.com",
  "hvaclists.com",
  "roofinglists.com",
  "solarlists.com",
  "treelist.ai",
  "daytonpainters.com",
];

export const COMPANY_UTM_SOURCE = "ateamkit";
export const COMPANY_UTM_MEDIUM = "referral";
export const COMPANY_CLICK_EVENT = "company_click";

export type CompanyClickParams = {
  destination_domain: string;
  source_page: string;
  link_url: string;
  transport_type: "beacon";
};

function normalizeHost(hostname: string): string {
  return hostname.toLowerCase().replace(/^www\./, "").replace(/\.$/, "");
}

/** The matching company domain (without www.) for an absolute URL, or null. */
export function companyDomainOf(href: string): string | null {
  let url: URL;
  try {
    url = new URL(href);
  } catch {
    return null;
  }
  if (url.protocol !== "https:" && url.protocol !== "http:") return null;
  const host = normalizeHost(url.hostname);
  return COMPANY_DOMAINS.find((domain) => host === domain) ?? null;
}

export function isCompanyUrl(href: string): boolean {
  return companyDomainOf(href) !== null;
}

/**
 * utm_campaign for the page the link sits on: "homepage" for /, otherwise the
 * last path segment (the tool slug), lower-cased.
 */
export function campaignSlugForPath(pathname: string | null | undefined): string {
  const parts = (pathname ?? "").split("/").filter(Boolean);
  const last = parts[parts.length - 1];
  if (!last) return "homepage";
  return last.toLowerCase().replace(/\.html?$/, "");
}

/**
 * Add utm_source=ateamkit, utm_medium=referral, utm_campaign=<campaign> to a
 * company URL. Path, other query params, and the hash are kept. Existing UTM
 * values are not overwritten. Non-company URLs are returned unchanged.
 */
export function withCompanyUtm(href: string, campaign: string): string {
  if (!isCompanyUrl(href)) return href;
  const url = new URL(href);
  const utm: Record<string, string> = {
    utm_source: COMPANY_UTM_SOURCE,
    utm_medium: COMPANY_UTM_MEDIUM,
    utm_campaign: campaign,
  };
  for (const [key, value] of Object.entries(utm)) {
    if (!url.searchParams.has(key)) url.searchParams.append(key, value);
  }
  return url.toString();
}

/** Normalize a path to the site's canonical form: no trailing slash except "/". */
export function normalizeSourcePage(pathname: string | null | undefined): string {
  let path = (pathname ?? "").split(/[?#]/)[0];
  if (!path.startsWith("/")) path = `/${path}`;
  path = path.replace(/\.html?$/, "").replace(/\/+$/, "");
  return path === "" ? "/" : path;
}

export function companyClickParams(linkUrl: string, sourcePage: string): CompanyClickParams | null {
  const domain = companyDomainOf(linkUrl);
  if (!domain) return null;
  return {
    destination_domain: domain,
    source_page: normalizeSourcePage(sourcePage),
    link_url: linkUrl,
    transport_type: "beacon",
  };
}
