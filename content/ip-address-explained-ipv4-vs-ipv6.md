---
title: "IP Address Explained: IPv4 vs IPv6 for Beginners"
slug: "ip-address-explained-ipv4-vs-ipv6"
image: "/images/ip-address-explained-ipv4-vs-ipv6.jpg"
imageAlt: "Original illustration comparing a short IPv4 address with a longer IPv6 address on connected devices"
description: "IP addresses explained simply: how to read IPv4 and IPv6, public vs private, static vs dynamic, NAT, and what an IP address can and cannot reveal."
category: "Tech Guides"
date: "2026-12-19"
updated: "2026-12-27"
author: "Tech & AI Tools Hub Editorial Team"
readingTime: 7
excerpt: "Every device online needs an address for replies to find their way back. Here is how IPv4 and IPv6 work, and why your home has two kinds at once."
tags: "IP address, IPv4, IPv6, networking basics, beginners guide"
featured: false
---

When you open a website, your device does not just ask for a page. It also tells the other end where to send the reply. That return address is an IP address, short for Internet Protocol address. You rarely type one, yet understanding the basics makes router settings, VPN claims and privacy warnings far less mysterious.

Two versions are in everyday use, IPv4 and IPv6, doing the same job with very different amounts of room.

## What an IP address does

Data travels across networks in packets, and each packet carries a source address and a destination address. Routers read the destination and pass the packet towards the right network, much as sorting offices pass a parcel towards the right town before local delivery takes over.

A website name is for people; DNS translates it to the numeric address computers use.

An address identifies a connection, not a person: one laptop can have several, and a household can share one public address.

## Reading an IPv4 address

IPv4 is the older format. An address is 32 bits long and is written as four decimal numbers separated by dots, such as `192.168.1.20`. Each number is one byte, so each must fall between 0 and 255. An address containing 300 in any position cannot be valid IPv4.

In a typical home network the first part identifies the network and the last part the device, so `192.168.1.20` and `192.168.1.35` are usually neighbours. The dividing line depends on the subnet mask.

`127.0.0.1` is loopback, meaning "this device itself". Addresses beginning `192.168.` are private, described below.

## Reading an IPv6 address

IPv6 addresses are 128 bits long and written in hexadecimal, using digits 0 to 9 and letters a to f. The full form has eight groups separated by colons, such as `2001:0db8:85a3:0000:0000:8a2e:0370:7334`. That example uses a documentation range reserved for illustrations, so it does not point at a real device.

Two shortening rules make it manageable. Leading zeros inside a group can be dropped, so `0db8` becomes `db8`. One run of all-zero groups can be replaced by a double colon, giving `2001:db8:85a3::8a2e:370:7334`. The double colon can appear only once, otherwise nobody could tell how many zero groups each one replaced.

Recognising the shape is enough: colons mean IPv6, dots mean IPv4.

## Why IPv6 was needed: the maths

Each bit can be 0 or 1, so the number of possible addresses is two raised to the power of the number of bits. For IPv4 that is 2^32, which is 4,294,967,296 addresses, roughly 4.3 billion. That sounded generous in the early 1980s, but it is fewer than one per person alive today, before counting phones, laptops, televisions, cameras and servers. Some blocks are reserved for special purposes, so the usable public pool is smaller still.

For IPv6 the calculation is 2^128, about 3.4 × 10^38 addresses, or 340 undecillion. Divide one figure by the other and IPv6 has 2^96 times as many addresses as IPv4. Adding bits multiplies the space rather than adding to it, which is why moving from 32 to 128 bits is such an enormous jump.

IPv6 removes scarcity: a provider can give a household a whole block of addresses. The versions are not directly compatible, so networks commonly run both side by side.

## Public and private addresses

A public address is globally unique and reachable across the internet. Providers receive blocks of public addresses and assign them to customers, so your router's public address is what websites see when anyone in your home browses.

A private address works only inside one local network. Three IPv4 ranges are reserved for this: `10.0.0.0` to `10.255.255.255`, `172.16.0.0` to `172.31.255.255`, and `192.168.0.0` to `192.168.255.255`. Because private addresses are never routed across the public internet, every home can reuse them safely. Your laptop and your neighbour's may both be `192.168.1.20` without any clash.

Only second numbers 16 to 31 are private in the middle range, so `172.32.1.5` is not reserved. IPv6 link-local addresses beginning `fe80:` work only on the immediate segment.

## NAT: how one public address serves a home

If every phone and television needed its own public IPv4 address, the shortage would bite immediately. Instead, your router performs network address translation, or NAT.

Here is a worked example. Your laptop, at private address `192.168.1.20`, requests a web page. The router rewrites the packet's source to the home's single public address and notes which internal device asked, using a port number to keep conversations apart. When the reply arrives, the router checks its notes and forwards it to `192.168.1.20`. To the website, the whole household appears as one address.

