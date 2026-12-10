/**
 * GA4 web stream for https://ateamkit.com (property "ateamkit.com", 568887667).
 * A measurement ID is public by design; it is not a secret or API key.
 */
export const GA_MEASUREMENT_ID = "G-BHZRLLRPYC";

/** Inline gtag bootstrap for the GA4 tag. */
export function gtagInitScript(measurementId: string = GA_MEASUREMENT_ID): string {
  return [
    "window.dataLayer = window.dataLayer || [];",
    "function gtag(){dataLayer.push(arguments);}",
    "gtag('js', new Date());",
    `gtag('config', '${measurementId}');`,
  ].join("\n");
}
