---
title: "AI Hallucinations: Why Chatbots Make Things Up"
slug: "ai-hallucinations-explained"
image: "/images/ai-hallucinations-explained.jpg"
imageAlt: "Original illustration of an AI chatbot giving a confident but incorrect answer"
description: "AI chatbots can state falsehoods with total confidence. Learn why hallucinations happen, how to spot them, and a simple workflow for checking any claim."
category: "Tech Guides"
date: "2026-12-23"
updated: "2026-12-23"
author: "Tech & AI Tools Hub Editorial Team"
readingTime: 8
excerpt: "A hallucination is not a lie or a glitch in the usual sense: it is fluent, plausible text that happens to be false. Understanding why it happens makes it far easier to catch before it causes harm."
tags: "AI hallucinations, chatbots, LLM, ChatGPT, Claude, Gemini, fact-checking, prompts"
featured: false
---

Ask a chatbot a question it does not really know the answer to, and it may not say so. Instead, it can reply in the same calm, polished tone it uses for correct answers — with a date, name or citation that is not real. That is an AI hallucination.

## What a Hallucination Is — and Is Not

Anthropic's documentation puts it plainly: even advanced language models "can sometimes generate text that is factually incorrect or inconsistent with the given context". The United States National Institute of Standards and Technology (NIST) calls the same problem "confabulation": "the production of confidently stated but erroneous or false content" by which users may be misled. Google similarly warns that Gemini "can hallucinate and present inaccurate information as factual".

Three distinctions help. It is **not lying**: lying implies knowing the truth and choosing to deceive, whereas a chatbot produces text that looks like an answer. It is **not a perception problem**: the model is generating language, not seeing things. And it is **not always obvious**: a hallucination can sit inside an otherwise accurate paragraph, so checking only what looks odd is not enough. The hallmark is confident invention.

## Why Fluent Falsehoods Happen

Chatbots are built on [large language models (LLMs)](/blog/what-is-an-llm-large-language-models-explained), which learn patterns in enormous amounts of text and predict likely continuations. That is excellent for grammar, style and common knowledge. It is not, by itself, a truth-checking mechanism: in a plain chatbot reply, no separate step necessarily compares each sentence with a verified database of facts before you see it.

Several pressures combine:

1. **Prediction favours plausibility.** If a rare fact appeared seldom in training, the model may fill the gap with something shaped like an answer. The authors of the 2025 paper *Why Language Models Hallucinate* compare this with a student guessing on a hard exam question rather than admitting uncertainty.
2. **Guessing has often been rewarded.** The same paper argues that many evaluations grade only whether an answer is right, so guessing can score better than saying "I don't know", encouraging confident answers over honest abstention.
3. **Training text contains errors.** Web pages and forums include mistakes, jokes, fiction and outdated claims, which are not automatically sorted into true and false.
4. **Context can mislead.** A false premise in your question, or material pushed out of the [context window](/blog/what-is-a-context-window-in-ai), can steer the reply. The model works with what is in front of it.
5. **Fluency hides uncertainty.** Grammatical, well-organised output feels authoritative even when the claim beneath it is weak. Tone is not evidence.

Web search can reduce the problem by grounding answers in sources, but not remove it: a model can misread a source or cite a page for something it does not say. Anthropic is explicit that its techniques reduce hallucinations without eliminating them entirely.

## Common Types, With Illustrative Examples

These examples are invented for illustration, not reports of real incidents.

- **Fake citations.** *Illustrative example:* "Smith, J. (2021), *Journal of Everyday Technology*, 14(2), 88–104" cited for a claim about screen time. The formatting looks scholarly; no such article exists.
- **Invented facts.** *Illustrative example:* asked when a small local club was founded, the chatbot gives a precise year and founder's name found nowhere else. Specificity does the persuading, not evidence.
- **Wrong reasoning.** *Illustrative example:* two prices are stated correctly, added up wrongly, and the "cheaper" recommendation is actually dearer.
- **False quotations.** Anthropic warns that Claude can display quotes that look authoritative but are not grounded in fact — for instance (illustratively), a neat one-liner attributed to a famous scientist with no book or speech behind it.
- **Invented capabilities.** Google notes Gemini can misrepresent how it works, including how it cites sources. Claims to have checked a live database or sent an email deserve the same scepticism as any unverified claim.

Treat names, dates, numbers, quotations and links as the highest-risk parts of any answer — easy to invent, usually easy to check.

## How Much Does It Matter? Risk by Use Case

| Use case | What a hallucination could cost | Sensible checking |
|---|---|---|
| Brainstorming ideas or story plots | Very little; invention is the point | Light |
| Drafting an email or summarising your notes | Wording you did not intend | Read against your notes |
| Homework, essays, workplace reports | Wrong facts presented as yours | Check every claim and citation |
| Health, legal, financial or safety decisions | Real-world harm or loss | Qualified professionals and primary sources, not a chatbot alone |
| News, prices, opening times | Acting on stale or invented detail | Official source, checked today |

