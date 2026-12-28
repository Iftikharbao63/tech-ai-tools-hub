"use client";

import { useMemo, useState } from "react";

/**
 * Percentage Calculator.
 *
 * Four everyday percentage questions, answered live with the formula shown
 * under every result — the same honest-maths approach as the AI Cost
 * Calculator. Everything runs in the browser; nothing is sent anywhere.
 */

type Mode = "percent-of" | "what-percent" | "change" | "adjust";

const MODES: { id: Mode; label: string; question: string }[] = [
  { id: "percent-of", label: "Percent of", question: "What is X% of Y?" },
  { id: "what-percent", label: "What percent", question: "X is what % of Y?" },
  { id: "change", label: "Increase / decrease", question: "Percentage change from X to Y" },
  { id: "adjust", label: "Discount & tip", question: "Adjust a price or bill by P%" },
];

const PRESETS = [10, 15, 20, 25, 50];

/** Parse an input string; empty or non-numeric becomes null (never NaN). */
function parse(value: string): number | null {
  if (value.trim() === "") return null;
  const n = Number(value);
  return Number.isFinite(n) ? n : null;
}

/** Format with at most 4 decimal places, trailing zeros trimmed. */
function fmt(n: number): string {
  if (!Number.isFinite(n)) return "too large to display";
  // Huge finite values overflow the x10000 rounding below into
  // Infinity; tiny nonzero values would round away to a false 0.
  if (Math.abs(n) >= 1e21) return n.toExponential(4);
  if (n !== 0 && Math.abs(n) < 0.00005) return n.toPrecision(2);
  const rounded = Math.round(n * 10000) / 10000;
  // Normalise -0 (tiny decreases) so headlines never read "-0%".
  return (rounded === 0 ? 0 : rounded).toLocaleString("en-US", { maximumFractionDigits: 4 });
}

const inputClass =
  "w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-base font-semibold text-[#111827] shadow-sm transition placeholder:font-normal focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/40";
const labelClass = "block text-sm font-bold text-[#111827]";
const chipClass = (active: boolean) =>
  `rounded-full inline-flex min-h-10 items-center px-3.5 py-1.5 text-sm font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 ${
    active ? "bg-blue-600 text-white shadow-sm" : "bg-[#f1f5f9] text-slate-700 hover:bg-blue-50"
  }`;
const toggleClass = (active: boolean) =>
  `rounded-full inline-flex min-h-10 items-center px-4 py-2 text-sm font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 ${
    active ? "bg-blue-600 text-white shadow-sm" : "bg-[#f1f5f9] text-slate-700 hover:bg-blue-50"
  }`;

function PresetChips({
  value,
  onPick,
  label,
}: {
  value: string;
  onPick: (v: string) => void;
  label: string;
}) {
  return (
    <div className="mt-2 flex flex-wrap items-center gap-1.5" role="group" aria-label={label}>
      <span className="text-[13px] font-medium text-slate-500">Quick:</span>
      {PRESETS.map((p) => (
        <button
          key={p}
          type="button"
          onClick={() => onPick(String(p))}
          aria-pressed={parse(value) === p}
          className={chipClass(parse(value) === p)}
        >
          {p}%
        </button>
      ))}
    </div>
  );
}

function ProportionBar({ part, whole, caption }: { part: number; whole: number; caption: string }) {
  if (!(whole > 0) || part < 0 || !Number.isFinite(part) || !Number.isFinite(whole)) return null;
  const pct = Math.min(100, (part / whole) * 100);
  return (
    <div className="mt-4">
      <div
        className="h-3 overflow-hidden rounded-full bg-white ring-1 ring-blue-100"
        role="img"
        aria-label={caption}
      >
        <div
          className="h-full rounded-full bg-gradient-to-r from-[#2563EB] to-violet-500 transition-all duration-300"
          style={{ width: `${Math.max(pct, part > 0 ? 1.5 : 0)}%` }}
        />
      </div>
      <p className="mt-1.5 text-[13px] font-medium text-slate-500">{caption}</p>
    </div>
  );
}

