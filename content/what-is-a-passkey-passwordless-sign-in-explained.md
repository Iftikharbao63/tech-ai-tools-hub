---
title: "What Is a Passkey? Passwordless Sign-In Explained"
slug: "what-is-a-passkey-passwordless-sign-in-explained"
image: "/images/what-is-a-passkey-passwordless-sign-in-explained.jpg"
imageAlt: "Original illustration of signing in with a passkey using a fingerprint instead of a password"
description: "What is a passkey? How passwordless sign-in works, how passkeys sync, what happens if you lose your phone, and how they compare with passwords and 2FA."
category: "Software & Apps"
updated: "2026-12-27"
date: "2026-12-16"
author: "Tech & AI Tools Hub Editorial Team"
readingTime: 7
excerpt: "Passkeys let you sign in with your fingerprint, face or device PIN instead of a password. This guide explains how they work, how they sync, what happens if you lose your phone, and where their limits are."
tags: "passkeys, passwordless sign-in, account security, two-factor authentication, FIDO"
featured: false
---

More websites and apps now offer sign-in with a passkey instead of a password, usually via a prompt just after you log in the old way. This guide explains what a passkey is, how it works, what happens if you lose your phone, and how it compares with passwords and two-factor authentication — so you can say yes, or no, with confidence.

## What Is a Passkey?

A passkey is a sign-in credential that replaces your password for a particular account. Instead of typing something memorised, you approve sign-in the way you unlock your device: fingerprint, face recognition or PIN. The FIDO Alliance, the industry group behind the standard, describes a passkey as a credential based on FIDO standards, stored on your phone or computer or in a hardware security key.

Two differences matter. There is nothing to remember or type. And there is no shared secret for a criminal to steal: the website never holds anything that could be used to sign in as you. That second point is the heart of how passkeys work.

## How Passkeys Work: Two Keys

Every passkey is a pair of mathematically linked keys, created by your device for one account on one website or app.

- The **private key** stays on your device or in your synced credential manager. It proves it is you and is never sent to the website.
- The **public key** is given to the website, which stores it with your account. As Apple puts it, the public key is not a secret; knowing it does not help anyone sign in.

Sign-in is a challenge and response. The website sends your device a one-off challenge. You unlock the device with fingerprint, face or PIN, authorising the private key to sign the challenge. The website checks the signature against its stored public key. If it matches, you are in.

Worked example: you choose "sign in with a passkey" at your email provider. Your phone checks the request comes from that site's genuine address, asks for your fingerprint, and signs the challenge. The site verifies it and lets you in — no password typed, private key never sent.

This is why passkeys resist phishing. A fake page on a lookalike address cannot use your passkey, because it is tied to the real site's address and your device will not offer it elsewhere. A password, by contrast, can be typed into the wrong page and then reused.

## Synced and Device-Bound Passkeys

**Synced passkeys** live in a credential manager — iCloud Keychain on Apple devices, Google Password Manager on Android and Chrome, Microsoft Password Manager, or some third-party managers — and sync, encrypted, to your other devices on the same account. Create one on your phone and it is available on your laptop. Apple notes that iCloud Keychain passkeys are encrypted and not visible to anyone, including Apple.

**Device-bound passkeys** stay on one device or hardware security key and do not sync; Microsoft describes them as stored only where created. They can suit high-security or work accounts, but losing that device means losing that passkey.

For most people, synced passkeys are the practical choice. If you use one of the [best free password managers](/blog/best-free-password-managers-2026), check whether it also stores passkeys, as several now do.

## What If You Lose Your Phone?

If passkeys are **synced**, losing one device is usually an inconvenience, not a disaster: sign in to your Apple, Google or Microsoft account on a replacement and they return. Apple states iCloud Keychain passkeys are recoverable even if you lose all devices, provided you can prove who you are. Keep recovery options — trusted number, recovery email, recovery key where offered — up to date.

If a passkey is **device-bound** to the lost phone, it is gone. You fall back on another method the account allows: a password, a code, or a second passkey on another device. Microsoft's guidance makes the same point: if you save a passkey on one device, create passkeys on your other devices too, as a digital spare key.

Creating a passkey normally does not delete your password: Google states adding one does not remove existing sign-in or recovery factors. Still protect that password — check it with our free [password strength checker](/tools/password-strength).

## Passkey vs Password vs 2FA

| | Password | Password + 2FA | Passkey |
| --- | --- | --- | --- |
| What you do | Type a memorised secret | Type a secret, then a code or approval | Approve with fingerprint, face or PIN |
| Phishing risk | High — type it into a fake page | Codes can be tricked out of you live | Designed to resist it; tied to the real site |
| If the site is breached | Leaked passwords can be reused | Password half can still leak | Site holds only a public key, useless for sign-in |
| To remember | Yes, ideally unique per account | Yes, plus managing codes | Nothing |
| Availability | Everywhere | Widely supported | Only where offered |

