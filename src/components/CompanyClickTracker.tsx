"use client";

import { useEffect } from "react";
import { COMPANY_CLICK_EVENT, companyClickParams } from "@/lib/company-links";

type Gtag = (...args: unknown[]) => void;

/**
 * One delegated click listener (capture phase) for every link to a company
 * site. Sends GA4 `company_click` via gtag with transport_type beacon.
 * If gtag is missing (preview builds, blocked scripts), it does nothing and
 * never blocks navigation.
 */
export function CompanyClickTracker() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest("a[href]");
      if (!anchor) return;
      const href = (anchor as HTMLAnchorElement).href;
      const params = companyClickParams(href, window.location.pathname);
      if (!params) return;
      const gtag = (window as unknown as { gtag?: Gtag }).gtag;
      if (typeof gtag !== "function") return;
      try {
        gtag("event", COMPANY_CLICK_EVENT, params);
      } catch {
        // Tracking must never interfere with the click.
      }
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);
  return null;
}
