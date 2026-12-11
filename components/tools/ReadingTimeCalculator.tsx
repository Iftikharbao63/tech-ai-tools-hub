"use client";

import { useMemo, useState } from "react";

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

function formatMinutes(totalMinutes: number): string {
  if (totalMinutes < 1) {
    const seconds = Math.max(1, Math.round(totalMinutes * 60));
    return `${seconds} ${seconds === 1 ? "second" : "seconds"}`;
  }
  const whole = Math.floor(totalMinutes);
  const seconds = Math.round((totalMinutes - whole) * 60);
  if (seconds === 0) return `${whole} ${whole === 1 ? "minute" : "minutes"}`;
  return `${whole} min ${seconds} sec`;
}

export default function ReadingTimeCalculator() {
  const [text, setText] = useState("");

  const stats = useMemo(() => {
    const trimmed = text.trim();
    const words = trimmed ? trimmed.split(/\s+/).filter(Boolean).length : 0;
    const characters = text.length;
    const charactersNoSpaces = text.replace(/\s/g, "").length;
    const sentences = trimmed ? (trimmed.match(/[.!?]+["')\]]?\s+/g) || []).length + (/[.!?]["')\]]?$/.test(trimmed) ? 1 : 0) : 0;
    const paragraphs = trimmed ? trimmed.split(/\n\s*\n/).filter((p) => p.trim().length > 0).length : 0;
    return {
      words,
      characters,
      charactersNoSpaces,
      sentences,
      paragraphs,
      at150: words / 150,
      at200: words / 200,
      at250: words / 250,
    };
  }, [text]);

  return (
    <div>
      <label htmlFor="reading-text" className="text-sm font-bold text-[#111827]">
        Paste your text below
      </label>
      <textarea
        id="reading-text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={9}
        placeholder="Paste an article, essay, email, or any text here…"
        className="mt-2 w-full resize-y rounded-xl border border-[#e5e7eb] bg-white px-4 py-3 text-sm leading-relaxed text-slate-900 shadow-sm outline-none placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
      />
      <div className="mt-3 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setText(SAMPLE_TEXT)}
          className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-bold text-white shadow-sm transition hover:bg-blue-700"
        >
          Load sample text
        </button>
        {text && (
          <button
            type="button"
            onClick={() => setText("")}
            className="rounded-xl border border-[#e5e7eb] bg-white px-4 py-2 text-sm font-bold text-slate-700 shadow-sm hover:border-blue-300 hover:text-blue-700"
          >
            Clear
          </button>
        )}
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2" aria-live="polite">
        <div className="rounded-2xl border border-blue-200 bg-blue-50/60 p-5">
          <p className="text-xs font-bold uppercase tracking-widest text-blue-600">Reading time · 200 wpm</p>
          <p className="mt-2 text-4xl font-black tracking-tight text-[#111827]">
            {stats.words === 0 ? "—" : formatMinutes(stats.at200)}
          </p>
          <p className="mt-1 text-sm text-slate-600">
            At 200 words per minute — the average adult reading speed, and the rate this site uses for its article reading times.
          </p>
        </div>
        <div className="rounded-2xl border border-[#e5e7eb] bg-white p-5">
          <p className="text-xs font-bold uppercase tracking-widest text-slate-500">Word count</p>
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
          <p className="text-sm font-bold text-[#111827]">Other reading speeds</p>
          <ul className="mt-2 space-y-1 text-sm text-slate-600">
            <li className="flex justify-between gap-3"><span>Slow reader (150 words/min)</span><strong className="text-[#111827]">{formatMinutes(stats.at150)}</strong></li>
            <li className="flex justify-between gap-3"><span>Average reader (200 words/min)</span><strong className="text-[#111827]">{formatMinutes(stats.at200)}</strong></li>
            <li className="flex justify-between gap-3"><span>Fast reader (250 words/min)</span><strong className="text-[#111827]">{formatMinutes(stats.at250)}</strong></li>
          </ul>
          <p className="mt-3 border-t border-slate-100 pt-3 text-xs leading-relaxed text-slate-500">
            How this is calculated: reading time = words ÷ words per minute. For example, 1,000 words ÷ 200 words per minute = 5 minutes. Reading speed varies a lot by person and by text — dense or technical writing takes longer than light reading — so treat the result as a guide, not a promise.
          </p>
        </div>
      )}

      <p className="mt-5 text-xs leading-relaxed text-slate-500">
        Your text is counted only in your browser. Nothing is sent, stored, or logged.
      </p>
    </div>
  );
}
