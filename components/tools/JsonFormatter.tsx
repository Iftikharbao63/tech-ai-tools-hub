"use client";

import { useDeferredValue, useEffect, useMemo, useRef, useState, type ReactNode } from "react";

/**
 * JSON Formatter & Validator.
 *
 * Everything runs in this browser tab: the JSON you paste is parsed,
 * formatted, and highlighted locally. There is no network request, no
 * storage, and no logging — which matters, because JSON often contains
 * API keys and tokens. Close the tab and it is gone.
 */

const SAMPLE = `{"name":"Tech & AI Tools Hub","type":"blog","topics":["AI tools","tech guides","how-to"],"free":true,"tools":3,"rating":4.8,"newsletter":null}`;

const HIGHLIGHT_LIMIT = 50_000; // characters — above this, show plain text (highlighting creates a node per token)
const MAX_INPUT_LENGTH = 500_000; // characters — hard cap so a multi-megabyte paste cannot freeze the tab
const DISPLAY_LIMIT = 100_000; // characters of output rendered; copy/download always carry the full output

type ParseResult =
  | { ok: true; value: unknown }
  | { ok: false; message: string; line: number | null; column: number | null };

function parseJson(input: string): ParseResult {
  const clean = input.replace(/^\uFEFF/, "");
  // Depth guard: JSON.parse throws RangeError on very deep nesting and
  // pretty-printing expands it quadratically. Report it honestly.
  let depth = 0;
  let inString = false;
  let escaped = false;
  for (const ch of clean) {
    if (inString) {
      if (escaped) escaped = false;
      else if (ch === "\\") escaped = true;
      else if (ch === '"') inString = false;
    } else if (ch === '"') inString = true;
    else if (ch === "{" || ch === "[") {
      depth += 1;
      if (depth > 500) {
        return {
          ok: false,
          message:
            "This JSON is nested more than 500 levels deep, which is too deep to format safely in the browser.",
          line: null,
          column: null,
        };
      }
    } else if (ch === "}" || ch === "]") depth = Math.max(0, depth - 1);
  }
  try {
    return { ok: true, value: JSON.parse(clean) };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Invalid JSON";
    let line: number | null = null;
    let column: number | null = null;
    const posMatch = /position (\d+)/i.exec(message);
    const lineColMatch = /line (\d+) column (\d+)/i.exec(message);
    if (lineColMatch) {
      line = Number(lineColMatch[1]);
      column = Number(lineColMatch[2]);
    } else if (posMatch) {
      const pos = Math.min(Number(posMatch[1]), clean.length);
      const before = clean.slice(0, pos);
      line = before.split("\n").length;
      column = pos - before.lastIndexOf("\n");
    }
    return { ok: false, message, line, column };
  }
}

/** Warnings for values JSON.parse silently alters: duplicate keys
 *  (last one wins), integers beyond the safe range, and numbers that
 *  overflow to Infinity (which stringify back as null). */
function fidelityWarnings(input: string): string[] {
  const warnings: string[] = [];
  const clean = input.replace(/^\uFEFF/, "");
  // Duplicate keys within the same object (best-effort scan).
  const stack: Set<string>[] = [];
  const tokenRe = /"(?:\\.|[^"\\])*"|[{}[\]]/g;
  let m: RegExpExecArray | null;
  let duplicate = false;
  while ((m = tokenRe.exec(clean)) !== null) {
    const tok = m[0];
    if (tok === "{") stack.push(new Set());
    else if (tok === "}") stack.pop();
    else if (tok.startsWith('"') && stack.length > 0) {
      const rest = clean.slice(tokenRe.lastIndex).match(/^\s*:/);
      if (rest) {
        let key = tok;
        try { key = JSON.parse(tok) as string; } catch { /* keep raw */ }
        const top = stack[stack.length - 1];
        if (top.has(key)) duplicate = true;
        top.add(key);
      }
    }
  }
  if (duplicate) {
    warnings.push(
      "Duplicate keys found — JSON keeps only the last value for a repeated key, so earlier values are not in the output.",
    );
  }
  const withoutStrings = clean.replace(/"(?:\\.|[^"\\])*"/g, '""');
  const numbers = withoutStrings.match(/-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?/g) ?? [];
  let unsafe = false;
  let overflow = false;
  let underflow = false;
  let precision = false;
  for (const n of numbers) {
    const v = Number(n);
    if (!Number.isFinite(v)) overflow = true;
    else if (v === 0 && /[1-9]/.test(n)) underflow = true;
    else if (Number.isInteger(v) && !Number.isSafeInteger(v)) unsafe = true;
    else if (
      n.includes(".") &&
      n.replace(/[^0-9]/g, "").replace(/^0+/, "").length > 15 &&
      String(v) !== n.replace(/\.0+$/, "")
    )
      precision = true;
  }
  if (unsafe) {
    warnings.push(
      "A whole number here is larger than JavaScript can store exactly (over 9,007,199,254,740,991), so its last digits may have changed. Quote long IDs as strings to keep them exact.",
    );
  }
  if (overflow) {
    warnings.push(
      "A number here is too large to represent and becomes null in the output.",
    );
  }
  if (underflow) {
    warnings.push(
      "A very small number here (like 1e-999) is too tiny to represent and becomes 0 in the output.",
    );
  }
  if (precision) {
    warnings.push(
      "A decimal here has more digits than JavaScript can store exactly, so its last digits may have changed in the output. Quote exact decimals as strings to keep them precise.",
    );
  }
  return warnings;
}

