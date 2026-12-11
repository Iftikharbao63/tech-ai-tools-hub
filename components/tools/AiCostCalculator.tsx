"use client";

import { useMemo, useState } from "react";

/**
 * AI Subscription Cost Calculator.
 *
 * Prices are the vendors' own published US list prices (before tax), as
 * shown on their official pricing pages and checked on 11 December 2026.
 * Prices change — the page tells readers to re-check before paying.
 * Nothing here is sent anywhere: the maths runs entirely in the browser.
 */
type AiTool = {
  id: string;
  name: string;
  plan: string;
  /** Monthly-billing price per month, USD. */
  monthly: number;
  /** Annual-billing total for 12 months, USD. */
  annual: number;
  blurb: string;
  source: string;
};

const TOOLS: AiTool[] = [
  {
    id: "chatgpt-plus",
    name: "ChatGPT Plus",
    plan: "Plus",
    monthly: 20,
    annual: 240,
    blurb: "OpenAI's paid chat assistant. No annual billing is offered, so a year costs 12 × $20.",
    source: "OpenAI Help Center / chatgpt.com/pricing",
  },
  {
    id: "claude-pro",
    name: "Claude Pro",
    plan: "Pro",
    monthly: 20,
    annual: 200,
    blurb: "Anthropic's paid assistant, including Claude Code. Annual billing is $200 up front.",
    source: "Anthropic / claude.com/pricing",
  },
  {
    id: "google-ai-pro",
    name: "Google AI Pro",
    plan: "Pro",
    monthly: 19.99,
    annual: 199.99,
    blurb: "Google's paid Gemini plan, including 5 TB of storage. Annual billing is $199.99.",
    source: "Google / gemini.google/subscriptions",
  },
  {
    id: "perplexity-pro",
    name: "Perplexity Pro",
    plan: "Pro",
    monthly: 20,
    annual: 200,
    blurb: "Perplexity's paid research plan. Annual billing is $200 up front.",
    source: "Perplexity / perplexity.ai pricing",
  },
  {
    id: "midjourney-basic",
    name: "Midjourney Basic",
    plan: "Basic",
    monthly: 10,
    annual: 96,
    blurb: "Midjourney's entry image plan. Annual billing is $96 up front.",
    source: "Midjourney / midjourney.com/pricing",
  },
];

