/** Tiny event bus between palette triggers and the lazily loaded palette. */
export const OPEN_EVENT = "ak:open-palette";
export const PREFETCH_EVENT = "ak:prefetch-palette";

export type OpenDetail = { opener: HTMLElement | null; query?: string };

export function openPalette(opener: HTMLElement | null, query?: string) {
  window.dispatchEvent(new CustomEvent<OpenDetail>(OPEN_EVENT, { detail: { opener, query } }));
}

export function prefetchPalette() {
  window.dispatchEvent(new Event(PREFETCH_EVENT));
}
