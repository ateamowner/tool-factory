"use client";

import { useEffect, useId, useRef, useState } from "react";

export type FileDropZoneProps = {
  /** Same string as the <input accept>, e.g. ".png,image/png". */
  accept: string;
  multiple?: boolean;
  maxFiles?: number;
  onFiles: (files: File[]) => void;
  /** Visible headline. */
  label?: string;
  /** Muted helper text (accepted types). "Files stay in this tab." is appended. */
  hint?: string;
  buttonLabel?: string;
  busy?: boolean;
  disabled?: boolean;
  /** External error (e.g. too many files) shown in the zone. */
  error?: string;
  /**
   * When true (default) the zone rejects files whose name/type doesn't match
   * `accept`. Tools with their own per-file validators pass false so those
   * validators stay the source of truth.
   */
  validateType?: boolean;
  /** Called on first hover/focus/drag so a tool can warm its lazy converter chunk. */
  onIntent?: () => void;
};

function acceptList(accept: string): string[] {
  return accept
    .split(",")
    .map((item) => item.trim().toLowerCase())
    .filter(Boolean);
}

export function matchesAccept(file: { name: string; type: string }, accept: string): boolean {
  const list = acceptList(accept);
  if (list.length === 0) return true;
  const name = file.name.toLowerCase();
  const type = (file.type || "").toLowerCase();
  return list.some((rule) => {
    if (rule.startsWith(".")) return name.endsWith(rule);
    if (rule.endsWith("/*")) return type.startsWith(rule.slice(0, -1));
    return type === rule;
  });
}

function extensionsLabel(accept: string): string {
  const exts = Array.from(new Set(acceptList(accept).filter((rule) => rule.startsWith("."))));
  return exts.join(", ");
}

/**
 * Shared drop zone for the /convert file tools. Client-side only: files are
 * handed to the tool's own converter; nothing is fetched or posted.
 */
export function FileDropZone({
  accept,
  multiple = false,
  maxFiles,
  onFiles,
  label = "Drop files here or choose files",
  hint,
  buttonLabel = "Choose files",
  busy = false,
  disabled = false,
  error,
  validateType = true,
  onIntent,
}: FileDropZoneProps) {
  const inputId = useId();
  const hintId = useId();
  const errorId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const depth = useRef(0);
  const [dragOver, setDragOver] = useState(false);
  const [localError, setLocalError] = useState("");
  const warmed = useRef(false);
  function warm() {
    if (warmed.current || !onIntent) return;
    warmed.current = true;
    onIntent();
  }

  // A drop that misses the zone must not navigate the tab away to the file.
  useEffect(() => {
    function stop(event: DragEvent) {
      if (event.dataTransfer && Array.from(event.dataTransfer.types).includes("Files")) {
        event.preventDefault();
      }
    }
    window.addEventListener("dragover", stop);
    window.addEventListener("drop", stop);
    return () => {
      window.removeEventListener("dragover", stop);
      window.removeEventListener("drop", stop);
    };
  }, []);

  const inactive = disabled || busy;
  const shownError = error || localError;

  function handle(list: FileList | null) {
    const files = list ? Array.from(list) : [];
    if (files.length === 0) return;
    const picked = multiple ? files : files.slice(0, 1);
    if (maxFiles && picked.length > maxFiles) {
      setLocalError(`Choose up to ${maxFiles} files at a time.`);
      return;
    }
    if (validateType && picked.some((file) => !matchesAccept(file, accept))) {
      setLocalError(`That file type isn't supported here. Accepted: ${extensionsLabel(accept)}.`);
      return;
    }
    setLocalError("");
    onFiles(picked);
  }

  const state = disabled
    ? "disabled"
    : busy
      ? "busy"
      : dragOver
        ? "dragover"
        : shownError
          ? "error"
          : "idle";

  return (
    <div>
      <label
        htmlFor={inputId}
        className="dropzone"
        data-state={state}
        aria-busy={busy || undefined}
        onPointerEnter={warm}
        onFocus={warm}
        onDragEnter={(event) => {
          event.preventDefault();
          warm();
          if (inactive) return;
          depth.current += 1;
          setDragOver(true);
        }}
        onDragOver={(event) => {
          event.preventDefault();
          if (!inactive) event.dataTransfer.dropEffect = "copy";
        }}
        onDragLeave={() => {
          depth.current = Math.max(0, depth.current - 1);
          if (depth.current === 0) setDragOver(false);
        }}
        onDrop={(event) => {
          event.preventDefault();
          depth.current = 0;
          setDragOver(false);
          if (inactive) return;
          handle(event.dataTransfer.files);
        }}
      >
        <input
          id={inputId}
          ref={inputRef}
          type="file"
          accept={accept}
          multiple={multiple}
          disabled={inactive}
          className="sr-only"
          aria-describedby={`${hintId}${shownError ? ` ${errorId}` : ""}`}
          aria-invalid={shownError ? true : undefined}
          onChange={(event) => {
            handle(event.target.files);
            event.target.value = "";
          }}
        />
        {busy ? (
          <svg aria-hidden="true" viewBox="0 0 24 24" className="spin size-7 text-mint" fill="none">
            <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.25" strokeWidth="2.5" />
            <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
        ) : (
          <svg aria-hidden="true" viewBox="0 0 24 24" className="size-7 text-mint" fill="none">
            <path d="M12 15V4m0 0-4 4m4-4 4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        )}
        <span className="text-base leading-6 text-text">
          {busy ? "Converting in your browser…" : dragOver ? "Release to convert" : label}
        </span>
        <span id={hintId} className="max-w-md text-sm leading-5 text-muted">
          {hint ? `${hint} ` : ""}Files stay in this tab.
        </span>
        <span className="btn-secondary mt-1" aria-hidden="true">
          {buttonLabel}
        </span>
      </label>
      {shownError ? (
        <p id={errorId} className="mt-2 flex items-start gap-2 text-sm text-danger" role="alert">
          <svg aria-hidden="true" viewBox="0 0 20 20" className="mt-0.5 size-4 shrink-0" fill="none">
            <circle cx="10" cy="10" r="7.5" stroke="currentColor" strokeWidth="1.5" />
            <path d="M10 6v5m0 3h.01" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          {shownError}
        </p>
      ) : null}
    </div>
  );
}
