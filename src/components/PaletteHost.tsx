"use client";

import { useEffect, useRef, useState, type ComponentType } from "react";
import { OPEN_EVENT, PREFETCH_EVENT, type OpenDetail } from "@/components/palette-events";
import type { CommandPaletteProps } from "@/components/CommandPalette";

let paletteModule: Promise<typeof import("@/components/CommandPalette")> | null = null;

function loadPalette() {
  // Dynamic import keeps the palette out of first-load JS.
  paletteModule ??= import("@/components/CommandPalette");
  return paletteModule;
}

function paletteIsOpen() {
  return Boolean(document.querySelector("dialog.palette[open]"));
}

function isTypingTarget(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) return false;
  if (target.isContentEditable) return true;
  const tag = target.tagName;
  return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT";
}

/** Mounted once: global ⌘K / Ctrl+K / "/" shortcuts, `?q=` on home, lazy palette. */
export function PaletteHost() {
  const [Palette, setPalette] = useState<ComponentType<CommandPaletteProps> | null>(null);
  const [state, setState] = useState<{ open: boolean; query: string; nonce: number }>({
    open: false,
    query: "",
    nonce: 0,
  });
  const openerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    function open(detail: OpenDetail) {
      openerRef.current =
        detail.opener ?? (document.activeElement instanceof HTMLElement ? document.activeElement : null);
      void loadPalette().then((mod) => {
        setPalette(() => mod.CommandPalette);
        setState((prev) => ({ open: true, query: detail.query ?? "", nonce: prev.nonce + 1 }));
      });
    }
    function onOpen(event: Event) {
      open((event as CustomEvent<OpenDetail>).detail ?? { opener: null });
    }
    function onPrefetch() {
      void loadPalette().then((mod) => mod.prefetchIndex().catch(() => undefined));
    }
    function onKey(event: KeyboardEvent) {
      const key = event.key.toLowerCase();
      if (key === "k" && (event.metaKey || event.ctrlKey) && !event.altKey && !event.shiftKey) {
        event.preventDefault();
        if (paletteIsOpen()) {
          setState((prev) => ({ ...prev, open: false }));
        } else {
          open({ opener: null });
        }
        return;
      }
      if (event.key === "/" && !event.metaKey && !event.ctrlKey && !event.altKey) {
        if (isTypingTarget(event.target) || paletteIsOpen()) return;
        event.preventDefault();
        open({ opener: null });
      }
    }
    window.addEventListener(OPEN_EVENT, onOpen);
    window.addEventListener(PREFETCH_EVENT, onPrefetch);
    window.addEventListener("keydown", onKey);

    // Keep the WebSite SearchAction (`/?q=`) working: open prefilled on home.
    if (window.location.pathname === "/") {
      const q = new URLSearchParams(window.location.search).get("q");
      if (q) open({ opener: null, query: q });
    }
    return () => {
      window.removeEventListener(OPEN_EVENT, onOpen);
      window.removeEventListener(PREFETCH_EVENT, onPrefetch);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  if (!Palette) return null;
  return (
    <Palette
      key={state.nonce}
      open={state.open}
      initialQuery={state.query}
      onClose={() => {
        setState((prev) => ({ ...prev, open: false }));
        const opener = openerRef.current;
        if (opener && document.contains(opener)) opener.focus();
      }}
    />
  );
}
