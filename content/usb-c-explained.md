---
title: "USB-C Explained: One Plug, Many Speeds"
slug: "usb-c-explained"
image: "/images/usb-c-explained.jpg"
imageAlt: "Original illustration of a USB-C plug and cable connecting a laptop, phone and accessories"
description: "USB-C is a connector, not a speed. Learn USB 2, USB 3, USB4 and Thunderbolt, charging watts, video modes, and how to read a cable rating."
category: "Tech Guides"
date: "2026-12-19"
updated: "2027-01-02"
author: "Tech & AI Tools Hub Editorial Team"
readingTime: 10
excerpt: "Two identical-looking USB-C cables can differ hugely in speed, charging and video. This guide shows how to tell what a port or cable really supports."
tags: "USB-C, USB4, Thunderbolt, charging, cables, tech guides"
featured: false
---

A USB-C plug fits phones, laptops and monitors, either way up. Yet two identical-looking cables can differ completely: one charges quickly, moves files fast and drives a display; another only charges and copies slowly. **USB-C names the connector; separate standards decide data speed, charging power and video.** Separate those three questions and cable labels become easy to read.

## Connector versus protocol

USB-C, formally USB Type-C, is the small reversible oval connector. A port might carry only USB 2.0 data, or USB 3, USB4 or Thunderbolt. Charging is separate, often USB Power Delivery (USB PD). Video may use DisplayPort Alternate Mode, USB4 or Thunderbolt tunnelling — or be unsupported.

So "USB-C port" alone is incomplete. Useful listings state a data rate (5, 10, 20, 40 or 80Gbps), a charging wattage and display support. USB-IF, the organisation behind USB, encourages speed-based names because version numbers confuse people.

## The main data speeds, in plain terms

**USB 2.0** reaches 480Mbps: fine for keyboards, mice and audio interfaces, slow for large photo libraries. Many inexpensive charge cables are USB 2.0 for data despite high charging power.

**USB 3** raised the ceiling to 5Gbps, then 10Gbps, sometimes 20Gbps. Ignore "Gen 1/Gen 2" labels; look for Gbps. The link settles at the best rate host, cable and device all support.

**USB4** shares one link between data and display traffic, at 20 or 40Gbps originally. USB4 Version 2.0 raised the ceiling to 80Gbps, with an optional asymmetric 120Gbps/40Gbps mode for demanding displays. Not every port offers every option.

**Thunderbolt** is Intel's certified platform over the same connector. Thunderbolt 4 always delivers 40Gbps, with minimums including two 4K displays or one 8K display, PCIe at 32Gbps for fast storage, and charging on at least one computer port — a stricter promise than a bare "USB4" label.

**Thunderbolt 5** doubles that minimum. Intel specifies up to 80Gbps bidirectional, built on USB4 Version 2.0, DisplayPort 2.1 and PCIe Gen 4 (PCIe data at 64Gbps). Its Bandwidth Boost raises bandwidth towards displays to up to 120Gbps while maintaining 40Gbps the other way — not 120Gbps both ways. Intel lists dual 8K monitor support (with display stream compression) and charging up to 240W on some devices (Intel requires up to 140W on qualifying hosts). A Thunderbolt 5 cable cannot lift a Thunderbolt 4 laptop above 40Gbps; the slowest part sets the limit.

| Label you may see | Maximum data rate | What it usually means |
|---|---|---|
| USB 2.0 (480Mbps) | 480Mbps | Peripherals and many charge-only cables |
| USB 5Gbps | 5Gbps | Everyday drives, hubs and accessories |
| USB 10Gbps | 10Gbps | Faster external storage |
| USB 20Gbps | 20Gbps | High-speed storage or USB4 at its lower tier |
| USB 40Gbps / Thunderbolt 4 | 40Gbps | Fast storage, docks and displays |
| USB 80Gbps / Thunderbolt 5 | 80Gbps (120Gbps towards displays with Bandwidth Boost) | Newest USB4 Version 2.0 and Thunderbolt 5 hardware |

These are ceilings, not guaranteed copy speeds; the drive, computer and file sizes matter too. Our guide to [SSD versus HDD](/blog/ssd-vs-hdd-explained-2026) explains why the drive itself can be the real limit.

## Charging: watts are a separate rating

USB Power Delivery lets charger and device negotiate voltage and current. Earlier USB PD topped out at 100W; Revision 3.1 extended it to 240W at up to 48V. Cables carry their own rating (60W, 240W), and power is limited by the lowest of charger, cable and device. Slower charging as the battery fills or warms is normal.

### The e-marker: why some cables are rated and others are not

