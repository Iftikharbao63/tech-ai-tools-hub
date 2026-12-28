---
title: "What Is a Token in AI? Words, Cost & Limits Explained"
slug: "what-is-a-token-in-ai-explained"
image: "/images/what-is-a-token-in-ai-explained.jpg"
imageAlt: "Original illustration of a sentence being broken into smaller token pieces for an AI model"
description: "Learn what a token in AI is, roughly how many tokens 1,000 words makes, why spaces and punctuation count, and how tokens affect context windows and API cost."
category: "AI Tools"
date: "2026-12-18"
updated: "2026-12-22"
author: "Tech & AI Tools Hub Editorial Team"
readingTime: 10
excerpt: "AI models do not read words; they read tokens — chunks of text smaller than words. Here is how counting works and why it affects price and memory."
tags: "AI tokens, context window, LLM basics, tokeniser, beginners guide"
featured: false
---

Type into an AI chatbot and, before the model "reads" your text, it is chopped into pieces called **tokens**. How much you can paste in, how long a conversation can run and what an API call costs are all measured in them. Yet tokens are not words, not characters, and not the same between models.

**In short:** a token is a chunk of text — often part of a word — that an AI model reads and writes one piece at a time. As an approximate rule of thumb for English, one token is roughly four characters, or about three-quarters of a word, so 1,000 words is roughly 1,300 tokens. That figure is only a planning estimate: the exact count depends on the model's tokeniser and on the text itself. To see the idea applied to your own words, paste any text into our free **[AI Token Counter](/tools/ai-token-counter)** and compare the estimate with the rules below.

## A token is a chunk of text, often part of a word

Large language models — see [what an LLM is](/blog/what-is-an-llm-large-language-models-explained) — process neither letters nor whole words, but tokens: units from a fixed vocabulary learned in training. A token may be a common word, part of a longer word, punctuation or one character. The preceding space is often included, so "cat" and " cat" can be different tokens.

The chopping software is a **tokeniser** (American: tokenizer); each model family has its own vocabulary. Frequent pieces get their own token, rare text is assembled from fragments. This subword approach is a compromise: whole-word vocabularies stumble on new names, single characters make sequences very long.

## Counting tokens in real sentences

Start with rules of thumb, because they are what you will use day to day. For English, OpenAI's help centre suggests one token is roughly four characters, or about three-quarters of a word — 100 tokens is roughly 75 words. Google's Gemini documentation is similar: about four characters per token, 100 tokens equalling roughly 60–80 English words. These are planning estimates, not exact counts; the true figure depends on the model, language and content.

The splits below are **illustrative only**. They show the kind of pieces a subword tokeniser produces, but each model's tokeniser differs in detail, so do not treat these counts as exact for any particular service.

| Text | Illustrative split | Approx. tokens |
| --- | --- | --- |
| "Hello world" | `Hello` · ` world` | 2 |
| "Tokenisation is surprisingly tricky." | `Token` · `isation` · ` is` · ` surprisingly` · ` tricky` · `.` | 6 |
| "unbelievably" | `un` · `believ` · `ably` | 3 |
| "2026-12-18" | `202` · `6` · `-` · `12` · `-` · `18` | 6 |
| "🎉🎉🎉" | each emoji may take one or more tokens | 3+ |

Notice: common words stay whole; long words split into meaningful fragments like "un-" and "-ably". Numbers often split into digits or small groups — one reason arithmetic is fiddly for models that may never see "2026" as one unit. Code, tables, other languages, emoji and long URLs use more tokens per word than the rule suggests, sometimes far more.

For a count of your own text, paste it into our free AI Token Counter. For an exact figure for a specific provider, use that provider's own tokeniser tool or counting endpoint — only their tokeniser knows their vocabulary.

### Worked examples: from a sentence to a document

The table below uses the approximate English rule of thumb above (about four characters, or roughly three-quarters of a word, per token) to show the scale. Every figure is **illustrative, not exact** — a real tokeniser will produce a somewhat different count, and code in particular varies a lot. The point is the comparison between rows, not the precise numbers.

