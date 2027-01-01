"use client";

import { useEffect, useMemo, useState } from "react";
import QRCode from "qrcode";

/**
 * QR Code Generator.
 *
 * The QR code is drawn locally in this browser tab with the `qrcode`
 * library. Nothing you type — including a Wi-Fi password — is sent
 * anywhere, stored, or logged. There is no network request at all.
 */

type ContentType = "text" | "wifi" | "email" | "phone";
type WifiSecurity = "WPA" | "WEP" | "nopass";
type PhoneMode = "tel" | "sms";
type ErrorLevel = "L" | "M" | "Q" | "H";

const TABS: { id: ContentType; label: string }[] = [
  { id: "text", label: "URL / Text" },
  { id: "wifi", label: "Wi-Fi" },
  { id: "email", label: "Email" },
  { id: "phone", label: "Phone / SMS" },
];

const ERROR_LEVEL_INFO: Record<ErrorLevel, string> = {
  L: "Low — about 7% of the code can be damaged and it still scans. Smallest, simplest code.",
  M: "Medium — about 15% damage tolerance. A good default for screens and clean print.",
  Q: "Quartile — about 25% damage tolerance. Better for printed codes that may get scuffed.",
  H: "High — about 30% damage tolerance. Most resilient, but the code gets denser.",
};

/** Per-field input caps. A QR code itself holds at most a few
 *  thousand characters, so anything beyond these caps could never
 *  be encoded — and capping stops a multi-megabyte paste from
 *  freezing the tab. Over-cap input is trimmed with a plain notice. */
const FIELD_CAPS = {
  text: 3_000,
  ssid: 64,
  wifiPassword: 128,
  emailAddress: 254,
  emailSubject: 200,
  emailBody: 2_000,
  phoneNumber: 32,
  smsMessage: 1_000,
} as const;

/** Plain-address check for mailto:. Deliberately stricter than the
 *  full email grammar: characters such as / ; = ? & # % and spaces
 *  would corrupt or re-interpret the mailto URI, so they are
 *  rejected rather than encoded into something mail clients may
 *  read differently. Unicode letters are allowed. */
function isValidEmailAddress(address: string): boolean {
  if (address.length > 254) return false;
  const at = address.lastIndexOf("@");
  if (at <= 0 || at !== address.indexOf("@")) return false;
  const local = address.slice(0, at);
  const domain = address.slice(at + 1);
  if (local.length > 64) return false;
  if (!/^[\p{L}\p{N}._+-]+$/u.test(local)) return false;
  if (local.startsWith(".") || local.endsWith(".") || local.includes("..")) return false;
  return /^[\p{L}\p{N}](?:[\p{L}\p{N}-]*[\p{L}\p{N}])?(?:\.[\p{L}\p{N}](?:[\p{L}\p{N}-]*[\p{L}\p{N}])?)+$/u.test(
    domain,
  ) && /\.[\p{L}]{2,}$/u.test(domain);
}

/** Phone check for tel:/sms:. Formatting characters (spaces,
 *  hyphens, brackets, dots) are fine and are removed for the URI,
 *  but * and # are rejected outright — silently dropping them
 *  would change the number being dialled. Letters are rejected
 *  too. Requires a plausible 7–15 digits (15 is the E.164 maximum). */