2FA still matters where passkeys are unavailable. But a passkey combines possessing your device with unlocking it, which is why Google says it bypasses the second step of 2-Step Verification. See [how to set up two-factor authentication](/blog/how-to-set-up-two-factor-authentication-2026) for accounts without passkeys.

## Where Passkeys Are Supported

Support is spreading but not universal, and changes over time. Google, Apple and Microsoft support passkeys for their own accounts and elsewhere, as do many large consumer services; your device usually prompts you when a site adds support.

There are minimum requirements. Google lists Windows 10, macOS Ventura or ChromeOS 109 or later on computers, Android 9 or iOS 16 or later on phones, or a FIDO2 hardware security key. Microsoft publishes similar minimums. On older devices, a strong unique password plus 2FA remains the best option.

## Setting Up a Passkey: Generic Steps

Screens vary, but the pattern is consistent:

1. Sign in normally, on a device you own and use regularly.
2. Open account security or sign-in settings and look for "passkey" or "passwordless sign-in"; some services prompt you after signing in.
3. Create the passkey, saving it to your synced credential manager so it reaches other devices.
4. Approve with fingerprint, face or PIN.
5. Sign out and back in once to confirm it works.
6. Start with important accounts: email, banking where offered, and your Apple, Google or Microsoft account itself.

Create passkeys only on your own devices — anyone who can unlock the device may use the passkey. Note also Google's warning that a new passkey may take up to seven days to appear at sign-in in some cases, so do not remove other methods in a hurry.

## Limits and Common Mistakes

- **Not every site supports them.** Passwords remain necessary for many accounts, so a password manager still earns its place.
- **Your device lock becomes critical.** A weak phone PIN undermines everything; use a strong passcode and biometrics where available.
- **Recovery depends on your main account.** Protect the account that syncs your passkeys first.
- **Shared devices need care.** Anyone who can unlock a family computer may use passkeys on it. Use separate profiles or skip passkeys there.
- **Work accounts may differ.** Employers can restrict allowed passkey types; follow their guidance.

## Who Should Use Them — and Who Can Wait

If your devices are current and your services offer passkeys, switching important accounts is worthwhile. If you use older devices, share your computer, or cannot keep recovery details current, waiting is reasonable — keep strong passwords and 2FA meanwhile.

## The Bottom Line

A passkey replaces a typed secret with two keys: a private key that stays with you and a public key the website stores. Start with email and your main platform account, save passkeys to a synced manager, keep recovery options current, and keep passwords plus 2FA for the rest.

Passkeys live inside a password manager or your browser's built-in vault — [password manager vs browser saving](/blog/password-managers-vs-browser-saving) explains how to choose between them.

## Frequently Asked Questions

### Do passkeys replace two-factor authentication?

Where you sign in with a passkey, usually yes: it already proves you hold and can unlock your device, so Google treats it as covering both steps. Keep 2FA on for password sign-ins and accounts without passkeys.

### Can a breached website leak my passkey?

It would only hold your public key, which cannot sign in. That contrasts with passwords, where leaked databases expose secrets criminals try elsewhere.

### Is my fingerprint or face sent to the website?

No. Biometrics unlock the private key on your device; the site receives only a signed response. Microsoft states biometric data stays on your device and is never shared with Microsoft.

### Can I use a passkey on someone else's computer?

Often, by scanning a QR code with your phone and approving there, so the passkey never moves to that machine. Availability depends on the service and browser.

### What if a site does not offer passkeys?

Use a long, unique password in a password manager and turn on 2FA if available. Both approaches will coexist for years while support spreads.

## Sources & Further Reading

- [FIDO Alliance: passkeys and passwordless authentication](https://fidoalliance.org/passkeys/)
- [Google Account Help: sign in with a passkey instead of a password](https://support.google.com/accounts/answer/13548313)
- [Apple Support: about the security of passkeys](https://support.apple.com/en-gb/102195)
- [Apple Support: use passkeys on iPhone](https://support.apple.com/guide/iphone/use-passkeys-to-sign-in-to-websites-and-apps-iphf538ea8d0/ios)
- [Microsoft Support: what are passkeys and why they matter](https://support.microsoft.com/en-gb/accounts-billing/security/what-are-passkeys-why-they-matter)
- [Microsoft Support: create and save a passkey](https://support.microsoft.com/en-gb/accounts-billing/security/create-save-passkey)
