"use client";

import { useMemo, useState } from "react";
import { CopyButton } from "@/components/CopyButton";
import { formatHtml, type HtmlIndent } from "@/lib/html-formatter";

const SAMPLE_HTML = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>Sample page</title></head><body><header><h1>Hello</h1><nav><a href="/">Home</a> <a href="/about">About</a></nav></header><main><p>Paste your <strong>own HTML</strong> here.</p><ul><li>Beautify</li><li>Minify</li></ul></main><!-- footer next --><footer><p>Done</p></footer></body></html>`;

type Mode = "pretty" | "minify";

export function HtmlFormatter() {
  const [html, setHtml] = useState("");
  const [indent, setIndent] = useState<HtmlIndent>(2);
  const [mode, setMode] = useState<Mode>("pretty");
  const idle = html.trim().length === 0;

  const result = useMemo(
    () => (idle ? null : formatHtml(html, { indent, minify: mode === "minify" })),
    [html, indent, mode, idle],
  );

  const download = () => {
    if (!result || !result.ok) return;
    const blob = new Blob([result.output], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "formatted.html";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-5 rounded-2xl border border-line bg-card p-4 sm:p-6">
      <p
        className="rounded-[10px] border border-line bg-surface px-3 py-2 text-sm leading-6 text-muted"
        role="note"
      >
        Beautify or minify HTML in this tab. Choose 2 spaces, 4 spaces, or tabs.
        Scripts, styles, and pre blocks are left as written. Nothing is uploaded.
      </p>

      <form
        className="space-y-4"
        onSubmit={(event) => {
          event.preventDefault();
          if (result && result.ok) setHtml(result.output);
        }}
      >
        <label className="block text-sm" htmlFor="html-input">
          <span className="mb-2 block text-xs text-muted">HTML</span>
          <textarea
            id="html-input"
            value={html}
            onChange={(event) => setHtml(event.target.value)}
            rows={10}
            spellCheck={false}
            autoComplete="off"
            autoCorrect="off"
            className="input-field min-h-[14rem] resize-y font-mono"
            placeholder="Paste HTML to format — for example <div><p>Hello</p></div>"
          />
        </label>

        <div className="grid gap-3 sm:grid-cols-2">
          <label className="block text-sm" htmlFor="html-mode">
            <span className="mb-2 block text-xs text-muted">Output</span>
            <select
              id="html-mode"
              className="input-field"
              value={mode}
              onChange={(event) => setMode(event.target.value as Mode)}
            >
              <option value="pretty">Beautify</option>
              <option value="minify">Minify</option>
            </select>
          </label>
          <label className="block text-sm" htmlFor="html-indent">
            <span className="mb-2 block text-xs text-muted">Indent</span>
            <select
              id="html-indent"
              className="input-field"
              value={String(indent)}
              disabled={mode === "minify"}
              onChange={(event) => {
                const v = event.target.value;
                setIndent(v === "tab" ? "tab" : (Number(v) as HtmlIndent));
              }}
            >
              <option value="2">2 spaces</option>
              <option value="4">4 spaces</option>
              <option value="tab">Tab</option>
            </select>
          </label>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="submit"
            className="btn-primary"
            disabled={idle || !result || !result.ok}
          >
            Format
          </button>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => setHtml(SAMPLE_HTML)}
          >
            Try a sample
          </button>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => setHtml("")}
            disabled={idle}
          >
            Clear
          </button>
        </div>
      </form>

      {idle || !result ? (
        <p className="text-sm text-muted">
          Paste HTML to beautify it with indentation or minify it, then copy or
          download the result.
        </p>
      ) : (
        <div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-lg font-semibold">Formatted HTML</h2>
            <div className="flex flex-wrap gap-2">
              <CopyButton value={result.output} label="Copy" />
              <button type="button" className="btn-secondary" onClick={download}>
                Download .html
              </button>
            </div>
          </div>
          <p className="mt-2 text-sm text-muted">
            {result.stats.elements} elements · {result.stats.attributes} attributes · depth{" "}
            {result.stats.depth} · {result.stats.bytes.toLocaleString()} bytes
          </p>
          <pre className="mt-3 max-h-[32rem] overflow-auto rounded-[10px] bg-surface px-3 py-3 font-mono text-sm leading-6 text-mint">
            {result.output}
          </pre>
        </div>
      )}
    </div>
  );
}
