---
title: "What Is a Context Window in AI? Explained Simply"
slug: "what-is-a-context-window-in-ai"
image: "/images/what-is-a-context-window-in-ai.jpg"
imageAlt: "Original illustration of an AI chat window holding a limited amount of conversation text"
description: "A context window is an AI model's working memory, measured in tokens. Learn what fills it, what happens when it runs out, and how to handle long chats."
category: "Tech Guides"
date: "2026-12-22"
updated: "2026-12-22"
author: "Tech & AI Tools Hub Editorial Team"
readingTime: 8
excerpt: "When a chatbot forgets the start of a long conversation, the usual culprit is its context window: a fixed budget of tokens that everything — instructions, history, documents and the reply itself — must share."
tags: "context window, AI, tokens, LLM, ChatGPT, Claude, Gemini, prompts"
featured: false
---

If a long chat with an AI assistant has ever seemed to forget something you said near the beginning, you have met the context window. It is the maximum amount of text — measured in tokens, not words — that a [large language model (LLM)](/blog/what-is-an-llm-large-language-models-explained) can take into account in a single request, including the reply it is about to write. Anthropic's documentation calls it the model's "working memory": what it can hold in mind right now, not everything it was trained on and not a permanent memory of you.

## A Desk, Not a Library

Imagine a desk of fixed size. Everything needed for the task must be on it: instructions, documents, notes from earlier in the conversation, and blank space for the answer. Anything in a filing cabinet across the room might as well not exist until someone puts it on the desk. A bigger desk holds more, but it is still finite — and a cluttered desk makes the important page harder to find.

More context is not automatically better, though: Anthropic notes accuracy and recall can degrade as token count grows ("context rot"). Put the right material on the desk, not the most material.

## Tokens: The Unit the Desk Is Measured In

Context windows are measured in tokens because that is how models read and write. A token is a chunk of text: sometimes a whole word, sometimes part of one, sometimes punctuation. Our explainer on [what a token is in AI](/blog/what-is-a-token-in-ai-explained) covers the detail; for sizing a window, you mainly need a rough conversion.

OpenAI's help pages give a rule of thumb for English: one token is approximately three-quarters of a word, so 100 tokens are approximately 75 words. Google gives a similar estimate for Gemini models: about 60–80 English words per 100 tokens. Treat both as approximations. The same text can tokenise differently depending on the model, encoding and language, and code, numbers and non-English text often use more tokens per word. Our free [AI token counter](/tools/ai-token-counter) gives a quick estimate before you paste something large — then leave headroom.

Using that approximate rule, illustrative window sizes look like this — examples for intuition, not claims about any particular product, whose limits vary by model and plan:

| Illustrative window | Approximate English words it can hold* |
|---|---|
| 8,000 tokens | ~6,000 words |
| 32,000 tokens | ~24,000 words |
| 128,000 tokens | ~96,000 words |
| 1,000,000 tokens | ~750,000 words |

\*Rough estimate only. For scale, Anthropic's documentation, checked on 22 December 2026, says most Claude models have a 1M-token context window; the size available in a given app or plan can differ, so check the provider's current documentation for your model.

## What Fills the Window

Beginners often assume the window only contains their latest message. In reality, everything in the request counts:

- **System instructions** — standing guidance set by the provider or developer. You usually cannot see these, but they take space.
- **The conversation so far** — earlier messages and replies, which is why long chats fill up even when each message is short.
- **Anything you paste or attach** — documents, code, images and file contents become tokens too.
- **Tool results** — web search output, retrieved files and similar material usually join the context.
- **The reply being written** — output counts, and on reasoning models internal reasoning tokens can count too, though you never see them.

OpenAI's documentation puts it directly: the window is the maximum tokens usable in one request, including input, output and reasoning. Fill it with input and no room remains for the answer.

### A worked example

Suppose, purely as an illustration, a model has a 32,000-token window and you paste a report of about 12,000 English words. At roughly 0.75 words per token, that is approximately 16,000 tokens — half the desk gone. Add 6,000 tokens of conversation history and 1,000 of system instructions, and about 23,000 tokens are used, leaving roughly 9,000 for the reply and any reasoning: plenty for a summary, not enough to rewrite the report at full length. The numbers are invented for the example; the habit — estimate, add everything up, reserve output space — is the point.

## What Happens When the Window Fills

Products differ here, so be wary of anyone describing one universal behaviour. Broadly, three things can happen:

