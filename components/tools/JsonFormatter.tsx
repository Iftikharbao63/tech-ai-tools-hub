"use client";

import { useMemo, useState, type ReactNode } from "react";

/**
 * JSON Formatter & Validator.
 *
 * Everything runs in this browser tab: the JSON you paste is parsed,
 * formatted, and highlighted locally. There is no network request, no
 * storage, and no logging — which matters, because JSON often contains
 * API keys and tokens. Close the tab and it is gone.
 */

const SAMPLE = `{"name":"Tech & AI Tools Hub","type":"blog","topics":["AI tools","tech guides","how-to"],"free":true,"tools":3,"rating":4.8,"newsletter":null}`;

const HIGHLIGHT_LIMIT = 200_000; // bytes — above this, show plain text

type ParseResult =
  | { ok: true; value: unknown }
  | { ok: false; message: string; line: number | null; column: number | null };

function parseJson(input: string): ParseResult {
  try {
    return { ok: true, value: JSON.parse(input) };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Invalid JSON";
    const match = /position (\d+)/i.exec(message);
    let line: number | null = null;
    let column: number | null = null;
    if (match) {
      const pos = Math.min(Number(match[1]), input.length);
      const before = input.slice(0, pos);
      line = before.split("\n").length;
      column = pos - before.lastIndexOf("\n");
    }
    return { ok: false, message, line, column };
  }
}

function sortKeysDeep(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(sortKeysDeep);
  if (value !== null && typeof value === "object") {
    const out: Record<string, unknown> = {};
    for (const key of Object.keys(value as Record<string, unknown>).sort()) {
      out[key] = sortKeysDeep((value as Record<string, unknown>)[key]);
    }
    return out;
  }
  return value;
}

function statsOf(value: unknown): { keys: number; arrays: number; depth: number } {
  let keys = 0;
  let arrays = 0;
  let depth = 0;
  const walk = (v: unknown, d: number) => {
    depth = Math.max(depth, d);
    if (Array.isArray(v)) {
      arrays += 1;
      v.forEach((item) => walk(item, d + 1));
    } else if (v !== null && typeof v === "object") {
      const entries = Object.entries(v as Record<string, unknown>);
      keys += entries.length;
      entries.forEach(([, val]) => walk(val, d + 1));
    }
  };
  walk(value, 1);
  return { keys, arrays, depth };
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

/** Tokenize formatted JSON into colored React nodes. Input is never
 *  injected as HTML, so pasted markup cannot execute. */
function highlight(json: string): ReactNode[] {
  const pattern =
    /("(?:\\.|[^"\\])*")(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?/g;
  const nodes: ReactNode[] = [];
  let last = 0;
  let match: RegExpExecArray | null;
  let i = 0;
  while ((match = pattern.exec(json)) !== null) {
    if (match.index > last) {
      nodes.push(
        <span key={i++} className="text-slate-400">
          {json.slice(last, match.index)}
        </span>,
      );
    }
    if (match[1] !== undefined) {
      const isKey = match[2] !== undefined;
      nodes.push(
        <span key={i++} className={isKey ? "text-sky-300" : "text-emerald-300"}>
          {match[1]}
        </span>,
      );
      if (match[2]) {
        nodes.push(
          <span key={i++} className="text-slate-400">
            {match[2]}
          </span>,
        );
      }
    } else if (match[3] !== undefined) {
      nodes.push(
        <span key={i++} className="text-violet-300">
          {match[3]}
        </span>,
      );
    } else {
      nodes.push(
        <span key={i++} className="text-amber-300">
          {match[0]}
        </span>,
      );
    }
    last = pattern.lastIndex;
  }
  if (last < json.length) {
    nodes.push(
      <span key={i++} className="text-slate-400">
        {json.slice(last)}
      </span>,
    );
  }
  return nodes;
}

const btnBase =
  "inline-flex min-h-10 items-center justify-center rounded-full px-4 py-2 text-[13px] font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50";