function parsePhoneNumber(raw: string): { number: string } | { error: string } {
  const trimmed = raw.trim();
  if (/[*#]/.test(trimmed)) {
    return {
      error:
        "Numbers containing * or # cannot be put in a QR code safely, so they are not accepted here — removing them would change the number. Enter an ordinary phone number instead.",
    };
  }
  if (!/^\+?[\d\s().-]+$/.test(trimmed)) {
    return {
      error:
        "Use digits only, with an optional leading + for the country code. Spaces, hyphens and brackets are fine for readability.",
    };
  }
  const digits = trimmed.replace(/\D/g, "");
  if (digits.length < 7) {
    return { error: "That number looks too short — enter at least 7 digits, including the country code if you can." };
  }
  if (digits.length > 15) {
    return { error: "That number looks too long — phone numbers have at most 15 digits including the country code." };
  }
  return { number: `${trimmed.startsWith("+") ? "+" : ""}${digits}` };
}

/** Escape the characters that have special meaning in a WIFI: payload. */
function escapeWifi(value: string): string {
  return value.replace(/([\\;,:"])/g, "\\$1");
}

function hexToRgb(hex: string): [number, number, number] | null {
  const match = /^#?([0-9a-f]{6})$/i.exec(hex.trim());
  if (!match) return null;
  const n = parseInt(match[1], 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function relativeLuminance([r, g, b]: [number, number, number]): number {
  const channel = (v: number) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

const inputClass =
  "mt-2 w-full rounded-xl border border-[#e5e7eb] bg-white px-4 py-3 text-base text-slate-900 shadow-sm outline-none focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2";
const labelClass = "text-sm font-bold text-[#111827]";
const selectClass =
  "mt-1 block w-full rounded-xl border border-[#e5e7eb] bg-white px-3 py-2.5 text-base font-semibold text-slate-900 shadow-sm focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2";

export default function QrCodeGenerator() {
  const [tab, setTab] = useState<ContentType>("text");

  const [text, setText] = useState("");
  const [ssid, setSsid] = useState("");
  const [wifiPassword, setWifiPassword] = useState("");
  const [wifiSecurity, setWifiSecurity] = useState<WifiSecurity>("WPA");
  const [wifiHidden, setWifiHidden] = useState(false);
  const [emailAddress, setEmailAddress] = useState("");
  const [emailSubject, setEmailSubject] = useState("");
  const [emailBody, setEmailBody] = useState("");
  const [phoneMode, setPhoneMode] = useState<PhoneMode>("tel");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [smsMessage, setSmsMessage] = useState("");

  const [size, setSize] = useState(512);
  const [errorLevel, setErrorLevel] = useState<ErrorLevel>("M");
  const [foreground, setForeground] = useState("#111827");
  const [background, setBackground] = useState("#ffffff");

  const [dataUrl, setDataUrl] = useState("");
  const [dataUrlFor, setDataUrlFor] = useState("");
  const [qrError, setQrError] = useState("");
  const [status, setStatus] = useState("");
  const [capNotice, setCapNotice] = useState("");
  const [showWifiPassword, setShowWifiPassword] = useState(false);
  const [emailBlurred, setEmailBlurred] = useState(false);
  const [phoneBlurred, setPhoneBlurred] = useState(false);

  /** Setter that enforces a field cap with an honest notice instead
   *  of silently swallowing the excess. */
  const capped =
    (setter: (value: string) => void, cap: number, label: string) =>
    (value: string) => {
      if (value.length > cap) {
        setter(value.slice(0, cap).replace(/[\uD800-\uDBFF]$/, ""));
        setCapNotice(
          `${label} is limited to ${cap.toLocaleString()} characters here — a QR code cannot hold more — so the extra text was not kept.`,
        );
      } else {
        setter(value);
        setCapNotice((notice) => (notice.startsWith(label) ? "" : notice));
      }
    };

  /** Switching tabs starts fresh: a status or cap notice from the
   *  previous tab, and its blurred-field error state, must not
   *  carry over and greet the user on the new tab (or on return). */
  const switchTab = (next: ContentType) => {
    if (next === tab) return;
    setTab(next);
    setStatus("");
    setCapNotice("");
    setEmailBlurred(false);
    setPhoneBlurred(false);
  };

  const payload = useMemo(() => {
    switch (tab) {
      case "text":
        return text.trim();
      case "wifi": {
        if (!ssid) return "";
        if (wifiSecurity !== "nopass" && !wifiPassword) return "";
        // SSID is not trimmed: leading/trailing spaces can be part of
        // the real network name.
        const parts = [`T:${wifiSecurity}`, `S:${escapeWifi(ssid)}`];
        if (wifiSecurity !== "nopass" && wifiPassword) parts.push(`P:${escapeWifi(wifiPassword)}`);
        if (wifiHidden) parts.push("H:true");
        return `WIFI:${parts.join(";")};;`;
      }
      case "email": {
        const address = emailAddress.trim();
        // Validate before interpolating: characters such as / ; = ?
        // & # % or spaces in the address would corrupt the mailto
        // URI. Query values use encodeURIComponent so spaces stay
        // spaces (URLSearchParams would encode them as "+", which
        // mail clients show literally).
        if (!isValidEmailAddress(address)) return "";
        const params: string[] = [];
        if (emailSubject.trim())
          params.push(`subject=${encodeURIComponent(emailSubject.trim())}`);
        if (emailBody.trim())
          params.push(`body=${encodeURIComponent(emailBody.trim())}`);
        return `mailto:${address}${params.length ? `?${params.join("&")}` : ""}`;
      }
      case "phone": {
        if (!phoneNumber.trim()) return "";
        const parsed = parsePhoneNumber(phoneNumber);
        if ("error" in parsed) return "";
        const number = parsed.number;
        if (phoneMode === "tel") return `tel:${number}`;
        return smsMessage.trim()
          ? `sms:${number}?&body=${encodeURIComponent(smsMessage.trim())}`
          : `sms:${number}`;
      }
    }
  }, [tab, text, ssid, wifiPassword, wifiSecurity, wifiHidden, emailAddress, emailSubject, emailBody, phoneMode, phoneNumber, smsMessage]);

  // Corrupting characters are flagged straight away; an ordinary
  // half-typed address is only flagged once the field loses focus.
  const emailError =
    tab === "email" &&
    emailAddress.trim() &&
    (/[/;=?&#%\s]/.test(emailAddress.trim()) || emailBlurred) &&
    !isValidEmailAddress(emailAddress.trim())
      ? "That email address does not look valid. Use a plain address like name@example.com — characters such as / ; = ? & # and spaces cannot be used here because they would break the mail link inside the code."
      : "";

  const phoneParsed = phoneNumber.trim() ? parsePhoneNumber(phoneNumber) : null;
  const phoneError =
    tab === "phone" &&
    phoneParsed &&
    "error" in phoneParsed &&
    (phoneBlurred || /[*#\p{L}]/u.test(phoneNumber) || phoneNumber.replace(/\D/g, "").length > 15)
      ? phoneParsed.error
      : "";

  /** What is shown on the page. The Wi-Fi password is masked with a
   *  fixed-length mask (so even its length is not revealed); the
   *  real password is still inside the QR code itself, which is
   *  how phones join the network. */
  const displayPayload =
    tab === "wifi" && wifiSecurity !== "nopass" && wifiPassword
      ? payload.replace(`P:${escapeWifi(wifiPassword)}`, "P:••••••••")
      : payload;

  const currentQrKey = [payload, size, errorLevel, foreground, background].join("\u0000");
  const qrUpToDate = Boolean(dataUrl) && dataUrlFor === currentQrKey;

  useEffect(() => {
    let cancelled = false;
    if (!payload) {
      setDataUrl("");
      setDataUrlFor("");
      setQrError("");
      return;
    }
    // Debounced so fast typing or a large paste does not redraw the
    // code on every keystroke.
    const timer = setTimeout(() => {
      QRCode.toDataURL(payload, {
        width: size,
        margin: 2,
        errorCorrectionLevel: errorLevel,
        color: { dark: foreground, light: background },
      })
        .then((url) => {
          if (cancelled) return;
          setDataUrl(url);
          setDataUrlFor(currentQrKey);
          setQrError("");
        })
        .catch(() => {
          if (cancelled) return;
          setDataUrl("");
          setDataUrlFor("");
          setQrError(
            "That content is too long to fit in a QR code at this error-correction level. Shorten it, or choose a lower level (L or M) to make room."
          );
        });
    }, 250);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [payload, size, errorLevel, foreground, background, currentQrKey]);

  const contrast = useMemo(() => {
    const fg = hexToRgb(foreground);
    const bg = hexToRgb(background);
    if (!fg || !bg) return null;
    const lFg = relativeLuminance(fg);
    const lBg = relativeLuminance(bg);
    const ratio = (Math.max(lFg, lBg) + 0.05) / (Math.min(lFg, lBg) + 0.05);
    return { ratio, inverted: lFg > lBg };
  }, [foreground, background]);

  const copyPayload = async () => {
    if (!payload) return;
    try {
      await navigator.clipboard.writeText(payload);
      setStatus(
        tab === "wifi" && wifiSecurity !== "nopass"
          ? "QR content copied — it includes your Wi-Fi password, so paste it carefully."
          : "QR content copied to your clipboard.",
      );
    } catch {
      setStatus("Copy was blocked by your browser. The content is shown below to copy manually (the Wi-Fi password stays masked there).");
    }
  };

  return (
    <div>
      <div role="group" aria-label="QR code content type" className="flex flex-wrap gap-2">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            aria-pressed={tab === t.id}
            onClick={() => switchTab(t.id)}
            className={`min-h-10 rounded-full px-4 py-2 text-sm font-bold shadow-sm ring-1 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 ${
              tab === t.id
                ? "bg-[#111827] text-white ring-[#111827]"
                : "bg-white text-slate-700 ring-slate-200 hover:text-blue-700 hover:ring-blue-300"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div aria-live="polite">
        {capNotice && (
          <p className="mt-4 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm leading-relaxed text-amber-900">
            {capNotice}
          </p>
        )}
      </div>

      <div className="mt-6 grid min-w-0 gap-8 md:grid-cols-[minmax(0,1fr)_auto]">
        <div className="min-w-0">
          {tab === "text" && (
            <div>
              <label htmlFor="qr-text" className={labelClass}>URL or text</label>
              <textarea
                id="qr-text"
                value={text}
                onChange={(e) => capped(setText, FIELD_CAPS.text, "URL or text")(e.target.value)}
                rows={4}
                autoComplete="off"
                spellCheck={false}
                placeholder="https://example.com — or any text you like"
                className={inputClass}
              />
              <p className="mt-2 text-[13px] leading-relaxed text-slate-500">
                Tip: include <code className="font-mono text-[13px]">https://</code> so phones open it as a link.
              </p>
            </div>
          )}

          {tab === "wifi" && (
            <div className="space-y-4">
              <div>
                <label htmlFor="qr-ssid" className={labelClass}>Network name (SSID)</label>
                <input id="qr-ssid" type="text" value={ssid} onChange={(e) => capped(setSsid, FIELD_CAPS.ssid, "Network name")(e.target.value)} autoComplete="off" spellCheck={false} placeholder="Your Wi-Fi network name" className={inputClass} />
                {new TextEncoder().encode(ssid).length > 32 && (
                  <p role="alert" className="mt-2 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm leading-relaxed text-amber-900">
                    Network names (SSIDs) are at most 32 bytes — emoji and accented letters count as several bytes each — so this name is longer than a real network can have. Check it before printing.
                  </p>
                )}
              </div>
              <div>
                <label htmlFor="qr-wifi-security" className={labelClass}>Security</label>
                <select id="qr-wifi-security" value={wifiSecurity} onChange={(e) => { const next = e.target.value as WifiSecurity; setWifiSecurity(next); if (next === "nopass") { setWifiPassword(""); setShowWifiPassword(false); } }} className={selectClass}>
                  <option value="WPA">WPA / WPA2 / WPA3 (most networks)</option>
                  <option value="WEP">WEP (old networks)</option>
                  <option value="nopass">No password (open network)</option>
                </select>
              </div>
              {wifiSecurity !== "nopass" && (
                <div>
                  <label htmlFor="qr-wifi-password" className={labelClass}>Wi-Fi password</label>
                  <div className="flex items-start gap-2">
                    <input id="qr-wifi-password" type={showWifiPassword ? "text" : "password"} value={wifiPassword} onChange={(e) => capped(setWifiPassword, FIELD_CAPS.wifiPassword, "Wi-Fi password")(e.target.value)} autoComplete="off" spellCheck={false} placeholder="Network password" className={inputClass} />
                    <button
                      type="button"
                      aria-pressed={showWifiPassword}
                      onClick={() => setShowWifiPassword((shown) => !shown)}
                      className="mt-2 inline-flex min-h-10 shrink-0 items-center rounded-xl border border-[#e5e7eb] bg-white px-3 py-2 text-sm font-bold text-slate-700 shadow-sm transition hover:border-blue-300 hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                    >
                      {showWifiPassword ? "Hide" : "Show"}
                    </button>
                  </div>
                  <p className="mt-2 text-[13px] leading-relaxed text-slate-500">
                    Masked on this page and in the summary below. The real password is still inside the QR code itself — that is how phones join the network.
                  </p>
                  {wifiSecurity === "WPA" && wifiPassword.length > 0 && (wifiPassword.length < 8 || wifiPassword.length > 63) && (
                    <p role="alert" className="mt-2 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm leading-relaxed text-amber-900">
                      WPA passwords are 8–63 characters. This one is {wifiPassword.length}, so phones will likely reject the code when joining — check for a typo.
                    </p>
                  )}
                </div>
              )}
              <label className="flex min-h-10 cursor-pointer items-center gap-3 text-sm font-semibold text-slate-700">
                <input
                  type="checkbox"
                  checked={wifiHidden}
                  onChange={(e) => setWifiHidden(e.target.checked)}
                  className="h-5 w-5 rounded border-slate-300 accent-[#2563EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                />
                Hidden network (SSID is not broadcast)
              </label>
              <p className="text-[13px] leading-relaxed text-slate-500">
                Anyone who scans the code can join the network, and the password is readable inside the code itself — treat a printed Wi-Fi QR like the password written down.
              </p>
            </div>
          )}

          {tab === "email" && (
            <div className="space-y-4">
              <div>
                <label htmlFor="qr-email" className={labelClass}>Email address</label>
                <input id="qr-email" type="email" onBlur={() => setEmailBlurred(true)} aria-describedby={emailError ? "qr-email-error" : undefined} aria-invalid={emailError ? true : undefined} value={emailAddress} onChange={(e) => { if (!e.target.value.trim()) setEmailBlurred(false); capped(setEmailAddress, FIELD_CAPS.emailAddress, "Email address")(e.target.value); }} autoComplete="off" spellCheck={false} placeholder="name@example.com" className={inputClass} />
              </div>
              {emailError && (
                <p id="qr-email-error" role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-relaxed text-red-800">
                  {emailError}
                </p>
              )}
              <div>
                <label htmlFor="qr-email-subject" className={labelClass}>Subject <span className="font-semibold text-slate-500">(optional)</span></label>
                <input id="qr-email-subject" type="text" value={emailSubject} onChange={(e) => capped(setEmailSubject, FIELD_CAPS.emailSubject, "Subject")(e.target.value)} autoComplete="off" placeholder="What the email is about" className={inputClass} />
              </div>
              <div>
                <label htmlFor="qr-email-body" className={labelClass}>Message <span className="font-semibold text-slate-500">(optional)</span></label>
                <textarea id="qr-email-body" value={emailBody} onChange={(e) => capped(setEmailBody, FIELD_CAPS.emailBody, "Email message")(e.target.value)} rows={3} autoComplete="off" placeholder="Pre-filled message text" className={inputClass} />
              </div>
            </div>
          )}

          {tab === "phone" && (
            <div className="space-y-4">
              <div>
                <label htmlFor="qr-phone-mode" className={labelClass}>Action</label>
                <select id="qr-phone-mode" value={phoneMode} onChange={(e) => setPhoneMode(e.target.value as PhoneMode)} className={selectClass}>
                  <option value="tel">Call this number</option>
                  <option value="sms">Send an SMS to this number</option>
                </select>
              </div>
              <div>
                <label htmlFor="qr-phone" className={labelClass}>Phone number</label>
                <input id="qr-phone" type="tel" onBlur={() => setPhoneBlurred(true)} aria-describedby={phoneError ? "qr-phone-error" : undefined} aria-invalid={phoneError ? true : undefined} value={phoneNumber} onChange={(e) => { if (!e.target.value.trim()) setPhoneBlurred(false); capped(setPhoneNumber, FIELD_CAPS.phoneNumber, "Phone number")(e.target.value); }} autoComplete="off" spellCheck={false} placeholder="+92 300 1234567" className={inputClass} />
                <p className="mt-2 text-[13px] leading-relaxed text-slate-500">
                  Include the country code (for example +92) so it works from anywhere.
                </p>
                {phoneError && (
                  <p id="qr-phone-error" role="alert" className="mt-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-relaxed text-red-800">
                    {phoneError}
                  </p>
                )}
              </div>
              {phoneMode === "sms" && (
                <div>
                  <label htmlFor="qr-sms" className={labelClass}>Message <span className="font-semibold text-slate-500">(optional)</span></label>
                  <textarea id="qr-sms" value={smsMessage} onChange={(e) => capped(setSmsMessage, FIELD_CAPS.smsMessage, "SMS message")(e.target.value)} rows={3} autoComplete="off" placeholder="Pre-filled text message" className={inputClass} />
                </div>
              )}
            </div>
          )}

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="qr-size" className={labelClass}>Download size</label>
              <select id="qr-size" value={size} onChange={(e) => setSize(Number(e.target.value))} className={selectClass}>
                <option value={256}>256 × 256 px (small)</option>
                <option value={512}>512 × 512 px (recommended)</option>
                <option value={1024}>1024 × 1024 px (print)</option>
              </select>
            </div>
            <div>
              <label htmlFor="qr-error-level" className={labelClass}>Error correction</label>
              <select id="qr-error-level" value={errorLevel} onChange={(e) => setErrorLevel(e.target.value as ErrorLevel)} className={selectClass}>
                <option value="L">L — Low</option>
                <option value="M">M — Medium</option>
                <option value="Q">Q — Quartile</option>
                <option value="H">H — High</option>
              </select>
              <p className="mt-2 text-[13px] leading-relaxed text-slate-500">{ERROR_LEVEL_INFO[errorLevel]}</p>
            </div>
            <div>
              <label htmlFor="qr-foreground" className={labelClass}>Code colour</label>
              <div className="mt-1 flex items-center gap-3">
                <input id="qr-foreground" type="color" value={foreground} onChange={(e) => setForeground(e.target.value)} className="h-11 w-14 cursor-pointer rounded-xl border border-[#e5e7eb] bg-white p-1 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2" />
                <span className="font-mono text-[13px] font-semibold uppercase text-slate-600">{foreground}</span>
              </div>
            </div>
            <div>
              <label htmlFor="qr-background" className={labelClass}>Background colour</label>
              <div className="mt-1 flex items-center gap-3">
                <input id="qr-background" type="color" value={background} onChange={(e) => setBackground(e.target.value)} className="h-11 w-14 cursor-pointer rounded-xl border border-[#e5e7eb] bg-white p-1 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2" />
                <span className="font-mono text-[13px] font-semibold uppercase text-slate-600">{background}</span>
              </div>
            </div>
          </div>

          {contrast && (contrast.ratio < 3 || contrast.inverted) && (
            <p role="status" className="mt-4 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm leading-relaxed text-amber-900">
              {contrast.inverted
                ? "This code is inverted (light on dark). Many scanners expect a dark code on a light background and may refuse to read it — swap the colours to be safe."
                : `Low contrast (${contrast.ratio.toFixed(1)}:1). Scanners need a clear dark-on-light difference; below about 3:1 many phones will struggle. Darken the code colour or lighten the background.`}
            </p>
          )}
        </div>

        <div className="flex min-w-0 w-full flex-col items-center">
          <div className="flex aspect-square w-full max-w-64 items-center justify-center rounded-2xl border border-[#e5e7eb] bg-[#FAFBFD] p-3 shadow-sm">
            {dataUrl ? (
              // eslint-disable-next-line @next/next/no-img-element -- data URL generated locally
              <img src={dataUrl} alt="Generated QR code preview" width={256} height={256} className="h-full w-full object-contain" />
            ) : (
              <p className="px-4 text-center text-sm leading-relaxed text-slate-500">
                {qrError ? "No code to show yet." : "Your QR code will appear here as you type."}
              </p>
            )}
          </div>

          {qrError && (
            <p role="alert" className="mt-4 w-full max-w-64 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-relaxed text-red-800">
              {qrError}
            </p>
          )}

          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {qrUpToDate ? (
              <a
                href={dataUrl}
                download={`qr-code-${size}.png`}
                className="inline-flex min-h-10 items-center rounded-xl bg-[#2563EB] px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
              >
                Download PNG ({size}px)
              </a>
            ) : (
              <button type="button" disabled className="inline-flex min-h-10 cursor-not-allowed items-center rounded-xl bg-[#2563EB] px-4 py-2.5 text-sm font-bold text-white opacity-50 shadow-sm">
                Download PNG ({size}px)
              </button>
            )}
            <button
              type="button"
              onClick={copyPayload}
              disabled={!payload}
              className="inline-flex min-h-10 items-center rounded-xl border border-[#e5e7eb] bg-white px-4 py-2 text-sm font-bold text-slate-700 shadow-sm transition enabled:hover:border-blue-300 enabled:hover:text-blue-700 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              Copy QR content
            </button>
          </div>
          {payload && !qrUpToDate && !qrError && (
            <p className="mt-3 text-center text-[13px] font-medium text-slate-500" aria-live="polite">Updating code…</p>
          )}
          <p className="mt-3 min-h-5 text-center text-[13px] font-medium text-slate-500" aria-live="polite">{status}</p>
        </div>
      </div>

      {payload && (
        <div className="mt-6 rounded-2xl border border-[#e5e7eb] bg-[#FAFBFD] p-4 sm:p-5">
          <p className="text-[13px] font-bold uppercase tracking-widest text-slate-500">Exactly what the code contains</p>
          <p className="mt-2 break-all font-mono text-[13px] leading-relaxed text-slate-700">{displayPayload}</p>
          {tab === "wifi" && wifiSecurity !== "nopass" && wifiPassword && (
            <p className="mt-2 text-[13px] leading-relaxed text-slate-500">
              Your Wi-Fi password is masked here so it is not readable on screen, but it is inside the QR code itself — anyone who scans the code can join the network.
            </p>
          )}
        </div>
      )}

      <p className="mt-5 flex items-center gap-2 text-[13px] leading-relaxed text-slate-500">
        <span aria-hidden="true" className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-700">✓</span>
        Generated only in your browser — nothing is uploaded, stored, or logged, and the code never expires.
      </p>
    </div>
  );
}