function ResultPanel({
  kicker,
  headline,
  detail,
  formula,
  copyText,
  children,
}: {
  kicker: string;
  headline: string;
  detail?: React.ReactNode;
  formula: string;
  copyText: string;
  children?: React.ReactNode;
}) {
  const [copyStatus, setCopyStatus] = useState("");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(copyText);
      setCopyStatus("Result copied to your clipboard.");
    } catch {
      setCopyStatus("Copy was blocked by your browser. You can still read the result above.");
    }
  };
  return (
    <div className="mt-6 rounded-2xl border border-blue-200 bg-blue-50/60 p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-[13px] font-bold uppercase tracking-widest text-blue-700">{kicker}</p>
          <p className="mt-2 text-4xl font-black tracking-tight text-[#111827]">{headline}</p>
        </div>
        <button
          type="button"
          onClick={copy}
          className="rounded-full bg-[#111827] inline-flex min-h-10 items-center px-4 py-2 text-sm font-bold text-white shadow-sm transition hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
        >
          Copy result
        </button>
      </div>
      {detail && <p className="mt-2 text-sm leading-relaxed text-slate-600">{detail}</p>}
      {children}
      <div className="mt-4 border-t border-blue-200 pt-4">
        <p className="text-[13px] font-bold uppercase tracking-widest text-slate-500">How this is calculated</p>
        <p className="mt-1 font-mono text-sm leading-relaxed text-slate-700">{formula}</p>
        <p className="mt-2 min-h-5 text-[13px] font-medium text-slate-500" aria-live="polite">
          {copyStatus}
        </p>
      </div>
    </div>
  );
}

function EmptyHint({ children }: { children: React.ReactNode }) {
  return (
    <p className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-white p-5 text-sm leading-relaxed text-slate-500">
      {children}
    </p>
  );
}