const btnPrimary = `${btnBase} bg-blue-600 text-white hover:bg-blue-700`;
const btnGhost = `${btnBase} bg-white text-slate-700 ring-1 ring-slate-300 hover:bg-slate-50`;

export default function JsonFormatter() {
  const [input, setInput] = useState("");
  const [indent, setIndent] = useState<"2" | "4" | "tab">("2");
  const [sortKeys, setSortKeys] = useState(false);
  const [mode, setMode] = useState<"format" | "minify">("format");
  const [status, setStatus] = useState("");

  const trimmed = input.trim();
  const parsed = useMemo(
    () => (trimmed ? parseJson(input) : null),
    [input, trimmed],
  );

  const output = useMemo(() => {
    if (!parsed?.ok) return "";
    const value = sortKeys ? sortKeysDeep(parsed.value) : parsed.value;
    if (mode === "minify") return JSON.stringify(value);
    const space = indent === "tab" ? "\t" : Number(indent);
    return JSON.stringify(value, null, space);
  }, [parsed, sortKeys, mode, indent]);

  const stats = useMemo(
    () => (parsed?.ok ? statsOf(parsed.value) : null),
    [parsed],
  );
  const inputBytes = useMemo(
    () => new TextEncoder().encode(input).length,
    [input],
  );
  const tooBigToHighlight = output.length > HIGHLIGHT_LIMIT;

  async function copyOutput() {
    if (!output) return;
    try {
      await navigator.clipboard.writeText(output);
      setStatus("Output copied to clipboard.");
    } catch {
      setStatus("Copy failed — select the output and copy it manually.");
    }
  }

  function downloadOutput() {
    if (!output) return;
    const blob = new Blob([output], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "formatted.json";
    a.click();
    URL.revokeObjectURL(url);
    setStatus("Downloaded formatted.json.");
  }

  function escapeInput() {
    if (!input) return;
    setInput(JSON.stringify(input));
    setStatus("Input escaped as a JSON string.");
  }

  function unescapeInput() {
    if (!trimmed) return;
    try {
      const value: unknown = JSON.parse(input);
      if (typeof value === "string") {
        setInput(value);
        setStatus("Input unescaped.");
      } else {
        setStatus("Unescape needs a quoted JSON string as input.");
      }
    } catch {
      setStatus("Could not unescape — input is not a valid JSON string.");
    }
  }

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <label
            htmlFor="json-input"
            className="font-mono text-[13px] font-bold uppercase tracking-[0.18em] text-blue-700"
          >
            Your JSON
          </label>
          <p className="mt-1 text-[13px] text-slate-600">
            Paste JSON below. It is checked live, in your browser only.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            className={btnGhost}
            onClick={() => {
              setInput(SAMPLE);
              setStatus("Sample JSON loaded.");
            }}
          >
            Load sample
          </button>
          <button
            type="button"
            className={btnGhost}
            disabled={!input}
            onClick={() => {
              setInput("");
              setStatus("Cleared.");
            }}
          >
            Clear
          </button>
        </div>
      </div>

      <textarea
        id="json-input"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        rows={9}
        spellCheck={false}
        placeholder='{"paste": "your JSON here"}'
        aria-describedby="json-status"
        className="mt-3 w-full rounded-2xl bg-[#FAFBFD] px-4 py-3 font-mono text-sm leading-relaxed text-slate-800 ring-1 ring-slate-300 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-600"
      />

      <div id="json-status" aria-live="polite" className="mt-3">
        {!trimmed && (
          <p className="text-[13px] font-medium text-slate-600">
            Waiting for input — validation, formatting, and stats appear here
            automatically.
          </p>
        )}
        {parsed?.ok && stats && (
          <p className="inline-flex flex-wrap items-center gap-x-3 gap-y-1 rounded-full bg-emerald-50 px-3.5 py-1.5 text-[13px] font-semibold text-emerald-800 ring-1 ring-emerald-200">
            <span>✓ Valid JSON</span>
            <span className="font-medium">
              {stats.keys} keys · {stats.arrays} arrays · depth {stats.depth} ·{" "}
              {formatBytes(inputBytes)}
            </span>
          </p>
        )}
        {parsed && !parsed.ok && (
          <p className="rounded-2xl bg-red-50 px-4 py-3 text-[13px] font-medium text-red-800 ring-1 ring-red-200">
            <span className="font-bold">✗ Invalid JSON</span>
            {parsed.line !== null &&
              ` — line ${parsed.line}, column ${parsed.column}`}
            <span className="mt-0.5 block font-mono text-[13px]">
              {parsed.message}
            </span>
          </p>
        )}
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-2">
        <button
          type="button"
          className={mode === "format" ? btnPrimary : btnGhost}
          aria-pressed={mode === "format"}
          onClick={() => setMode("format")}
        >
          Format
        </button>
        <button
          type="button"
          className={mode === "minify" ? btnPrimary : btnGhost}
          aria-pressed={mode === "minify"}
          onClick={() => setMode("minify")}
        >
          Minify
        </button>
        <label className="ml-1 inline-flex items-center gap-2 text-[13px] font-semibold text-slate-700">
          Indent
          <select
            value={indent}
            onChange={(e) => setIndent(e.target.value as "2" | "4" | "tab")}
            disabled={mode === "minify"}
            className="min-h-10 rounded-full bg-white px-3 py-2 text-[13px] font-semibold text-slate-700 ring-1 ring-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600 disabled:opacity-50"
          >
            <option value="2">2 spaces</option>
            <option value="4">4 spaces</option>
            <option value="tab">Tab</option>
          </select>
        </label>
        <label className="inline-flex min-h-10 cursor-pointer items-center gap-2 text-[13px] font-semibold text-slate-700">
          <input
            type="checkbox"
            checked={sortKeys}
            onChange={(e) => setSortKeys(e.target.checked)}
            className="h-4 w-4 rounded accent-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          />
          Sort keys A–Z
        </label>
        <span className="mx-1 hidden h-6 w-px bg-slate-200 sm:inline-block" aria-hidden="true" />
        <button type="button" className={btnGhost} disabled={!input} onClick={escapeInput}>
          Escape string
        </button>
        <button type="button" className={btnGhost} disabled={!trimmed} onClick={unescapeInput}>
          Unescape
        </button>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <p className="font-mono text-[13px] font-bold uppercase tracking-[0.18em] text-blue-700">
          {mode === "format" ? "Formatted output" : "Minified output"}
        </p>
        <div className="flex flex-wrap gap-2">
          <button type="button" className={btnGhost} disabled={!output} onClick={copyOutput}>
            Copy output
          </button>
          <button type="button" className={btnGhost} disabled={!output} onClick={downloadOutput}>
            Download .json
          </button>
        </div>
      </div>

      <div className="mt-3 overflow-hidden rounded-2xl bg-[#111827] ring-1 ring-slate-800">
        {output ? (
          <pre className="max-h-[480px] overflow-auto px-4 py-4 font-mono text-sm leading-relaxed text-slate-200">
            {tooBigToHighlight ? output : highlight(output)}
          </pre>
        ) : (
          <p className="px-4 py-6 text-[13px] font-medium text-slate-300">
            {trimmed
              ? "Fix the error above and the result will appear here."
              : "Your formatted JSON will appear here, syntax-highlighted."}
          </p>
        )}
      </div>
      {tooBigToHighlight && (
        <p className="mt-2 text-[13px] font-medium text-slate-600">
          Output is over 200 KB, so syntax highlighting is paused to keep the
          page fast. Copy and download still work.
        </p>
      )}
      <p aria-live="polite" className="mt-3 min-h-5 text-[13px] font-medium text-slate-600">
        {status}
      </p>
    </div>
  );
}
