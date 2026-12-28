---
title: "What Is JSON? A Beginner's Guide"
slug: "what-is-json-beginners-guide"
image: "/images/what-is-json-beginners-guide.jpg"
imageAlt: "Original illustration of structured JSON data with keys and values shown on a computer screen"
description: "JSON explained for beginners: objects, arrays, data types, valid and invalid examples, common errors, and how JSON compares with XML and CSV."
category: "Tech Guides"
date: "2026-12-16"
updated: "2026-12-16"
author: "Tech & AI Tools Hub Editorial Team"
readingTime: 7
excerpt: "JSON is the plain-text format apps use to exchange structured data. Learn to read objects, arrays and values, spot common errors, and check a file safely."
tags: "JSON, data formats, APIs, beginners guide, web basics"
featured: false
---

You may never have written JSON, yet you probably rely on it daily. When a weather app loads a forecast, a shop page shows stock levels, or a settings file remembers your preferences, the information often travels or is stored as JSON. The good news is that it is designed to be readable. Once you understand a handful of symbols, a block that looks like code starts to read like a labelled list.

## What JSON actually is

JSON stands for JavaScript Object Notation. Despite the name, it is not tied to one programming language. It is a lightweight, text-based way of representing structured data so different systems can exchange it reliably. A phone app, a website server and a desktop program can all produce or read the same JSON text, even if they were built with different tools.

Think of it as a standardised packing list: it labels items and groups them, while a program decides what to display or calculate.

A prompt is an instruction to a model, whereas JSON is structured information a program can check field by field. See [what a prompt is](/blog/what-is-a-prompt-ai-beginners-guide-2026) and [what artificial intelligence is](/blog/what-is-artificial-intelligence-beginners-guide) for that wider picture.

## A first example you can read

Here is a small, valid example describing a book:

```json
{
  "title": "The Left Hand of Darkness",
  "author": "Ursula K. Le Guin",
  "pages": 304,
  "available": true,
  "genres": ["science fiction", "classic"],
  "publisher": null
}
```

Read it from the outside in. The curly braces `{ }` mark an **object**: a collection of named values. Each line has a name in double quotes, a colon, then a value. So `"pages": 304` means the field called `pages` has the number 304. Commas separate fields, but there is no comma after the final one.

The square brackets `[ ]` mark an **array**: an ordered list. In `"genres"`, science fiction comes first and classic second. Order matters in an array because it is a sequence. The fields in an object are identified by name, so their order is not meant to change the meaning.

Larger files simply nest objects inside arrays and arrays inside objects.

## The six kinds of value

JSON is deliberately small. Every value is one of these kinds:

| Type | Example | Meaning |
|---|---|---|
| String | `"Ada"` | Text, always in double quotes |
| Number | `42` or `3.5` | A numeric value, without quotes |
| Boolean | `true` or `false` | A yes-or-no style value |
| Null | `null` | Deliberately empty or not set |
| Object | `{"name": "Ada"}` | Named fields grouped together |
| Array | `["red", "blue"]` | An ordered list of values |

Two distinctions cause frequent confusion. First, `"42"` is text, while `42` is a number. A program can add numbers, but text that merely looks numeric may need converting first. Secondly, `null`, an empty string `""`, and a missing field are not the same. Null usually means “known to be empty”, an empty string means text of length zero, and a missing field means the information was not supplied. Good data design keeps those meanings clear.

JSON has no separate date type, so dates are normally strings such as `"2026-12-16"`. It also has no functions or comments. Those limits are intentional: JSON carries data, not behaviour.

## Nesting: following the labels

Real information is rarely flat. A customer record might contain an address object and a list of orders:

```json
{
  "name": "Priya Shah",
  "contact": { "email": "priya@example.com", "newsletter": false },
  "recentOrders": [
    { "id": "A104", "total": 29.99 },
    { "id": "A117", "total": 12.5 }
  ]
}
```

To find the email address, follow the labels: open `contact`, then read `email`. To find the second order total, open `recentOrders`, take the second item, then read `total`. Indentation helps human eyes, although the program mainly cares about braces, brackets, quotes, colons and commas.

When a file arrives as one long line, it can be valid but hard to inspect. Paste it into our free [JSON Formatter](/tools/json-formatter) to indent it and make nested sections easier to follow. Formatting changes spacing for readability; it should not change the values.

## Valid and invalid: small marks matter

JSON parsers are strict. One misplaced character can make the whole file unreadable, even if a person can guess the intention. This is valid:

