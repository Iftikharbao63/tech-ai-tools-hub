---
title: "What Is an LLM? Large Language Models Explained"
slug: "what-is-an-llm-large-language-models-explained"
image: "/images/what-is-an-llm-large-language-models-explained.jpg"
imageAlt: "Original illustration explaining how a large language model works with text"
description: "What is an LLM? Tokens, training, context windows and hallucinations explained in plain English, with worked examples and practical tips for using AI well."
category: "AI Tools"
updated: "2026-12-23"
date: "2026-12-16"
author: "Tech & AI Tools Hub Editorial Team"
readingTime: 11
excerpt: "ChatGPT, Claude and Gemini are all built on large language models, or LLMs. This guide explains what an LLM is, how tokens and context windows work, why models invent facts, and how to use them well."
tags: "LLM, large language models, AI explained, tokens, context window, ChatGPT"
featured: false
---

You have almost certainly used a large language model, or LLM, even if you have never heard the term. ChatGPT, Claude and Gemini are all built on LLMs, and the same technology sits behind many writing assistants and search summaries. If you are new to the wider topic, our guide to [what artificial intelligence is](/blog/what-is-artificial-intelligence-beginners-guide) covers the basics. This article goes one level deeper: what an LLM is, how it produces text, where its limits come from, and how that helps you get better answers.

## What Is an LLM in Plain English?

An LLM is AI software trained on very large amounts of text so it can predict and generate language. "Large" refers to the model's size — the number of internal settings, called parameters, learned during training — and to the scale of data it learned from.

The core trick is simple to describe. Given some text, the model estimates what piece of text is most likely to come next, adds it, and repeats. Do that thousands of times and you get paragraphs, code, summaries or answers. The model does not look answers up in a database of facts, and it does not understand text as a person does. It has learned statistical patterns: which words follow which, how arguments are structured, how code is usually written.

That pattern-learning is why LLMs feel so capable: predicting text well across books, websites and documentation means absorbing a great deal of knowledge and reasoning style along the way. It is also why they can be confidently wrong, as we will see below.

## Tokens: How an LLM Reads and Writes

LLMs do not read whole words or single letters. They read **tokens**: small chunks of text that may be a whole short word, part of a longer word, a number or punctuation. OpenAI's help centre gives a rule of thumb for English: one token is roughly four characters, or about three-quarters of a word, so 100 tokens is roughly 75 words. Google gives a similar estimate for Gemini: about four characters per token, with 100 tokens equalling roughly 60–80 English words.

A worked example: paste a 750-word article into a chatbot and ask for a summary. At roughly 75 words per 100 tokens, the article is about 1,000 tokens. A 150-word reply is roughly another 200 tokens, so the exchange totals about 1,200 tokens plus hidden instructions the app adds.

Tokens matter because they set limits (the context window, below), they often determine developer pricing, and they explain odd behaviour such as struggling to count letters in a word — the model sees chunks, not letters. Our guide to [what a token in AI is](/blog/what-is-a-token-in-ai-explained) goes deeper, with worked examples from a single sentence to a full document. Estimate any text yourself with our free [AI Token Counter](/tools/ai-token-counter) before pasting it in.

## Training Versus Inference

**Training** is the long, expensive phase where the model learns. Shown enormous quantities of text, it repeatedly predicts the next token, and its internal settings are adjusted to make good predictions more likely. Further training, often involving human feedback, teaches it to follow instructions and refuse certain requests.

**Inference** is what happens when you use the finished model: your message goes in, a reply is generated token by token, and the model's learned settings do not change. Correcting a chatbot in conversation does not retrain the underlying model, although an app may store notes about you and feed them back later.

Training also has a cut-off. Built-in knowledge comes from data gathered up to a certain point, so a model may not know recent events unless the app gives it web search or other tools. Vague answers about current events usually trace back to this.

## The Context Window: Working Memory

The **[context window](/blog/what-is-a-context-window-in-ai)** is the maximum text a model can consider at once, in tokens. Anthropic describes it as all the text a language model can reference when generating a response, including the response itself: hidden instructions, your conversation so far, attached documents, and the reply being written.

