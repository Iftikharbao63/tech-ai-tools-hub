---
title: "What Is an API? A Beginner's Guide"
slug: "what-is-an-api-beginners-guide"
image: "/images/what-is-an-api-beginners-guide.jpg"
imageAlt: "Original illustration of two apps exchanging data through an API connection"
description: "APIs explained for beginners: endpoints, requests, responses, keys, rate limits and REST, walked through with one weather-app example."
category: "Tech Guides"
date: "2026-12-18"
updated: "2026-12-30"
author: "Tech & AI Tools Hub Editorial Team"
readingTime: 10
excerpt: "An API is how one program asks another for data or an action. Follow a single weather request from tap to forecast, then learn keys, limits and REST."
tags: "API, REST, web basics, JSON, beginners guide"
featured: false
---

Open a weather app and it shows today's forecast for your town within seconds. The app did not measure the temperature, and it does not store forecasts for every town on your phone. It asked another computer — run by a weather data provider — and that computer sent back the numbers. That conversation between two programs is what an API makes possible.

API stands for Application Programming Interface: a published set of ways one program may ask another for something, plus rules for how the answer returns. People use buttons and menus; programs use APIs.

## The short definition, without the jargon

Think of a restaurant: you read a menu, tell the waiter what you would like, and a plate comes out, without entering the kitchen. An API is that menu and waiter for software. The provider decides what can be asked for and in what form; your app asks accordingly and receives a structured answer to display.

Two consequences follow. App and data can change independently — the provider can rebuild its systems and, while the API stays the same, the app keeps working. And access can be controlled: who may ask, how often, and for which data. Hence keys and rate limits.

## One weather request, step by step

You open the app and tap on Leeds. Behind the scenes:

1. **The app builds a request**: a web address (URL) naming what it wants, plus details such as place and units.
2. **It travels over HTTPS**, the secure protocol browsers use — but formatted for a program, not human eyes.
3. **The provider checks it.** Does the thing exist? Is this app allowed? Has it asked too often? A failed check returns an error, not a forecast.
4. **The provider sends the answer**, usually as JSON, plain text with labelled fields. New to JSON? See [what JSON is](/blog/what-is-json-beginners-guide), or paste a sample into our free [JSON Formatter](/tools/json-formatter).
5. **The app reads the fields it needs** and draws the screen, ignoring the rest.

A simplified response might look like this:

```json
{
  "place": "Leeds",
  "temperature_c": 8,
  "condition": "Light rain",
  "wind_kph": 22
}
```

No colours, fonts or layout: the API sends facts, the app decides presentation. Hence one data feed can power a phone app, a website widget and a smartwatch face.

## Endpoints, methods and status codes

Each thing an API offers lives at its own address, an **endpoint** — one for current conditions, another for hourly forecasts, another for alerts. Refining details are **parameters**: in `/v1/forecast?place=leeds&days=5`, the part after the question mark says which place and how many days; `v1` is a version number, so providers can improve an API without breaking older apps.

Requests carry a **method**: GET fetches, POST creates or submits, PUT or PATCH updates, DELETE removes. Weather is a GET — a read. Sending a payment is not, which is why payment APIs guard POST endpoints far more carefully.

Every response carries a **status code**. Codes starting with 2 mean success (200, "OK"); 4 means the request had a problem (404 not found, 401/403 permission, 429 too many requests); 5 means the provider's side failed. Behind many a vague "something went wrong" sits one of these numbers.

## API keys: proving who is asking

Many APIs require an **API key**: a long secret string issued to a developer or company and sent with each request, so usage can be counted, billed and cut off if abused — less a person's password, more a program's membership card.

Protect it accordingly: a leaked key lets strangers make requests charged to its owner, so providers allow revoking and replacing keys. Where user accounts are involved, stronger sign-in may supplement a key, but the principle holds — know who is calling before answering.

Not every API needs a key; some public data services allow anonymous requests with tighter limits. Nor is every API public: companies run internal APIs only their own apps can reach, and many large websites are assembled from several such responses.

## Rate limits: why "too many requests" exists

Servers and data cost money, so providers cap each caller: a **rate limit** of so many requests per minute, hour or day. Exceed it and the API replies 429 until the window resets; well-behaved apps slow down and retry later.

This shapes design. Refreshing a forecast every few seconds would burn the limit for nothing, so apps cache — reuse the last response for a while. "Updated 20 minutes ago" often reflects exactly that.


## Authentication: keys, sign-in tokens, or nothing

"Authentication" simply means proving who is calling. APIs use a few common patterns, and they are not interchangeable:

| Pattern | How it works | Typical use | Watch out for |
|---|---|---|---|
| No authentication | Anyone may call, within limits | Public data such as some weather or reference feeds | Tighter rate limits, and no way to lift them without an account |
| API key | A secret string sent with each request, identifying the developer or app | Metered and billed services, where usage must be counted | A leaked key can be abused at the owner's expense; revoke and replace it if exposed |
| User sign-in (often OAuth) | The user approves access, and the app receives a token acting on their behalf | Anything touching a person's own account, such as their files or messages | Tokens expire and can be withdrawn by the user; the app must handle both |

A key identifies the calling program; a sign-in token carries a person's permission. Never paste either into a site you do not trust, and be wary of any service asking for your account password instead of the provider's sign-in flow.

## Reading an API error: a worked example

Suppose your weather app suddenly shows no forecast. The status code in the response tells you where to look first:

