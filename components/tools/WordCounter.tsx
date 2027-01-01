"use client";

import { useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";

/**
 * Word Counter.
 *
 * Counts words, characters, sentences, paragraphs and lines in text the
 * user pastes, plus keyword density and a word-limit helper. Everything
 * runs in the browser; the text is never sent, stored, or logged.
 * Reading time uses 200 words per minute and speaking time 130 — the
 * same rates as the dedicated Reading Time Calculator.
 */

const SAMPLE_TEXT = `Good writing is mostly rewriting. The first draft gets the ideas down; the second draft makes them clear. Short sentences help. So does cutting every word that earns nothing.

A word counter sounds like a small thing, but limits are everywhere: an essay with a strict word count, a social post with a character cap, a meta description that must fit in a search result. Counting as you write means you shape the text to fit, instead of trimming in a panic at the end.

Paste your own text over this sample and watch the counts update. The keyword list below shows which meaningful words you repeat most, which is a quick way to spot overused terms before anyone else does.`;

const STOP_WORDS = new Set([
  "a", "about", "above", "after", "again", "against", "all", "am", "an", "and", "any", "are", "as", "at",
  "be", "because", "been", "before", "being", "below", "between", "both", "but", "by", "can", "could",
  "did", "do", "does", "doing", "down", "during", "each", "few", "for", "from", "further", "had", "has",
  "have", "having", "he", "her", "here", "hers", "herself", "him", "himself", "his", "how", "i", "if",
  "in", "into", "is", "it", "its", "itself", "just", "me", "more", "most", "my", "no", "nor", "not", "now",
  "of", "off", "on", "once", "only", "or", "other", "our", "ours", "out", "over", "own", "same", "she",
  "should", "so", "some", "such", "than", "that", "the", "their", "theirs", "them", "themselves", "then",
  "there", "these", "they", "this", "those", "through", "to", "too", "under", "until", "up", "very",
  "was", "we", "were", "what", "when", "where", "which", "while", "who", "whom", "why", "will", "with",
  "would", "you", "your", "yours", "yourself", "yourselves",
]);

type LimitMode = "words" | "characters";

/** Hard cap so a multi-megabyte paste cannot freeze the tab. Text
 *  beyond this is not accepted, and the user is told plainly. */
const MAX_TEXT_LENGTH = 300_000;

const PRESETS: { label: string; target: number; mode: LimitMode }[] = [
  { label: "X post · 280 characters", target: 280, mode: "characters" },
  { label: "Meta description · 160 characters", target: 160, mode: "characters" },
  { label: "Essay · 500 words", target: 500, mode: "words" },
];

function formatDuration(totalMinutes: number): string {
  if (totalMinutes <= 0) return "0 seconds";
  const totalSeconds = Math.max(1, Math.round(totalMinutes * 60));
  if (totalSeconds < 60) {
    return `${totalSeconds} ${totalSeconds === 1 ? "second" : "seconds"}`;
  }
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  if (hours > 0) {
    return minutes > 0 ? `${hours} hr ${minutes} min` : `${hours} hr`;
  }
  if (seconds === 0) return `${minutes} ${minutes === 1 ? "minute" : "minutes"}`;
  return `${minutes} min ${seconds} sec`;
}

/** Sentence count that does not split on decimals ("3.50"),
 *  abbreviations ("Dr.", "e.g.") or initials, and recognises
 *  non-Latin sentence punctuation. Shared logic with the sibling
 *  counter tool so both report the same number for the same text. */
function countSentences(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  const protectedText = trimmed
    .replace(/(\d)\.(\d)/g, "$1\u0001$2")
    .replace(/\b(?:Dr|Mr|Mrs|Ms|Prof|Sr|Jr|St|vs|approx|fig|no)\./gi, (m) =>
      m.replace(".", "\u0001"),
    )
    // "etc." mid-sentence ("pens, paper, etc. and more") is not a
    // sentence end, but "It ended etc. Next sentence." is.
    .replace(/\b[Ee]tc\.(?=\s+[a-z,])/g, (m) => m.replace(".", "\u0001"))
    // Domains and filenames ("example.com", "notes.txt") contain a
    // dot that is not a sentence end.
    .replace(/([a-z0-9-])\.([a-z]{2,})(?=[\s,;:!?)\]]|$)/g, "$1\u0001$2")
    .replace(/\b(?:e\.g|i\.e|U\.S|U\.K|a\.m|p\.m)\./gi, (m) =>
      m.replace(/\./g, "\u0001"),
    )
    .replace(/\b[A-Z]\./g, (m) => m.replace(".", "\u0001"));
  const parts = protectedText
    .split(/[.!?…。؟۔]+/)
    .filter((part) => /[\p{L}\p{N}]/u.test(part));
  return Math.max(1, parts.length);
}

