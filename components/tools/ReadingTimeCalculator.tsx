"use client";

import { useMemo, useRef, useState } from "react";

/**
 * Reading Time Calculator.
 *
 * Counts words in text the user pastes and converts them to reading time
 * at 200 words per minute — the same rate this site uses for its article
 * reading times. Everything runs in the browser; nothing is sent anywhere.
 */

const SAMPLE_TEXT = `Artificial intelligence sounds complicated, but the basic idea is simple: computers learning to do tasks that normally need human thinking. You already use AI every day, often without noticing it. When your phone suggests the next word as you type, when a music app builds a playlist for your mood, or when your email filters out spam, that is AI at work.

The technology behind it is called machine learning. Instead of following fixed rules written by a programmer, a machine learning system learns patterns from examples. Show it thousands of photos labelled cat or dog, and it learns to tell them apart. Feed it years of weather data, and it learns to forecast tomorrow's rain.

None of this means computers understand the world the way people do. They are very good at spotting patterns in data, and very bad at common sense. That gap is why AI is best used as a helper: it drafts, summarises and suggests, while a person checks the result and makes the final call.`;

/** Input cap: keeps counting responsive on very large pastes. */
const MAX_CHARS = 200_000;
/** Show the cap note once the input gets within 5% of the cap. */
const CAP_NOTE_FROM = 190_000;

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

/**
 * A transparent syllable estimate for the Flesch calculation. English
 * syllable counting from spelling is imperfect, so the page labels the
 * readability score as an estimate and shows the inputs used.
 */
function estimateSyllables(rawWord: string): number {
  const word = rawWord.toLowerCase().replace(/[^a-z]/g, "");
  // A purely numeric token ("2026", "3.50") is still spoken, so it
  // counts as one syllable rather than dragging the average to zero.
  if (!word) return /\d/.test(rawWord) ? 1 : 0;
  if (word.length <= 3) return 1;
  // Pronounced -ed/-es after t/d or sibilants keep their syllable
  // (wanted, watches, horses); other -ed/-es endings are silent.
  const withoutSilentE = /(?:[td]ed|[sxz]es|[cg]hes|shes)$/.test(word)
    ? word
    : word.replace(/(?:[^laeiouy]e|ed|es)$/, "");
  const groups = withoutSilentE.match(/[aeiouy]+/g);
  return Math.max(1, groups ? groups.length : 1);
}

function readabilityLabel(score: number): string {
  if (score >= 90) return "Very easy";
  if (score >= 80) return "Easy";
  if (score >= 70) return "Fairly easy";
  if (score >= 60) return "Standard";
  if (score >= 50) return "Fairly difficult";
  if (score >= 30) return "Difficult";
  return "Very difficult";
}

