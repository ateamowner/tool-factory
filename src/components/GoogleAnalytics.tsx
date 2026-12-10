import Script from "next/script";
import { GA_MEASUREMENT_ID, gtagInitScript } from "@/lib/analytics";

/** Sitewide GA4 tag. Skipped on throwaway preview builds (NEXT_PUBLIC_PREVIEW=1). */
export function GoogleAnalytics() {
  if (process.env.NEXT_PUBLIC_PREVIEW === "1") return null;
  return (
    <>
      <Script
        id="ga4-src"
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        strategy="afterInteractive"
      />
      <Script id="ga4-init" strategy="afterInteractive">
        {gtagInitScript()}
      </Script>
    </>
  );
}
