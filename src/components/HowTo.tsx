import type { ReactNode } from "react";

/**
 * `#howto`: the page's existing "How to use the …" heading and steps, then the
 * existing intro + prose (unchanged) under "About this tool".
 */
export function HowTo({
  heading,
  steps,
  children,
}: {
  heading?: ReactNode;
  steps?: ReactNode;
  children: ReactNode;
}) {
  const hasSteps = Boolean(heading);
  return (
    <section
      id="howto"
      data-section="howto"
      className="mt-12"
      aria-labelledby={hasSteps ? "howto-heading" : "about-heading"}
    >
      {hasSteps ? (
        <>
          <h2 id="howto-heading" className="t-h2 text-text">
            {heading}
          </h2>
          <div className="prose-col">{steps}</div>
          <h3 id="about-heading" className="t-h3 mt-10 text-text">
            About this tool
          </h3>
        </>
      ) : (
        <h2 id="about-heading" className="t-h2 text-text">
          About this tool
        </h2>
      )}
      <div className="about-tool prose-col mt-4 space-y-4 text-text-2">{children}</div>
    </section>
  );
}
