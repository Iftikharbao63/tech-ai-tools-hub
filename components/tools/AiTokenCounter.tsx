"use client";

import { useMemo, useState } from "react";

/**
 * AI Token Counter (estimate only).
 *
 * Exact token counts require each model's own tokenizer, which runs on
 * the provider's side. This tool estimates with a transparent heuristic:
 * roughly 4 characters per token and roughly 0.75 words per token for
 * English text, taking the larger of the two estimates. Code, numbers,
 * URLs, and non-English text tokenize differently, so real counts can
 * differ — the UI labels every figure as an estimate and shows a range.
 * Costs use a rate the reader types in; no model prices are claimed.
 * Nothing is sent anywhere: everything runs in the browser.
 */

/** Input cap: keeps the estimate responsive on very large pastes. */
const MAX_CHARS = 200_000;
/** Show the cap note once the input gets within 5% of the cap. */
const CAP_NOTE_FROM = 190_000;

const CONTEXT_SIZES = [
  { label: "8K tokens", tokens: 8_000 },
  { label: "32K tokens", tokens: 32_000 },
  { label: "128K tokens", tokens: 128_000 },
  { label: "200K tokens", tokens: 200_000 },
  { label: "1M tokens", tokens: 1_000_000 },
];

const SAMPLES: { id: string; label: string; text: string }[] = [
  {
    id: "question",
    label: "Short question",
    text: "Explain the difference between a virus and a bacterium in simple terms, with one everyday example of each.",
  },
  {
    id: "document",
    label: "Document snippet",
    text: "Quarterly summary: revenue grew steadily through the spring as existing customers upgraded to larger plans and two enterprise pilots converted to annual contracts. Support tickets fell for the third month in a row after the help centre rewrite, although billing questions remain the single largest category. The engineering team shipped the new reporting dashboard two weeks early and began work on offline sync, which beta users have requested since January. Hiring stayed flat, with one open role in design. Looking ahead, the priority is reliability during the autumn peak: load testing starts next month, and the on-call rota moves to follow-the-sun coverage so that no engineer carries overnight pages two weeks in a row.",
  },
  {
    id: "code",
    label: "Code snippet",
    text: "function average(numbers) {\n  if (numbers.length === 0) return 0;\n  const total = numbers.reduce((sum, n) => sum + n, 0);\n  return total / numbers.length;\n}\n\nconsole.log(average([4, 8, 15, 16, 23, 42]));",
  },
];

const num = (n: number) => Math.round(n).toLocaleString("en-US");

const money = (n: number) =>
  !Number.isFinite(n)
    ? "too large to display"
    : n > 0 && n < 0.0001
    ? "<$0.0001"
    : n.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
        minimumFractionDigits: n < 0.01 && n > 0 ? 4 : 2,
        maximumFractionDigits: n < 0.01 && n > 0 ? 4 : 2,
      });

