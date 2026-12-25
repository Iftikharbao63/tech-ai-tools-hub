"use client";

import { useMemo, useState } from "react";

/**
 * Color Contrast Checker.
 *
 * Everything runs in this browser tab: no network request, no storage.
 * The ratio uses the WCAG 2.x relative-luminance formula exactly as
 * specified — each sRGB channel is linearised, combined as
 * L = 0.2126R + 0.7152G + 0.0722B, and the ratio is
 * (Llighter + 0.05) / (Ldarker + 0.05). It measures luminance contrast
 * only; it cannot judge whether a colour pairing looks good or works
 * for every form of colour-vision deficiency.
 */

type Rgb = { r: number; g: number; b: number };

/** Parse #RGB or #RRGGBB (the leading # is optional). Null if invalid. */
function parseHex(value: string): Rgb | null {
  const cleaned = value.trim().replace(/^#/, "");
  if (/^[0-9a-fA-F]{3}$/.test(cleaned)) {
    const [r, g, b] = cleaned.split("").map((c) => parseInt(c + c, 16));
    return { r, g, b };
  }
  if (/^[0-9a-fA-F]{6}$/.test(cleaned)) {
    return {
      r: parseInt(cleaned.slice(0, 2), 16),
      g: parseInt(cleaned.slice(2, 4), 16),
      b: parseInt(cleaned.slice(4, 6), 16),
    };
  }
  return null;
}

function rgbToHex({ r, g, b }: Rgb): string {
  const part = (n: number) =>
    Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, "0");
  return `#${part(r)}${part(g)}${part(b)}`.toUpperCase();
}

