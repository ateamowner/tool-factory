"use client";

import { usePathname } from "next/navigation";
import { campaignSlugForPath, withCompanyUtm } from "@/lib/company-links";

/**
 * One contextual A Team quote link for tools that match a service.
 * Rendered only when a page passes it into ToolPageShell. Not used in the
 * footer or nav. Company URLs get utm_source, utm_medium, and utm_campaign
 * (the tool slug of the page it sits on).
 */
export function ServiceQuoteLink({ href }: { href: string }) {
  const pathname = usePathname();
  const trackedHref = withCompanyUtm(href, campaignSlugForPath(pathname));
  return (
    <p
      data-section="service-quote"
      className="mt-12 max-w-3xl text-base leading-7 text-text/90 sm:text-[17px]"
    >
      Need it done in Dayton?{" "}
      <a className="text-mint underline" href={trackedHref}>
        Get a quote
      </a>
      .
    </p>
  );
}
