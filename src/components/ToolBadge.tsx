/** Same on every tool page, directly after the tool panel. */
export function ToolBadge() {
  return (
    <div id="runs-in-browser" data-section="runs-in-browser" className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2">
      <p className="badge-browser">
        <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4" fill="none">
          <rect x="3" y="7" width="10" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.3" />
          <path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2" stroke="currentColor" strokeWidth="1.3" />
          <path d="m6.2 10.4 1.3 1.3 2.4-2.6" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        Runs in your browser
      </p>
      <p className="text-sm text-muted">Nothing is uploaded · No sign-up</p>
    </div>
  );
}