Think of a desk: everything needed for this answer must fit on it. Worked example with round numbers — a model with a 100,000-token window, and you paste in a 60,000-token report (roughly 45,000 words). About 40,000 tokens remain for conversation and replies. As you keep chatting, the pile grows until the app must summarise, drop older parts or refuse, which is why long chats seem to "forget" early details.

Window sizes vary between models and change often, so check the provider's current documentation rather than an old number. Bigger is useful for long documents but no guarantee of perfect recall; pointing the model to the relevant section beats pasting everything and hoping.

## Why LLMs Hallucinate

A **hallucination** is plausible-sounding but false output: an invented quote, a made-up reference, a wrong date stated confidently. Anthropic's help centre is frank that Claude can occasionally produce incorrect or misleading responses, including authoritative-looking quotes not grounded in fact, and should not be relied on as a single source of truth.

This follows from the design. The model is optimised to produce likely-sounding text, not to check each claim against reality. Where training data was thin, contradictory or outdated, the most likely continuation may simply be wrong. Fluency is not evidence of truth. This failure mode is explained in depth in [why chatbots make things up](/blog/ai-hallucinations-explained).

Practical defences:

- Ask for sources, then open them and check they say what the model claims.
- Verify names, numbers, dates and quotes against an official or primary source.
- Give the model the document to summarise rather than asking it to recall facts.
- Say that "I don't know" is acceptable; Anthropic's guidance notes allowing uncertainty reduces false information.
- For medical, legal, financial or safety questions, consult a qualified professional.

## LLM, Chatbot and AI Agent

| Term | What it is | What it does |
| --- | --- | --- |
| LLM | The underlying text-generating model | Turns your prompt into a written reply |
| Chatbot | An app built around an LLM | Conversation, chat history, possibly web search |
| AI agent | An LLM plus tools for multi-step tasks | Searches, reads files, writes and checks work |

So ChatGPT, Claude and Gemini are chatbot products powered by LLMs, sometimes with tools attached. Our comparison of [ChatGPT, Claude and Gemini](/blog/chatgpt-vs-claude-vs-gemini-2026) covers how those products differ in practice.

## How to Use an LLM Well

Our guide to [what a prompt is](/blog/what-is-a-prompt-ai-beginners-guide-2026) covers asking well. Beyond that:

1. **Give context** — audience, format and constraints. "A 150-word summary for a non-technical manager" beats "summarise this".
2. **Provide source material** instead of expecting the model to remember it.
3. **Break big tasks into steps** — outline first, then expand section by section. Errors are easier to spot and each request stays manageable.
4. **Ask it to show its working** for calculations or decisions, so mistakes become visible.
5. **Iterate** — treat the first reply as a draft and ask for a shorter, clearer version.

## Three Ways an App Can Add Knowledge

People often assume a chatbot either “knows” something from training or it does not. In practice there are three distinct routes, and mixing them up causes most disappointment:

| Route | How it works | Strength | Weakness |
| --- | --- | --- | --- |
| Training | Knowledge is baked into the model's learned settings | Fast, fluent general answers | Goes stale; no source to inspect |
| Retrieval | The app searches documents or the web and pastes relevant extracts into the context window | Current, checkable, can use your files | Only as good as the extracts it found |
| Tools | The model calls a calculator, code runner or database | Exact results for suitable tasks | Only helps where a tool exists |

For example, “What did our refund policy say last March?” needs retrieval from your document, while “What is 17.5% of 4,280?” needs a calculator tool — or check it with our [percentage calculator](/tools/percentage-calculator). Ask “Quote the passage you used” to expose which route produced an answer.

## A Worked Example: Repairing a Vague Prompt

