/**
 * Free AI Tools Limits Tracker data.
 *
 * Every row was checked on 23 December 2026 against the vendor's own
 * pricing or help page (the `sourceUrl` in each row). Where the official
 * page does not publish a number, the row says so — we never fill the gap
 * with a figure from a third-party site. To refresh the tracker, re-open
 * each sourceUrl, update the wording, and bump `lastChecked`.
 */

export const LIMITS_TRACKER_LAST_CHECKED = "23 December 2026";
export const LIMITS_TRACKER_LAST_CHECKED_ISO = "2026-12-23";

export type FreePlanLimit = {
  tool: string;
  category: string;
  /** The headline free-plan limit, in the vendor's own terms. */
  freeLimit: string;
  /** When the allowance refills, or "—" for standing caps. */
  resetPeriod: string;
  /** Watermarks, credits, storage and other catches worth knowing. */
  notes: string;
  sourceLabel: string;
  sourceUrl: string;
  lastChecked: string;
};

export const FREE_PLAN_LIMITS: FreePlanLimit[] = [
  {
    tool: "ChatGPT",
    category: "AI assistant",
    freeLimit:
      "Unlimited everyday text chats, subject to abuse-prevention safeguards. Image generation, file uploads and data analysis have separate, lower limits — the exact numbers are not stated on the official page.",
    resetPeriod: "Not stated on official page for the tool limits",
    notes:
      "No credits or watermark on text chat. Paid plans mainly raise the tool limits and context rather than unlocking chat itself.",
    sourceLabel: "OpenAI Help Centre",
    sourceUrl: "http://help.openai.com/en/articles/11989085?silentLogin=done",
    lastChecked: LIMITS_TRACKER_LAST_CHECKED,
  },
  {
    tool: "Claude",
    category: "AI assistant",
    freeLimit:
      "“Limited usage” — Anthropic publishes no fixed message count. How fast you reach the limit depends on the model, chat length and file size. Up to 5 Projects.",
    resetPeriod: "Rolling 5-hour session window, plus a weekly limit",
    notes:
      "No usage credits on Free: when you hit a limit you wait for the reset or upgrade. Pro is described as at least 5× the Free usage per 5-hour session.",
    sourceLabel: "Claude pricing (Anthropic)",
    sourceUrl: "https://claude.com/pricing?country=AU",
    lastChecked: LIMITS_TRACKER_LAST_CHECKED,
  },
  {
    tool: "Gemini",
    category: "AI assistant",
    freeLimit:
      "“Standard limits” — compute-based, with no published prompt count. Complexity, model, features and chat length all count towards it. Context window: 32k tokens without an AI plan.",
    resetPeriod: "Refreshes every 5 hours until you reach the weekly limit",
    notes:
      "Heavy features (Deep Research, media generation) use more of the same allowance and may be unavailable to free users at busy times. Video generation and scheduled actions need a paid plan.",
    sourceLabel: "Gemini Apps Help (Google)",
    sourceUrl: "https://support.google.com/gemini/answer/16275805?hl=en",
    lastChecked: LIMITS_TRACKER_LAST_CHECKED,
  },
  {
    tool: "Perplexity",
    category: "AI search",
    freeLimit:
      "Basic searches plus 3 Pro Searches a day and 1 Research query a month.",
    resetPeriod: "Pro Searches daily; Research monthly",
    notes:
      "Answers carry citations on the free plan. The deeper modes are the metered part, so save Pro Searches for questions that genuinely need multi-step searching.",
    sourceLabel: "Perplexity (official guide)",
    sourceUrl: "https://www.perplexity.ai/en-GB/hub/blog/ai-costs",
    lastChecked: LIMITS_TRACKER_LAST_CHECKED,
  },
  {
    tool: "Notion AI",
    category: "Workspace AI",
    freeLimit:
      "Trial only: Notion AI usage on the Free plan is “limited and intended for trying Notion AI”. The size of the trial allowance is not stated on the official page. Free workspace file storage: 512 MB in total.",
    resetPeriod: "No reset — upgrading Free → Plus does not renew the trial",
    notes:
      "Ongoing Notion AI needs a Business or Enterprise plan, which include monthly Standard and Select AI credits per member. Treat the free AI as a sample, not a monthly allowance.",
    sourceLabel: "Notion Help",
    sourceUrl: "https://www.notion.com/en-gb/help/upgrade-or-downgrade-your-plan",
    lastChecked: LIMITS_TRACKER_LAST_CHECKED,
  },
  {
    tool: "Otter.ai",
    category: "Meeting transcription",
    freeLimit:
      "Basic (free): 300 transcription minutes a month, up to 30 minutes per conversation, 20 AI Chat queries a month, 3 file imports in total, and access to your 25 most recent conversations.",
    resetPeriod: "Minutes and AI Chat queries monthly; file imports are a lifetime allowance",
    notes:
      "The 30-minute per-conversation cap is usually hit before the 300 minutes. Older conversations are archived rather than deleted, but you cannot see them on Basic.",
    sourceLabel: "Otter.ai pricing",
    sourceUrl: "https://otter.ai/pricing",
    lastChecked: LIMITS_TRACKER_LAST_CHECKED,
  },
  {
    tool: "Fireflies.ai",
    category: "Meeting transcription",
    freeLimit:
      "“Unlimited transcription*” with limited AI summaries, 400 minutes of storage per team and 20 AI credits. The asterisk matters: the help centre describes conditions (such as Auto-join) for uncapped transcription on newer accounts.",
    resetPeriod: "Storage is a standing cap, not a monthly refill; AI credits are a one-time allocation on sign-up",
    notes:
      "When the 400 stored minutes fill up you must delete older meetings to store new ones. Read the asterisk conditions in your own account before relying on “unlimited”.",
    sourceLabel: "Fireflies.ai pricing",
    sourceUrl: "https://fireflies.ai/pricing",
    lastChecked: LIMITS_TRACKER_LAST_CHECKED,
  },
  {
    tool: "Todoist",
    category: "Tasks with AI capture",
    freeLimit:
      "Beginner (free): 5 active personal projects, 3 filters, 1 week of activity history, 5 MB file attachments, and 10 AI task-capture sessions a month shared between Task Capture Assist and Ramble.",
    resetPeriod: "AI capture sessions reset on the 1st of each month (UTC); project and filter caps are standing limits",
    notes:
      "A capture session only counts when Todoist finds at least one task. The 300 active tasks per project cap applies on every plan, paid included.",
    sourceLabel: "Todoist Help — usage limits",
    sourceUrl:
      "https://www.todoist.com/help/account-and-billing/plans/usage-limits-in-todoist-e5rcSY",
    lastChecked: LIMITS_TRACKER_LAST_CHECKED,
  },
  {
    tool: "Grammarly",
    category: "AI writing",
    freeLimit:
      "Spelling, grammar and punctuation suggestions, tone detection, and 100 generative AI prompts a month.",
    resetPeriod: "AI prompts monthly",
    notes:
      "Full-sentence rewrites, tone adjustment, plagiarism detection and AI-text detection are Pro features, not part of the free allowance.",
    sourceLabel: "Grammarly plans",
    sourceUrl: "https://www.grammarly.com/plans",
    lastChecked: LIMITS_TRACKER_LAST_CHECKED,
  },
  {
    tool: "QuillBot",
    category: "AI writing",
    freeLimit:
      "Paraphrase up to 125 words at a time in 2 modes (Standard and Fluency), summarise up to 1,200 words, and a limited number of AI Chat queries a day — the daily AI Chat number is not stated on the official page.",
    resetPeriod: "Per-input word caps; AI Chat queries daily (number not stated)",
    notes:
      "The word caps are per pass, so longer text means several passes. Plagiarism checking is a Premium feature.",
    sourceLabel: "QuillBot Help Centre",
    sourceUrl:
      "https://help.quillbot.com/hc/en-us/articles/360058341753-What-s-the-difference-between-a-free-and-a-Premium-account",
    lastChecked: LIMITS_TRACKER_LAST_CHECKED,
  },
  {
    tool: "Canva",
    category: "Design",
    freeLimit:
      "1.6M+ templates and 4.7M+ elements, 5 GB of cloud storage, and a “limited AI allowance” shared across certain AI tools — the exact AI allowance number is not stated on the official pricing page.",
    resetPeriod: "AI allowance monthly (shared across tools); storage is a standing cap",
    notes:
      "Premium templates and elements sit outside the free library; using premium content is where watermarks and paywalls appear, so check each element before you design around it.",
    sourceLabel: "Canva pricing (UK)",
    sourceUrl: "https://www.canva.com/en_gb/pricing/",
    lastChecked: LIMITS_TRACKER_LAST_CHECKED,
  },
  {
    tool: "CapCut",
    category: "Video editing",
    freeLimit:
      "Free templates and basic editing tools. No monthly AI credit allowance is listed for Free — the pricing page lists AI credits from Pro (1,200 a month) upwards, and cloud storage from Pro (1 TB) upwards.",
    resetPeriod: "No free monthly credit refill listed on the official page",
    notes:
      "Exports from free tools and templates are the clean route; premium (Pro-badged) templates, effects and assets are the usual source of watermarks or export blocks, so swap them for free alternatives before exporting.",
    sourceLabel: "CapCut pricing",
    sourceUrl: "https://www.capcut.com/pricing",
    lastChecked: LIMITS_TRACKER_LAST_CHECKED,
  },
];
