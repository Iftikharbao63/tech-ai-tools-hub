---
title: "What Is DNS? The Internet's Phone Book Explained"
slug: "what-is-dns-explained"
image: "/images/what-is-dns-explained.jpg"
imageAlt: "Original illustration of a domain name being looked up and matched to a server address"
description: "DNS explained: how a domain name becomes an IP address, the lookup steps, A, AAAA, CNAME, MX and TXT records, caching, and privacy limits."
category: "Tech Guides"
date: "2026-12-19"
updated: "2026-12-31"
author: "Tech & AI Tools Hub Editorial Team"
readingTime: 10
excerpt: "Every website visit starts with a lookup you never see. Follow one DNS query from browser cache to authoritative server, and learn what the common record types do."
tags: "DNS, domain names, IP addresses, internet basics, home network, beginners guide"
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

A domain's answers are stored as records, each with a type. Six types explain most of what beginners encounter.

| Record | What it holds | Typical use |
|---|---|---|
| A | An IPv4 address | Pointing a name at a web server |
| AAAA | An IPv6 address | The same job for the newer address format |
| CNAME | Another domain name | Making one name an alias of another |
| MX | A mail server name, with a priority number | Telling senders where email for the domain goes |
| TXT | Text | Verification codes and email policy information |
| NS | The names of the authoritative nameservers | Delegating the domain to the servers that hold its records |

An **A record** maps a name to an IPv4 address; an **AAAA record** does the same for IPv6, the longer format. A name can have both.

A **CNAME record** says "this name is another name for that one", so the lookup continues with the target — useful when a provider manages the destination and may change its addresses. A name with a CNAME generally cannot also hold other record types, which surprises people setting up email.

**MX records** direct incoming email, each naming a mail server with a priority (lower numbers tried first). That is why a domain's website and email can use completely different providers.

**TXT records** hold text other systems read, such as verification strings and email authentication policies. They are public by design, so never put anything private in one.

**NS records** name the authoritative nameservers for the domain — the delegation step in the lookup above. Changing nameservers moves where *all* records are managed, a much bigger change than editing one A or MX record. If you move DNS providers, copy every record across and check the copies before changing the nameservers.

Each record carries a time to live (TTL): how long resolvers may reuse the answer. Longer TTLs mean fewer lookups but slower visible changes; much of "DNS propagation" is simply caches expiring at different times. Those records sit on the domain side of a common mix-up, explained in [domain name versus web hosting](/blog/domain-name-vs-web-hosting).

### TTL with a worked example

TTL values are shown in seconds: 300 is five minutes, 3,600 is one hour, 86,400 is one day. In this illustrative example (invented times, not a real site), a record has a TTL of 3,600 seconds and your resolver fetched the old answer at 10:00. You change the record at 10:10, but your resolver may keep its cached copy until about 11:00, when its hour runs out. A neighbour whose resolver fetched the record at 10:20 already has the new answer. Neither of you is seeing a mistake; your caches started their clocks at different moments.

So plan ahead: lowering the TTL in advance — say, from one hour to five minutes a day before a move, where your provider allows it — means caches hold the old answer for less time once you switch. You cannot recall answers already cached; editing a record changes what the authoritative server says next.

## DNS and IP addresses are not the same thing

An IP address identifies where to connect; DNS finds that address from a name. The name is stable while the address behind it can change when a site moves hosts or providers. Typing an IP address directly is a poor substitute: many sites share addresses, the server may need the name to know which site you want, and certificates are issued for names.

The same pattern appears whenever software talks to software. An app asking a service for data still begins by resolving a name, which is part of the background to [what an API is](/blog/what-is-an-api-beginners-guide). If the address side is still fuzzy, [IP addresses explained, including IPv4 versus IPv6](/blog/ip-address-explained-ipv4-vs-ipv6), fills in that half of the picture.

## A note on privacy: DNSSEC, DoH and DoT are different jobs

Traditional DNS queries were sent unencrypted, so the network carrying them could see which names you looked up. Three names come up in discussions of fixing that, and they solve different problems.

| Technology | What it does | What it does not do |
|---|---|---|
| DNSSEC | Digitally signs DNS records so a validating resolver can check the answer was not forged or altered | Encrypt queries, so it does not hide which names you looked up |
| DNS over HTTPS (DoH) | Sends the query inside an encrypted HTTPS connection to a chosen resolver | Hide your queries from that resolver, or hide the address you connect to next |
| DNS over TLS (DoT) | Sends the query over an encrypted TLS connection to a chosen resolver | Hide your queries from that resolver, or make the website itself trustworthy |

**DNSSEC** (Domain Name System Security Extensions) is about authenticity: records are digitally signed, and a validating resolver can check the answer matches what the domain owner published rather than a forged answer inserted on the way. But DNSSEC does not encrypt queries, so it is not a privacy tool.

**DoH and DoT** encrypt the journey between your device and the resolver — DoH inside HTTPS, DoT over TLS on its own connection — so the local network cannot read the names you look up in transit. Be honest about the limits, though. The resolver still sees your queries, because it has to answer them; you are moving trust, not removing it. Encrypted DNS does not hide the IP address you connect to next, make a website trustworthy, or make you anonymous. It protects one step of the journey, not the whole trip.

## Troubleshooting checklist

**The site loads for other people but not for you.** This usually points at caching, as the TTL example shows. Try a different network, such as mobile data instead of home Wi-Fi, to see whether the problem follows your device or your connection. Clearing ordinary browsing data is a separate matter — our guide to [browser cache and cookies](/blog/browser-cache-and-cookies-explained) explains what that does and does not reset — so do not expect it to force a fresh DNS answer everywhere.

**Email broke after a DNS change.** Check the MX records first: still present, still naming the mail provider's servers with the right priorities? Then check whether TXT records for email authentication or verification were deleted in the same tidy-up. A website can look healthy while mail fails, because the two follow different records.

**Check records safely before editing.** Screenshot the existing records, including TTL values, so you can put things back exactly. Change one thing at a time, at the provider your NS records point to. Finally, allow for the old TTL before declaring a change broken.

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

### What is the difference between DNSSEC and DNS over HTTPS?

DNSSEC signs records so a validating resolver can check an answer is genuine; it does not encrypt your queries. DNS over HTTPS encrypts the query between your device and the resolver; it does not by itself prove the answer is genuine. They address different problems and can be used together.

### How long should I wait after changing a DNS record?

At least as long as the record's previous TTL, because resolvers may keep the old answer until that time expires. If the old TTL was 3,600 seconds, some visitors may need up to an hour to see the change.

## Sources

- [What is a DNS server? — Cloudflare Learning Center](https://www.cloudflare.com/en-gb/learning/dns/what-is-a-dns-server/)
- [DNS record types — Cloudflare DNS documentation](https://developers.cloudflare.com/dns/manage-dns-records/reference/dns-record-types)
- [DNSSEC: Securing the DNS — ICANN](https://www.icann.org/octo-006-en.pdf)
- [Firefox DNS over HTTPS — Mozilla Support](https://support.mozilla.org/en-US/kb/firefox-dns-over-https)
- [RFC 8484: DNS Queries over HTTPS — IETF](https://datatracker.ietf.org/doc/html/rfc8484.html)
- [RFC 7858: Specification for DNS over Transport Layer Security (TLS) — IETF](https://datatracker.ietf.org/doc/html/rfc7858)