Weak prompt: “Write about saving money.” The model must guess the audience, length and purpose, so it produces generic text. Repaired prompt: “Write 180 words for a first-time saver in the UK. Give three steps, one worked example with round numbers, no product recommendations, and end with one question for the reader.” Nothing about the model changed; you supplied the constraints it was previously inventing. Count the result with our [word counter](/tools/word-counter) if the length matters, and estimate reading time with the [reading-time calculator](/tools/reading-time) before sharing it. The same repair works for summaries, emails and study notes: audience, length, format, evidence, and what to leave out. See [how to use ChatGPT for job hunting](/blog/how-to-use-chatgpt-for-job-hunting-2026) for that pattern applied to applications, and [turn voice notes into clean text with AI](/blog/turn-voice-notes-into-clean-text-with-ai) for a capture-then-clean workflow.

## Why the Same Prompt Gives Different Answers

LLMs usually sample from likely continuations, so two runs can differ. That helps brainstorming and hurts repeatability: use a fixed template and structured output where consistency matters, and treat changing factual answers as a warning to verify.

## Common Mistakes

- **Treating it as a search engine.** Without web access, it answers from training patterns, which may be outdated.
- **Assuming confidence means correctness.** Tone is generated too.
- **Pasting sensitive information.** Avoid passwords, financial details or others' private data, and check privacy settings.
- **One giant prompt for everything.** Unfocused requests produce unfocused answers.
- **Skipping the check.** Some time saved is for verification; budget for it.

## Who This Is For — and Who Should Skip It

This is worthwhile for anyone using AI chatbots for work or study, because tokens, context windows and hallucinations explain most confusing behaviour. Occasional users happy with simple tasks can skip the detail and remember two rules: give clear instructions, and check anything important.

## The Bottom Line

An LLM is a text-prediction engine trained at very large scale, wrapped in products like chatbots and agents. It reads and writes in tokens, holds limited text in its context window, and can hallucinate because sounding right and being right differ. Use it as a fast drafting and thinking partner, with a human check on facts that matter.

Two natural next reads: [what an AI agent is](/blog/what-is-an-ai-agent-beginners-guide) and [machine learning vs AI vs deep learning](/blog/machine-learning-vs-ai-vs-deep-learning-explained), which untangles the terms people mix up most.

## Frequently Asked Questions

### Is an LLM the same as AI?

No. AI is the broad field; an LLM is one type, specialised in language. Image generators and speech recognition are other kinds of AI, though products increasingly combine several.

### Do LLMs understand what they say?

Not in the human sense. They predict likely continuations from learned patterns. Results are often accurate and useful, but fluency never guarantees a claim was checked against reality.

### Why does a chatbot forget earlier parts of a long chat?

Everything must fit in the context window. When it fills, the app may summarise or drop older messages. Starting a fresh chat with a short summary often works better.

### How many words is 1,000 tokens?

Roughly 750 English words, using OpenAI's rule of thumb. Exact counts vary by model and text, especially with code, numbers or other languages.

### Can an LLM browse the internet?

The model itself cannot. Some products give it a web-search tool, feeding results into the context window. Without that, answers come from training data and what you provide.

## Sources & Further Reading

- [OpenAI Help Centre: what are tokens and how to count them](https://help.openai.com/en/articles/4936856-what-are-tokens-and-how-to-count-them)
- [Anthropic documentation: how Claude's context window works](https://platform.claude.com/docs/en/build-with-claude/context-windows)
- [Anthropic Help Centre: why Claude can give incorrect responses](https://support.claude.com/en/articles/8525154-claude-is-providing-incorrect-or-misleading-responses-what-s-going-on)
- [Anthropic documentation: techniques to reduce hallucinations](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations)
- [Google AI documentation: counting tokens in Gemini models](https://aistudio.google.com/docs/tokens)

### What is the difference between training data and the context window?

Training data shaped the model's settings before you ever used it, and it has a cut-off. The context window is the text in front of the model right now — your prompt, attachments, retrieved extracts and the reply so far. New information belongs in the context window, not in a hope that the model was trained on it.

### Why do LLMs struggle to count letters or do exact arithmetic?

Because they process tokens, not individual letters, and they predict likely text rather than executing a calculation. Spelling tasks and exact sums are therefore unreliable unless the product uses a tool. Ask for the working, then check it independently.
