---
title: "What Is DNS? The Internet's Phone Book Explained"
slug: "what-is-dns-explained"
image: "/images/what-is-dns-explained.jpg"
imageAlt: "Original illustration of a domain name being looked up and matched to a server address"
description: "DNS explained: how a domain name becomes an IP address, the lookup steps, A, AAAA, CNAME, MX and TXT records, caching, and privacy limits."
category: "Tech Guides"
date: "2026-12-19"
updated: "2026-12-19"
author: "Tech & AI Tools Hub Editorial Team"
readingTime: 7
excerpt: "Every website visit starts with a lookup you never see. Follow one DNS query from browser cache to authoritative server, and learn what the common record types do."
tags: "DNS, domain names, IP addresses, internet basics, beginners guide"
featured: false
---

Type a website name into your browser and a page appears, usually so quickly that the first step is invisible. Before your browser can ask for that page, it must find the computer that holds it. Computers use IP addresses, strings of numbers, while people remember names. DNS, the Domain Name System, bridges that gap.

## DNS in one sentence

DNS is a distributed directory that answers questions about domain names. The most familiar is "what IP address belongs to this name?", hence the phone-book comparison: look up a name, get a number. But DNS is spread across many servers, each responsible for part of the naming tree, and it stores more than addresses: directions for email, aliases, and text other services use to verify control of a domain.

That design matters. No single machine holds every answer, and when a website moves server, its owner changes the DNS answer while the name stays the same. Separating name from address is the whole point.

## Following one lookup, step by step

Suppose you visit a site you have never opened before, so nothing is remembered yet. The lookup that follows has a clear chain of responsibility.

**Step 1: your device checks its cache.** Browsers and operating systems remember recent answers. If a valid one is stored, the lookup stops here — one reason repeat visits feel instant, and why a changed address can take a while to reach you.

**Step 2: the resolver takes the question.** Otherwise your device asks a recursive resolver, often provided by your internet provider. The resolver does the legwork and returns the answer; your device does not chase the chain itself.

**Step 3: the root points onwards.** The resolver starts with a root nameserver, which does not know the site's address but knows which servers handle the name's ending, such as `.com` or `.org`, and refers the resolver there.

**Step 4: the top-level domain server narrows it.** That TLD server also lacks the final address, but knows which authoritative nameservers are responsible for the specific domain.

**Step 5: the authoritative server answers.** It holds the domain's actual records and returns the requested one, such as the IP address. Your browser can then connect and request the page; that connection is where encryption begins, as our explainer on [what HTTPS and the padlock mean](/blog/what-is-https-padlock-explained) covers.

Each step gives a referral, not a guess, and caching along the way lets resolvers skip steps for popular names. A slow resolver can make browsing feel sluggish even on a fast connection, worth remembering alongside our guide to [improving home Wi-Fi speed](/blog/how-to-improve-home-wifi-speed-2026).

## The records you are most likely to meet

A domain's answers are stored as records, each with a type. Five types explain most of what beginners encounter.

| Record | What it holds | Typical use |
|---|---|---|
| A | An IPv4 address | Pointing a name at a web server |
| AAAA | An IPv6 address | The same job for the newer address format |
| CNAME | Another domain name | Making one name an alias of another |
| MX | A mail server name, with a priority number | Telling senders where email for the domain goes |
| TXT | Text | Verification codes and email policy information |

An **A record** maps a name to an IPv4 address; an **AAAA record** does the same for IPv6, the longer format. A name can have both.

A **CNAME record** says "this name is another name for that one", so the lookup continues with the target — useful when a provider manages the destination and may change its addresses. A name with a CNAME generally cannot also hold other record types, which surprises people setting up email.

**MX records** direct incoming email, each naming a mail server with a priority (lower numbers tried first). That is why a domain's website and email can use completely different providers.

**TXT records** hold text other systems read, such as verification strings and email authentication policies. They are public by design, so never put anything private in one.

Each record carries a time to live (TTL): how long resolvers may reuse the answer. Longer TTLs mean fewer lookups but slower visible changes; much of "DNS propagation" is simply caches expiring at different times. Those records sit on the domain side of a common mix-up, explained in [domain name versus web hosting](/blog/domain-name-vs-web-hosting).

