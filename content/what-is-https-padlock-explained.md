---
title: "What Is HTTPS and Why the Padlock Matters"
slug: "what-is-https-padlock-explained"
image: "/images/what-is-https-padlock-explained.jpg"
imageAlt: "Original illustration of a browser address bar with a padlock showing a secure HTTPS connection"
description: "HTTPS encrypts your connection to a website, but the padlock does not prove a site is honest. Learn what TLS does, and how to handle browser warnings."
category: "Tech Guides"
updated: "2026-12-18"
date: "2026-12-18"
author: "Tech & AI Tools Hub Editorial Team"
readingTime: 7
excerpt: "The padlock in your address bar means your connection is encrypted — not that the website can be trusted. Here is what HTTPS actually guarantees, and what it never can."
tags: "https, browser security, padlock, online safety, phishing"
featured: false
---

You are in a café, on its free Wi-Fi, about to check your bank balance. Before typing your password you glance at the address bar for the little padlock. Good instinct — but what is that padlock actually promising? It promises your connection to the website is private. It does not promise the website is honest, competent, or even the one you meant to visit. That distinction matters, because scammers rely on people treating the padlock as a seal of approval.

## What HTTPS Stands For

**HTTP** (HyperText Transfer Protocol) is the original language browsers and websites use to exchange pages. **HTTPS** is the same language spoken inside a protected connection — the S stands for Secure. Mozilla's MDN Web Docs describes HTTPS as an encrypted version of HTTP that uses a protocol called TLS to encrypt all communication between a client (your browser) and a server (the website's computer).

With plain HTTP, everything — pages, forms, passwords — travels as readable text anyone along the route can read or alter. With HTTPS, it is scrambled so only your browser and the website can read it.

## TLS in Plain Language: Three Jobs

The protection comes from **TLS** (Transport Layer Security), successor to the older SSL still mentioned in everyday language. Before any page data moves, browser and website perform a short introduction called a handshake, agreeing how to protect the connection. TLS then does three jobs:

- **Encryption.** Data is scrambled in transit, so eavesdroppers see gibberish rather than your password or card number.
- **Integrity.** Tampering on the way — changing a page, price, or download — is detected and the connection rejected, not silently accepted.
- **Authentication.** The website proves it is entitled to use the domain in your address bar, so you are not handing details to an impostor server.

Worked example: you type your bank's address. The server presents a certificate and proves it holds the matching private key; your browser checks it, both sides agree fresh keys, and only then is the login page requested. Everything after — password, balance — travels inside the protected channel. A Wi-Fi watcher sees data exchanged, not what you typed.

## Certificates: The Website's Identity Card

Authentication relies on a **certificate**: a small digital document tying a domain name to a cryptographic key. Certificates are issued by certificate authorities, which check the applicant controls the domain first. Your browser carries a built-in list of trusted authorities, and during the handshake it verifies the certificate came from one of them, matches the exact domain in the address bar, and has not expired.

Free certificates from the non-profit Let's Encrypt helped make HTTPS the default: any owner can prove domain control and get a trusted certificate without paying. That includes scam sites — a certificate proves control of a domain, nothing about the controller's character.

## What the Padlock Does and Does Not Guarantee

| It does mean | It does not mean |
|---|---|
| Your connection to that exact domain is encrypted | The site is run by the company it claims to be |
| Nobody on the network can read or quietly alter traffic | The site is honest or safe to buy from |
| The server proved it holds that domain's certificate | Your details are safe once the site receives them |
| You reached the domain shown in the address bar | That domain is the one you intended to visit |

The last row matters most. A phishing email can send you to a lookalike address — your bank's name with a letter swapped — holding a valid certificate for its own domain. Your browser shows a padlock while you type your password into a criminal's page: securely connected to the wrong people. Checking the address matters more than the padlock, as our guide to [spotting phishing emails](/blog/how-to-spot-a-phishing-email-warning-signs) explains. Treat the padlock as a floor, not a verdict.

Note: newer Chrome replaced the padlock with a settings-style icon, and Firefox shows a shield. Clicking either confirms whether the connection is secure. The symbol changed; the meaning did not. The same caution applies when a link arrives as a code rather than text: our guide to [using QR codes safely](/blog/what-is-a-qr-code-how-to-use-safely) explains how to check the destination first.

## When Your Browser Warns You: Step by Step

Occasionally your browser interrupts with "Your connection is not private" or a "Not secure" label. That means the checks failed — perhaps the certificate expired, was issued for a different domain, or the site offers only plain HTTP. Treat it as a stop sign:

