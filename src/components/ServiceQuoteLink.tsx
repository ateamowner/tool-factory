/**
 * One contextual A Team quote link for tools that match a service.
 * Rendered only when a page passes it into ToolPageShell. Not used in the
 * footer or nav.
 */
export function ServiceQuoteLink({ href }: { href: string }) {
  return (
    <p
      data-section="service-quote"
      className="mt-12 max-w-3xl text-base leading-7 text-text/90 sm:text-[17px]"
    >
      Need it done in Dayton?{" "}
      <a className="text-mint underline" href={href}>
        Get a quote
      </a>
      .
    </p>
  );
}
