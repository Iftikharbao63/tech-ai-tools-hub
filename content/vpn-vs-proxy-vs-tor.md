---
title: "VPN vs Proxy vs Tor: What Each Hides"
slug: "vpn-vs-proxy-vs-tor"
image: "/images/vpn-vs-proxy-vs-tor.jpg"
imageAlt: "Original illustration comparing a VPN tunnel, a proxy server and Tor relays, showing what each one hides"
description: "VPN, proxy and Tor all change what others can see, but in different ways. Compare what your provider, websites and each service can and cannot see."
category: "Tech Guides"
date: "2026-12-29"
updated: "2026-12-29"
author: "Tech & AI Tools Hub Editorial Team"
readingTime: 8
excerpt: "All three put something between you and a website. The useful question is who can still see what — your provider, the website, or the service in the middle."
tags: "VPN, proxy, Tor, online privacy, IP address, encryption, Tor Browser"
featured: true
---

**Short answer:** a VPN hides your destinations from your internet provider and local network, and shows websites the VPN server's address instead of yours — but the VPN company can see that traffic instead. A proxy mainly changes the address a website sees for the app using it, usually without encrypting the journey to the proxy. Tor splits trust across three relays so no single relay knows both who you are and where you are going, at the cost of speed. None of them hides you from a site you log into.

For choosing a service, see [what a VPN is](/blog/what-is-a-vpn-beginners-guide-2026) and [free VPNs](/blog/best-free-vpns-2026); here the question is what each tool hides, and from whom.

## The comparison at a glance

| Question | VPN | Proxy | Tor (via Tor Browser) |
| --- | --- | --- | --- |
| What does your provider / local network see? | An encrypted connection to a VPN server, plus timing and volume | A connection to the proxy; destinations may be visible | That you are using Tor, plus timing and volume |
| What does the website see? | The VPN server's IP address | The proxy's IP address | The exit relay's IP address |
| Encryption scope | Device to VPN server; beyond that, HTTPS | Often none to the proxy; HTTPS still protects content | Layered through three relays; HTTPS still needed to the site |
| Speed | Usually a modest slowdown | Often fast, varies widely | Noticeably slower; some sites may not work |
| Who must you trust? | One company, with everything | One operator, with what passes through it | No single relay with the full picture |
| Best for | Untrusted networks; hiding destinations from your provider | Changing apparent address for one app | Anonymity-sensitive browsing |

Visibility moves rather than disappears. And HTTPS does separate work in every column — which is why [the padlock matters](/blog/what-is-https-padlock-explained) whichever tool you pick.

## What a VPN hides — and hands over

A VPN routes traffic through an encrypted tunnel to a server run by the provider, and it leaves from there. Your provider and anyone running the local network — café, hotel or landlord — see the tunnel, not the sites inside it. Websites see the VPN server's address and apparent location instead of yours.

The trade is explicit in the Electronic Frontier Foundation's guidance: while a VPN hides browsing data from your provider, it is all visible to the VPN provider. You have swapped who can see your destinations, not removed the watcher. The NCSC adds that only traffic actually routed over the VPN is protected, so split tunnelling or per-app setups leave the rest exposed.

Nor does a VPN make you anonymous. Cookies, tracking pixels, fingerprinting and location permissions still apply, and logging in tells a site exactly who you are. It changes the road and the return address, not your name.

## What a proxy hides — and what it does not

A proxy is an intermediary that forwards requests on your behalf. Mozilla's MDN documentation notes proxies can cache, filter, authenticate or log traffic — logging included. A website normally sees the proxy's address rather than yours; that is the main thing hidden.

The limits are scope and encryption. A proxy usually covers one browser or app, not the whole device. And the connection to it is not automatically encrypted: an HTTP proxy forwards web requests, while a SOCKS proxy works at a lower level and can carry other traffic, but neither guarantees encryption between you and the proxy. With HTTPS, content stays encrypted to the site; the proxy still knows where you connect.

Whoever runs the proxy can see your address and destinations together and may keep records. A free proxy from someone you cannot identify asks much trust for little protection.

## What Tor hides — by splitting the picture

Tor sends traffic through a circuit of typically three volunteer-run relays. Data is wrapped in layers of encryption; each relay removes one layer and passes it on. As the Tor Project's introduction explains, every relay knows the hop before and after it, but no other relays in the circuit. The first relay sees your address but not your destination; the last — the exit — sees the destination but not your address; the middle sees neither end.

Websites see the exit relay's address. Your provider can see you are using Tor, though not which sites you visit through it. Tor Browser is the usual way in, and it covers only browsing inside Tor Browser; other apps are not routed through Tor.

