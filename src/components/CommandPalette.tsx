"use client";

import { useRouter } from "next/navigation";
import { useEffect, useId, useMemo, useRef, useState, type ReactNode } from "react";
import { fuzzySearch, type SearchEntry, type SearchIndex } from "@/lib/fuzzy";

export type CommandPaletteProps = {
  open: boolean;
  initialQuery: string;
  onClose: () => void;
};

let indexPromise: Promise<SearchIndex> | null = null;

/** Fetch `/search-index.json` once per page load (also HTTP-cached). */
export function prefetchIndex(): Promise<SearchIndex> {
  indexPromise ??= fetch("/search-index.json")
    .then((response) => {
      if (!response.ok) throw new Error(String(response.status));
      return response.json() as Promise<SearchIndex>;
    })
    .catch((error) => {
      indexPromise = null;
      throw error;
    });
  return indexPromise;
}

type Row = { entry: SearchEntry; ranges: [number, number][]; group: "Tools" | "Categories" };

function highlight(title: string, ranges: [number, number][]): ReactNode {
  if (ranges.length === 0) return title;
  const parts: ReactNode[] = [];
  let at = 0;
  for (const [start, end] of ranges) {
    if (start > at) parts.push(title.slice(at, start));
    parts.push(
      <span key={start} className="palette-hit">
        {title.slice(start, end)}
      </span>,
    );
    at = end;
  }
  if (at < title.length) parts.push(title.slice(at));
  return parts;
}