/** WCAG relative luminance of an sRGB colour, 0 (black) to 1 (white). */
function relativeLuminance({ r, g, b }: Rgb): number {
  const linearise = (channel: number) => {
    const c = channel / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * linearise(r) + 0.7152 * linearise(g) + 0.0722 * linearise(b);
}

/** WCAG contrast ratio between two colours, from 1:1 to 21:1. */
function contrastRatio(a: Rgb, b: Rgb): number {
  const la = relativeLuminance(a);
  const lb = relativeLuminance(b);
  const lighter = Math.max(la, lb);
  const darker = Math.min(la, lb);
  return (lighter + 0.05) / (darker + 0.05);
}

/** Mix a colour toward black (amount < 0) or white (amount > 0), 0–1. */
function shiftColour(colour: Rgb, amount: number): Rgb {
  const target = amount > 0 ? 255 : 0;
  const t = Math.abs(amount);
  return {
    r: colour.r + (target - colour.r) * t,
    g: colour.g + (target - colour.g) * t,
    b: colour.b + (target - colour.b) * t,
  };
}

/**
 * Nearest foreground shade (darkened or lightened in 1% steps) that
 * reaches the target ratio against the background. One of black or
 * white always passes AA against any background, so this terminates.
 */
function nearestPassingShade(fg: Rgb, bg: Rgb, target: number): { colour: Rgb; ratio: number; direction: string } | null {
  if (contrastRatio(fg, bg) >= target) return null;
  // Round candidates to whole RGB values first: the UI displays and
  // applies a hex colour, so the ratio must be tested on the exact
  // rounded colour, not the unrounded float (which can pass on paper
  // and fail once rounded to hex).
  const roundColour = (c: Rgb): Rgb => ({
    r: Math.round(c.r),
    g: Math.round(c.g),
    b: Math.round(c.b),
  });
  for (let step = 1; step <= 100; step++) {
    const darker = roundColour(shiftColour(fg, -step / 100));
    const lighter = roundColour(shiftColour(fg, step / 100));
    const darkerRatio = contrastRatio(darker, bg);
    const lighterRatio = contrastRatio(lighter, bg);
    const darkerPasses = darkerRatio >= target;
    const lighterPasses = lighterRatio >= target;
    if (darkerPasses || lighterPasses) {
      // Prefer whichever passes with the stronger ratio at this step.
      if (darkerPasses && (!lighterPasses || darkerRatio >= lighterRatio)) {
        return { colour: darker, ratio: darkerRatio, direction: `darkened by about ${step}%` };
      }
      return { colour: lighter, ratio: lighterRatio, direction: `lightened by about ${step}%` };
    }
  }
  return null;
}

function randomColour(): Rgb {
  const values = new Uint8Array(3);
  crypto.getRandomValues(values);
  return { r: values[0], g: values[1], b: values[2] };
}

const PRESETS: { name: string; fg: string; bg: string }[] = [
  { name: "Navy on milky white", fg: "#111827", bg: "#FAFBFD" },
  { name: "White on electric blue", fg: "#FFFFFF", bg: "#2563EB" },
  { name: "Slate on white", fg: "#334155", bg: "#FFFFFF" },
  { name: "Blue on pale blue", fg: "#1D4ED8", bg: "#EFF6FF" },
  { name: "White on violet", fg: "#FFFFFF", bg: "#7C3AED" },
  { name: "Muted grey on white", fg: "#64748B", bg: "#FFFFFF" },
];

const VERDICTS = [
  { label: "AA — normal text", detail: "Body copy and anything under about 24px", required: 4.5 },
  { label: "AA — large text", detail: "Headings at least 24px, or 18.66px bold", required: 3 },
  { label: "AAA — normal text", detail: "The stricter level for body copy", required: 7 },
  { label: "AAA — large text", detail: "The stricter level for headings", required: 4.5 },
] as const;

function gradeFor(ratio: number): { grade: string; stars: number; summary: string } {
  if (ratio >= 7) return { grade: "Excellent", stars: 5, summary: "Passes AAA for normal text — comfortable for almost every reader." };
  if (ratio >= 4.5) return { grade: "Good", stars: 4, summary: "Passes AA for normal text — the level most websites aim for." };
  if (ratio >= 3) return { grade: "Large text only", stars: 3, summary: "Passes AA for large headings, but body copy will strain some readers." };
  if (ratio >= 2) return { grade: "Poor", stars: 2, summary: "Fails every WCAG level — fine for decoration, not for words people must read." };
  return { grade: "Very poor", stars: 1, summary: "The two colours are nearly the same brightness. Text will effectively disappear." };
}

type ColourFieldProps = {
  id: string;
  label: string;
  colour: Rgb;
  text: string;
  onTextChange: (value: string) => void;
  onPick: (hex: string) => void;
  onBlur: () => void;
  onCopy: (value: string, what: string) => void;
};

function ColourField({ id, label, colour, text, onTextChange, onPick, onBlur, onCopy }: ColourFieldProps) {
  const hex = rgbToHex(colour);
  const rgb = `rgb(${colour.r}, ${colour.g}, ${colour.b})`;
  const invalid = parseHex(text) === null;
  return (
    <div className="rounded-2xl border border-[#e5e7eb] bg-white p-4 sm:p-5">
      <label htmlFor={`${id}-hex`} className="text-sm font-bold text-[#111827]">
        {label}
      </label>
      <div className="mt-3 flex items-stretch gap-3">
        <input
          id={`${id}-picker`}
          type="color"
          value={hex}
          onChange={(e) => onPick(e.target.value)}
          aria-label={`${label} colour picker`}
          className="h-12 w-16 shrink-0 cursor-pointer rounded-xl border border-[#e5e7eb] bg-white p-1 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
        />
        <input
          id={`${id}-hex`}
          type="text"
          value={text}
          onChange={(e) => onTextChange(e.target.value)}
          onBlur={onBlur}
          autoComplete="off"
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck={false}
          placeholder="#2563EB"
          aria-invalid={invalid}
          aria-describedby={invalid ? `${id}-error` : undefined}
          className="min-w-0 flex-1 rounded-xl border border-[#e5e7eb] bg-white px-4 py-3 font-mono text-base uppercase text-slate-900 shadow-sm outline-none placeholder:text-slate-500 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2"
        />
      </div>
      {invalid && (
        <p id={`${id}-error`} className="mt-2 text-[13px] font-medium text-red-700">
          Enter a hex colour like #2563EB or #25E — the preview keeps the last valid colour.
        </p>
      )}
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <span className="font-mono text-[13px] font-semibold text-slate-600">{hex}</span>
        <span aria-hidden="true" className="text-slate-400">·</span>
        <span className="font-mono text-[13px] font-semibold text-slate-600">{rgb}</span>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => onCopy(hex, `${label} hex`)}
          className="min-h-10 rounded-xl border border-[#e5e7eb] bg-white px-3.5 py-2 text-sm font-bold text-slate-700 shadow-sm transition hover:border-blue-300 hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
        >
          Copy hex
        </button>
        <button
          type="button"
          onClick={() => onCopy(rgb, `${label} RGB`)}
          className="min-h-10 rounded-xl border border-[#e5e7eb] bg-white px-3.5 py-2 text-sm font-bold text-slate-700 shadow-sm transition hover:border-blue-300 hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
        >
          Copy RGB
        </button>
      </div>
    </div>
  );
}