/** Character count in user-perceived characters (graphemes), so an
 *  emoji counts as one — matching how social/meta limits feel. One
 *  shared segmenter, counted by iteration so a long text does not
 *  build a throwaway array of every grapheme. */
const graphemeSegmenter = (() => {
  const Segmenter = (
    Intl as unknown as {
      Segmenter?: new (
        locale: string,
        opts: { granularity: string },
      ) => { segment: (s: string) => Iterable<unknown> };
    }
  ).Segmenter;
  return Segmenter ? new Segmenter("en", { granularity: "grapheme" }) : null;
})();

function graphemeCount(text: string): number {
  if (graphemeSegmenter) {
    let count = 0;
    for (const _segment of graphemeSegmenter.segment(text)) count += 1;
    return count;
  }
  return [...text].length;
}


/** Word segmentation, shared approach with the Reading Time
 *  Calculator so both tools report the same count: Intl.Segmenter
 *  word granularity counts scripts without spaces (Chinese,
 *  Japanese, Thai) as many words instead of one whitespace token,
 *  and matches the old whitespace split for ordinary English prose.
 *  Punctuation-only tokens ("—", "!!!") are not words. Also records
 *  which words end a sentence, since the segmenter drops the
 *  punctuation the repeated-phrase check used to look for. */
const wordSegmenter = (() => {
  const Segmenter = (
    Intl as unknown as {
      Segmenter?: new (
        locale: string,
        opts: { granularity: string },
      ) => {
        segment: (
          s: string,
        ) => Iterable<{ segment: string; isWordLike?: boolean }>;
      };
    }
  ).Segmenter;
  return Segmenter ? new Segmenter("en", { granularity: "word" }) : null;
})();