Not every nearby connection joins that home network, though: headphones and other short-range accessories use a different wireless link, and our comparison of [Bluetooth vs Wi-Fi](/blog/bluetooth-vs-wifi) explains when each one wins.

NAT is translation, not a security product; a firewall decides what may pass. It also explains why hosting a game server or camera needs extra configuration, and why provider-level carrier-grade NAT can make that impossible from your side.

With IPv6, sharing is not needed to save space, while the firewall still blocks unsolicited incoming traffic by default.

## Static and dynamic addresses

Public or private describes where an address works; static or dynamic describes whether it changes. Dynamic addresses are assigned automatically and may change. Most homes work this way, at both provider and router level.

A static address stays the same, which matters for servers, remote access or allowlists. At home you can reserve a fixed private address for a printer. For browsing, dynamic is no drawback.

## What an IP address reveals, and what it does not

A public IP address generally reveals the provider that assigned it and an approximate location, often no more precise than a town or region, and sometimes the provider's equipment rather than your home. It does not contain your name, exact address or the contents of your traffic. Location databases are estimates, so they can be wrong, especially on mobile networks where traffic may emerge far from where you are.

Websites can still use an address for regional rules and abuse limits, and a provider can match an address and time to a customer through proper channels. A VPN changes which public address websites see, as our [beginner's guide to what a VPN is](/blog/what-is-a-vpn-beginners-guide-2026) explains, without making you invisible.

Encryption is separate: it scrambles traffic contents so others on the path cannot read them, as covered in our guide to [end-to-end encryption](/blog/what-is-encryption-end-to-end-explained). For wider habits that reduce risk, see our [online safety and cybersecurity tips](/blog/stay-safe-online-cybersecurity-tips-2026).

## IPv4 and IPv6 compared

| Feature | IPv4 | IPv6 |
|---|---|---|
| Address length | 32 bits | 128 bits |
| Written as | Four decimal numbers, such as `192.168.1.20` | Hexadecimal groups with colons, such as `2001:db8::1` |
| Total addresses | About 4.3 billion | About 3.4 × 10^38 |
| Private or local space | `10.`, `172.16.`–`172.31.`, `192.168.` ranges | Unique local and link-local (`fe80:`) |
| Address sharing | NAT widely used | Not needed for address saving |
| Loopback | `127.0.0.1` | `::1` |

Neither version is faster by definition; performance depends on provider, router and path.

## Common mistakes to avoid

**Treating a private address as your internet identity.** If a settings page shows `192.168.1.20`, that is your device inside your home. Websites see your router's public address.

**Assuming an IP address pinpoints a house.** Approximate location is the honest limit in most cases, and shared addresses mean many households can appear identical.

**Confusing static with public.** A printer can have a fixed private address, and a public address can still change. They are separate choices.

**Disabling IPv6 to "fix" privacy or speed.** Turning it off rarely helps and can break services that expect it.

**Sharing screenshots without checking.** Router pages can show public addresses and device names. Crop or redact before posting publicly.

## The bottom line

An IP address is a return address for data. IPv4 offers about 4.3 billion, which forced clever sharing through private ranges and NAT. IPv6 offers a vast supply, written in hexadecimal with colons, and removes the need for that sharing. Recognising public, private, static and dynamic addresses makes troubleshooting calmer and privacy claims easier to judge.

## Frequently Asked Questions

### How do I know if an address is IPv4 or IPv6?

Dots between four decimal numbers mean IPv4, such as `192.168.1.20`. Colons between hexadecimal groups mean IPv6, such as `2001:db8::1`.

### Why does my device show a 192.168 address?

That is a private address assigned by your router for use inside your home. It is normal, and it is not the public address websites see.

### Does IPv6 make my connection faster?

Not by itself. Speed depends on your provider, equipment and route. IPv6 mainly solves address shortage.

### Can someone find my exact location from my IP address?

Usually only an approximate area and the provider can be inferred, and even that can be inaccurate. An IP address alone does not reveal your name or street address.

### Do I need a static IP address at home?

For browsing, streaming and calls, no. Static helps mainly for hosting, remote access or allowlists.

### What is NAT in one sentence?

NAT is your router translating between private addresses inside your home and the single public address from your provider, so many devices can share it.

## Sources

- [Internet Protocol address definition — ICANN](https://www.icann.org/en/icann-acronyms-and-terms/internet-protocol-address-en)
- [IPv6 fact sheet — ICANN](https://www.icann.org/en/system/files/files/factsheet-ipv6-03feb11-en.pdf)
- [RFC 8200: Internet Protocol, Version 6 specification — IETF](https://www.rfc-editor.org/info/rfc8200)
- [RFC 1918: Address Allocation for Private Internets — IETF](https://www.rfc-editor.org/info/rfc1918)
- [Internet number resources glossary — ICANN Address Supporting Organization](https://aso.icann.org/documents/glossary/)