1. **The oldest material drops out.** Some chat interfaces manage the window on a rolling "first in, first out" basis, so early messages quietly stop being visible and the assistant may forget them without warning.
2. **Earlier material is summarised.** Some products compact older parts of the conversation so the chat can continue. A summary keeps the gist but can lose exact figures, names and wording.
3. **The request fails or the reply is cut short.** In developer APIs, input exceeding the window can return an error — Anthropic's documentation describes exactly that — and output running past the limit may be truncated.

Which you experience depends on the product, model and sometimes plan. The safe assumption: nothing outside the window is being considered, however confident the reply sounds.

## Practical Tips for Long Documents and Chats

- **Start a fresh chat for a new topic.** An old, unrelated conversation wastes space and can confuse the model. A clean desk beats a cluttered one.
- **Paste only what is relevant.** Send the section you need, not the whole file. For genuinely long material, our guide to [summarising long documents with AI](/blog/how-to-summarize-long-documents-with-ai-2026) covers chunking and staged summaries.
- **Make the task unmistakable.** With large pasted material, state what you want clearly and consider repeating the question after the document. That is a prompting skill; see our [beginner's guide to prompts](/blog/what-is-a-prompt-ai-beginners-guide-2026).
- **Summarise on your own terms.** Ask for a summary of decisions and figures, save it, and paste it into a new chat when needed, so you control what survives.
- **Restate key facts.** If an important constraint was set many messages ago, repeat it rather than assuming it is still in view.
- **Estimate before you paste.** A rough estimate plus headroom prevents most surprises. Our [reading-time calculator](/tools/reading-time) sense-checks length in minutes too.

For shorter, everyday jobs rather than long documents, see [how to use Google Gemini for everyday tasks](/blog/how-to-use-google-gemini-everyday-tasks-beginners-guide).
## Common Mistakes

- **Assuming the model remembers everything.** A transcript on your screen is not proof that all of it is still inside the window.
- **Confusing the window with training knowledge.** It is working memory for this request; it says nothing about what the model learned in training or whether that is up to date.
- **Treating conversions as exact.** "About 75 words per 100 tokens" is an English rule of thumb; other languages, code and dense tables can differ considerably.
- **Filling the window and expecting a long answer.** Input, reasoning and output often share one budget, so leave room for the reply.
- **Chasing the biggest number.** Irrelevant material still costs attention. Curating what goes in usually beats maximising how much goes in.

## The Bottom Line

A context window is a fixed token budget for one request: instructions, history, pasted material, tool results and the reply all share it. Convert words to tokens only approximately — roughly 0.75 English words per token — and remember that whatever falls outside the window is invisible to the model. Work with the limit: fresh chats for new topics, relevant excerpts instead of whole files, summaries you control, and key facts restated when they matter. The mysterious "forgetfulness" of AI assistants then becomes predictable, and largely avoidable.

## Frequently Asked Questions

### Is the context window the same as the model's memory?

Not exactly. It is working memory for a single request or conversation, separate from training data and from any saved-memory feature, which generally works by putting selected information back into the context.

### How many words fit in a 128,000-token context window?

Approximately 96,000 English words at roughly 0.75 words per token — but instructions, history and the reply also take space, so the document you can paste will be smaller. Treat it as an estimate.

### Why does a chatbot forget the start of a long conversation?

Because the conversation eventually exceeds the window. Depending on the product, oldest messages may drop out or earlier turns may be summarised. The model can only use what remains inside.

### Does a bigger context window always give better answers?

No. It allows longer documents and conversations, but accuracy and recall can degrade as irrelevant material fills the window. Relevant, well-organised context matters more than size.

### Do images and files count towards the context window?

Yes. Documents, images and file contents become tokens in the same budget, as do tool results. Exact media token costs vary by provider and model.

### How can I tell how much of the window I am using?

Many chat apps show no live counter, so estimate your tokens, add the conversation so far, and leave headroom. Developer APIs typically report exact token usage with each response.

## Sources

- [OpenAI API documentation: conversation state and managing the context window](https://developers.openai.com/api/docs/guides/conversation-state)
- [OpenAI Help Center: understanding and counting tokens](https://help.openai.com/en/articles/4936856-understanding-and-counting-tokens)
- [Anthropic Claude Platform documentation: context windows](https://platform.claude.com/docs/en/build-with-claude/context-windows)
- [Anthropic: effective context engineering for AI agents](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents)
- [Google Firebase AI Logic documentation: count tokens for Gemini models](https://firebase.google.com/docs/ai-logic/count-tokens)