function formatMinutes(totalMinutes: number): string {
  const totalSeconds = Math.max(1, Math.round(totalMinutes * 60));
  if (totalSeconds < 60) {
    return `${totalSeconds} ${totalSeconds === 1 ? "second" : "seconds"}`;
  }
  const hours = Math.floor(totalSeconds / 3600);
  const whole = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  if (hours > 0) {
    // Keep every non-zero part: dropping the seconds here silently
    // truncated e.g. 1 hr 1 min 59 sec to "1 hr 1 min".
    const parts = [`${hours} hr`];
    if (whole > 0) parts.push(`${whole} min`);
    if (seconds > 0) parts.push(`${seconds} sec`);
    return parts.join(" ");
  }
  if (seconds === 0) return `${whole} ${whole === 1 ? "minute" : "minutes"}`;
  return `${whole} min ${seconds} sec`;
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
 *  emoji counts as one — matching how social/meta limits feel. */
function graphemeCount(text: string): number {
  const Segmenter = (
    Intl as unknown as {
      Segmenter?: new (
        locale: string,
        opts: { granularity: string },
      ) => { segment: (s: string) => Iterable<unknown> };
    }
  ).Segmenter;
  if (Segmenter) {
    return [...new Segmenter("en", { granularity: "grapheme" }).segment(text)]
      .length;
  }
  return [...text].length;
}


export default function ReadingTimeCalculator() {
  const [text, setText] = useState("");
  const textRef = useRef<HTMLTextAreaElement>(null);

  const stats = useMemo(() => {
    const trimmed = text.trim();
    // Word-segment so scripts without spaces (Chinese, Japanese,
    // Thai) count as many words, not one whitespace token. English
    // counts match the old whitespace split for ordinary prose.
    const wordTokens = (() => {
      if (!trimmed) return [];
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
      if (Segmenter) {
        return [...new Segmenter("en", { granularity: "word" }).segment(trimmed)]
          .filter((s) => s.isWordLike)
          .map((s) => s.segment);
      }
      return trimmed.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w));
    })();
    const words = wordTokens.length;
    const characters = graphemeCount(text);
    const charactersNoSpaces = graphemeCount(text.replace(/\s/g, ""));
    const sentences = words > 0 ? countSentences(trimmed) : 0;
    // Flesch is calibrated for English; for mostly non-Latin text the
    // syllable estimate collapses and the score would be meaningless.
    const letters = trimmed.match(/\p{L}/gu) ?? [];
    const latinLetters = trimmed.match(/[a-zA-Z]/g) ?? [];
    const fleschApplicable =
      letters.length > 0 && latinLetters.length / letters.length > 0.5;
    const paragraphs = trimmed ? trimmed.split(/\n\s*\n/).filter((p) => p.trim().length > 0).length : 0;

    const syllables = wordTokens.reduce((sum, word) => sum + estimateSyllables(word), 0);
    const wordsPerSentence = sentences > 0 ? words / sentences : 0;
    const syllablesPerWord = words > 0 ? syllables / words : 0;
    const fleschRaw = words > 0 ? 206.835 - 1.015 * wordsPerSentence - 84.6 * syllablesPerWord : 0;
    const flesch = Math.max(0, Math.min(100, fleschRaw));

    const frequencies = new Map<string, number>();
    for (const token of wordTokens) {
      const normalized = token
        .toLowerCase()
        .replace(/^[^\p{L}\p{N}']+|[^\p{L}\p{N}']+$/gu, "")
        .replace(/'s$/, "");
      if (normalized.length < 3 || STOP_WORDS.has(normalized)) continue;
      frequencies.set(normalized, (frequencies.get(normalized) ?? 0) + 1);
    }
    const repeatedWords = [...frequencies.entries()]
      .filter(([, count]) => count >= 2)
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .slice(0, 8)
      .map(([word, count]) => ({ word, count, share: words > 0 ? (count / words) * 100 : 0 }));

    return {
      words,
      characters,
      charactersNoSpaces,
      sentences,
      paragraphs,
      syllables,
      wordsPerSentence,
      syllablesPerWord,
      flesch,
      fleschRaw,
      fleschApplicable,
      fleschLabel: readabilityLabel(flesch),
      repeatedWords,
      at130: words / 130,
      at150: words / 150,
      at200: words / 200,
      at250: words / 250,
      at400: words / 400,
    };
  }, [text]);

  return (
    <div>
      <label htmlFor="reading-text" className="text-sm font-bold text-[#111827]">
        Paste your text below
      </label>
      <textarea
        ref={textRef}
        id="reading-text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        maxLength={MAX_CHARS}
        rows={9}
        placeholder="Paste an article, essay, email, or any text here…"
        aria-describedby={text.length >= CAP_NOTE_FROM ? "reading-cap-note" : undefined}
        className="mt-2 w-full resize-y rounded-xl border border-[#e5e7eb] bg-white px-4 py-3 text-base leading-relaxed text-slate-900 shadow-sm outline-none focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2"
      />
      {text.length >= CAP_NOTE_FROM && (
        <p id="reading-cap-note" className="mt-2 text-[13px] leading-relaxed text-slate-600" aria-live="polite">
          {text.length >= MAX_CHARS
            ? "Counting the first 200,000 characters — longer pastes are trimmed at that limit."
            : "Approaching the 200,000-character limit — only the first 200,000 characters are counted."}
        </p>
      )}
      <div className="mt-3 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setText(SAMPLE_TEXT)}
          className="rounded-xl bg-blue-600 inline-flex min-h-10 items-center px-4 py-2 text-sm font-bold text-white shadow-sm transition hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
        >
          Load sample text
        </button>
        {text && (
          <button
            type="button"
            onClick={() => {
              setText("");
              // Clear unmounts itself; return focus to the textarea.
              textRef.current?.focus();
            }}
            className="rounded-xl border border-[#e5e7eb] bg-white inline-flex min-h-10 items-center px-4 py-2 text-sm font-bold text-slate-700 shadow-sm transition hover:border-blue-300 hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
          >
            Clear
          </button>
        )}
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-blue-200 bg-blue-50/60 p-5">
          <p className="text-[13px] font-bold uppercase tracking-widest text-blue-700">Reading time · 200 wpm</p>
          <p className="mt-2 text-4xl font-black tracking-tight text-[#111827]">
            {stats.words === 0 ? "—" : formatMinutes(stats.at200)}
          </p>
          <p className="mt-1 text-sm text-slate-600">
            At 200 words per minute — the average adult reading speed, and the rate this site uses for its article reading times.
          </p>
        </div>
        <div className="rounded-2xl border border-[#e5e7eb] bg-white p-5">
          <p className="text-[13px] font-bold uppercase tracking-widest text-slate-500">Word count</p>
          <p className="mt-2 text-4xl font-black tracking-tight text-[#111827]">{stats.words.toLocaleString()}</p>
          <p className="mt-1 text-sm text-slate-600">
            {stats.characters.toLocaleString()} characters ({stats.charactersNoSpaces.toLocaleString()} without spaces)
            {stats.sentences > 0 && <> · {stats.sentences} {stats.sentences === 1 ? "sentence" : "sentences"}</>}
            {stats.paragraphs > 0 && <> · {stats.paragraphs} {stats.paragraphs === 1 ? "paragraph" : "paragraphs"}</>}
          </p>
        </div>
      </div>

      {stats.words > 0 && (
        <div className="mt-4 rounded-2xl border border-[#e5e7eb] bg-white p-5">
          <p className="text-sm font-bold text-[#111827]">Reading, speaking, and skimming times</p>
          <ul className="mt-2 space-y-1 text-sm text-slate-600">
            <li className="flex justify-between gap-3"><span>Speaking aloud (130 words/min)</span><strong className="text-[#111827]">{formatMinutes(stats.at130)}</strong></li>
            <li className="flex justify-between gap-3"><span>Slow reader (150 words/min)</span><strong className="text-[#111827]">{formatMinutes(stats.at150)}</strong></li>
            <li className="flex justify-between gap-3"><span>Average reader (200 words/min)</span><strong className="text-[#111827]">{formatMinutes(stats.at200)}</strong></li>
            <li className="flex justify-between gap-3"><span>Fast reader (250 words/min)</span><strong className="text-[#111827]">{formatMinutes(stats.at250)}</strong></li>
            <li className="flex justify-between gap-3"><span>Skimming for the gist (about 400 words/min)</span><strong className="text-[#111827]">{formatMinutes(stats.at400)}</strong></li>
          </ul>
          <p className="mt-3 border-t border-slate-100 pt-3 text-[13px] leading-relaxed text-slate-500">
            How this is calculated: time = words ÷ words per minute. For example, 1,000 words ÷ 200 words per minute = 5 minutes.
            Speaking is slower than silent reading, while skimming trades detail for speed. Real times vary by person and by text,
            so treat these figures as a guide, not a promise.
          </p>
        </div>
      )}

      {stats.words > 0 && (
        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          <section aria-labelledby="readability-heading" className="rounded-2xl border border-violet-200 bg-violet-50/60 p-5">
            <p className="text-[13px] font-bold uppercase tracking-widest text-violet-700">Readability estimate</p>
            <h2 id="readability-heading" className="mt-1 text-3xl font-black tracking-tight text-[#111827]">
              {stats.fleschApplicable ? (
                <>
                  {Math.round(stats.flesch)} / 100
                  <span className="ml-2 align-middle text-sm font-bold text-slate-600">
                    {stats.fleschLabel}
                    {stats.fleschRaw > 100 && " (capped at 100)"}
                    {stats.fleschRaw < 0 && " (floored at 0)"}
                  </span>
                </>
              ) : (
                "Not applicable"
              )}
            </h2>
            {!stats.fleschApplicable && (
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                The Flesch score is calibrated for English prose, so it is
                not shown for this text. The reading-time figures above
                are still shown, but those speeds are calibrated for
                English and are rougher for this text.
              </p>
            )}
            {stats.fleschApplicable && (<>
            <div
              className="mt-3 h-3 overflow-hidden rounded-full bg-white"
              role="progressbar"
              aria-valuenow={Math.round(stats.flesch)}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={`Flesch Reading Ease estimate ${Math.round(stats.flesch)} out of 100, ${stats.fleschLabel}`}
            >
              <div className="h-full rounded-full bg-gradient-to-r from-[#2563EB] to-violet-500" style={{ width: `${stats.flesch}%` }} />
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Higher is easier to read. Shorter sentences and shorter words raise the score; long sentences and
              multi-syllable words lower it. It measures surface difficulty, not whether the writing is good or clear.
            </p>
            <p className="mt-3 border-t border-violet-200/70 pt-3 font-mono text-[13px] leading-relaxed text-slate-600">
              Flesch Reading Ease = 206.835 − 1.015 × (words ÷ sentences) − 84.6 × (syllables ÷ words)
              <br />
              = 206.835 − 1.015 × {stats.wordsPerSentence.toFixed(1)} − 84.6 × {stats.syllablesPerWord.toFixed(2)}
            </p>
            <p className="mt-2 text-[13px] leading-relaxed text-slate-600">
              Inputs from your text: {stats.words.toLocaleString()} words, {stats.sentences.toLocaleString()}{" "}
              {stats.sentences === 1 ? "sentence" : "sentences"}, and an estimated {stats.syllables.toLocaleString()} syllables.
              Syllables are estimated from spelling, so treat the score as approximate — especially for names, abbreviations,
              code, or text that is not ordinary English prose.
            </p>
            </>)}
          </section>

          <section aria-labelledby="repeated-words-heading" className="rounded-2xl border border-[#e5e7eb] bg-white p-5">
            <p className="text-[13px] font-bold uppercase tracking-widest text-slate-500">Word patterns</p>
            <h2 id="repeated-words-heading" className="mt-1 text-xl font-black tracking-tight text-[#111827]">
              Most-repeated words
            </h2>
            {stats.repeatedWords.length > 0 ? (
              <ul className="mt-3 space-y-2.5">
                {stats.repeatedWords.map(({ word, count, share }) => (
                  <li key={word}>
                    <div className="flex items-baseline justify-between gap-3 text-sm">
                      <span className="font-bold capitalize text-[#111827]">{word}</span>
                      <span className="text-slate-500">{count}× · {share.toFixed(1)}% of words</span>
                    </div>
                    <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-slate-100" role="img" aria-label={`${word} appears ${count} times, ${share.toFixed(1)} percent of all words`}>
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#2563EB] to-violet-500"
                        style={{ width: `${Math.max(3, (count / stats.repeatedWords[0].count) * 100)}%` }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                No meaningful word repeats yet. Paste a longer passage and repeated terms will appear here.
              </p>
            )}
            <p className="mt-3 text-[13px] leading-relaxed text-slate-500">
              Common filler words such as “the”, “and”, and “of” are excluded. Repetition is not automatically bad —
              key terms should recur — but a surprising word near the top can reveal wording worth varying.
            </p>
          </section>
        </div>
      )}

      <p className="mt-5 text-[13px] leading-relaxed text-slate-500">
        Your text is counted only in your browser. Nothing is sent, stored, or logged.
      </p>
    </div>
  );
}