export default function PercentageCalculator() {
  const [mode, setMode] = useState<Mode>("percent-of");

  // Mode 1: X% of Y
  const [m1Percent, setM1Percent] = useState("15");
  const [m1Of, setM1Of] = useState("240");
  // Mode 2: X is what % of Y
  const [m2Part, setM2Part] = useState("36");
  const [m2Whole, setM2Whole] = useState("240");
  // Mode 3: change from X to Y
  const [m3From, setM3From] = useState("80");
  const [m3To, setM3To] = useState("100");
  // Mode 4: discount / tip
  const [m4Kind, setM4Kind] = useState<"discount" | "tip">("discount");
  const [m4Amount, setM4Amount] = useState("120");
  const [m4Percent, setM4Percent] = useState("25");
  const [m4People, setM4People] = useState("4");

  const r1 = useMemo(() => {
    const p = parse(m1Percent);
    const y = parse(m1Of);
    if (p === null || y === null) return null;
    return { p, y, result: (p / 100) * y };
  }, [m1Percent, m1Of]);

  const r2 = useMemo(() => {
    const x = parse(m2Part);
    const y = parse(m2Whole);
    if (x === null || y === null || y === 0) return null;
    return { x, y, result: (x / y) * 100 };
  }, [m2Part, m2Whole]);

  const r3 = useMemo(() => {
    const from = parse(m3From);
    const to = parse(m3To);
    if (from === null || to === null || from === 0) return null;
    const diff = to - from;
    return { from, to, diff, result: (diff / Math.abs(from)) * 100 };
  }, [m3From, m3To]);

  const r4 = useMemo(() => {
    const amount = parse(m4Amount);
    const p = parse(m4Percent);
    // Discounts and tips on a negative amount or percentage are
    // meaningless; the min="0" attribute alone does not stop typing.
    if (amount === null || p === null || amount < 0 || p < 0) return null;
    const part = (p / 100) * amount;
    const people = parse(m4People);
    return {
      amount,
      p,
      part,
      final: m4Kind === "discount" ? amount - part : amount + part,
      // Whole people only: 2.9 must not silently split 2 ways.
      people: people !== null && Number.isInteger(people) && people >= 1 ? people : null,
    };
  }, [m4Amount, m4Percent, m4People, m4Kind]);

  return (
    <div>
      {/* Mode tabs */}
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Calculator mode">
        {MODES.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setMode(m.id)}
            aria-pressed={mode === m.id}
            className={toggleClass(mode === m.id)}
          >
            {m.label}
          </button>
        ))}
      </div>
      <p className="mt-3 text-sm font-semibold text-slate-600">
        {MODES.find((m) => m.id === mode)?.question}
      </p>

      {mode === "percent-of" && (
        <div>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="pct-m1-percent" className={labelClass}>
                Percentage (X%)
              </label>
              <input
                id="pct-m1-percent"
                type="number"
                inputMode="decimal"
                value={m1Percent}
                onChange={(e) => setM1Percent(e.target.value)}
                placeholder="e.g. 15"
                className={`${inputClass} mt-2`}
              />
              <PresetChips value={m1Percent} onPick={setM1Percent} label="Common percentages" />
            </div>
            <div>
              <label htmlFor="pct-m1-of" className={labelClass}>
                Of this number (Y)
              </label>
              <input
                id="pct-m1-of"
                type="number"
                inputMode="decimal"
                value={m1Of}
                onChange={(e) => setM1Of(e.target.value)}
                placeholder="e.g. 240"
                className={`${inputClass} mt-2`}
              />
            </div>
          </div>
          {r1 ? (
            <ResultPanel
              kicker={`${fmt(r1.p)}% of ${fmt(r1.y)}`}
              headline={fmt(r1.result)}
              detail={
                r1.y === 0 ? (
                  <>Any percentage of zero is zero.</>
                ) : r1.y > 0 && r1.p >= 0 && r1.p <= 100 ? (
                  <>
                    That leaves <strong className="text-[#111827]">{fmt(r1.y - r1.result)}</strong> — the other{" "}
                    {fmt(100 - r1.p)}% of {fmt(r1.y)}.
                  </>
                ) : r1.y > 0 && r1.p > 100 ? (
                  <>
                    That is <strong className="text-[#111827]">{fmt(r1.result - r1.y)}</strong> more than{" "}
                    {fmt(r1.y)} itself — {fmt(r1.p)}% goes {fmt(r1.p - 100)} percentage points beyond the
                    whole (100%), so there is no &ldquo;other&rdquo; share left over.
                  </>
                ) : r1.y > 0 && r1.p < 0 ? (
                  <>
                    A negative percentage gives a negative share: its size is{" "}
                    <strong className="text-[#111827]">{fmt(Math.abs(r1.result))}</strong>, which is{" "}
                    {fmt(Math.abs(r1.p))}% of {fmt(r1.y)}, on the opposite side of zero.
                  </>
                ) : (
                  <>
                    Because {fmt(r1.y)} is negative, read this as a signed share: its size is{" "}
                    <strong className="text-[#111827]">{fmt(Math.abs(r1.result))}</strong>, which is{" "}
                    {fmt(Math.abs(r1.p))}% of {fmt(Math.abs(r1.y))}. A &ldquo;remaining&rdquo; share does not
                    apply to a negative whole.
                  </>
                )
              }
              formula={`${fmt(r1.p)}% of ${fmt(r1.y)} = ${fmt(r1.p / 100)} × ${fmt(r1.y)} = ${fmt(r1.result)}`}
              copyText={`${fmt(r1.p)}% of ${fmt(r1.y)} = ${fmt(r1.result)}`}
            >
              <ProportionBar
                part={r1.result}
                whole={r1.y}
                caption={
                  r1.p > 100
                    ? `${fmt(r1.result)} is more than the whole ${fmt(r1.y)}, so the bar is shown full.`
                    : `${fmt(r1.result)} out of ${fmt(r1.y)} — the shaded part is ${fmt(r1.p)}% of the whole bar.`
                }
              />
            </ResultPanel>
          ) : (
            <EmptyHint>Enter a percentage and a number above — the answer appears here as you type.</EmptyHint>
          )}
        </div>
      )}

      {mode === "what-percent" && (
        <div>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="pct-m2-part" className={labelClass}>
                The part (X)
              </label>
              <input
                id="pct-m2-part"
                type="number"
                inputMode="decimal"
                value={m2Part}
                onChange={(e) => setM2Part(e.target.value)}
                placeholder="e.g. 36"
                className={`${inputClass} mt-2`}
              />
            </div>
            <div>
              <label htmlFor="pct-m2-whole" className={labelClass}>
                The whole (Y)
              </label>
              <input
                id="pct-m2-whole"
                type="number"
                inputMode="decimal"
                value={m2Whole}
                onChange={(e) => setM2Whole(e.target.value)}
                placeholder="e.g. 240"
                className={`${inputClass} mt-2`}
              />
            </div>
          </div>
          {r2 ? (
            <ResultPanel
              kicker={`${fmt(r2.x)} out of ${fmt(r2.y)}`}
              headline={`${fmt(r2.result)}%`}
              detail={
                r2.x === 0 ? (
                  <>Zero is 0% of any non-zero whole.</>
                ) : r2.y > 0 && r2.x > r2.y ? (
                  <>
                    The part is bigger than the whole, so the answer is over 100% — {fmt(r2.x)} is{" "}
                    {fmt(r2.x / r2.y)}× {fmt(r2.y)}.
                  </>
                ) : r2.y > 0 && r2.x > 0 ? (
                  <>
                    So {fmt(r2.x)} is {fmt(r2.result)}% of {fmt(r2.y)}, and the remaining{" "}
                    {fmt(r2.y - r2.x)} is {fmt(100 - r2.result)}%.
                  </>
                ) : r2.y > 0 ? (
                  <>
                    The part is negative, so the percentage is negative too: its size,{" "}
                    {fmt(Math.abs(r2.x))}, is {fmt(Math.abs(r2.result))}% of {fmt(r2.y)}, on the opposite
                    side of zero. There is no &ldquo;remaining&rdquo; share in this case.
                  </>
                ) : (
                  <>
                    Because the whole is negative, read this as a signed ratio: the size{" "}
                    {fmt(Math.abs(r2.x))} is {fmt(Math.abs(r2.result))}% of the size {fmt(Math.abs(r2.y))}
                    {r2.result < 0 ? ", with opposite signs giving the negative percentage" : ""}. A
                    &ldquo;remaining&rdquo; share does not apply to a negative whole.
                  </>
                )
              }
              formula={`(${fmt(r2.x)} ÷ ${fmt(r2.y)}) × 100 = ${fmt(r2.result)}%`}
              copyText={`${fmt(r2.x)} is ${fmt(r2.result)}% of ${fmt(r2.y)}`}
            >
              <ProportionBar
                part={r2.x}
                whole={r2.y}
                caption={
                  r2.result > 100
                    ? `${fmt(r2.x)} is more than the whole ${fmt(r2.y)}, so the bar is shown full.`
                    : `${fmt(r2.x)} out of ${fmt(r2.y)} — the shaded part is ${fmt(r2.result)}% of the whole bar.`
                }
              />
            </ResultPanel>
          ) : (
            <EmptyHint>
              Enter the part and the whole above. The whole cannot be zero — a percentage of nothing is
              undefined, so we show nothing rather than a made-up number.
            </EmptyHint>
          )}
        </div>
      )}

      {mode === "change" && (
        <div>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="pct-m3-from" className={labelClass}>
                Starting value (X)
              </label>
              <input
                id="pct-m3-from"
                type="number"
                inputMode="decimal"
                value={m3From}
                onChange={(e) => setM3From(e.target.value)}
                placeholder="e.g. 80"
                className={`${inputClass} mt-2`}
              />
            </div>
            <div>
              <label htmlFor="pct-m3-to" className={labelClass}>
                New value (Y)
              </label>
              <input
                id="pct-m3-to"
                type="number"
                inputMode="decimal"
                value={m3To}
                onChange={(e) => setM3To(e.target.value)}
                placeholder="e.g. 100"
                className={`${inputClass} mt-2`}
              />
            </div>
          </div>
          {r3 ? (
            <ResultPanel
              kicker={
                r3.diff > 0
                  ? `Increase from ${fmt(r3.from)} to ${fmt(r3.to)}`
                  : r3.diff < 0
                    ? `Decrease from ${fmt(r3.from)} to ${fmt(r3.to)}`
                    : `No change from ${fmt(r3.from)}`
              }
              headline={`${r3.result > 0 ? "+" : ""}${fmt(r3.result)}%`}
              detail={
                r3.diff === 0 ? (
                  <>The value has not moved, so the percentage change is zero.</>
                ) : (
                  <>
                    The value moved by{" "}
                    <strong className="text-[#111827]">
                      {r3.diff > 0 ? "+" : ""}
                      {fmt(r3.diff)}
                    </strong>
                    , which is {fmt(Math.abs(r3.result))}% of the starting value {fmt(r3.from)}. Going back
                    the other way would be a different percentage, because the starting point changes.
                  </>
                )
              }
              formula={`((${fmt(r3.to)} − ${fmt(r3.from)}) ÷ ${fmt(Math.abs(r3.from))}) × 100 = ${fmt(r3.result)}%`}
              copyText={
                r3.diff === 0
                  ? `No change from ${fmt(r3.from)} to ${fmt(r3.to)} (0%)`
                  : `From ${fmt(r3.from)} to ${fmt(r3.to)} is a ${fmt(Math.abs(r3.result))}% ${r3.diff > 0 ? "increase" : "decrease"}`
              }
            />
          ) : (
            <EmptyHint>
              Enter a starting value and a new value above. The starting value cannot be zero — growth from
              nothing has no meaningful percentage.
            </EmptyHint>
          )}
        </div>
      )}

      {mode === "adjust" && (
        <div>
          <div className="mt-5 flex flex-wrap items-center gap-2" role="group" aria-label="Discount or tip">
            <button
              type="button"
              onClick={() => setM4Kind("discount")}
              aria-pressed={m4Kind === "discount"}
              className={toggleClass(m4Kind === "discount")}
            >
              Discount (% off)
            </button>
            <button
              type="button"
              onClick={() => setM4Kind("tip")}
              aria-pressed={m4Kind === "tip"}
              className={toggleClass(m4Kind === "tip")}
            >
              Tip (% added)
            </button>
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="pct-m4-amount" className={labelClass}>
                {m4Kind === "discount" ? "Original price" : "Bill amount"}
              </label>
              <input
                id="pct-m4-amount"
                type="number"
                inputMode="decimal"
                min="0"
                value={m4Amount}
                onChange={(e) => setM4Amount(e.target.value)}
                placeholder="e.g. 120"
                className={`${inputClass} mt-2`}
              />
            </div>
            <div>
              <label htmlFor="pct-m4-percent" className={labelClass}>
                {m4Kind === "discount" ? "Discount percentage" : "Tip percentage"}
              </label>
              <input
                id="pct-m4-percent"
                type="number"
                inputMode="decimal"
                min="0"
                value={m4Percent}
                onChange={(e) => setM4Percent(e.target.value)}
                placeholder="e.g. 25"
                className={`${inputClass} mt-2`}
              />
              <PresetChips value={m4Percent} onPick={setM4Percent} label="Common percentages" />
            </div>
          </div>
          {m4Kind === "tip" && (
            <div className="mt-4 max-w-xs">
              <label htmlFor="pct-m4-people" className={labelClass}>
                Split between how many people?
              </label>
              <input
                id="pct-m4-people"
                type="number"
                inputMode="numeric"
                min="1"
                step="1"
                value={m4People}
                onChange={(e) => setM4People(e.target.value)}
                placeholder="e.g. 4"
                className={`${inputClass} mt-2`}
                aria-describedby="pct-m4-people-hint"
              />
              {m4People.trim() !== "" &&
              (parse(m4People) === null || !Number.isInteger(parse(m4People)) || (parse(m4People) ?? 0) < 1) ? (
                <p id="pct-m4-people-hint" className="mt-1.5 text-[13px] font-medium text-amber-700">
                  Enter a whole number of people (1 or more) to see the per-person split.
                </p>
              ) : null}
            </div>
          )}
          {r4 ? (
            <ResultPanel
              kicker={
                m4Kind === "discount"
                  ? `${fmt(r4.p)}% off ${fmt(r4.amount)}`
                  : `${fmt(r4.amount)} bill + ${fmt(r4.p)}% tip`
              }
              headline={fmt(r4.final)}
              detail={
                m4Kind === "discount" ? (
                  <>
                    You save <strong className="text-[#111827]">{fmt(r4.part)}</strong> and pay{" "}
                    <strong className="text-[#111827]">{fmt(r4.final)}</strong> instead of {fmt(r4.amount)}.
                    {r4.p > 100 && " A discount over 100% would make the price negative — check the percentage."}
                  </>
                ) : (
                  <>
                    The tip is <strong className="text-[#111827]">{fmt(r4.part)}</strong>, so the total is{" "}
                    <strong className="text-[#111827]">{fmt(r4.final)}</strong>.
                    {r4.people !== null && r4.people > 1 && (
                      <>
                        {" "}
                        Split {r4.people} ways, that is{" "}
                        <strong className="text-[#111827]">{fmt(r4.final / r4.people)}</strong> per person.
                      </>
                    )}
                  </>
                )
              }
              formula={
                m4Kind === "discount"
                  ? `${fmt(r4.amount)} − (${fmt(r4.p / 100)} × ${fmt(r4.amount)}) = ${fmt(r4.amount)} − ${fmt(r4.part)} = ${fmt(r4.final)}`
                  : `${fmt(r4.amount)} + (${fmt(r4.p / 100)} × ${fmt(r4.amount)}) = ${fmt(r4.amount)} + ${fmt(r4.part)} = ${fmt(r4.final)}`
              }
              copyText={
                m4Kind === "discount"
                  ? `${fmt(r4.p)}% off ${fmt(r4.amount)} = ${fmt(r4.final)} (you save ${fmt(r4.part)})`
                  : `${fmt(r4.amount)} + ${fmt(r4.p)}% tip (${fmt(r4.part)}) = ${fmt(r4.final)}${r4.people !== null && r4.people > 1 ? `, ${fmt(r4.final / r4.people)} per person split ${r4.people} ways` : ""}`
              }
            />
          ) : (
            <EmptyHint>
              Enter {m4Kind === "discount" ? "a price and a discount" : "a bill amount and a tip"} percentage
              above — the {m4Kind === "discount" ? "final price and saving" : "tip and total"} appear here as
              you type.
            </EmptyHint>
          )}
        </div>
      )}

      <p className="mt-5 text-[13px] leading-relaxed text-slate-500">
        Results are rounded to at most four decimal places for display; the calculation itself is carried
        at full precision before that rounding.
        Percentages over 100% are allowed — they simply mean &ldquo;more than the whole&rdquo;. Nothing you
        type is sent anywhere.
      </p>
    </div>
  );
}