The exit is the honest caveat: traffic leaves the Tor network there, so on a site without HTTPS the exit can see the content. With HTTPS it sees the destination, not your passwords or messages — another reason [encryption in transit](/blog/what-is-encryption-end-to-end-explained) still matters on top of any tool.

## Three worked examples

These scenarios are illustrative, not tests.

**Café Wi-Fi and banking.** HTTPS already encrypts your password and account details to the bank. A VPN additionally hides that you visited your bank from the café network, handing that visibility to the VPN company. A proxy changes the address the bank sees without necessarily encrypting the leg to the proxy — a poor fit. Tor hides both ends, but banks may challenge logins from exit relays, and you identify yourself by logging in anyway. Basics such as [securing your home Wi-Fi](/blog/how-to-secure-your-wi-fi-router) matter more; this also differs from [incognito mode](/blog/what-incognito-mode-really-does), which limits what your device stores.

**Reading a news site privately.** A VPN hides the site from your provider and your address from the site, with the VPN company able to see the destination. A proxy achieves the second part only. Tor achieves both without giving any single relay the full picture, more slowly, and the site may add checks.

**A researcher protecting a source.** Where the risk is linking a person to a destination, Tor's split-trust design fits best; the EFF calls it the better solution for increased anonymity. But logging into a personal account in Tor Browser identifies you to that site, and opening downloads outside Tor can reveal your address. The tool helps; behaviour decides.

## Who each one is for — and who should skip it

- **VPN — for** untrusted networks, or hiding destinations from your provider while accepting trust in a VPN company. **Skip** if you expect anonymity, or cannot name who runs the service and how it makes money.
- **Proxy — for** narrow tasks where only the apparent address matters and the operator is known, such as an organisation's own proxy. **Skip** free, anonymous proxies for anything sensitive.
- **Tor — for** anonymity-sensitive browsing where slowness and site blocks are acceptable. **Skip** for streaming, large downloads, or accounts where you log in as yourself.

## Common mistakes

- **Treating a VPN as anonymity.** It shifts trust; logging in still identifies you.
- **Using a free proxy for private tasks.** The operator can see your address and destinations and may log them.
- **Logging into personal accounts on Tor** and expecting that site not to know who you are.
- **Forgetting DNS.** If name lookups travel outside your VPN or proxy setup, they can reveal destinations even when main traffic is tunnelled — a DNS leak. A full-device VPN should carry DNS too; check rather than assume.
- **Ignoring HTTPS warnings.** No tool here makes an unencrypted or fake site safe; encryption protects data on its way to a site, including a scammer's.

## Bottom line: decide in three steps

1. **Name the watcher** — your provider, websites, or anyone linking you to a destination?
2. **Match the tool** — provider/local network: VPN. Apparent address for one app with a trusted operator: proxy. The link itself: Tor.
3. **Check what remains visible** — who runs the middle, what could they log, and what do you reveal by logging in?

If you cannot answer step one, you may need none of them yet: HTTPS, updates, strong passwords and two-factor authentication will do more.

## Frequently Asked Questions

### Is a VPN the same as Tor?

No. A VPN uses one company's server, which can see your destinations. Tor splits the journey across three relays so no single relay knows both ends — better for anonymity, but slower.

### Does a proxy encrypt my traffic?

Not by itself. It forwards requests and changes the address websites see, but the connection to the proxy is not automatically encrypted. HTTPS still encrypts content to the website.

### Can my provider see that I use a VPN or Tor?

Yes — an encrypted connection to a VPN server, or that you are using Tor, plus timing and volume. It should not see which sites you visit through them.

### Does Tor hide me if I log into my email?

Not from the email provider: logging in identifies you, and it may know you are using Tor. Tor hides your address, not the identity you hand over.

### Which is fastest?

Usually a proxy or VPN, then Tor. Three relays on a volunteer network make browsing noticeably slower, and some sites may not work at all.

## Sources

- Electronic Frontier Foundation: [Choosing the VPN That's Right for You](https://ssd.eff.org/module/vpn.html)
- Electronic Frontier Foundation: [How to: Use Tor](https://ssd.eff.org/module/how-to-use-tor)
- The Tor Project: [A short introduction to Tor](https://spec.torproject.org/intro/index.html)
- National Cyber Security Centre: [Virtual Private Networks (VPNs)](https://www.ncsc.gov.uk/collection/device-security-guidance/infrastructure/virtual-private-networks)
- Mozilla MDN: [Overview of HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview)