| Example | Approx. tokens (illustrative) | What it means for context and cost |
| --- | --- | --- |
| A short sentence: "Please summarise this email in three bullet points." (8 words) | ~10 tokens | A negligible slice of any context window. On its own it costs almost nothing in token terms; the reply will usually use far more. |
| A paragraph of about 150 words, such as a short product description | ~200 tokens | Still small, but roughly 20 times the sentence above — and if you resend it with every message in a long chat, that input is counted again each time. |
| A code snippet of about 20 lines, with indentation, brackets and variable names | Often a few hundred tokens; typically more tokens per "word" than plain English | Symbols, spacing and uncommon names split into extra pieces, so code fills a context window faster than its word count suggests. Paste only the relevant function, not the whole file. |
| An article of about 1,000 words | ~1,300 tokens | Comfortable in most modern context windows, but ten such documents plus a long conversation and a detailed reply start to add up — that is when trimming begins to matter. |

Two lessons fall out of the comparison. First, ordinary questions are tiny; it is pasted documents, code and long histories that consume a window. Second, where usage is billed per token, cost follows these counts: the paragraph uses roughly 20 times as many input tokens as the sentence, so at any given per-token price it costs roughly 20 times as much to send. Try it yourself: paste a sentence, then a full article, into the AI Token Counter and watch how the estimate — and the share of a context window it would take — changes.

## Why not just use words or characters?

Word-level processing fails on names, typos and new slang outside its dictionary. Characters represent anything but make sequences huge and force the model to rediscover spelling. Subwords sit between: thousands to hundreds of thousands of pieces representing any text in manageable sequences. The trade-off is an invisible unit of measurement.

## Context windows: working memory, measured in tokens

A model's **[context window](/blog/what-is-a-context-window-in-ai)** is the maximum tokens it can consider at once: your instructions, the conversation so far, supplied documents, and the reply being generated, all counted together. Anthropic describes it as the model's working memory, distinct from its training data. Grow a chat beyond the window and something gives — older messages are summarised or dropped, or you are asked to start afresh.

Suppose a 200,000-token window — a size Anthropic lists for some Claude models on paid plans, roughly 500 pages or more. That is around 150,000 English words by rule of thumb, but your budget is smaller: the reply needs room, and instructions and attachments consume tokens first. Sizes vary by model and change often; check your provider's current documentation.

A separate limit is **maximum output**: many models cap a single reply's tokens independently of the window. An answer stopping mid-sentence usually means an output cap, not a model that ran out of ideas.

## Input, output and the less visible token types

Through an API, usage is typically billed per token, input (what you send) and output (what the model generates) counted separately and often priced differently. No prices here — they vary by model and change, so the provider's pricing page is the only reliable source. The arithmetic is stable: longer prompts and replies cost more, and resending a long conversation multiplies input tokens.

Two categories hide from view. **Cached input tokens** are repeated content reused rather than reprocessed, sometimes cheaper. **Reasoning tokens** are internal steps some models generate before answering; with some providers they count towards output usage even though you never see them. Visible words are not the whole bill.

On a chatbot subscription, tokens still matter behind the scenes: usage limits are commonly tied to how much text the model processes, even when presented as messages per hour.

## Writing prompts with tokens in mind

You need not count obsessively, but a few habits help with long material. Our guide to [what a prompt is](/blog/what-is-a-prompt-ai-beginners-guide-2026) covers structure; these points cover size:

1. **Paste the relevant section** of a long document, not the whole file, and say what you need from it.
2. **Start fresh for a new topic.** A long history is re-read with every reply.
3. **Ask for the length you want.** "Under 150 words" constrains output far better than hoping for brevity.
4. **Summarise, then continue.** Ask for a summary of decisions so far and start a new chat from it.
5. **Check size before sending** when it matters; a counter takes seconds and prevents truncated uploads.

Shorter is not always better — context genuinely improves answers. Spend tokens on information that helps, not repetition.

## Who should care, and who can ignore this