Some USB-C plugs contain a small chip, an e-marker, which reports the cable's current capability and performance when asked. Under the USB Type-C specification, every full-featured cable (one with high-speed data lanes) and every cable rated above 3 amps must be electronically marked. A plain 3-amp charging cable may have no e-marker and is treated as standard: at 20V that is 20 × 3 = 60W, however powerful the charger. Higher power needs 5 amps — 100W is 20V × 5A and 240W is 48V × 5A — so those cables carry the chip. USB-IF's certified cable logos therefore show just two power figures, 60W and 240W, beside the data rate. No printed rating? Assume 60W.

## Video: Alternate Mode and tunnelling

With DisplayPort Alternate Mode, part of the connector carries video; USB4 and Thunderbolt tunnel it through the link. Port, cable and monitor must all cooperate — a charge-only USB 2.0 cable never drives a display. Apple notes some Mac ports support displays and fast data while a neighbouring port is USB 2 only, though both charge. Resolution and refresh rate share bandwidth, so check the maker's display limits. For wireless instead, see [Bluetooth versus Wi-Fi](/blog/bluetooth-vs-wifi).

### The lane trade-off: video versus USB data speed

DisplayPort Alternate Mode repurposes some or all of the connector's four high-speed lanes. VESA, which publishes the standard, describes two arrangements. Give two lanes to DisplayPort and the other two stay free for SuperSpeed USB data, so a dock runs a monitor and fast USB ports together, within two lanes of video bandwidth. Give all four lanes to DisplayPort and the display gets the full link, but USB data falls back to USB 2.0 speeds on separate pins. That is why some hubs pair a high-refresh display mode with USB ports that turn slow while it is active, while others cap refresh rate to keep USB fast. Neither is faulty; they spend the same lanes differently. Check whether a dock's display and USB specifications apply at the same time.

## Hubs and docks: one upstream link, shared by everything

A hub does not create bandwidth: everything plugged into it shares the single upstream link to the computer. USB4 and Thunderbolt tunnel display, storage and network traffic through that link; a plain USB hub shares its data link the same way.

Illustrative example, ceiling figures only: a 10Gbps hub has at most 10Gbps to divide. An SSD copy using 7Gbps, a gigabit Ethernet adaptor using 1Gbps and a card reader using 2Gbps already total 7 + 1 + 2 = 10Gbps, so a second copy cannot run at full speed too — something slows, and real throughput sits below the ceiling anyway. Fixes: give the busiest device its own computer port, avoid running every transfer at once, or choose a 40Gbps Thunderbolt 4 dock for headroom. It matters when moving large libraries to [free up storage](/blog/how-to-free-up-storage-android-iphone-2026): the hub, not the phone, may set the pace.

## Worked examples: reading three cables

**"240W", no data rate:** a charging cable, commonly USB 2.0 data, no display. Fine for charging, poor for photo backups — where our [JPG, PNG and WebP](/blog/jpg-vs-png-vs-webp-which-image-format) comparison helps.

**"USB 10Gbps, 60W":** suits a 10Gbps SSD and charges many laptops, but caps a Thunderbolt dock at 10Gbps instead of 40Gbps.

**"USB 40Gbps, 240W" or Thunderbolt 4:** the flexible desk cable for docks, fast storage and displays, if computer and accessory support them.

Judge data, power and video separately; no single number answers all three.

## How to check a port or cable before you buy

1. **Data rate in Gbps.** "USB-C" or "fast transfer" alone is not a specification.
2. **Charging wattage.** Match charger and device; the lowest rating wins.
3. **Video support, explicitly:** Alternate Mode, USB4 display support or Thunderbolt, plus your computer's display limits.
4. **Length.** Fast passive cables are often short; longer runs may need active cables with signal electronics.
5. **Certification.** USB-IF and Thunderbolt logos mean compliance testing for the claims shown.

Two laptops may both list "two USB-C ports" while one offers Thunderbolt 4 and the other USB 5Gbps without video. Comparing the [best laptops for students on a budget](/blog/best-laptops-students-budget-2026)? Read port details, not counts.

### Buying checklist by job

| Job | Look for | Watch out for |
|---|---|---|
| Phone charging | Wattage at or above the charger's; 60W covers most phones | Slow data — check Gbps separately |
| Laptop charging | Wattage matching the laptop; e-marked above 60W | Unmarked cable capping at 60W |
| One-cable dock | Thunderbolt 4 / USB4 40Gbps upstream, charging, stated display limits | Display and USB specs that cannot run together |
| Fast external SSD | Cable and port Gbps matching the drive | 240W cable that is USB 2.0 for data |
| USB-C monitor | Alternate Mode, USB4 or Thunderbolt on port, cable and monitor | Charge-only cables; ports with no video |

## Troubleshooting: slow charging, blank display, slow drive

Swap one thing at a time; each test isolates one part of the chain.