Google's Gemini guidance makes the professional-advice point directly: do not rely on responses as medical, legal, financial or other professional advice. That generalises to every chatbot.

## A Practical Verification Workflow

You need not fact-check every sentence — only the claims that matter. Suppose, purely as an illustration, a chatbot tells you: "The town library's late fee is 50p per day, according to its 2024 policy document."

1. **Isolate the claim.** Fee, amount, source and year are four assertions; any could be wrong.
2. **Open the source yourself.** A supplied link is a lead, not proof. If it fails or says something different, stop there.
3. **Go to the primary source** — here, the library's own website or staff, not a summary of a summary.
4. **Check date and scope.** A policy for another year, branch or membership type may not apply to you.
5. **Decide and note uncertainty.** If you cannot confirm, say so rather than passing the claim on as settled.

The same routine works for a statistic, product specification or family-history date, and turns "the chatbot said so" into something defensible. For pictures rather than text, see our guide on [how to check if an image was made by AI](/blog/how-to-check-if-an-image-was-made-by-ai). If Gemini is the assistant you use day to day, our beginner guide to [using Google Gemini for everyday tasks](/blog/how-to-use-google-gemini-everyday-tasks-beginners-guide) covers where it helps most.

## Prompting Habits That Reduce the Risk

Our [beginner's guide to prompts](/blog/what-is-a-prompt-ai-beginners-guide-2026) covers the basics; these habits target hallucinations specifically:

- **Give permission to abstain.** Anthropic recommends explicitly allowing the model to say "I don't know". Try: "If you are unsure, say so instead of guessing."
- **Supply the source.** Paste the document and ask about that text only; for long documents, request exact quotations before the answer, as Anthropic suggests.
- **Ask for citations you can open** — then open them. An unfindable citation should lower your confidence.
- **Break big questions into steps**, so errors are easier to locate.
- **Challenge the answer.** Ask what evidence would change the conclusion, or repeat the question in a fresh chat; inconsistent answers are a warning sign.
- **Watch input length.** Very long pasted material can crowd out instructions; our free [AI token counter](/tools/ai-token-counter) estimates how much you are sending.

This makes errors less likely and easier to spot, not impossible.

## Who Should Be Extra Careful, and Common Mistakes

Take particular care if you are submitting work under your own name, publishing factual claims to a wide audience, making health, legal or financial decisions, or exploring a topic you know little about — where a plausible error is hardest to notice. If you cannot tell whether an answer is right, independent checking matters most.

Common mistakes include trusting confident tone; checking only surprising claims while familiar-sounding errors slip through; treating a citation as proof without opening it; asking the chatbot to verify itself, which is not independent evidence; and assuming search grounding settles the matter, when retrieved sources can still be misread. Anthropic advises reviewing the originals.

## The Bottom Line

Hallucinations happen because chatbots predict plausible text rather than checking facts, and because guessing has historically been rewarded over admitting uncertainty. That makes them a limitation to manage, not a reason to abandon the tools. Use chatbots freely for ideas and drafts, verify names, dates, numbers, quotations and citations before relying on them, and keep high-stakes decisions with primary sources and qualified professionals. How quickly those limits shift is part of [what to expect from AI in 2027](/blog/future-of-ai-2027-what-to-expect), which separates likely changes from hype.

## Frequently Asked Questions

### Can hallucinations be eliminated completely?

No current technique guarantees that. Anthropic says its methods significantly reduce hallucinations but do not eliminate them, and advises validating critical information.

### Does a newer model hallucinate less?

A newer model may reduce how often it happens, but providers still warn that it occurs. Verify according to the stakes rather than assuming a newer model is safe unchecked.

### Why did the chatbot invent a citation?

Citation-shaped text is a common pattern in training data, so the model can produce something that looks like a reference without retrieving a real one. Opening the source is the only reliable test.

### Is it safe to use a chatbot for research?

Yes, as a starting point for explanations and leads to sources — not as the final authority. Confirm factual claims in primary sources before citing or acting on them.

### What if two chatbots disagree?

Treat that as useful information: at least one answer is wrong. Check the disputed claim against a primary source instead of picking the more confident reply.

### Does step-by-step reasoning prevent errors?

It can expose flawed logic, but neat steps can still contain invented facts or wrong arithmetic. Review the steps; do not just admire them.

## Sources

- [OpenAI research paper: Why Language Models Hallucinate (4 September 2025)](https://cdn.openai.com/pdf/d04913be-3f6f-4d2b-b283-ff432ef4aaa5/why-language-models-hallucinate.pdf)
- [Anthropic Claude Platform documentation: Reduce hallucinations](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations)
- [Anthropic Claude Help Center: Claude is providing incorrect or misleading responses](https://support.claude.com/en/articles/8525154-claude-is-providing-incorrect-or-misleading-responses-what-s-going-on)
- [Google Gemini Apps Help: Learn about responses from Gemini Apps](https://support.google.com/gemini/answer/16279220?hl=en-GB)
- [NIST AI 600-1: Generative Artificial Intelligence Profile (July 2024)](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf)
