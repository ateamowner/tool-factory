/**
 * AD SLOT placeholders only — no publisher ID, no ad script. Heights are
 * reserved (standard IAB sizes, used only as space) so nothing shifts later.
 * rect = 300×250 area (280 px reserved) · leader = 320×100 / 728×90.
 */
export type AdPosition = "a" | "b" | "c";
export type AdSize = "rect" | "leader";

// Unique landmark names (axe landmark-unique) when a page has 2–3 slots.
const AD_LABEL: Record<AdPosition, string> = {
  a: "Advertisement (in content)",
  b: "Advertisement (after FAQ)",
  c: "Advertisement (page footer)",
};

export function AdPlaceholder({
  position = "c",
  size = "leader",
}: {
  position?: AdPosition;
  size?: AdSize;
}) {
  return (
    <aside
      aria-label={AD_LABEL[position]}
      className={`ad-slot ${size === "rect" ? "ad-rect" : "ad-leader"}`}
      data-ad-slot="placeholder"
      data-ad-position={position}
    >
      {/* AD SLOT placeholder — no publisher ID or third-party ad script */}
      <p className="mono-label text-muted">AD SLOT</p>
    </aside>
  );
}

/** Global slot C, above the footer on every page. */
export function AdSlot() {
  return (
    <div className="page-gutter pb-6">
      <div className="content-col">
        <AdPlaceholder position="c" size="leader" />
      </div>
    </div>
  );
}
