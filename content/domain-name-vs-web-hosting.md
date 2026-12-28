---
title: "Domain Name vs Web Hosting: What's the Difference?"
slug: "domain-name-vs-web-hosting"
image: "/images/domain-name-vs-web-hosting.jpg"
imageAlt: "Original illustration of a website domain name as an address pointing to web hosting servers"
description: "Domain name vs web hosting explained: the address and the building, registrar vs host vs DNS, renewals, transfers, and what you actually need."
category: "Tech Guides"
date: "2026-12-19"
updated: "2026-12-19"
author: "Tech & AI Tools Hub Editorial Team"
readingTime: 7
excerpt: "A domain name is your address; hosting is the building at that address. Learn how the registrar, host and DNS fit together before you pay for either."
tags: "domain names, web hosting, registrars, DNS, beginners guide"
featured: false
---

Few beginner questions cause as much quiet confusion as this one. You register a domain name, someone asks where your website is hosted, and it is not obvious whether you have bought one thing or two. The short answer is that a domain name and web hosting are separate services that work together, and you can buy them from the same company or from different ones. Keeping them distinct in your mind prevents the most common and most expensive mistakes, such as letting the name expire while carefully renewing the hosting, or moving a website and accidentally breaking its email.

## The house and address analogy

Think of a domain name as a street address and web hosting as the building at that address. The address tells visitors where to go; the building is where everything actually is. An address with no building leads nowhere useful, and a building with no address is hard for anyone to find.

A domain name is the name people type, made of a part you choose and an ending such as `.com`. Registering it gives you the right to use that exact name for a set period, typically years. It is closer to a lease than a purchase: stop renewing and someone else can eventually register it.

Web hosting is space and capacity on a server that stays connected to send your website's files — pages, images, code, and often a database — to visitors. Hosting includes no name, and the name includes no files. Neither alone is a website.

## Three roles that are easy to mix up

Behind the simple analogy sit three roles, and much confusion comes from assuming one company must do all of them.

The **registry** runs a particular ending, such as `.com`, and keeps the master list of names registered under it. You never deal with the registry directly.

The **registrar** is the company you register the name through. It records your registration with the registry, takes your renewal payments, and gives you controls for things such as contact details, transfer locks and nameservers. For generic endings, registrars are accredited by ICANN, the organisation that coordinates the naming system.

The **host** runs the servers where your website lives. A host may also sell domains, acting as a registrar or reseller, which is convenient but does not merge the two services. They remain separate items with separate renewal dates, even inside one account.

Between them sits **DNS**, the directory connecting name to hosting. Your domain's nameservers hold records saying where the website is and where email should go. DNS can be managed by the registrar, the host, or a separate provider. Browsers remember answers for a while, one of several local stores our guide to [browser cache and cookies](/blog/browser-cache-and-cookies-explained) explains. The third role, the directory that connects names to servers, is explained in [what DNS is](/blog/what-is-dns-explained).

## A worked example: buying each piece

Imagine you want a small website for a local club. Here is what each purchase actually gives you.

First, you register the name. You control it, but there is no website; visitors find nothing or a placeholder page. What you hold is the right to use the name and decide where it points.

Next, you arrange hosting: server space and a way to put files there. The site now exists on a server, but the public cannot reach it by your name, because nothing connects the two.

Finally, you connect them through DNS — either point the nameservers at the host, or add records pointing the name at the host's server. Once caches catch up, typing the name reaches the building. Email needs separate mail records pointing at an email provider, which need not be either company.

