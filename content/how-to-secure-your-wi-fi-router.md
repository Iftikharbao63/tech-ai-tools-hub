---
title: "How to Secure Your Wi-Fi Router: Settings Checklist"
slug: "how-to-secure-your-wi-fi-router"
image: "/images/how-to-secure-your-wi-fi-router.jpg"
imageAlt: "Original illustration of a home Wi-Fi router with a shield and padlock, beside a settings checklist"
description: "Secure your home Wi-Fi router in one sitting: WPA3, new admin and Wi-Fi passwords, firmware updates, guest network, and the settings to switch off."
category: "How-To"
date: "2026-12-28"
updated: "2026-12-28"
author: "Tech & AI Tools Hub Editorial Team"
readingTime: 8
excerpt: "Most routers arrive with defaults that favour convenience over security. This checklist changes the settings that matter — and skips the myths that do not."
tags: "Wi-Fi security, router settings, WPA3, home network, guest network, online security"
featured: true
---

**Short answer:** change the router's admin password, update the firmware and turn on automatic updates, set Wi-Fi security to WPA3 Personal (or WPA2 with AES for older devices), replace the Wi-Fi name and password, switch off WPS, remote management and UPnP, and put visitors and smart gadgets on a guest network. That is the shared advice of CISA, the FTC and the NCSC, and it takes about 20 minutes.

This guide is about security only. If your connection is slow rather than exposed, our separate guide to [improving home Wi-Fi speed](/blog/how-to-improve-home-wifi-speed-2026) covers placement, bands and channels.

## Why the defaults are the problem

A router has two passwords. The **Wi-Fi password** lets a device join the network. The **admin password** opens the settings, where someone could change the Wi-Fi password or security settings — undoing every other step, as the FTC warns. Default admin details may be publicly known for a model, printed on a label, or easy to guess, which is why CISA puts changing the router login first. Change both passwords, and make them different.

## The settings checklist

| Setting | Do this | Why |
| --- | --- | --- |
| Admin password | Long, random, unique; replace defaults | Protects the settings themselves |
| Firmware | Install updates; automatic updates on | Fixes flaws attackers already know |
| Wi-Fi security | WPA3 Personal; transitional or WPA2 AES for older kit | Encrypts traffic, controls joining |
| Wi-Fi password | 5–7 unrelated words, at least 16 characters | CISA's pattern; resists guessing |
| Network name (SSID) | Change default; no name, address or brand | Defaults can hint at model weaknesses |
| WPS | Off | Button/PIN joining raises unauthorised-access risk |
| Remote management | Off | Stops settings changes over the internet |
| UPnP | Off unless a device needs it | Stops devices silently opening ports |
| Guest network | On, with its own strong password | Separates visitors and gadgets |
| Router firewall | On | Extra layer most routers provide |

If only WEP, WPA or WPA2 with TKIP are offered, update the firmware and check again. If WPA2 or WPA3 still does not appear, the FTC and CISA advise replacing the router or asking your provider for an upgrade — those older modes are no longer secure.

## WPA3 or WPA2?

Choose **WPA3 Personal** where supported. The Wi-Fi Alliance explains that WPA3-Personal prevents offline dictionary attacks — capturing a connection attempt and guessing the password later without further contact with your network — and adds forward secrecy, so recorded traffic stays protected even if the password is later compromised.

Older printers, consoles or smart plugs may only understand WPA2. Then use **WPA2/WPA3 transitional** mode if offered: newer devices get WPA3, older ones connect with WPA2 (AES). Without transitional mode, WPA2 Personal with AES and a long passphrase is still accepted — CISA lists WPA3 Personal and WPA2 AES as the two forms it considers safe. Do not drop to TKIP, WEP or open to accommodate one old device; replace or isolate it instead.

## A 20-minute hardening walkthrough

A generic, low-disruption order:

1. **Minutes 0–3: get in and back up.** Connect by cable if you can, or join your own Wi-Fi, and open the router app or admin page using the address in the manual or on the label. Save a settings backup if offered.
2. **Minutes 3–6: change the admin password.** Use a long, unique password stored in a password manager — see our [best free password managers](/blog/best-free-password-managers-2026). If the router account offers two-step verification, turn it on; our [two-factor authentication guide](/blog/how-to-set-up-two-factor-authentication-2026) explains the options.
3. **Minutes 6–10: update firmware.** Install pending updates, let the router restart, then enable automatic updates. The NCSC gives the same advice for connected devices: automatic updates on, manual prompts not ignored.
4. **Minutes 10–15: fix the Wi-Fi.** Set WPA3 Personal, or transitional mode if a device fails to join. Rename the network neutrally and set a passphrase of several unrelated words. Devices will disconnect; reconnect phone and laptop first. You can try a made-up example pattern in our [password strength checker](/tools/password-strength), which runs in your browser — never type a real, current password into any website.
5. **Minutes 15–18: switch off the extras.** WPS, remote management and UPnP off; firewall on. If disabling UPnP breaks gaming or a media server, weigh that convenience against the exposure — the NCSC flags exactly this trade-off.
6. **Minutes 18–20: guest network, then log out.** Create it with its own password, move visitors and internet-only smart gadgets onto it, and log out of the admin page, as the FTC recommends.