function splitWords(trimmed: string): {
  words: string[];
  sentenceEndAfter: boolean[];
} {
  if (!trimmed) return { words: [], sentenceEndAfter: [] };
  if (wordSegmenter) {
    const words: string[] = [];
    const sentenceEndAfter: boolean[] = [];
    for (const part of wordSegmenter.segment(trimmed)) {
      if (part.isWordLike) {
        words.push(part.segment);
        sentenceEndAfter.push(false);
      } else if (
        words.length > 0 &&
        /[.!?…。؟۔]/.test(part.segment)
      ) {
        sentenceEndAfter[sentenceEndAfter.length - 1] = true;
      }
    }
    return { words, sentenceEndAfter };
  }
  const words = trimmed
    .split(/\s+/)
    .filter((w) => /[\p{L}\p{N}]/u.test(w));
  return {
    words,
    sentenceEndAfter: words.map((w) => /[.!?…]["')\]]?$/.test(w)),
  };
}

/** Lowercase a word and strip punctuation from its edges for density counts. */
function normalizeWord(raw: string): string {
  // Unicode-aware so accented and non-Latin words keep their letters.
  return raw
    .toLowerCase()
    .replace(/^[^\p{L}\p{N}']+|[^\p{L}\p{N}']+$/gu, "");
}

export default function WordCounter() {
  const [text, setText] = useState("");
  const [targetInput, setTargetInput] = useState("");
  const [limitMode, setLimitMode] = useState<LimitMode>("words");
  const [status, setStatus] = useState("");
  const [capNotice, setCapNotice] = useState("");
  const textRef = useRef<HTMLTextAreaElement>(null);
  // Stats recompute from the deferred value so typing and pasting
  // stay responsive; React catches the counts up straight after.
  const deferredText = useDeferredValue(text);
  const countsUpdating = deferredText !== text;

  const handleTextChange = (value: string) => {
    if (value.length > MAX_TEXT_LENGTH) {
      setText(value.slice(0, MAX_TEXT_LENGTH).replace(/[\uD800-\uDBFF]$/, ""));
      setCapNotice(
        `That was over the ${MAX_TEXT_LENGTH.toLocaleString()}-character limit for this counter, so only the first ${MAX_TEXT_LENGTH.toLocaleString()} characters were kept and counted. The rest was not included.`,
      );
    } else {
      setText(value);
      setCapNotice("");
    }
  };

  const stats = useMemo(() => {
    const text = deferredText;
    const trimmed = text.trim();
    const { words, sentenceEndAfter } = splitWords(trimmed);
    const wordCount = words.length;
    const characters = graphemeCount(text);
    const charactersNoSpaces = graphemeCount(text.replace(/\s/g, ""));
    const sentences = wordCount === 0 ? 0 : countSentences(trimmed);

    const paragraphs = trimmed
      ? trimmed.split(/\n\s*\n/).filter((part) => part.trim().length > 0).length
      : 0;
    const lines = text ? text.split("\n").filter((line) => line.trim().length > 0).length : 0;

    // Graphemes, not UTF-16 code units, so emoji and accented
    // characters do not inflate the average.
    const graphemeCache = new Map<string, number>();
    const totalWordChars = words.reduce((sum, word) => {
      let n = graphemeCache.get(word);
      if (n === undefined) {
        n = graphemeCount(word);
        graphemeCache.set(word, n);
      }
      return sum + n;
    }, 0);
    const avgWordLength = wordCount > 0 ? totalWordChars / wordCount : 0;
    const avgSentenceLength = sentences > 0 ? wordCount / sentences : 0;

    const readingMinutes = wordCount / 200;
    const speakingMinutes = wordCount / 130;

    // Keyword density: meaningful words only (no stopwords, 3+ characters).
    const normalized = words.map(normalizeWord).filter(Boolean);
    const counts = new Map<string, number>();
    for (const word of normalized) {
      if (word.length < 3 || STOP_WORDS.has(word)) continue;
      counts.set(word, (counts.get(word) ?? 0) + 1);
    }
    const keywords = [...counts.entries()]
      .map(([word, count]) => ({
        word,
        count,
        percent: wordCount > 0 ? (count / wordCount) * 100 : 0,
      }))
      .sort((a, b) => b.count - a.count || a.word.localeCompare(b.word))
      .slice(0, 10);

    // Repeated two-word phrases where neither word is a stopword.
    // A pair split by sentence-ending punctuation is not a phrase.
    const phraseCounts = new Map<string, number>();
    for (let i = 0; i + 1 < normalized.length; i++) {
      if (sentenceEndAfter[i]) continue;
      const first = normalized[i];
      const second = normalized[i + 1];
      if (first.length < 3 || second.length < 3) continue;
      if (STOP_WORDS.has(first) || STOP_WORDS.has(second)) continue;
      const phrase = `${first} ${second}`;
      phraseCounts.set(phrase, (phraseCounts.get(phrase) ?? 0) + 1);
    }
    const phrases = [...phraseCounts.entries()]
      .filter(([, count]) => count >= 2)
      .map(([phrase, count]) => ({ phrase, count }))
      .sort((a, b) => b.count - a.count || a.phrase.localeCompare(b.phrase))
      .slice(0, 5);

    return {
      wordCount,
      characters,
      charactersNoSpaces,
      sentences,
      paragraphs,
      lines,
      avgWordLength,
      avgSentenceLength,
      readingMinutes,
      speakingMinutes,
      keywords,
      phrases,
    };
  }, [deferredText]);

  const target = Math.floor(Number(targetInput));
  const hasTarget = Number.isFinite(target) && target > 0;
  const limitCurrent = limitMode === "words" ? stats.wordCount : stats.characters;
  const limitPercent = hasTarget ? Math.min(100, (limitCurrent / target) * 100) : 0;
  const limitDiff = hasTarget ? target - limitCurrent : 0;
  const limitBarColor = !hasTarget
    ? "bg-blue-600"
    : limitDiff < 0
      ? "bg-red-500"
      : limitPercent >= 90
        ? "bg-amber-500"
        : "bg-blue-600";

  // The visual limit line updates per keystroke, so it is not a
  // live region (the progressbar already exposes the value). Only
  // crossing into the 90% / at-limit / over zones is announced.
  const limitZone = !hasTarget
    ? "none"
    : limitDiff < 0
      ? "over"
      : limitDiff === 0
        ? "at"
        : limitCurrent / target >= 0.9
          ? "near"
          : "under";
  const [limitAnnouncement, setLimitAnnouncement] = useState("");
  const previousLimitZone = useRef(limitZone);
  useEffect(() => {
    if (previousLimitZone.current === limitZone) return;
    previousLimitZone.current = limitZone;
    setLimitAnnouncement(
      limitZone === "near"
        ? `${Math.floor((limitCurrent / target) * 100)}% of your ${target.toLocaleString()} ${limitMode} limit reached — ${limitDiff.toLocaleString()} to go.`
        : limitZone === "at"
          ? `Limit reached: exactly ${target.toLocaleString()} ${limitMode}.`
          : limitZone === "over"
            ? `Over your ${target.toLocaleString()} ${limitMode} limit by ${Math.abs(limitDiff).toLocaleString()}.`
            : "",
    );
    // Only the zone transition should trigger an announcement; the
    // counts in the message are read as they stand at that moment.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [limitZone]);

  const applyPreset = (preset: (typeof PRESETS)[number]) => {
    setTargetInput(String(preset.target));
    setLimitMode(preset.mode);
    setStatus(`Limit set to ${preset.target.toLocaleString()} ${preset.mode}.`);
  };

  const copySummary = async () => {
    // Stats come from the deferred text; don't copy stale counts
    // while they are still catching up with what was typed.
    if (countsUpdating) return;
    const lines = [
      `Words: ${stats.wordCount.toLocaleString()}`,
      `Characters: ${stats.characters.toLocaleString()} (${stats.charactersNoSpaces.toLocaleString()} without spaces)`,
      `Sentences: ${stats.sentences.toLocaleString()}`,
      `Paragraphs: ${stats.paragraphs.toLocaleString()}`,
      `Lines: ${stats.lines.toLocaleString()}`,
      `Average word length: ${stats.avgWordLength.toFixed(1)} characters`,
      `Average sentence length: ${stats.avgSentenceLength.toFixed(1)} words`,
      `Reading time (200 wpm): ${formatDuration(stats.readingMinutes)}`,
      `Speaking time (130 wpm): ${formatDuration(stats.speakingMinutes)}`,
    ];
    if (stats.keywords.length > 0) {
      lines.push(
        `Top keywords: ${stats.keywords
          .slice(0, 5)
          .map((k) => `${k.word} (${k.count}, ${k.percent.toFixed(1)}%)`)
          .join(", ")}`,
      );
    }
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      setStatus("Stats summary copied to your clipboard.");
    } catch {
      setStatus("Copy was blocked by your browser. The stats are shown on the page to copy manually.");
    }
  };

  const headlineStats = [
    { label: "Words", value: stats.wordCount },
    { label: "Characters", value: stats.characters },
    { label: "Sentences", value: stats.sentences },
  ];

  const detailStats = [
    { label: "Characters · no spaces", value: stats.charactersNoSpaces.toLocaleString() },
    { label: "Paragraphs", value: stats.paragraphs.toLocaleString() },
    { label: "Lines", value: stats.lines.toLocaleString() },
    { label: "Avg word length", value: `${stats.avgWordLength.toFixed(1)} chars` },
    { label: "Avg sentence length", value: `${stats.avgSentenceLength.toFixed(1)} words` },
    { label: "Reading time · 200 wpm", value: formatDuration(stats.readingMinutes) },
    { label: "Speaking time · 130 wpm", value: formatDuration(stats.speakingMinutes) },
  ];

  return (
    <div>
      <label htmlFor="word-counter-input" className="text-sm font-bold text-[#111827]">
        Paste or type your text
      </label>
      <textarea
        ref={textRef}
        id="word-counter-input"
        value={text}
        onChange={(e) => handleTextChange(e.target.value)}
        aria-describedby="word-counter-cap-notice"
        rows={10}
        placeholder="Start typing, or paste an essay, email, or social post — counts update as you go. Your text never leaves this page."
        className="mt-2 w-full resize-y rounded-xl border border-[#e5e7eb] bg-white px-4 py-3 text-base leading-relaxed text-slate-900 shadow-sm outline-none focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2"
      />
      <p className="mt-2 flex items-center gap-2 text-[13px] leading-relaxed text-slate-500">
        <span aria-hidden="true" className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-green-100 text-green-700">✓</span>
        Counted only in your browser. Nothing is sent, stored, or logged.
      </p>
      <div id="word-counter-cap-notice" aria-live="polite">
        {capNotice && (
          <p className="mt-2 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm leading-relaxed text-amber-900">
            {capNotice}
          </p>
        )}
      </div>
      {countsUpdating && !capNotice && (
        <p className="mt-2 text-[13px] font-medium text-slate-500">Updating counts…</p>
      )}

      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => {
            setText(SAMPLE_TEXT);
            setCapNotice("");
            setStatus("Sample text loaded. Paste your own text over it whenever you are ready.");
          }}
          className="min-h-10 rounded-xl border border-[#e5e7eb] bg-white inline-flex items-center px-4 py-2 text-sm font-bold text-slate-700 shadow-sm transition hover:border-blue-300 hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
        >
          Load sample text
        </button>
        <button
          type="button"
          onClick={copySummary}
          disabled={stats.wordCount === 0 || countsUpdating}
          className="min-h-10 rounded-xl border border-[#e5e7eb] bg-white inline-flex items-center px-4 py-2 text-sm font-bold text-slate-700 shadow-sm transition enabled:hover:border-blue-300 enabled:hover:text-blue-700 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
        >
          Copy stats summary
        </button>
        <button
          type="button"
          onClick={() => {
            setText("");
            setCapNotice("");
            setStatus("Text cleared.");
            // Clear disables itself once empty; return focus to the text.
            textRef.current?.focus();
          }}
          disabled={!text}
          className="min-h-10 rounded-xl border border-[#e5e7eb] bg-white inline-flex items-center px-4 py-2 text-sm font-bold text-slate-700 shadow-sm transition enabled:hover:border-blue-300 enabled:hover:text-blue-700 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
        >
          Clear text
        </button>
      </div>
      <p className="mt-3 min-h-5 text-[13px] font-medium text-slate-500" aria-live="polite">{status}</p>

      <div
        className="mt-2 overflow-hidden rounded-2xl bg-gradient-to-br from-[#111827] via-[#16233f] to-[#1e1b4b] p-5 sm:p-6"
      >
        <div className="grid grid-cols-3 gap-3 sm:gap-4">
          {headlineStats.map((stat) => (
            <div key={stat.label} className="min-w-0">
              <p className="break-words font-mono text-[13px] font-bold uppercase tracking-wide text-blue-300 sm:tracking-widest">{stat.label}</p>
              <p className="mt-1 break-words text-2xl font-black tabular-nums tracking-tight text-white sm:text-4xl">
                {stat.value.toLocaleString()}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {detailStats.map((stat) => (
          <div key={stat.label} className="min-w-0 rounded-2xl border border-[#e5e7eb] bg-white p-4">
            <p className="break-words font-mono text-[13px] font-bold uppercase tracking-wide text-slate-500 sm:tracking-widest">{stat.label}</p>
            <p className="mt-1 break-words text-xl font-black tracking-tight text-[#111827]">{stat.value}</p>
          </div>
        ))}
        <div className="min-w-0 rounded-2xl border border-blue-200 bg-blue-50/60 p-4">
          <p className="break-words font-mono text-[13px] font-bold uppercase tracking-wide text-blue-700 sm:tracking-widest">Need more detail?</p>
          <p className="mt-1 text-sm leading-relaxed text-slate-600">
            Slow/fast speeds and readability live in the{" "}
            <Link
              href="/tools/reading-time"
              className="font-bold text-blue-700 underline decoration-blue-300 underline-offset-2 transition hover:text-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              Reading Time Calculator
            </Link>
            .
          </p>
        </div>
      </div>

      <section aria-labelledby="word-limit-heading" className="mt-6 rounded-2xl border border-blue-200 bg-[#FAFBFD] p-5 sm:p-6">
        <p className="text-[13px] font-bold uppercase tracking-widest text-blue-700">Word-limit helper</p>
        <h2 id="word-limit-heading" className="font-display mt-1 text-2xl font-black tracking-tight text-[#111827]">
          Writing to a limit?
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          Set a target and watch the bar as you write — handy for essays with a strict word count, social posts,
          and meta descriptions.
        </p>

        <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Limit presets">
          {PRESETS.map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => applyPreset(preset)}
              aria-pressed={hasTarget && target === preset.target && limitMode === preset.mode}
              className="min-h-10 rounded-full border border-[#e5e7eb] bg-white inline-flex items-center px-4 py-2 text-sm font-bold text-slate-700 shadow-sm transition hover:border-blue-300 hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 aria-pressed:border-blue-600 aria-pressed:bg-blue-600 aria-pressed:text-white"
            >
              {preset.label}
            </button>
          ))}
        </div>

        {hasTarget && target === 280 && limitMode === "characters" && (
          <p className="mt-3 text-[13px] leading-relaxed text-slate-500">
            Note: this counts ordinary characters. X weighs some characters (such as many emoji and
            CJK characters) double and counts links at a fixed length, so leave a little headroom and
            check the final count in X itself.
          </p>
        )}

        <div className="mt-4 flex flex-wrap items-end gap-3">
          <div>
            <label htmlFor="word-limit-target" className="text-sm font-bold text-[#111827]">
              Target
            </label>
            <input
              id="word-limit-target"
              type="number"
              min={1}
              inputMode="numeric"
              value={targetInput}
              onChange={(e) => setTargetInput(e.target.value)}
              placeholder="e.g. 500"
              className="mt-1 block w-36 rounded-xl border border-[#e5e7eb] bg-white px-3 py-2.5 text-base font-semibold text-slate-900 shadow-sm placeholder:font-normal focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2"
            />
          </div>
          <div>
            <label htmlFor="word-limit-mode" className="text-sm font-bold text-[#111827]">
              Counted in
            </label>
            <select
              id="word-limit-mode"
              value={limitMode}
              onChange={(e) => setLimitMode(e.target.value as LimitMode)}
              className="mt-1 block rounded-xl border border-[#e5e7eb] bg-white px-3 py-2.5 text-base font-semibold text-slate-900 shadow-sm focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2"
            >
              <option value="words">Words</option>
              <option value="characters">Characters</option>
            </select>
          </div>
          <p className="sr-only" aria-live="polite">
            {limitAnnouncement}
          </p>
          {hasTarget && (
            <p className="pb-2 text-sm font-semibold text-slate-600">
              {limitCurrent.toLocaleString()} of {target.toLocaleString()} {limitMode}
              {" — "}
              {limitDiff > 0 ? (
                <span className="text-blue-700">{limitDiff.toLocaleString()} to go</span>
              ) : limitDiff === 0 ? (
                <span className="text-green-700">exactly on target</span>
              ) : (
                <span className="text-red-700">{Math.abs(limitDiff).toLocaleString()} over</span>
              )}
            </p>
          )}
        </div>

        {hasTarget && (
          <div
            className="mt-4 h-3 overflow-hidden rounded-full bg-slate-200/80"
            role="progressbar"
            aria-valuenow={Math.round(limitPercent)}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`${limitCurrent.toLocaleString()} of ${target.toLocaleString()} ${limitMode} used`}
          >
            <div className={`h-full rounded-full transition-all ${limitBarColor}`} style={{ width: `${limitPercent}%` }} />
          </div>
        )}
      </section>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <section aria-labelledby="keyword-density-heading" className="min-w-0 rounded-2xl border border-[#e5e7eb] bg-white p-5">
          <p className="text-[13px] font-bold uppercase tracking-widest text-slate-500">Keyword density</p>
          <h2 id="keyword-density-heading" className="font-display mt-1 text-2xl font-black tracking-tight text-[#111827]">
            Most-used words
          </h2>
          {stats.keywords.length > 0 ? (
            <ol className="mt-4 space-y-2">
              {stats.keywords.map((keyword, index) => (
                <li
                  key={keyword.word}
                  className="flex items-center gap-3 rounded-xl border border-[#e5e7eb] bg-white px-4 py-2.5"
                >
                  <span
                    aria-hidden="true"
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#2563EB] to-violet-600 text-[13px] font-black text-white"
                  >
                    {index + 1}
                  </span>
                  <span className="min-w-0 flex-1 truncate text-sm font-bold text-[#111827]">{keyword.word}</span>
                  <span className="text-sm font-semibold text-slate-600">
                    {keyword.count}× · {keyword.percent.toFixed(1)}%
                  </span>
                </li>
              ))}
            </ol>
          ) : (
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Add some text and the meaningful words you use most will appear here, with how often each one
              occurs. Common filler words like “the” and “and” are excluded.
            </p>
          )}
          <p className="mt-4 text-[13px] leading-relaxed text-slate-500">
            Density is each word&apos;s share of your total word count. There is no magic percentage to aim for —
            use the list to spot words you are leaning on too hard.
          </p>
        </section>

        <section aria-labelledby="repeated-phrases-heading" className="min-w-0 rounded-2xl border border-violet-200 bg-violet-50/60 p-5">
          <p className="text-[13px] font-bold uppercase tracking-widest text-violet-700">Repeated phrases</p>
          <h2 id="repeated-phrases-heading" className="font-display mt-1 text-2xl font-black tracking-tight text-[#111827]">
            Two-word repeats
          </h2>
          {stats.phrases.length > 0 ? (
            <ol className="mt-4 space-y-2">
              {stats.phrases.map((item, index) => (
                <li
                  key={item.phrase}
                  className="flex items-center gap-3 rounded-xl border border-violet-200 bg-white px-4 py-2.5"
                >
                  <span
                    aria-hidden="true"
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-violet-600 to-[#2563EB] text-[13px] font-black text-white"
                  >
                    {index + 1}
                  </span>
                  <span className="min-w-0 flex-1 truncate text-sm font-bold text-[#111827]">{item.phrase}</span>
                  <span className="text-sm font-semibold text-slate-600">{item.count}×</span>
                </li>
              ))}
            </ol>
          ) : (
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              No two-word phrase repeats yet. When the same pair of meaningful words appears twice or more, it
              will show up here — a quick check for accidental repetition.
            </p>
          )}
          <p className="mt-4 text-[13px] leading-relaxed text-slate-600">
            Only pairs of meaningful words count, so everyday combinations like “of the” never clutter the list.
          </p>
        </section>
      </div>
    </div>
  );
}