```json
{ "name": "Sam", "age": 31, "member": true }
```

Each version below is invalid. Single quotes are not accepted; JSON requires double quotes:

```json
{ 'name': 'Sam' }
```

A trailing comma after the last field is also invalid, because a comma tells the parser another field follows:

```json
{ "name": "Sam", "age": 31, }
```

Unquoted names and capitalised values fail too. JSON recognises only lowercase `true`, `false` and `null`:

```json
{ name: "Sam", "member": True }
```

Other faults include missing commas, unclosed brackets, comments, and curly quotes pasted from a word processor. If an error gives a line and column, check just before that point too.

## JSON compared with XML and CSV

| Feature | JSON | XML | CSV |
|---|---|---|---|
| Basic shape | Objects and arrays | Nested tagged elements | Rows and columns |
| Readability | Usually compact and clear | More verbose, with opening and closing tags | Very clear for simple tables |
| Nested data | Natural | Natural | Awkward |
| Data types | Strings, numbers, booleans, null, objects, arrays | Mainly text unless a schema adds types | Mainly text; types inferred by the reader |
| Typical uses | Web APIs, app data, configuration | Documents, feeds, older business systems | Spreadsheets and simple exports |

CSV suits flat columns such as names and scores, but struggles with nested lists. XML handles complex documents, though repeated tags make files longer. JSON suits many web services because objects and arrays map closely to common data structures. No format makes information true or safe by itself.

## Where you will meet JSON, and how to handle it safely

You might see JSON in app exports, API responses, configuration files, or automation and AI tools that import settings. Files usually end in `.json`.

Treat unfamiliar JSON as data to inspect, not something to run. Exports can contain email addresses, identifiers or access tokens, so remove private values before sharing. Check the source before importing a settings file, keep a backup, and change one value at a time.

## Who this is for, and who can skip it

This is for anyone who exports data, follows technical instructions, or uses automation tools. If you only use finished apps, you can skip the detail — but recognising braces and quoted labels still helps you copy a block exactly rather than retyping it.

## Common mistakes to avoid

**Editing without a backup.** A small change to a configuration file can stop an app loading its settings. Save a copy first.

**Assuming pretty means valid.** Indentation can look tidy while a trailing comma still breaks the file. Use a formatter or validator to check the syntax.

**Confusing text and numbers.** `"304"` and `304` are different values. If a form expects a number, quotes may cause a rejection.

**Deleting fields you do not recognise.** Another part of the system may need them. Experiment on a copy.

**Sharing the whole file to explain one line.** Share the smallest redacted example that shows the issue.

## The bottom line

JSON is strict but friendly: objects label values, arrays keep lists in order, and only six kinds of value are allowed. Read from the outside in, follow the labels, and respect double quotes and commas. When a file looks like a wall of text, format it first, validate it second, and only then edit a backed-up copy.

JSON usually travels through APIs — our [beginner's guide to what an API is](/blog/what-is-an-api-beginners-guide) shows how the two fit together.

## Frequently Asked Questions

### Is JSON a programming language?

No. JSON is a data format, not a language for giving instructions. Programs in many languages can read and produce it, but the JSON itself does not run or make decisions.

### Why does my JSON fail because of one comma?

Commas tell the parser another field or item follows. A trailing or missing comma breaks that pattern, so the parser stops rather than guessing what you meant.

### Can JSON contain comments?

Standard JSON does not allow comments. Keep explanations in separate documentation, or use a named field only where the receiving system expects one.

### What is the difference between an object and an array?

An object stores values under names, such as `"city": "Leeds"`, inside curly braces. An array stores values in sequence, such as `["Leeds", "York"]`, inside square brackets.

### Is it safe to open a JSON file someone sent me?

Reading it as plain text is the cautious approach, but importing it can change settings or data. Check who sent it, inspect it for sensitive information, and keep a backup before applying it.

### Do spaces and line breaks change the meaning?

Spacing between symbols is for readability and does not change values. Spaces inside a quoted string do matter, because they are part of the text.

## Sources & Further Reading

- [Introducing JSON — json.org](https://www.json.org/json-en.html)
- [RFC 8259: The JSON Data Interchange Format — IETF](https://www.rfc-editor.org/rfc/inline-errata/rfc8259.html)
- [ECMA-404: The JSON Data Interchange Syntax — Ecma International](https://tc39.es/ecma404/)
- [JSON.parse() reference — MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/parse)