That is why moving is possible: change hosts and update DNS, leaving the registration untouched; change registrars and transfer the name, leaving the files where they are. The same separation underlies larger setups, as our [beginner's guide to cloud computing](/blog/what-is-cloud-computing-beginners-guide) describes, and hosting differs from file storage, which our comparison of [cloud storage options](/blog/what-is-cloud-storage-google-drive-vs-dropbox-vs-onedrive) covers.

## Side by side

| Question | Domain name | Web hosting |
|---|---|---|
| What is it? | The address people type | Server space where the site lives |
| What does it hold? | The right to use the name, plus settings | Files, images, code and often a database |
| Who provides it? | A registrar, recorded with the registry | A hosting company |
| How is it kept? | Renewed for a term of years | Paid for as an ongoing service |
| What if it lapses? | The name stops working and may be lost | The site goes offline, but the name remains yours |
| Can it move alone? | Yes, transfer between registrars | Yes, point DNS at a new host |

Read the lapse row carefully, because it is where real damage happens. If hosting lapses, your site disappears but your name, email records and identity survive, and you can host elsewhere. If the domain lapses, everything that depends on the name is at risk at once: the website, email addresses and any service that verifies you by that domain.

## Renewal and transfer pitfalls

**Watch both renewal dates.** A bundle bought in one checkout can still renew as separate items, and an introductory offer on one piece says nothing about the other. Check what each item renews at, not just what it cost first.

**Keep contact details current.** Renewal reminders and transfer approvals go to the contact information on the registration. An old email address there can mean missing the warning that matters.

**Use auto-renew deliberately.** It protects against forgetfulness, but it depends on a working payment method, so it is a safety net rather than a guarantee.

**Expect transfer rules.** Moving a name between registrars normally involves unlocking it and providing an authorisation code from the current registrar, and recently registered or recently transferred names may face waiting periods. Start a transfer well before the expiry date, not during the final week.

**Do not confuse moving hosting with transferring the domain.** Changing hosts usually needs only DNS record changes. Transferring the domain is a separate, slower process, and doing it by accident during a hosting move adds risk for no benefit.

**Remember email during any move.** If nameservers change, the records that direct email must exist in the new setup too, or mail will stop arriving even though the website looks perfect.

## Who needs what

For a public website under your own name, you need both, connected through DNS. Website builders bundle hosting, but the domain is still a registration that must be renewed.

For email addresses only, you need the domain and an email service, not hosting. For learning, a provider's free subdomain may suffice, with a domain added later. Registering a name alone to protect it is reasonable, provided you remember the renewals.

Keeping the domain separate from the host keeps control of the name independent; bundling is simpler to administer. Either is legitimate — the mistake is not knowing which company holds which piece.

## The bottom line

A domain name is the address, hosting is the building, the registrar manages your lease on the address, and DNS is the signposting between them. Buy them together or separately, but track them separately: know where the name is registered, where the site is hosted, and where the DNS records live. With those three answers written down, renewals, moves and troubleshooting all become straightforward.

## Frequently Asked Questions

### Can I have a domain name without web hosting?

Yes. Registering a name gives you control of it, but no website appears until hosting exists and DNS records point the name at it. You might do this to reserve a name or to use it only for email.

### Can I have web hosting without a domain name?

Yes, although visitors would reach the site through an address supplied by the host rather than your own name. Most public websites add a domain so the address is memorable and portable.

### Do I have to buy the domain and hosting from the same company?

No. Registrars may offer hosting as a package, but you are free to register the name in one place and host the site in another, connecting them through DNS.

### What happens if my domain expires?

The name stops resolving as intended, so the website and email that depend on it are affected, and after the applicable grace arrangements it may become available for someone else to register. Renew before expiry and keep contact details current.

### If I change hosting, do I need to transfer my domain?

Usually not. You update the DNS records or nameservers to point at the new host. Transferring the domain between registrars is a separate process.

### Who actually owns a domain name?

Registration gives you the right to use the name for the registered term, recorded through your registrar with the registry for that ending. Keeping it depends on renewing it on time.

## Sources

- [Registering domain names — ICANN](https://www.icann.org/resources/pages/register-domain-name-2017-06-20-en)
- [Renewing domain names — ICANN](https://www.icann.org/resources/pages/renew-domain-name-2018-12-07-en)
- [How to buy a domain name — Cloudflare Learning Center](https://www.cloudflare.com/learning/domain-registration/buy-a-domain-name/)
- [DNS concepts — Cloudflare DNS documentation](https://developers.cloudflare.com/dns/concepts)
- [How the web works — MDN Web Docs](https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works)
- [Introduction to the server side — MDN Web Docs](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/First_steps/Introduction)
