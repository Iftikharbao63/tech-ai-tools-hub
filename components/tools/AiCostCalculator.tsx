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
  /** False when the vendor offers no annual billing (annual = 12 monthly payments). */
  hasAnnual: boolean;
};

const TOOLS: AiTool[] = [
  {
    id: "chatgpt-plus",
    name: "ChatGPT",
    plan: "Plus",
    monthly: 20,
    annual: 240,
    blurb: "OpenAI's paid chat assistant. No annual billing is offered, so a year costs 12 × $20.",
    source: "OpenAI Help Center / chatgpt.com/pricing",
    hasAnnual: false,
  },
  {
    id: "claude-pro",
    name: "Claude",
    plan: "Pro",
    monthly: 20,
    annual: 200,
    blurb: "Anthropic's paid assistant, including Claude Code. Annual billing is $200 up front.",
    source: "Anthropic / claude.com/pricing",
    hasAnnual: true,
  },
  {
    id: "google-ai-pro",
    name: "Google AI",
    plan: "Pro",
    monthly: 19.99,
    annual: 199.99,
    blurb: "Google's paid Gemini plan, including 5 TB of storage. Annual billing is $199.99.",
    source: "Google / gemini.google/subscriptions",
    hasAnnual: true,
  },
  {
    id: "perplexity-pro",
    name: "Perplexity",
    plan: "Pro",
    monthly: 20,
    annual: 200,
    blurb: "Perplexity's paid research plan. Annual billing is $200 up front.",
    source: "Perplexity / perplexity.ai pricing",
    hasAnnual: true,
  },
  {
    id: "midjourney-basic",
    name: "Midjourney",
    plan: "Basic",
    monthly: 10,
    annual: 96,
    blurb: "Midjourney's entry image plan. Annual billing is $96 up front.",
    source: "Midjourney / midjourney.com/pricing",
    hasAnnual: true,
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
  const [copyStatus, setCopyStatus] = useState("");

  const picked = useMemo(() => TOOLS.filter((t) => selected[t.id]), [selected]);

  const result = useMemo(() => {
    if (picked.length === 0) return null;
    const monthlyTotal = picked.reduce((s, t) => s + t.monthly, 0);
    const years = Math.ceil(months / 12);
    const monthlyScenario = monthlyTotal * months;
    // Tools without annual billing are paid monthly in both scenarios —
    // never charge a fictional year up front for them.
    const annualScenario = picked.reduce(
      (s, t) => s + (t.hasAnnual === false ? t.monthly * months : t.annual * years),
      0,
    );
    const total = billing === "monthly" ? monthlyScenario : annualScenario;
    // Only talk about years charged up front when a picked tool actually
    // offers annual billing; a monthly-only pick (e.g. ChatGPT alone)
    // is never charged a year up front.
    const hasAnnualTool = picked.some((t) => t.hasAnnual !== false);
    return {
      hasAnnualTool,
      total,
      perMonth: total / months,
      monthlyIfMonthly: monthlyScenario,
      annualIfAnnual: annualScenario,
      yearsCharged: billing === "annual" && hasAnnualTool ? years : 0,
      annualYears: years,
      cheapestBilling: annualScenario < monthlyScenario ? "annual" as const : "monthly" as const,
      cheapestTotal: Math.min(monthlyScenario, annualScenario),
      comparisonSaving: Math.abs(monthlyScenario - annualScenario),
    };
  }, [picked, billing, months]);

  const copySummary = async () => {
    if (!result) return;
    const lines = [
      "AI subscription cost summary — Tech & AI Tools Hub",
      `Subscriptions: ${picked.map((t) => `${t.name} (${t.plan})`).join(", ")}`,
      `Period: ${months} ${months === 1 ? "month" : "months"}`,
      `Selected billing: ${billing}`,
      `Total: ${money(result.total)} (about ${money(result.perMonth)} per month)`,
      `Paying monthly would cost: ${money(result.monthlyIfMonthly)}`,
      result.hasAnnualTool
        ? `Paying annually would cost: ${money(result.annualIfAnnual)} (${result.annualYears} whole ${result.annualYears === 1 ? "year" : "years"} charged up front)`
        : `Paying annually would cost: ${money(result.annualIfAnnual)} (no annual plan for these subscriptions, so the same monthly payments)`,
      `Cheapest way to keep these: pay ${result.cheapestBilling === "annual" ? "annually" : "monthly"} — ${money(result.cheapestTotal)}${result.comparisonSaving > 0 ? `, saving ${money(result.comparisonSaving)}` : ""}.`,
      "Prices checked 11 December 2026; re-check vendor pricing before subscribing.",
    ];
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      setCopyStatus("Summary copied to your clipboard.");
    } catch {
      setCopyStatus("Copy was blocked by your browser. You can still read the summary above.");
    }
  };

  // Any input change makes a previous "copied" note stale, so clear it.
  const toggle = (id: string) => {
    setCopyStatus("");
    setSelected((prev) => ({ ...prev, [id]: !prev[id] }));
  };
  const changeBilling = (next: "monthly" | "annual") => {
    setCopyStatus("");
    setBilling(next);
  };
  const changeMonths = (next: number) => {
    setCopyStatus("");
    setMonths(next);
  };

  return (
    <div>
      {/* Billing toggle */}
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Billing period">
        <button
          type="button"
          onClick={() => changeBilling("monthly")}
          aria-pressed={billing === "monthly"}
          className={`rounded-full inline-flex min-h-10 items-center px-4 py-2 text-sm font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 ${billing === "monthly" ? "bg-blue-600 text-white shadow-sm" : "bg-[#f1f5f9] text-slate-700 hover:bg-blue-50"}`}
        >
          Pay monthly
        </button>
        <button
          type="button"
          onClick={() => changeBilling("annual")}
          aria-pressed={billing === "annual"}
          className={`rounded-full inline-flex min-h-10 items-center px-4 py-2 text-sm font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 ${billing === "annual" ? "bg-blue-600 text-white shadow-sm" : "bg-[#f1f5f9] text-slate-700 hover:bg-blue-50"}`}
        >
          Pay annually
        </button>
        {picked.some((t) => t.hasAnnual !== false) && (
          <span className="text-[13px] text-slate-500">
            Annual billing charges whole years up front.
          </span>
        )}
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
                className="mt-1 h-4 w-4 shrink-0 accent-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
              />
              <span className="flex-1">
                <span className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-bold text-[#111827]">
                    {tool.name} <span className="font-medium text-slate-600">· {tool.plan}</span>
                  </span>
                  <span className="text-sm font-bold text-[#111827]">
                    {money(tool.monthly)}/mo
                    <span className="block text-right text-[13px] font-medium text-slate-600">
                      {tool.hasAnnual === false ? "no annual plan" : `${money(tool.annual)}/yr`}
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
          onChange={(e) => changeMonths(Number(e.target.value))}
          className="mt-2 w-full accent-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2" aria-describedby="ai-cost-months-help"
        />
        <div id="ai-cost-months-help" className="flex justify-between text-[13px] font-medium text-slate-500">
          <span>1 month</span>
          <span>24 months</span>
        </div>
      </div>

      {/* Result */}
      {result ? (
        <div className="mt-6 rounded-2xl border border-blue-200 bg-blue-50/60 p-5 sm:p-6">
          <p className="text-[13px] font-bold uppercase tracking-widest text-blue-600">
            Your total · {picked.length} {picked.length === 1 ? "subscription" : "subscriptions"} · {billing === "monthly" ? "monthly billing" : "annual billing"}
          </p>
          <p className="mt-2 text-4xl font-black tracking-tight text-[#111827]">{money(result.total)}</p>
          <p className="mt-1 text-sm text-slate-600">
            That is about <strong className="text-[#111827]">{money(result.perMonth)} a month</strong> over {months} {months === 1 ? "month" : "months"}
            {billing === "annual" && result.hasAnnualTool && result.yearsCharged > 0 && (
              <> — annual billing charges {result.yearsCharged} {result.yearsCharged === 1 ? "full year" : "full years"} up front</>
            )}
            .
          </p>
          {billing === "annual" && result.monthlyIfMonthly > result.total && (
            <p className="mt-2 text-sm font-semibold text-green-700">
              You save {money(result.monthlyIfMonthly - result.total)} versus paying monthly for the same period.
            </p>
          )}

          <div className="mt-5 rounded-2xl bg-white/80 p-4 ring-1 ring-blue-100">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-[13px] font-bold uppercase tracking-widest text-slate-500">Monthly vs annual</p>
                <p className="mt-1 text-sm font-semibold leading-relaxed text-[#111827]">
                  Cheapest way to keep these: pay {result.cheapestBilling === "annual" ? "annually" : "monthly"} — {money(result.cheapestTotal)}
                  {result.comparisonSaving > 0
                    ? `, saving ${money(result.comparisonSaving)} over ${months} ${months === 1 ? "month" : "months"}.`
                    : ` over ${months} ${months === 1 ? "month" : "months"} (both ways cost the same).`}
                </p>
              </div>
              <button
                type="button"
                onClick={copySummary}
                className="rounded-full bg-[#111827] inline-flex min-h-10 items-center px-4 py-2 text-sm font-bold text-white shadow-sm transition hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
              >
                Copy summary
              </button>
            </div>
            <div className="mt-4 space-y-3">
              {[
                { label: "Pay monthly", value: result.monthlyIfMonthly, bar: "bg-[#2563EB]" },
                { label: result.hasAnnualTool ? `Pay annually (${result.annualYears} whole ${result.annualYears === 1 ? "year" : "years"} up front)` : "Pay annually (no annual plan — same monthly payments)", value: result.annualIfAnnual, bar: "bg-violet-500" },
              ].map((row) => {
                const width = Math.max(4, (row.value / Math.max(result.monthlyIfMonthly, result.annualIfAnnual)) * 100);
                return (
                  <div key={row.label}>
                    <div className="flex items-baseline justify-between gap-3 text-sm">
                      <span className="font-semibold text-slate-700">{row.label}</span>
                      <strong className="text-[#111827]">{money(row.value)}</strong>
                    </div>
                    <div
                      className="mt-1 h-3 overflow-hidden rounded-full bg-slate-100"
                      role="img"
                      aria-label={`${row.label}: ${money(row.value)} over ${months} ${months === 1 ? "month" : "months"}`}
                    >
                      <div className={`h-full rounded-full ${row.bar}`} style={{ width: `${width}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
            <p className="mt-3 min-h-5 text-[13px] font-medium text-slate-500" aria-live="polite">{copyStatus}</p>
          </div>

          <div className="mt-4 border-t border-blue-200 pt-4">
            <p className="text-[13px] font-bold uppercase tracking-widest text-slate-600">How this is calculated</p>
            {billing === "monthly" ? (
              <p className="mt-1 font-mono text-sm leading-relaxed text-slate-700">
                Total = ({picked.map((t) => money(t.monthly)).join(" + ")}) × {months} months
              </p>
            ) : (
              <p className="mt-1 font-mono text-sm leading-relaxed text-slate-700">
                Total = {picked.map((t) => t.hasAnnual === false ? `${money(t.monthly)} × ${months} months (no annual plan)` : `${money(t.annual)} × ${result.yearsCharged} ${result.yearsCharged === 1 ? "year" : "years"}`).join(" + ")}{result.hasAnnualTool ? " (annual plans rounded up to whole years)" : ""}
              </p>
            )}
            <ul className="mt-3 space-y-3 text-sm text-slate-600">
              {picked.map((t) => {
                const toolTotal = billing === "monthly" || t.hasAnnual === false ? t.monthly * months : t.annual * result.yearsCharged;
                const share = result.total > 0 ? (toolTotal / result.total) * 100 : 0;
                return (
                  <li key={t.id}>
                    <div className="flex flex-wrap justify-between gap-x-3 gap-y-1">
                      <span>{t.name} ({t.plan})</span>
                      <span className="font-semibold text-[#111827]">
                        {billing === "monthly" || t.hasAnnual === false ? `${money(t.monthly)} × ${months} months${billing === "annual" ? " (no annual plan)" : ""} = ${money(toolTotal)}` : `${money(t.annual)} × ${result.yearsCharged} = ${money(toolTotal)}`}
                        <span className="ml-2 rounded-full bg-blue-100 px-2 py-0.5 text-[13px] font-bold text-blue-800">{share.toFixed(1)}% of total</span>
                      </span>
                    </div>
                    <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-white" role="img" aria-label={`${t.name} is ${share.toFixed(1)} percent of the selected total`}>
                      <div className="h-full rounded-full bg-gradient-to-r from-[#2563EB] to-violet-500" style={{ width: `${Math.max(2, share)}%` }} />
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      ) : (
        <p className="mt-6 rounded-2xl border border-dashed border-[#e5e7eb] bg-white p-5 text-sm text-slate-500">
          Pick at least one subscription above to see your total.
        </p>
      )}

      {/* Sources */}
      <p className="mt-5 text-[13px] leading-relaxed text-slate-500">
        Prices are the vendors&apos; own published US list prices before tax, checked on 11 December 2026:{" "}
        {TOOLS.map((t) => `${t.name} — ${t.source}`).join("; ")}. Prices change often, and local taxes and
        introductory offers can change what you actually pay — always check the vendor&apos;s pricing page before
        you subscribe.
      </p>
    </div>
  );
}