## DNS and IP addresses are not the same thing

An IP address identifies where to connect; DNS finds that address from a name. The name is stable while the address behind it can change when a site moves hosts or providers. Typing an IP address directly is a poor substitute: many sites share addresses, the server may need the name to know which site you want, and certificates are issued for names.

The same pattern appears whenever software talks to software. An app asking a service for data still begins by resolving a name, which is part of the background to [what an API is](/blog/what-is-an-api-beginners-guide). If the address side is still fuzzy, [IP addresses explained, including IPv4 versus IPv6](/blog/ip-address-explained-ipv4-vs-ipv6), fills in that half of the picture.

## A note on privacy

Traditional DNS queries were sent unencrypted, which means the network carrying them could see which names you looked up, even when the website connection itself was encrypted. DNS over HTTPS, usually shortened to DoH, sends the query inside an encrypted HTTPS connection to a chosen resolver, so the local network cannot read it in transit. That is a real improvement, but be honest about its limits. The resolver you choose can still see your queries, because it has to answer them; you are moving trust, not removing it. DoH also does not hide the IP address you then connect to, and it does not make a website itself private or trustworthy. Treat it as protecting one step of the journey, not the whole trip.

## Common mistakes to avoid

**Assuming a DNS change is instant everywhere.** Because of caching and TTL values, some visitors may reach the old address after you have updated a record. Plan changes with that overlap in mind.

**Editing the wrong records.** Changing an A record affects the website; changing MX records affects email. A careless tidy-up that deletes unfamiliar TXT or MX entries can break mail or verification while the site looks fine.

**Confusing the registrar with the DNS host.** The company you registered a name with may not be the one whose nameservers hold its records. Edit records wherever the nameservers actually point.

**Expecting DNS to fix a broken server.** If the records are correct but the hosting server is down, DNS has done its job and the fault lies elsewhere.

**Putting private information in TXT records.** They are publicly readable by anyone who asks.

## The bottom line

DNS is the internet's distributed directory: your device asks a resolver, the resolver follows referrals from the root to the top-level domain to the authoritative server, and the answer is cached for next time. A and AAAA records give addresses, CNAME gives an alias, MX directs email, and TXT carries public text for verification and policy. Once you see that chain, website moves, email setups and many "the site is down for me but not for you" puzzles become much easier to reason about.

## Frequently Asked Questions

### Is DNS the same as a domain name?

No. A domain name is the name itself, such as the address you type. DNS is the system that stores and returns information about names, including the IP address a browser needs.

### Why does a website work for other people but not for me after a change?

Caching is the usual reason. Your device or resolver may still hold the old answer until its time to live expires, while other resolvers have already picked up the new one.

### What is the difference between A and AAAA records?

Both point a name at an address. An A record holds an IPv4 address, while an AAAA record holds an IPv6 address. A domain can publish both.

### Can one domain use different companies for its website and email?

Yes. Website traffic follows A, AAAA or CNAME records, while incoming email follows MX records, so the two can point to entirely separate providers.

### Does DNS over HTTPS make my browsing anonymous?

No. It encrypts the lookup between your device and the resolver, but the resolver still sees your queries and the destination address remains visible to the network. It improves privacy for that step without providing anonymity.

### Who controls the records for a domain?

Whoever manages the authoritative nameservers for that domain, which may be the registrar, a hosting company or a separate DNS provider. The domain owner decides where the nameservers point.

## Sources

- [What is a DNS server? — Cloudflare Learning Center](https://www.cloudflare.com/en-gb/learning/dns/what-is-a-dns-server/)
- [DNS concepts — Cloudflare DNS documentation](https://developers.cloudflare.com/dns/concepts)
- [DNS record types — Cloudflare DNS documentation](https://developers.cloudflare.com/dns/manage-dns-records/reference/dns-record-types)
- [How the web works — MDN Web Docs](https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works)
- [RFC 8484: DNS Queries over HTTPS — IETF](https://datatracker.ietf.org/doc/html/rfc8484.html)