Tokens matter most if you pay for API usage, build on AI models, work with long documents in a chatbot, or keep hitting limits you do not understand. They matter moderately if you write long prompts regularly. If you ask occasional short questions, ignore them entirely; nothing here changes how you should type. If the wider vocabulary is still fuzzy, [machine learning versus AI versus deep learning](/blog/machine-learning-vs-ai-vs-deep-learning-explained) explains how the terms nest inside each other.

## Common mistakes

- **Assuming one word equals one token.** English is closer to three words per four tokens, and code, numbers or many other languages are far from that ratio.
- **Comparing counts across providers.** Each tokeniser chops differently, so a bigger window in tokens is not automatically more room in words.
- **Forgetting the reply needs space.** Filling the window with input leaves nothing for the answer.
- **Blaming the model for a cut-off reply** when an output cap or summarised history is the cause.
- **Treating rules of thumb as exact** when budgeting. Estimates are for planning; provider counters are for decisions.

## The bottom line

A token is the chunk of text — often part of a word — that a model actually reads and writes. Tokenisers differ, so counts differ; English averages roughly four characters or three-quarters of a word per token; and context windows, output caps and API bills are all denominated in this invisible unit. Know that, and "the model forgot our chat" or "this document is too long" become arithmetic you can plan around.

## Frequently Asked Questions

### How many words is 1,000 tokens?

For ordinary English, roughly 750 words, from the rule that 100 tokens is about 75 words. Code, numbers, tables and many other languages fit fewer words into the same 1,000 tokens, so measure if the exact figure matters.

### How many tokens is 1,000 words?

Approximately 1,300 tokens for ordinary English, using the rough rule of about four characters — or three-quarters of a word — per token. Treat that as a planning estimate only: different tokenisers, and text full of numbers, code, tables or non-English words, can land noticeably higher or lower. Paste the actual text into our AI Token Counter for a closer estimate.

### Do tokens include spaces and punctuation?

Often, yes — just not always as separate tokens. In many tokenisers the space before a word is part of that word's token, so "cat" and " cat" can be different tokens, while punctuation such as a full stop or comma may be its own token or attached to a neighbouring piece. That is why character counts and token counts never match exactly, and why heavily formatted text uses more tokens than plain prose of the same length.

### Why do models charge per token?

Because tokens are the unit the model actually processes: every token you send must be read, and every token of the reply must be generated, so the computing work grows with the number of tokens rather than the number of words or messages. Charging per token ties the price to that work, which is also why input and output tokens are often priced separately. Exact prices vary by provider and model, so check the provider's own pricing page rather than relying on any general figure.

### Does every model count tokens the same way?

No. Each model family uses its own tokeniser and vocabulary, so identical text produces different counts on different services, and even between generations from one provider. Count with the tool belonging to the model you will use.

### Do images and files use tokens too?

In multimodal models, yes: providers convert images, audio and documents into token equivalents for context and billing, by methods that depend on size and type. Check your model's documentation rather than assuming a file costs only its visible text.

### Why does a chatbot forget earlier parts of a long conversation?

Everything it considers must fit its context window, in tokens. As a chat grows, services summarise or drop older material to make room. A new chat opened with a short summary usually beats fighting the limit.

### Can I cut token use without hurting quality?

Often: trim pasted material to the relevant part, avoid repeating instructions, and request a specific answer length. Removing genuinely useful context, though, costs more in quality than it saves.

## Sources & Further Reading

- [OpenAI Help Centre: understanding and counting tokens](https://help.openai.com/en/articles/4936856-what-are-tokens-and-how-to-count-them)
- [OpenAI API: Tokenizer tool](https://developers.openai.com/api/docs/tokenizer)
- [Anthropic Claude Help Centre: context window sizes](https://support.claude.com/en/articles/8606394-how-large-is-the-context-window-on-paid-claude-plans)
- [Google Firebase AI Logic: count tokens for Gemini models](https://firebase.google.com/docs/ai-logic/count-tokens)
- [Hugging Face: summary of the tokenizers](https://huggingface.co/docs/transformers/v5.2.0/tokenizer_summary)