export default function AiTokenCounter() {
  const [text, setText] = useState("");
  const [rateInput, setRateInput] = useState("3");
  const [copyStatus, setCopyStatus] = useState("");

  const stats = useMemo(() => {
    // Count code points, not UTF-16 units, so emoji count once.
    const chars = [...text].length;
    const trimmed = text.trim();
    const words = trimmed === "" ? 0 : trimmed.split(/\s+/).length;
    // Estimate from whitespace-collapsed text: padding a paste with
    // blank lines must not inflate the count. (Real tokenizers do
    // charge for some whitespace, but nowhere near 1 token per
    // 4 spaces of padding.)
    const collapsed = trimmed.replace(/\s+/g, " ");
    const collapsedChars = [...collapsed].length;
    // Heuristic: ~4 chars/token and ~0.75 words/token (words x 1.33).
    // Take the larger estimate; code/numbers push the true count up.
    // Whitespace-only input is empty, not a token count.
    const hasText = trimmed.length > 0;
    const englishEstimate = Math.max(words * 1.33, collapsedChars / 4);
    // The heuristic is calibrated for English. For mostly non-ASCII
    // text many tokenizers use roughly a token per CJK character, so
    // the non-ASCII character count itself is the better headline.
    const nonAscii = [...collapsed].filter((c) => (c.codePointAt(0) ?? 0) > 127).length;
    const mostlyNonAscii = collapsedChars > 0 && nonAscii / collapsedChars > 0.5;
    // Always apply the non-ASCII floor: gating it on >50% created a
    // cliff where swapping two characters doubled the estimate. For
    // accented Latin the English estimate dominates, so this is safe.
    const estimate = !hasText
      ? 0
      : Math.max(1, Math.round(Math.max(englishEstimate, nonAscii)));
    return {
      chars,
      words,
      hasText,
      mostlyNonAscii,
      estimate,
      // Mostly-non-English text gets a genuinely wider range, as the
      // copy below states: the English-based estimate is weakest there.
      low:
        estimate === 0
          ? 0
          : Math.max(
              1,
              Math.min(
                estimate - 1,
                Math.round(estimate * (mostlyNonAscii ? 0.75 : 0.85)),
              ) || 1,
            ),
      high:
        estimate === 0
          ? 0
          : Math.max(
              estimate + 1,
              Math.round(
                Math.max(estimate * (mostlyNonAscii ? 1.3 : 1.15), nonAscii),
              ),
            ),
      perWord: words > 0 ? estimate / words : 0,
      perChar: chars > 0 ? estimate / chars : 0,
    };
  }, [text]);

  const rate = useMemo(() => {
    const parsed = Number.parseFloat(rateInput);
    return Number.isFinite(parsed) && parsed >= 0 ? parsed : null;
  }, [rateInput]);

  const cost = rate !== null ? (stats.estimate / 1_000_000) * rate : null;

  const copySummary = async () => {
    const lines = [
      "AI token estimate — Tech & AI Tools Hub (estimate only)",
      `Estimated tokens: ≈ ${num(stats.estimate)} (likely range ${num(stats.low)}–${num(stats.high)})`,
      `Words: ${num(stats.words)} · Characters: ${num(stats.chars)}`,
      ...(cost !== null && rate !== null
        ? [
            `At your rate of $${rate} per 1M input tokens: ≈ ${money(cost)} for this text, ≈ ${money(cost * 100)} per 100 requests, ≈ ${money(cost * 1000)} per 1,000 requests.`,
          ]
        : []),
      "Exact counts depend on each model's tokenizer; check current provider pricing before budgeting.",
    ];
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      setCopyStatus("Summary copied to your clipboard.");
    } catch {
      setCopyStatus("Copy was blocked by your browser. You can still read the estimate above.");
    }
  };

  const buttonClass =
    "rounded-full bg-[#f1f5f9] inline-flex min-h-10 items-center px-4 py-2 text-sm font-bold text-slate-700 transition hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2";

  return (
    <div>
      {/* Sample loaders */}
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Load sample text">
        <span className="text-sm font-bold text-[#111827]">Try a sample:</span>
        {SAMPLES.map((sample) => (
          <button key={sample.id} type="button" onClick={() => setText(sample.text)} className={buttonClass}>
            {sample.label}
          </button>
        ))}
        <button
          type="button"
          onClick={() => setText("")}
          className="rounded-full inline-flex min-h-10 items-center px-4 py-2 text-sm font-bold text-slate-600 transition hover:bg-slate-100 hover:text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
        >
          Clear
        </button>
      </div>

      {/* Input */}
      <div className="mt-6">
        <label htmlFor="token-counter-text" className="text-sm font-bold text-[#111827]">
          Paste your prompt or document
        </label>
        <textarea
          id="token-counter-text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          maxLength={MAX_CHARS}
          rows={8}
          placeholder="Paste a prompt, an article, or a chunk of code here. The estimate updates as you type, and nothing leaves your browser."
          className="mt-2 w-full rounded-xl border border-[#e5e7eb] bg-white p-4 text-base leading-relaxed text-slate-700 placeholder:text-slate-600 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/30"
          aria-describedby={
            text.length >= CAP_NOTE_FROM
              ? "token-counter-help token-counter-cap-note"
              : "token-counter-help"
          }
        />
        {text.length >= CAP_NOTE_FROM && (
          <p id="token-counter-cap-note" className="mt-2 text-[13px] leading-relaxed text-slate-600" aria-live="polite">
            {text.length >= MAX_CHARS
              ? "Counting the first 200,000 characters — longer pastes are trimmed at that limit."
              : "Approaching the 200,000-character limit — only the first 200,000 characters are counted."}
          </p>
        )}
        <p id="token-counter-help" className="mt-2 text-[13px] leading-relaxed text-slate-600">
          Estimate only: exact token counts need each model&apos;s own tokenizer. This tool assumes roughly
          4 characters per token and 0.75 words per token for English, and takes the larger estimate.
        </p>
      </div>

      {/* Result */}
      {stats.hasText ? (
        <div className="mt-6 rounded-2xl border border-blue-200 bg-blue-50/60 p-5 sm:p-6">
          <p className="text-[13px] font-bold uppercase tracking-widest text-blue-700">
            Estimated tokens
          </p>
          <p className="mt-2 text-4xl font-black tracking-tight text-[#111827]">
            ≈ {num(stats.estimate)}
            <span className="ml-3 align-middle text-base font-bold text-slate-600">
              likely {num(stats.low)}–{num(stats.high)}
            </span>
          </p>
          {stats.mostlyNonAscii ? (
            <p className="mt-2 text-[13px] leading-relaxed text-slate-600">
              This text is mostly non-English characters, where the
              English-based estimate is weakest — the range above is
              widened, and the true count may sit near its top.
            </p>
          ) : null}
          <dl className="mt-4 grid grid-cols-3 gap-3 text-center">
            {[
              { label: "Words", value: num(stats.words) },
              { label: "Characters", value: num(stats.chars) },
              // Whitespace "words" are meaningless for mostly
              // non-ASCII (e.g. CJK) text, so swap in a per-character
              // rate there — same three-card layout either way.
              stats.mostlyNonAscii
                ? { label: "Tokens / character", value: stats.perChar.toFixed(2) }
                : { label: "Tokens / word", value: stats.perWord.toFixed(2) },
            ].map((item) => (
              <div key={item.label} className="min-w-0 rounded-xl bg-white/80 px-2 py-3 ring-1 ring-blue-100">
                <dt className="break-words text-[13px] font-bold uppercase tracking-wide text-slate-600 sm:tracking-widest">{item.label}</dt>
                <dd className="mt-1 break-words text-base font-black tabular-nums text-[#111827] sm:text-lg">{item.value}</dd>
              </div>
            ))}
          </dl>

          {/* Context-window fit */}
          <div className="mt-5 rounded-2xl bg-white/80 p-4 ring-1 ring-blue-100">
            <p className="text-[13px] font-bold uppercase tracking-widest text-slate-600">
              How much of a context window would this fill?
            </p>
            <p className="mt-1 text-[13px] leading-relaxed text-slate-600">
              Common context sizes, shown generically — check your model&apos;s actual limit, and remember
              the reply and conversation history share the same window.
            </p>
            <div className="mt-3 space-y-3">
              {CONTEXT_SIZES.map((size) => {
                const pct = (stats.estimate / size.tokens) * 100;
                const over = pct > 100;
                return (
                  <div key={size.label}>
                    <div className="flex items-baseline justify-between gap-3 text-sm">
                      <span className="font-semibold text-slate-700">{size.label}</span>
                      <strong className={over ? "text-red-700" : "text-[#111827]"}>
                        {over ? "Does not fit" : `${pct < 0.1 ? pct.toFixed(2) : pct.toFixed(1)}% used`}
                      </strong>
                    </div>
                    <div
                      className="mt-1 h-3 overflow-hidden rounded-full bg-slate-100"
                      role="img"
                      aria-label={`About ${pct < 0.1 ? pct.toFixed(2) : pct.toFixed(1)} percent of a ${size.label} context window`}
                    >
                      <div
                        className={`h-full rounded-full ${over ? "bg-red-500" : "bg-gradient-to-r from-[#2563EB] to-violet-500"}`}
                        style={{ width: `${Math.min(100, Math.max(1.5, pct))}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Cost estimator */}
          <div className="mt-5 rounded-2xl bg-white/80 p-4 ring-1 ring-blue-100">
            <p className="text-[13px] font-bold uppercase tracking-widest text-slate-600">
              Estimated input cost at your rate
            </p>
            <div className="mt-3 flex flex-wrap items-end gap-3">
              <div>
                <label htmlFor="token-counter-rate" className="text-sm font-bold text-[#111827]">
                  Price per 1M input tokens (USD)
                </label>
                <input
                  id="token-counter-rate"
                  type="number"
                  inputMode="decimal"
                  min={0}
                  step="0.01"
                  value={rateInput}
                  onChange={(e) => setRateInput(e.target.value)}
                  className="mt-1 block w-36 rounded-xl border border-[#e5e7eb] bg-white px-3 py-2 text-base text-slate-700 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/30"
                  aria-describedby="token-counter-rate-help"
                />
              </div>
              <button
                type="button"
                onClick={copySummary}
                className="rounded-full bg-[#111827] inline-flex min-h-10 items-center px-4 py-2 text-sm font-bold text-white shadow-sm transition hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
              >
                Copy summary
              </button>
            </div>
            <p id="token-counter-rate-help" className="mt-2 text-[13px] leading-relaxed text-slate-600">
              The pre-filled $3 is only an example so you can see the maths — type in your provider&apos;s
              current input price. Output tokens are usually priced separately.
            </p>
            {cost !== null ? (
              <dl className="mt-4 grid grid-cols-3 gap-3 text-center">
                {[
                  { label: "This text", value: money(cost) },
                  { label: "× 100 requests", value: money(cost * 100) },
                  { label: "× 1,000 requests", value: money(cost * 1000) },
                ].map((item) => (
                  <div key={item.label} className="min-w-0 rounded-xl bg-blue-50/70 px-2 py-3 ring-1 ring-blue-100">
                    <dt className="break-words text-[13px] font-bold uppercase tracking-wide text-slate-600 sm:tracking-widest">{item.label}</dt>
                    <dd className="mt-1 break-words text-base font-black tabular-nums text-[#111827] sm:text-lg">{item.value}</dd>
                  </div>
                ))}
              </dl>
            ) : (
              <p className="mt-3 text-sm font-semibold text-red-700">
                Enter a valid price (0 or more) to see the cost estimate.
              </p>
            )}
            <p className="mt-3 min-h-5 text-[13px] font-medium text-slate-600" aria-live="polite">
              {copyStatus}
            </p>
          </div>
        </div>
      ) : (
        <p className="mt-6 rounded-2xl border border-dashed border-[#e5e7eb] bg-white p-5 text-sm text-slate-600">
          Paste some text above — or load a sample — to see its estimated token count, context-window fit,
          and input cost.
        </p>
      )}

      {/* Explanation */}
      <div className="mt-6 overflow-hidden rounded-2xl bg-gradient-to-br from-[#111827] via-[#16233f] to-[#1e1b4b] p-5 text-white sm:p-6">
        <p className="font-mono text-[13px] font-bold uppercase tracking-[0.22em] text-blue-300">
          Why tokens matter
        </p>
        <div className="mt-3 space-y-3 text-sm leading-relaxed text-slate-200">
          <p>
            AI models do not read words or letters — they read <strong className="text-white">tokens</strong>,
            small chunks of text that average about four characters in English. A short word is often one
            token; a long or unusual word splits into several.
          </p>
          <p>
            Tokens decide two practical things: <strong className="text-white">cost</strong>, because API
            pricing is per million tokens in and out, and <strong className="text-white">limits</strong>,
            because everything in a conversation — your prompt, pasted documents, history, and the reply —
            must fit inside the model&apos;s context window.
          </p>
          <p>
            Every model tokenizes slightly differently, and code, numbers, URLs, and non-English text split
            into more tokens than plain English. Treat these figures as a planning estimate, not a bill:
            for exact counts, use your provider&apos;s tokenizer or usage dashboard.
          </p>
        </div>
      </div>
    </div>
  );
}