const money = (n: number) =>
  n.toLocaleString("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 2, maximumFractionDigits: 2 });

export default function AiCostCalculator() {
  const [selected, setSelected] = useState<Record<string, boolean>>({
    "chatgpt-plus": true,
    "claude-pro": false,
    "google-ai-pro": false,
    "perplexity-pro": false,
    "midjourney-basic": false,
  });
  const [billing, setBilling] = useState<"monthly" | "annual">("monthly");
  const [months, setMonths] = useState(12);

  const picked = useMemo(() => TOOLS.filter((t) => selected[t.id]), [selected]);

  const result = useMemo(() => {
    if (picked.length === 0) return null;
    const monthlyTotal = picked.reduce((s, t) => s + t.monthly, 0);
    if (billing === "monthly") {
      return {
        total: monthlyTotal * months,
        perMonth: monthlyTotal,
        monthlyIfMonthly: monthlyTotal * months,
        yearsCharged: 0,
      };
    }
    const years = Math.ceil(months / 12);
    const annualTotal = picked.reduce((s, t) => s + t.annual, 0) * years;
    return {
      total: annualTotal,
      perMonth: annualTotal / months,
      monthlyIfMonthly: monthlyTotal * months,
      yearsCharged: years,
    };
  }, [picked, billing, months]);

  const toggle = (id: string) =>
    setSelected((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <div>
      {/* Billing toggle */}
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Billing period">
        <button
          type="button"
          onClick={() => setBilling("monthly")}
          aria-pressed={billing === "monthly"}
          className={`rounded-full px-4 py-2 text-sm font-bold transition ${billing === "monthly" ? "bg-blue-600 text-white shadow-sm" : "bg-[#f1f5f9] text-slate-700 hover:bg-blue-50"}`}
        >
          Pay monthly
        </button>
        <button
          type="button"
          onClick={() => setBilling("annual")}
          aria-pressed={billing === "annual"}
          className={`rounded-full px-4 py-2 text-sm font-bold transition ${billing === "annual" ? "bg-blue-600 text-white shadow-sm" : "bg-[#f1f5f9] text-slate-700 hover:bg-blue-50"}`}
        >
          Pay annually
        </button>
        <span className="text-xs text-slate-500">
          Annual billing charges whole years up front.
        </span>
      </div>

      {/* Tool picker */}
      <fieldset className="mt-6">
        <legend className="text-sm font-bold text-[#111827]">Pick your subscriptions</legend>
        <div className="mt-3 space-y-3">
          {TOOLS.map((tool) => (
            <label
              key={tool.id}
              className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition ${selected[tool.id] ? "border-blue-600 bg-blue-50/50" : "border-[#e5e7eb] bg-white hover:border-blue-300"}`}
            >
              <input
                type="checkbox"
                checked={!!selected[tool.id]}
                onChange={() => toggle(tool.id)}
                className="mt-1 h-4 w-4 shrink-0 accent-blue-600"
              />
              <span className="flex-1">
                <span className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-bold text-[#111827]">
                    {tool.name} <span className="font-medium text-slate-500">· {tool.plan}</span>
                  </span>
                  <span className="text-sm font-bold text-[#111827]">
                    {money(tool.monthly)}/mo
                    <span className="block text-right text-xs font-medium text-slate-500">
                      {money(tool.annual)}/yr
                    </span>
                  </span>
                </span>
                <span className="mt-1 block text-sm leading-relaxed text-slate-600">{tool.blurb}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      {/* Months */}
      <div className="mt-6">
        <label htmlFor="ai-cost-months" className="text-sm font-bold text-[#111827]">
          How many months? <span className="font-semibold text-slate-500">({months} {months === 1 ? "month" : "months"})</span>
        </label>
        <input
          id="ai-cost-months"
          type="range"
          min={1}
          max={24}
          step={1}
          value={months}
          onChange={(e) => setMonths(Number(e.target.value))}
          className="mt-2 w-full accent-blue-600"
        />
        <div className="flex justify-between text-xs font-medium text-slate-500">
          <span>1 month</span>
          <span>24 months</span>
        </div>
      </div>

      {/* Result */}
      {result ? (
        <div className="mt-6 rounded-2xl border border-blue-200 bg-blue-50/60 p-5 sm:p-6" aria-live="polite">
          <p className="text-xs font-bold uppercase tracking-widest text-blue-600">
            Your total · {picked.length} {picked.length === 1 ? "subscription" : "subscriptions"} · {billing === "monthly" ? "monthly billing" : "annual billing"}
          </p>
          <p className="mt-2 text-4xl font-black tracking-tight text-[#111827]">{money(result.total)}</p>
          <p className="mt-1 text-sm text-slate-600">
            That is about <strong className="text-[#111827]">{money(result.perMonth)} a month</strong> over {months} {months === 1 ? "month" : "months"}
            {billing === "annual" && result.yearsCharged > 0 && (
              <> — annual billing charges {result.yearsCharged} {result.yearsCharged === 1 ? "full year" : "full years"} up front</>
            )}
            .
          </p>
          {billing === "annual" && result.monthlyIfMonthly > result.total && (
            <p className="mt-2 text-sm font-semibold text-green-700">
              You save {money(result.monthlyIfMonthly - result.total)} versus paying monthly for the same period.
            </p>
          )}
          <div className="mt-4 border-t border-blue-200 pt-4">
            <p className="text-xs font-bold uppercase tracking-widest text-slate-500">How this is calculated</p>
            {billing === "monthly" ? (
              <p className="mt-1 font-mono text-sm leading-relaxed text-slate-700">
                Total = ({picked.map((t) => money(t.monthly)).join(" + ")}) × {months} months
              </p>
            ) : (
              <p className="mt-1 font-mono text-sm leading-relaxed text-slate-700">
                Total = ({picked.map((t) => money(t.annual)).join(" + ")}) × {result.yearsCharged} {result.yearsCharged === 1 ? "year" : "years"} (rounded up to whole years)
              </p>
            )}
            <ul className="mt-3 space-y-1 text-sm text-slate-600">
              {picked.map((t) => (
                <li key={t.id} className="flex justify-between gap-3">
                  <span>{t.name} ({t.plan})</span>
                  <span className="font-semibold text-[#111827]">
                    {billing === "monthly" ? `${money(t.monthly)} × ${months} = ${money(t.monthly * months)}` : `${money(t.annual)} × ${result.yearsCharged} = ${money(t.annual * result.yearsCharged)}`}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : (
        <p className="mt-6 rounded-2xl border border-dashed border-[#e5e7eb] bg-white p-5 text-sm text-slate-500">
          Pick at least one subscription above to see your total.
        </p>
      )}

      {/* Sources */}
      <p className="mt-5 text-xs leading-relaxed text-slate-500">
        Prices are the vendors&apos; own published US list prices before tax, checked on 11 December 2026:{" "}
        {TOOLS.map((t) => `${t.name} — ${t.source}`).join("; ")}. Prices change often, and local taxes and
        introductory offers can change what you actually pay — always check the vendor&apos;s pricing page before
        you subscribe.
      </p>
    </div>
  );
}