| Code | What it generally means | Sensible first step |
|---|---|---|
| 401 | Not authenticated: credentials missing or invalid | Check the key or token is present, current and sent in the form the documentation specifies |
| 403 | Authenticated, but not allowed to do this | Check permissions, plan level and whether that endpoint is included in your access |
| 404 | The address or the thing requested does not exist | Re-read the endpoint URL and identifiers for typos; the resource may have been removed |
| 429 | Too many requests: the rate limit is exhausted | Slow down and retry later; if the response includes a `Retry-After` hint, honour it |
| 500 | A server-side error at the provider | Retrying immediately rarely helps; wait, then check the provider's status page if it has one |

Worked through: a 429 after adding a refresh button that polls every few seconds is the limit doing its job — cache the last response and refresh less often. A 401 after a key was rotated usually means the old key is still configured somewhere. The response body often adds a short error message worth reading first.

## Versioning, deprecation and pagination

Providers change APIs, so many put a version in the address, such as `/v1/`. A new version may rename fields while the old one keeps working for a while, until it is **deprecated** — announced for removal, then switched off. An integration can therefore break on a published date, which is why developers read changelogs.

**Pagination** is the other quiet concept. When a request could return thousands of results, the API usually returns one page at a time, with a page number, offset or cursor token for the next. An export of exactly 100 items is probably just the first page — follow the documented next-page mechanism.

Usage-based APIs make costs worth estimating first. AI services often charge by the token — see [what a token in AI is](/blog/what-is-a-token-in-ai-explained) and our [AI Cost Calculator](/tools/ai-cost-calculator) — and always check current pricing and limits in the provider's documentation.

## REST in plain language

Many APIs are **REST** or "RESTful". REST (Representational State Transfer) is a design style, not a product:

- **Resources have addresses.** A forecast, a profile, an order — each thing has its own URL.
- **Methods say what to do** — GET reads, POST creates, DELETE removes — rather than inventing a new verb for every action.
- **Each request stands alone.** The server need not remember your previous request; everything required travels with this one. This is called being *stateless*, and it makes APIs easier to scale.
- **Responses are usually JSON**, in a consistent shape callers can rely on.

URLs for things, with GET/POST acting on them, means REST — the weather example is a fair model. Other styles trade simplicity against flexibility:

| Style | How you ask | Strength | Trade-off |
| --- | --- | --- | --- |
| REST | Different URLs per resource, HTTP methods | Simple, predictable, widely understood | May return extra fields, or need several requests |
| GraphQL | One endpoint; you list the fields you want | Precise responses, fewer round trips | More complex to set up and cache |
| Webhooks | The provider calls *you* when something happens | No polling; near-instant updates | You must run a server to receive calls |

Webhooks reverse the direction: rather than your app asking "has anything changed?", the provider messages you when it does — how delivery and payment notifications often work.

## Who this is for — and who can skip it

Useful if you are learning to code, choosing tools that promise to "integrate", automating reports, or wondering why an app broke after a provider change. A service with an API can usually connect to other software — worth knowing when picking tools.

Skip the detail if you only use finished apps; using a weather app needs none of this. But when an integration asks for an API key, you will know what you are handing over.

## Common mistakes

- **Treating a key like a shareable link.** It is a credential tied to usage and possibly billing.
- **Assuming "free" means unlimited.** Free tiers almost always have rate limits; check current terms.
- **Confusing API with app.** A wrong forecast may be bad data, a faulty API, or a display bug.
- **Polling when you could wait.** Checking every few seconds for hourly changes wastes quota.
- **Ignoring status codes.** 429 means slow down; a 5xx code means a provider-side problem, where retrying later may help.

## The bottom line

An API is a controlled doorway between programs: published addresses, an agreed request format, a structured response — often JSON — and rules on who may ask and how often. Picture the weather request travelling out and labelled fields returning, and endpoint, key, rate limit and REST stop being jargon. Next layer down: [what cloud computing is](/blog/what-is-cloud-computing-beginners-guide).

## Frequently Asked Questions

### Is an API the same thing as a website?

No. A website returns pages for people; an API returns structured data for a program. Many services run both.

### Do I need to code to use an API?

Directly, usually yes — or use automation platforms whose connectors are built on the same APIs. Reading documentation needs no code.

### Why did an app break when a provider "changed its API"?

Apps expect specific addresses and response shapes. Remove an endpoint or rename a field and older apps error; versioning softens this, but abandoned apps still break.

### What is the difference between an API key and a password?

A password identifies a person signing in; an API key identifies a program or developer account for measuring usage. Both are secrets.

### Are APIs always about internet data?

No — it also covers interfaces inside a device, such as operating-system functions for camera or notifications. Web APIs are simply where beginners meet the idea first.


### What should I do if my API key is exposed?

Revoke or rotate it in the provider's dashboard straight away, then issue a replacement and update your app. Until you do, anyone holding the key can make requests counted — and possibly billed — against your account. Check recent usage for activity you do not recognise.

### Why does an API return only some of my results?

Usually pagination: the response is one page of a longer list. Look for a next-page link, cursor or page parameter in the documentation and keep requesting until the API says there are no more pages, rather than treating the first response as the full set.

## Sources & Further Reading

- [MDN Web Docs: Fetch API, a browser API example](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API)
- [AWS: GraphQL vs REST API](https://aws.amazon.com/compare/the-difference-between-graphql-and-rest)
- [Microsoft Learn: Azure REST API reference](https://docs.microsoft.com/en-us/rest/api/gettingstarted/)
- [Google Cloud Apigee: rate-limiting](https://docs.cloud.google.com/apigee/docs/api-platform/develop/rate-limiting)
- [Postman Docs: send a request](https://learning.postman.com/docs/use/send-requests/create-requests/request-basics)
- [Postman Docs: API response structure](https://learning.postman.com/docs/use/send-requests/response-data/responses)