1. **Stop and enter nothing.** No passwords, card details, or personal information on a warned page, however urgent it claims to be.
2. **Check the address letter by letter.** Warnings often mean a lookalike or mistyped domain.
3. **Reach the site your own way** — its official app, a saved bookmark, or the address you know typed yourself — not via the link that brought you here.
4. **If it is a site you trust, wait and retry later.** Legitimate sites do let certificates expire and usually fix them quickly. There is rarely a good reason to click through meanwhile.
5. **Never click through on banking, shopping, email, or work logins.** "Proceed anyway" exists for developers and unusual local setups, not everyday browsing.

You can also meet fewer unprotected pages: Chrome's "Always use secure connections" setting upgrades addresses to HTTPS where possible and warns before loading a site that cannot. It is a sensible switch, alongside the habits in our [guide to staying safe online](/blog/stay-safe-online-cybersecurity-tips-2026).

## Who Should Care, and Who Can Relax

Everyone who banks, shops, or logs into anything should do two things: never enter sensitive details on a page marked "Not secure", and always confirm the domain is the one intended. That takes seconds and defeats the commonest tricks.

Relax about the detail: your browser checks certificates and warns you when something is wrong. Your job is to heed warnings and read the address. HTTPS also protects data only on its journey, not on your device — [cookies and cached files](/blog/browser-cache-and-cookies-explained) are a separate matter.

## Common Mistakes

- **Treating the padlock as proof a shop is legitimate.** Scam shops can have HTTPS too. Check the domain and be wary of prices that seem too good.
- **Clicking through certificate warnings** because the page looks familiar. A design is trivial to copy; the warning is generated by your browser, not by the page.
- **Assuming HTTPS hides which sites you visit.** Your network can generally still see the domain and how much data moved, just not the contents.
- **Entering details on HTTP pages** because "it is only a small site". A reused password turns a small leak into a big one.
- **Confusing HTTPS with end-to-end encryption.** HTTPS protects the leg between you and the website; the website itself receives your data in readable form, exactly as intended.

## The Bottom Line

HTTPS gives you an encrypted, tamper-evident connection to the exact domain in your address bar, and the padlock confirms it. It cannot say whether that domain's owners deserve trust — scam sites have padlocks too. If it is missing or your browser warns you, stop; if present, still read the address before typing anything that matters.

Before the padlock even appears, your browser has to find the site — [what DNS is](/blog/what-is-dns-explained) explains that lookup step and the records behind it.

## Frequently Asked Questions

### Can a scam website have HTTPS and a padlock?

Yes, easily. Certificates are free and automated, and only prove the operator controls that domain name. A phishing page on a lookalike domain will show a padlock while stealing whatever you type — which is why checking the address itself is essential.

### What does "Not secure" in the address bar mean?

The page loaded over plain HTTP, or the secure connection has a problem, so information you send could be viewed or changed by others on the network. Reading a public article there is low risk; never enter passwords, payment details, or personal information.

### Is public Wi-Fi safe if sites use HTTPS?

HTTPS makes it far safer, since connection contents are encrypted even on an untrusted network. Remaining risks are fake Wi-Fi login pages, lookalike websites, and anything not using encryption — so still check addresses and heed warnings.

### What is the difference between SSL and HTTPS?

SSL is the older name for the technology securing the connection, replaced by TLS years ago, though "SSL certificate" has stuck in everyday language. HTTPS is the result: web traffic carried inside a TLS-protected connection.

### Why did Chrome remove the padlock icon?

Chrome replaced it with a settings-style icon because many people read the padlock as "this site is trustworthy", when it only meant "this connection is private". Clicking the new icon still shows "Connection is secure" and certificate details.

## Sources & Further Reading

- [MDN Web Docs: HTTPS glossary entry](https://developer.mozilla.org/en-US/docs/Glossary/HTTPS)
- [Google Chrome Help: Check if a site's connection is secure](https://support.google.com/chrome/answer/95617?hl=en-GB)
- [Mozilla Support: How do I tell if my connection to a website is secure?](https://support.mozilla.org/en-US/kb/how-do-i-tell-if-my-connection-is-secure)
- [NCSC: Phishing scams — how to spot and report them](https://www.ncsc.gov.uk/collection/phishing-scams)
- [Let's Encrypt: How It Works](https://letsencrypt.org/how-it-works/)
- [Let's Encrypt: Frequently Asked Questions](https://letsencrypt.org/docs/faq/)