/** Serialise with object keys sorted A–Z at every level.
 *  A plain object cannot do this: JavaScript always orders
 *  integer-like keys ("2", "10") numerically first, whatever order
 *  they were inserted in, so {"10":…,"2":…} would come back as
 *  2, 10 instead of the alphabetical 10, 2. Writing the JSON
 *  directly keeps the promised A–Z order for every key, including
 *  "__proto__", which is emitted as ordinary data. */
function stringifySortedKeys(value: unknown, space: string, level = 0): string {
  if (value === null || typeof value !== "object") {
    // Covers strings, numbers (including Infinity/NaN -> null),
    // booleans and null, exactly as JSON.stringify renders them.
    return JSON.stringify(value) ?? "null";
  }
  const pad = space.repeat(level);
  const childPad = space.repeat(level + 1);
  const newline = space ? "\n" : "";
  const colon = space ? ": " : ":";
  if (Array.isArray(value)) {
    if (value.length === 0) return "[]";
    const items = value.map(
      (item) => `${childPad}${stringifySortedKeys(item, space, level + 1)}`,
    );
    return `[${newline}${items.join(`,${newline}`)}${newline}${pad}]`;
  }
  const keys = Object.keys(value as Record<string, unknown>).sort();
  if (keys.length === 0) return "{}";
  const entries = keys.map(
    (key) =>
      `${childPad}${JSON.stringify(key)}${colon}${stringifySortedKeys(
        (value as Record<string, unknown>)[key],
        space,
        level + 1,
      )}`,
  );
  return `{${newline}${entries.join(`,${newline}`)}${newline}${pad}}`;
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
  const [capNotice, setCapNotice] = useState("");
  const inputRef = useRef<HTMLTextAreaElement>(null);
  // Parsing/formatting run on the deferred value so typing and
  // pasting stay responsive; results catch up straight after.
  const deferredInput = useDeferredValue(input);
  const updating = deferredInput !== input;

  const handleInputChange = (value: string) => {
    if (value.length > MAX_INPUT_LENGTH) {
      setInput(value.slice(0, MAX_INPUT_LENGTH).replace(/[\uD800-\uDBFF]$/, ""));
      setCapNotice(
        `That was over the ${MAX_INPUT_LENGTH.toLocaleString()}-character limit for this formatter, so only the first ${MAX_INPUT_LENGTH.toLocaleString()} characters were kept. The rest was not included — if the JSON now looks incomplete, that is why.`,
      );
    } else {
      setInput(value);
      setCapNotice("");
    }
  };

  const trimmed = deferredInput.trim();
  const parsed = useMemo(
    () => (trimmed ? parseJson(deferredInput) : null),
    [deferredInput, trimmed],
  );

  const output = useMemo(() => {
    if (!parsed?.ok) return "";
    if (sortKeys) {
      const space =
        mode === "minify" ? "" : indent === "tab" ? "\t" : " ".repeat(Number(indent));
      return stringifySortedKeys(parsed.value, space);
    }
    if (mode === "minify") return JSON.stringify(parsed.value);
    const space = indent === "tab" ? "\t" : Number(indent);
    return JSON.stringify(parsed.value, null, space);
  }, [parsed, sortKeys, mode, indent]);

  const stats = useMemo(
    () => (parsed?.ok ? statsOf(parsed.value) : null),
    [parsed],
  );
  const inputBytes = useMemo(
    () => new TextEncoder().encode(deferredInput).length,
    [deferredInput],
  );
  const tooBigToHighlight = output.length > HIGHLIGHT_LIMIT;
  const displayOutput =
    output.length > DISPLAY_LIMIT ? output.slice(0, DISPLAY_LIMIT) : output;
  const outputTruncated = displayOutput.length < output.length;
  const warnings = useMemo(
    () => (parsed?.ok ? fidelityWarnings(deferredInput) : []),
    [parsed, deferredInput],
  );

  // The visual status below updates on every keystroke (stats, error
  // position), so it is not a live region — that would chatter. Only
  // a valid <-> invalid transition is announced, via the sr-only
  // live region next to the status.
  const validity = !trimmed ? "empty" : parsed?.ok ? "valid" : "invalid";
  const [validityAnnouncement, setValidityAnnouncement] = useState("");
  const previousValidity = useRef(validity);
  useEffect(() => {
    if (previousValidity.current === validity) return;
    previousValidity.current = validity;
    setValidityAnnouncement(
      validity === "valid"
        ? "Valid JSON."
        : validity === "invalid"
          ? "Invalid JSON."
          : "",
    );
  }, [validity]);

  async function copyOutput() {
    if (!output || updating) return;
    try {
      await navigator.clipboard.writeText(output);
      setStatus("Output copied to clipboard.");
    } catch {
      setStatus("Copy failed — select the output and copy it manually.");
    }
  }

  function downloadOutput() {
    if (!output || updating) return;
    const blob = new Blob([output], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = mode === "minify" ? "minified.json" : "formatted.json";
    a.click();
    // Defer revocation — Safari can cancel the download if the URL is
    // revoked synchronously after the click.
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setStatus(`Downloaded ${mode === "minify" ? "minified" : "formatted"}.json.`);
  }

  function escapeInput() {
    if (!input) return;
    const escaped = JSON.stringify(input);
    if (escaped.length > MAX_INPUT_LENGTH) {
      setStatus(
        `Escaping would take this past the ${MAX_INPUT_LENGTH.toLocaleString()}-character limit, so it was left unchanged.`,
      );
      return;
    }
    setInput(escaped);
    setCapNotice("");
    setStatus("Input escaped as a JSON string.");
  }

  function unescapeInput() {
    // Guard on the live input, not the deferred value: the button
    // enables from input.trim(), so a just-typed string must work
    // even before the deferred parse catches up.
    if (!input.trim()) return;
    try {
      // Strip a byte-order mark first, as the main parser does —
      // JSON.parse alone rejects a leading BOM.
      const value: unknown = JSON.parse(input.replace(/^\uFEFF/, ""));
      if (typeof value === "string") {
        setInput(value);
        setCapNotice("");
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
              setCapNotice("");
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
              setCapNotice("");
              setStatus("Cleared.");
              // Clear disables itself once empty; return focus to input.
              inputRef.current?.focus();
            }}
          >
            Clear
          </button>
        </div>
      </div>

      <textarea
        ref={inputRef}
        id="json-input"
        value={input}
        onChange={(e) => handleInputChange(e.target.value)}
        rows={9}
        spellCheck={false}
        placeholder='{"paste": "your JSON here"}'
        aria-describedby="json-status json-cap-notice"
        className="mt-3 w-full rounded-2xl bg-[#FAFBFD] px-4 py-3 font-mono text-base leading-relaxed text-slate-800 ring-1 ring-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600"
      />

      <div id="json-cap-notice" aria-live="polite">
        {capNotice && (
          <p className="mt-3 rounded-2xl bg-amber-50 px-4 py-3 text-[13px] font-medium text-amber-900 ring-1 ring-amber-200">
            {capNotice}
          </p>
        )}
      </div>
      {updating && !capNotice && (
        <p className="mt-3 text-[13px] font-medium text-slate-600">Updating…</p>
      )}

      <p className="sr-only" aria-live="polite">
        {validityAnnouncement}
      </p>
      <div id="json-status" className="mt-3">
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
        {warnings.map((w) => (
          <p
            key={w}
            className="mt-2 rounded-2xl bg-amber-50 px-4 py-3 text-[13px] font-medium text-amber-900 ring-1 ring-amber-200"
          >
            <span className="font-bold">Heads up:</span> {w}
          </p>
        ))}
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
        <button type="button" className={btnGhost} disabled={!input.trim()} onClick={unescapeInput}>
          Unescape
        </button>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <p className="font-mono text-[13px] font-bold uppercase tracking-[0.18em] text-blue-700">
          {mode === "format" ? "Formatted output" : "Minified output"}
        </p>
        <div className="flex flex-wrap gap-2">
          <button type="button" className={btnGhost} disabled={!output || updating} onClick={copyOutput}>
            Copy output
          </button>
          <button type="button" className={btnGhost} disabled={!output || updating} onClick={downloadOutput}>
            Download .json
          </button>
        </div>
      </div>

      <div className="mt-3 overflow-hidden rounded-2xl bg-[#111827] ring-1 ring-slate-800">
        {output ? (
          <pre
            tabIndex={0}
            role="region"
            aria-label={mode === "format" ? "Formatted JSON output" : "Minified JSON output"}
            className="max-h-[480px] overflow-auto px-4 py-4 font-mono text-sm leading-relaxed text-slate-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-400"
          >
            {tooBigToHighlight ? displayOutput : highlight(displayOutput)}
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
          Output is large, so syntax highlighting is paused to keep the
          page fast. Copy and download still work.
        </p>
      )}
      {outputTruncated && (
        <p className="mt-2 text-[13px] font-medium text-slate-600">
          Only the first {DISPLAY_LIMIT.toLocaleString()} characters are
          shown here to keep the page fast. Copy and download still give
          you the complete output.
        </p>
      )}
      <p aria-live="polite" className="mt-3 min-h-5 text-[13px] font-medium text-slate-600">
        {status}
      </p>
    </div>
  );
}