export function CommandPalette({ open, initialQuery, onClose }: CommandPaletteProps) {
  const router = useRouter();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const baseId = useId();
  const listId = `${baseId}-list`;
  const [query, setQuery] = useState(initialQuery);
  const [index, setIndex] = useState<SearchIndex | null>(null);
  const [failed, setFailed] = useState(false);
  const [active, setActive] = useState(0);

  useEffect(() => {
    let live = true;
    prefetchIndex().then(
      (data) => live && setIndex(data),
      () => live && setFailed(true),
    );
    return () => {
      live = false;
    };
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      inputRef.current?.focus();
      inputRef.current?.select();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  const rows: Row[] = useMemo(() => {
    if (!index) return [];
    const q = query.trim();
    if (!q) {
      const mostUsed = index.items
        .filter((item) => item.r !== null && item.c !== "hub")
        .sort((a, b) => (a.r ?? 0) - (b.r ?? 0))
        .slice(0, 6)
        .map((entry) => ({ entry, ranges: [] as [number, number][], group: "Tools" as const }));
      const hubs = index.items
        .filter((item) => item.c === "hub")
        .map((entry) => ({ entry, ranges: [] as [number, number][], group: "Categories" as const }));
      return [...mostUsed, ...hubs];
    }
    const hits = fuzzySearch(q, index);
    const tools = hits.filter((hit) => hit.entry.c !== "hub");
    const hubs = hits.filter((hit) => hit.entry.c === "hub");
    return [
      ...tools.map((hit) => ({ entry: hit.entry, ranges: hit.ranges, group: "Tools" as const })),
      ...hubs.map((hit) => ({ entry: hit.entry, ranges: hit.ranges, group: "Categories" as const })),
    ];
  }, [index, query]);

  const hubs = useMemo(() => index?.items.filter((item) => item.c === "hub") ?? [], [index]);
  const safeActive = rows.length ? Math.min(active, rows.length - 1) : -1;
  const optionId = (i: number) => `${baseId}-opt-${i}`;

  useEffect(() => {
    if (safeActive < 0) return;
    document.getElementById(optionId(safeActive))?.scrollIntoView({ block: "nearest" });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [safeActive]);

  function go(entry: SearchEntry, newTab: boolean) {
    if (newTab) {
      window.open(entry.h, "_blank", "noopener");
      return;
    }
    dialogRef.current?.close();
    router.push(entry.h);
  }

  function onKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (!rows.length) return;
    const last = rows.length - 1;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive(safeActive >= last ? 0 : safeActive + 1);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive(safeActive <= 0 ? last : safeActive - 1);
    } else if (event.key === "Home" && (event.ctrlKey || !query)) {
      event.preventDefault();
      setActive(0);
    } else if (event.key === "End" && (event.ctrlKey || !query)) {
      event.preventDefault();
      setActive(last);
    } else if (event.key === "Enter") {
      event.preventDefault();
      const row = rows[safeActive];
      if (row) go(row.entry, event.metaKey || event.ctrlKey);
    }
  }

  const cats = index?.cats ?? {};
  const q = query.trim();
  const status = !index
    ? failed
      ? "Search could not load. Browse the categories instead."
      : "Loading tools…"
    : rows.length
      ? `${rows.length} result${rows.length === 1 ? "" : "s"}`
      : "No tools match";

  return (
    <dialog
      ref={dialogRef}
      className="palette"
      aria-label="Search tools"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) dialogRef.current?.close();
      }}
    >
      <div className="flex items-center gap-2 border-b border-border px-4">
        <svg aria-hidden="true" viewBox="0 0 20 20" className="size-5 shrink-0 text-muted" fill="none">
          <circle cx="8.5" cy="8.5" r="5.25" stroke="currentColor" strokeWidth="1.5" />
          <path d="M12.5 12.5 17 17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
        <input
          ref={inputRef}
          className="palette-input"
          type="text"
          value={query}
          placeholder="Search tools…"
          autoComplete="off"
          spellCheck={false}
          role="combobox"
          aria-label="Search tools"
          aria-expanded={rows.length > 0}
          aria-controls={listId}
          aria-activedescendant={safeActive >= 0 ? optionId(safeActive) : undefined}
          aria-autocomplete="list"
          onChange={(event) => {
            setQuery(event.target.value);
            setActive(0);
          }}
          onKeyDown={onKeyDown}
        />
        {query ? (
          <button
            type="button"
            className="btn-ghost shrink-0"
            aria-label="Clear search"
            onClick={() => {
              setQuery("");
              setActive(0);
              inputRef.current?.focus();
            }}
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none">
              <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
            </svg>
          </button>
        ) : null}
        <button
          type="button"
          className="btn-ghost shrink-0 text-sm sm:hidden"
          onClick={() => dialogRef.current?.close()}
        >
          Close
        </button>
      </div>

      <p className="sr-only" aria-live="polite">
        {status}
      </p>

      <div ref={listRef} id={listId} role="listbox" aria-label="Results" className="min-h-0 flex-1 overflow-y-auto py-2">
        {(["Tools", "Categories"] as const).map((group) => {
          const groupRows = rows
            .map((row, i) => ({ row, i }))
            .filter(({ row }) => row.group === group);
          if (groupRows.length === 0) return null;
          const headingId = `${baseId}-${group}`;
          return (
            <div key={group} role="group" aria-labelledby={headingId}>
              <p id={headingId} className="mono-label px-4 pt-3 pb-1 text-muted">
                {group}
              </p>
              {groupRows.map(({ row, i }) => {
                const selected = i === safeActive;
                return (
                  <a
                    key={row.entry.h}
                    id={optionId(i)}
                    href={row.entry.h}
                    role="option"
                    aria-selected={selected}
                    tabIndex={-1}
                    className="palette-row"
                    onMouseMove={() => (safeActive !== i ? setActive(i) : undefined)}
                    onClick={(event) => {
                      if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
                      event.preventDefault();
                      go(row.entry, false);
                    }}
                  >
                    <span className="min-w-0 truncate text-[15px] leading-[22px] font-semibold">
                      {highlight(row.entry.t, row.ranges)}
                    </span>
                    <span className="flex shrink-0 items-center gap-3">
                      <span className="mono-label text-muted">
                        {row.entry.c === "hub" ? "Category" : (cats[row.entry.c] ?? "")}
                      </span>
                      <span aria-hidden="true" className={`font-mono text-xs ${selected ? "text-mint" : "invisible"}`}>
                        ↵
                      </span>
                    </span>
                  </a>
                );
              })}
            </div>
          );
        })}
        {index && q && rows.length === 0 ? (
          <div className="px-4 py-6">
            <p className="text-text-2">No tool matches “{q}”.</p>
            <p className="mt-3 text-sm text-muted">Browse a category:</p>
            <ul className="mt-2 flex flex-wrap gap-2">
              {hubs.map((hub) => (
                <li key={hub.h}>
                  <a className="category-chip" href={hub.h}>
                    {hub.t}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
        {!index ? <p className="px-4 py-6 text-sm text-muted">{status}</p> : null}
      </div>

      <p className="mono-label hidden border-t border-border px-4 py-2.5 text-faint sm:block">
        ↑↓ navigate · ↵ open · ⌘/Ctrl+↵ new tab · esc close
      </p>
    </dialog>
  );
}