| Symptom | Likely cause | Test |
|---|---|---|
| Slow charging | 60W cable, or weak charger | Swap in a cable with printed wattage matching the charger |
| Blank monitor | No video in port or cable | Try a 40Gbps/Thunderbolt cable, then another computer port; check the monitor input |
| Lower refresh rate than expected | Lane trade-off or bandwidth | Read the dock's simultaneous display/USB limits; connect the monitor directly |
| Slow SSD | USB 2.0 cable, hub sharing, slow port | Connect directly with a rated cable; if faster, hub or cable was the limit |
| Whole dock slow at once | Upstream link saturated | Pause one transfer; move the busiest device to its own port |

If a direct, correctly rated cable fixes it, the accessory in between was the bottleneck. If not, check the maker's specification for that exact port — neighbouring ports can differ, and no cable adds a capability the port lacks. The same method helps a crawling phone backup; see [backing up your phone](/blog/how-to-back-up-your-phone-android-iphone-2026).

## Common mistakes to avoid

**Assuming any cable does everything.** Shape is not capability.

**Buying by version number.** "USB 3.2" covers different speeds; Gbps is clearer.

**Blaming the drive.** A fast SSD on a USB 2.0 cable copies at USB 2.0 pace.

**Expecting a bigger charger to fix a low-rated cable.** Every part's limit applies.

**Using a charge cable for a monitor.** No video support, blank screen.

**Ignoring the second port.** Identical-looking ports can differ; the spec sheet says how.

## Who this is for, and who can skip it

For anyone buying cables, docks, monitors or a laptop, or whose accessory underperforms. Only charging a phone with the supplied cable? Skip the detail — just do not expect that cable to run a display or move files quickly.

## The bottom line

Ask three questions — data speed, charging watts, video support — and check computer, cable and accessory agree. Buy the printed numbers, not the connector name.

## Frequently Asked Questions

### Is USB-C the same as USB4 or Thunderbolt?

No. USB-C is the connector shape. USB4 and Thunderbolt are data technologies that use that connector. A USB-C port might support only USB 2.0, or it might support USB4 or Thunderbolt.

### Why does my USB-C cable charge but not show a picture on my monitor?

The cable, the computer port, or both may lack video support. Many charging cables carry only USB 2.0 data and no display signal. You need a port with DisplayPort Alternate Mode, USB4 or Thunderbolt display support, plus a cable rated for it.

### Can a 240W cable make my laptop charge at 240W?

Only if the charger can supply that much and the laptop accepts it. Charging settles at the lowest limit among charger, cable and device, and the device may reduce power as the battery fills.

### What cable do I need for a fast external SSD?

Match the cable's Gbps rating to the drive and computer port. A 10Gbps drive needs a 10Gbps cable and port to reach its ceiling; a Thunderbolt or USB 40Gbps setup needs a suitably rated cable.

### Does a longer USB-C cable work as well as a short one?

Not always. High data rates are harder to sustain over long passive cables, which is why fast cables are often short and longer ones may be active designs. Check the rating for the exact length you are buying.

### How can I tell what my laptop's USB-C ports support?

Read the manufacturer's technical specifications for your exact model. Look for the data rate, charging support and display support for each port, and look for a Thunderbolt lightning symbol beside the port.

### Why does my SSD slow down when it is plugged into a hub or dock?

Everything on the hub shares one upstream link. On a 10Gbps hub, SSD, network adaptor and card reader divide that 10Gbps, so running them together slows each. Connect the SSD directly, or use a faster dock such as Thunderbolt 4 at 40Gbps.

### Why do my dock's USB ports drop to slow speeds when the monitor is connected?

Usually the DisplayPort Alternate Mode lane trade-off: all four high-speed lanes to the display leaves USB at USB 2.0 speeds, while keeping two lanes for USB reduces video bandwidth. Check whether the dock's display and USB specifications apply simultaneously.

## Sources

- [USB Power Delivery overview, including 240W support — USB-IF](https://www.usb.org/usb-charger-pd)
- [USB Type-C Cable and Connector Specification — USB-IF](https://www.usb.org/sites/default/files/USB%20Type-C%20Spec%20R2.0%20-%20August%202019_0.pdf) — electronically marked cables: full-featured and above-3A rules.
- [USB-C cables and connectors, certification and cable logos — USB-IF](https://www.usb.org/cable_connector)
- [Thunderbolt technology overview: Thunderbolt 4 and Thunderbolt 5 compared — Intel](https://www.intel.com/content/www/us/en/architecture-and-technology/thunderbolt/overview.html)
- [VESA brings DisplayPort to the USB Type-C connector: Alternate Mode lanes — VESA](https://www.displayport.org/pr/vesa-brings-displayport-new-usb-type-c-connector/)
- [Identify the ports on your Mac — Apple Support](https://support.apple.com/en-gb/109523)
