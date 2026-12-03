"use client";

import { useSyncExternalStore } from "react";
import { openPalette, prefetchPalette } from "@/components/palette-events";

function subscribe() {
  return () => {};
}

function isApple() {
  return /Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent);
}

/** Shows ⌘K on Apple platforms, Ctrl K elsewhere. Fixed width → no layout shift. */
export function ShortcutKbd() {
  const apple = useSyncExternalStore(subscribe, isApple, () => false);
  return (
    <kbd className="kbd" aria-hidden="true">
      {apple ? "⌘K" : "Ctrl K"}
    </kbd>
  );
}

export function PaletteTrigger({
  count,
  variant,
}: {
  count: number;
  variant: "header" | "hero" | "icon";
}) {
  const label = `Search ${count} tools…`;
  if (variant === "icon") {
    return (
      <button
        type="button"
        className="btn-ghost sm:hidden"
        aria-label="Search tools"
        aria-haspopup="dialog"
        onPointerEnter={prefetchPalette}
        onFocus={prefetchPalette}
        onClick={(event) => openPalette(event.currentTarget)}
      >
        <SearchIcon className="size-5" />
      </button>
    );
  }
  const hero = variant === "hero";
  return (
    <button
      type="button"
      className={`search-trigger ${hero ? "h-14 text-base" : "h-10 max-w-md text-sm"}`}
      aria-haspopup="dialog"
      onPointerEnter={prefetchPalette}
      onFocus={prefetchPalette}
      onClick={(event) => openPalette(event.currentTarget)}
    >
      <SearchIcon className={hero ? "size-5 text-muted" : "size-4 text-muted"} />
      <span className="flex-1 truncate">{label}</span>
      <ShortcutKbd />
    </button>
  );
}

export function SearchIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" className={`shrink-0 ${className}`} fill="none">
      <circle cx="8.5" cy="8.5" r="5.25" stroke="currentColor" strokeWidth="1.5" />
      <path d="M12.5 12.5 17 17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