## Two myths to skip

**Hiding the network name is not security.** Apple states that hiding the SSID does not conceal the network from detection or secure it against unauthorised access, and may expose information identifying you and your networks. Leave it visible; change it from the default.

**MAC address filtering is not security either.** Apple notes MAC addresses can easily be copied, spoofed or changed, and filtering does not stop traffic being monitored. Spend the effort on WPA3 and a long passphrase.

## Who should do this — and who can do less

**Do the full checklist if** you have never changed the defaults, work from home, keep cameras or smart plugs on the same network as your laptop, or often share your Wi-Fi password. CISA recommends guest Wi-Fi for smart devices that only need internet access, so they cannot discover your other devices or reach router settings.

**A shorter version may suffice if** your provider manages the router with forced updates and WPA3 — still check the admin password, WPS and remote management yourself. If you rent and cannot access the router, ask the landlord or provider what is set, and strengthen what you control via our [stay safe online checklist](/blog/stay-safe-online-cybersecurity-tips-2026). A VPN does not secure the router or other devices; it protects one device's traffic — see [what a VPN is](/blog/what-is-a-vpn-beginners-guide-2026) for its honest limits.

## Common mistakes

- **Changing only the Wi-Fi password** while the admin login stays at its default.
- **Reusing one password** for admin, Wi-Fi and other accounts.
- **Personal details in the network name** — surname, flat number or router brand.
- **Guest network open, or sharing the main password** — that removes the separation.
- **Switching WPS or UPnP back on "temporarily"** and forgetting to turn them off.
- **Ignoring end of support.** The NCSC suggests treating a support end date as a "use by" date; apply that to the router too, since unpatched flaws stay unfixed.
- **Sharing the main password widely.** Guests get the guest password.

## The bottom line

Router security is mostly a one-time settings job. Change both default passwords, use WPA3 where you can and WPA2 AES where you must, keep firmware updating automatically, switch off WPS, remote management and UPnP, and separate guests and gadgets. Skip SSID hiding and MAC filtering. Revisit the settings when you replace the router, add smart devices, or suspect the password has spread too far.

## Frequently Asked Questions

### Is WPA3 much better than WPA2?

Yes, where supported: WPA3-Personal prevents offline password guessing and adds forward secrecy, per the Wi-Fi Alliance. WPA2 with AES and a long passphrase remains acceptable for older devices, ideally via transitional mode.

### Does hiding my Wi-Fi name make it safer?

No. Apple advises leaving the name visible — hiding it neither conceals the network nor prevents unauthorised access. Change the default name to something neutral instead.

### Should smart devices go on the guest network?

Generally yes, if they only need internet access. CISA recommends guest Wi-Fi for such devices, keeping them away from your computers, phones and router settings. Use a separate strong password.

### How often should I change my Wi-Fi password?

Official guidance sets no fixed schedule. Change it if it was shared widely, a device is lost, someone's access should end, or you suspect misuse. A long passphrase plus a guest password reduces how often this is needed.

### What is WPS, and should I turn it off?

Wi-Fi Protected Setup joins devices by button press or PIN instead of password. CISA and the FTC recommend disabling it because it increases unauthorised-access risk. Use the passphrase instead.

### My router offers no WPA3 or WPA2. What now?

Update the firmware and check again, as the FTC suggests. If only WEP or WPA remain, they are outdated — ask your provider for a replacement or buy a current WPA3 model.

## Sources & Further Reading

- [CISA: Securing Your Home Wi-Fi](https://www.cisa.gov/audiences/high-risk-communities/projectupskill/module5) — checklist, passphrase pattern, WPA3/WPA2 AES, guest network; checked 28 December 2026.
- [FTC: How To Secure Your Home Wi-Fi Network](https://consumer.ftc.gov/articles/how-secure-your-home-wi-fi-network) — two passwords, encryption, defaults, firewall, logging out.
- [NCSC: Smart devices in the home](https://www.ncsc.gov.uk/guidance/smart-devices-in-the-home) — default passwords, automatic updates, support end dates.
- [Wi-Fi Alliance: What's new in Wi-Fi security?](https://www.wi-fi.org/beacon/the-beacon/whats-new-in-wi-fi-security) — WPA3 offline-attack protection and forward secrecy.
- [Apple: Recommended router settings](https://support.apple.com/en-us/102766) — WPA3/transitional modes, hidden SSID and MAC filtering.