export default function ColorContrastChecker() {
  const [fg, setFg] = useState<Rgb>({ r: 0x11, g: 0x18, b: 0x27 });
  const [bg, setBg] = useState<Rgb>({ r: 0xfa, g: 0xfb, b: 0xfd });
  const [fgText, setFgText] = useState("#111827");
  const [bgText, setBgText] = useState("#FAFBFD");
  const [status, setStatus] = useState("");

  const ratio = useMemo(() => contrastRatio(fg, bg), [fg, bg]);
  const { grade, stars, summary } = gradeFor(ratio);
  const suggestion = useMemo(() => nearestPassingShade(fg, bg, 4.5), [fg, bg]);

  const applyPair = (nextFg: Rgb, nextBg: Rgb, message: string) => {
    setFg(nextFg);
    setBg(nextBg);
    setFgText(rgbToHex(nextFg));
    setBgText(rgbToHex(nextBg));
    setStatus(message);
  };

  const handleText = (which: "fg" | "bg") => (value: string) => {
    if (which === "fg") setFgText(value);
    else setBgText(value);
    const parsed = parseHex(value);
    if (parsed) {
      if (which === "fg") setFg(parsed);
      else setBg(parsed);
    }
  };

  const handlePick = (which: "fg" | "bg") => (hex: string) => {
    const parsed = parseHex(hex);
    if (!parsed) return;
    if (which === "fg") {
      setFg(parsed);
      setFgText(rgbToHex(parsed));
    } else {
      setBg(parsed);
      setBgText(rgbToHex(parsed));
    }
  };

  const copyValue = async (value: string, what: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setStatus(`${what} copied: ${value}`);
    } catch {
      setStatus(`Copy was blocked by your browser. The value is ${value} — copy it manually.`);
    }
  };

  const fgHex = rgbToHex(fg);
  const bgHex = rgbToHex(bg);

  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-2">
        <ColourField
          id="foreground"
          label="Text colour (foreground)"
          colour={fg}
          text={fgText}
          onTextChange={handleText("fg")}
          onPick={handlePick("fg")}
          onBlur={() => setFgText(fgHex)}
          onCopy={copyValue}
        />
        <ColourField
          id="background"
          label="Background colour"
          colour={bg}
          text={bgText}
          onTextChange={handleText("bg")}
          onPick={handlePick("bg")}
          onBlur={() => setBgText(bgHex)}
          onCopy={copyValue}
        />
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => applyPair(bg, fg, "Colours swapped — the ratio stays the same, the preview flips.")}
          className="min-h-10 rounded-xl bg-[#2563EB] px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
        >
          Swap colours
        </button>
        <button
          type="button"
          onClick={() => applyPair(randomColour(), randomColour(), "Random pair generated locally. Most random pairs fail — that is the lesson.")}
          className="min-h-10 rounded-xl border border-[#e5e7eb] bg-white px-4 py-2.5 text-sm font-bold text-slate-700 shadow-sm transition hover:border-blue-300 hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
        >
          Random pair
        </button>
      </div>

      <div className="mt-5">
        <p className="text-[13px] font-bold uppercase tracking-widest text-blue-700">Try this site&apos;s palette</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {PRESETS.map((preset) => (
            <button
              key={preset.name}
              type="button"
              onClick={() => {
                const pFg = parseHex(preset.fg);
                const pBg = parseHex(preset.bg);
                if (pFg && pBg) applyPair(pFg, pBg, `Preset applied: ${preset.name}.`);
              }}
              className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[#e5e7eb] bg-white py-1.5 pl-2 pr-3.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-blue-300 hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              <span
                aria-hidden="true"
                className="flex h-6 w-6 items-center justify-center rounded-full text-[13px] font-black ring-1 ring-slate-300"
                style={{ backgroundColor: preset.bg, color: preset.fg }}
              >
                A
              </span>
              {preset.name}
            </button>
          ))}
        </div>
      </div>

      <div
        className="mt-6 overflow-hidden rounded-2xl bg-gradient-to-br from-[#111827] via-[#16233f] to-[#1e1b4b] px-5 py-6 text-white shadow-[0_24px_55px_-26px_rgba(17,24,39,0.7)] ring-1 ring-white/10 sm:px-7"
      >
        <p className="font-mono text-[13px] font-bold uppercase tracking-[0.22em] text-blue-300">Contrast ratio</p>
        <div className="mt-2 flex flex-wrap items-baseline gap-x-4 gap-y-1">
          <p className="text-5xl font-black tracking-tight sm:text-6xl">
            {ratio.toFixed(2)}
            <span className="text-2xl font-bold text-slate-300"> : 1</span>
          </p>
          <p className="text-lg font-bold">{grade}</p>
          <p role="img" aria-label={`${stars} out of 5 stars`} className="text-lg tracking-[0.2em] text-amber-300">
            <span aria-hidden="true">{"★".repeat(stars)}{"☆".repeat(5 - stars)}</span>
          </p>
        </div>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-300">{summary}</p>
        {[3, 4.5, 7].some((t) => ratio < t && Number(ratio.toFixed(2)) >= t) ? (
          <p className="mt-2 max-w-xl text-[13px] leading-relaxed text-amber-200">
            Note: the ratio above is rounded for display — the exact value is {ratio.toFixed(3)} : 1,
            just below a pass mark, so the verdicts below use the exact figure.
          </p>
        ) : null}
        <p className="mt-3 font-mono text-[13px] text-slate-300">
          {fgHex} on {bgHex} · luminance {relativeLuminance(fg).toFixed(relativeLuminance(fg) < 0.01 ? 5 : 3)} vs {relativeLuminance(bg).toFixed(relativeLuminance(bg) < 0.01 ? 5 : 3)}
        </p>
      </div>

      <div
        className="mt-6 overflow-x-auto rounded-2xl border border-[#e5e7eb]"
        tabIndex={0}
        role="region"
        aria-label="WCAG verdict table, scrollable"
      >
        <table className="w-full min-w-[26rem] border-collapse bg-white text-left">
          <caption className="px-4 pt-4 text-left text-sm font-bold text-[#111827] sm:px-5">
            WCAG verdicts for {fgHex} on {bgHex}
          </caption>
          <thead>
            <tr className="border-b border-[#e5e7eb]">
              <th scope="col" className="px-4 py-3 text-[13px] font-bold uppercase tracking-widest text-slate-500 sm:px-5">Level</th>
              <th scope="col" className="px-4 py-3 text-[13px] font-bold uppercase tracking-widest text-slate-500">Needs</th>
              <th scope="col" className="px-4 py-3 text-[13px] font-bold uppercase tracking-widest text-slate-500 sm:px-5">Result</th>
            </tr>
          </thead>
          <tbody>
            {VERDICTS.map((verdict) => {
              const passes = ratio >= verdict.required;
              return (
                <tr key={verdict.label} className="border-b border-[#e5e7eb] last:border-b-0">
                  <th scope="row" className="px-4 py-3.5 sm:px-5">
                    <span className="block text-sm font-bold text-[#111827]">{verdict.label}</span>
                    <span className="block text-[13px] font-normal leading-relaxed text-slate-500">{verdict.detail}</span>
                  </th>
                  <td className="px-4 py-3.5 font-mono text-sm font-semibold text-slate-600">{verdict.required.toFixed(1)} : 1</td>
                  <td className="px-4 py-3.5 sm:px-5">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[13px] font-bold ${passes ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}
                    >
                      <span aria-hidden="true">{passes ? "✓" : "✕"}</span>
                      {passes ? "Pass" : "Fail"}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {suggestion && (
        <div className="mt-6 rounded-2xl border border-violet-200 bg-violet-50/60 p-5 sm:p-6">
          <p className="text-[13px] font-bold uppercase tracking-widest text-violet-700">Nearest passing shade</p>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            This pair fails AA for normal text. Keeping the same hue, the closest text colour that passes is{" "}
            <strong className="font-mono text-[#111827]">{rgbToHex(suggestion.colour)}</strong> ({suggestion.direction}),
            at <strong className="text-[#111827]">{suggestion.ratio.toFixed(2)} : 1</strong> against {bgHex}.
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <span
              aria-hidden="true"
              className="flex h-12 w-12 items-center justify-center rounded-xl text-lg font-black ring-1 ring-slate-300"
              style={{ backgroundColor: bgHex, color: rgbToHex(suggestion.colour) }}
            >
              A
            </span>
            <button
              type="button"
              onClick={() =>
                applyPair(
                  {
                    r: Math.round(suggestion.colour.r),
                    g: Math.round(suggestion.colour.g),
                    b: Math.round(suggestion.colour.b),
                  },
                  bg,
                  `Applied the suggested shade ${rgbToHex(suggestion.colour)}. It now passes AA for normal text.`,
                )
              }
              className="min-h-10 rounded-xl bg-[#2563EB] px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              Apply {rgbToHex(suggestion.colour)}
            </button>
            <button
              type="button"
              onClick={() => copyValue(rgbToHex(suggestion.colour), "Suggested shade hex")}
              className="min-h-10 rounded-xl border border-[#e5e7eb] bg-white px-4 py-2.5 text-sm font-bold text-slate-700 shadow-sm transition hover:border-blue-300 hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              Copy suggested hex
            </button>
          </div>
        </div>
      )}

      <section aria-labelledby="contrast-preview-heading" className="mt-6">
        <h2 id="contrast-preview-heading" className="text-sm font-bold text-[#111827]">
          Live preview
        </h2>
        <div
          className="mt-3 rounded-2xl px-5 py-6 ring-1 ring-slate-300 sm:px-7"
          style={{ backgroundColor: bgHex, color: fgHex }}
        >
          <p className="font-display text-3xl font-black leading-tight tracking-tight">
            The quick brown fox jumps over the lazy dog
          </p>
          <p className="mt-3 text-base leading-relaxed">
            This paragraph is set at a normal reading size. If it feels like work to read here, it will feel like
            work for your visitors too — especially on a phone in bright light, or for anyone with low vision.
          </p>
          <p className="mt-3 text-[13px] leading-relaxed">
            Small text like this caption, footer note, or form hint is where weak contrast hurts most. It needs the
            full 4.5 : 1 to pass AA.
          </p>
          <p className="mt-5">
            <span
              className="inline-block rounded-xl px-4 py-2.5 text-sm font-bold"
              style={{ backgroundColor: fgHex, color: bgHex }}
            >
              Button in reverse colours
            </span>
          </p>
        </div>
        <p className="mt-3 text-[13px] leading-relaxed text-slate-500">
          The preview uses your exact colours. Judge it at arm&apos;s length and at small sizes — a pairing that
          only works for the big heading is a heading-only pairing.
        </p>
      </section>

      <p className="mt-4 min-h-5 text-[13px] font-medium text-slate-500" aria-live="polite">
        {status}
      </p>
    </div>
  );
}
