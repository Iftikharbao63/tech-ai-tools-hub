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
  "mt-2 w-full rounded-xl border border-[#e5e7eb] bg-white px-4 py-3 text-base text-slate-900 shadow-sm outline-none placeholder:text-slate-500 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2";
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
  const [qrError, setQrError] = useState("");
  const [status, setStatus] = useState("");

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
        // Validate before interpolating: an unencoded "?" or spaces in
        // the address would corrupt the mailto URI. Query values use
        // encodeURIComponent so spaces stay spaces (URLSearchParams
        // would encode them as "+", which mail clients show literally).
        if (!/^[^\s@?&#]+@[^\s@?&#]+\.[^\s@?&#]+$/.test(address)) return "";
        const params: string[] = [];
        if (emailSubject.trim())
          params.push(`subject=${encodeURIComponent(emailSubject.trim())}`);
        if (emailBody.trim())
          params.push(`body=${encodeURIComponent(emailBody.trim())}`);
        return `mailto:${address}${params.length ? `?${params.join("&")}` : ""}`;
      }
      case "phone": {
        // Keep only dialable characters: letters or "#" would truncate
        // or invalidate the tel:/sms: URI.
        const number = phoneNumber.replace(/[^+0-9]/g, "").replace(/(?!^)\+/g, "");
        if (!number || number === "+") return "";
        if (phoneMode === "tel") return `tel:${number}`;
        return smsMessage.trim()
          ? `sms:${number}?&body=${encodeURIComponent(smsMessage.trim())}`
          : `sms:${number}`;
      }
    }
  }, [tab, text, ssid, wifiPassword, wifiSecurity, wifiHidden, emailAddress, emailSubject, emailBody, phoneMode, phoneNumber, smsMessage]);

  useEffect(() => {
    let cancelled = false;
    if (!payload) {
      setDataUrl("");
      setQrError("");
      return;
    }
    QRCode.toDataURL(payload, {
      width: size,
      margin: 2,
      errorCorrectionLevel: errorLevel,
      color: { dark: foreground, light: background },
    })
      .then((url) => {
        if (cancelled) return;
        setDataUrl(url);
        setQrError("");
      })
      .catch(() => {
        if (cancelled) return;
        setDataUrl("");
        setQrError(
          "That content is too long to fit in a QR code at this error-correction level. Shorten it, or choose a lower level (L or M) to make room."
        );
      });
    return () => {
      cancelled = true;
    };
  }, [payload, size, errorLevel, foreground, background]);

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
      setStatus("QR content copied to your clipboard.");
    } catch {
      setStatus("Copy was blocked by your browser. Select the content text below and copy it manually.");
    }
  };

  return (
    <div>
      <div role="tablist" aria-label="QR code content type" className="flex flex-wrap gap-2">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            onClick={() => setTab(t.id)}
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

      <div className="mt-6 grid gap-8 md:grid-cols-[1fr_auto]">
        <div>
          {tab === "text" && (
            <div>
              <label htmlFor="qr-text" className={labelClass}>URL or text</label>
              <textarea
                id="qr-text"
                value={text}
                onChange={(e) => setText(e.target.value)}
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
                <input id="qr-ssid" type="text" value={ssid} onChange={(e) => setSsid(e.target.value)} autoComplete="off" spellCheck={false} placeholder="Your Wi-Fi network name" className={inputClass} />
              </div>
              <div>
                <label htmlFor="qr-wifi-security" className={labelClass}>Security</label>
                <select id="qr-wifi-security" value={wifiSecurity} onChange={(e) => setWifiSecurity(e.target.value as WifiSecurity)} className={selectClass}>
                  <option value="WPA">WPA / WPA2 / WPA3 (most networks)</option>
                  <option value="WEP">WEP (old networks)</option>
                  <option value="nopass">No password (open network)</option>
                </select>
              </div>
              {wifiSecurity !== "nopass" && (
                <div>
                  <label htmlFor="qr-wifi-password" className={labelClass}>Wi-Fi password</label>
                  <input id="qr-wifi-password" type="text" value={wifiPassword} onChange={(e) => setWifiPassword(e.target.value)} autoComplete="off" spellCheck={false} placeholder="Network password" className={inputClass} />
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
                <input id="qr-email" type="email" value={emailAddress} onChange={(e) => setEmailAddress(e.target.value)} autoComplete="off" spellCheck={false} placeholder="name@example.com" className={inputClass} />
              </div>
              <div>
                <label htmlFor="qr-email-subject" className={labelClass}>Subject <span className="font-semibold text-slate-500">(optional)</span></label>
                <input id="qr-email-subject" type="text" value={emailSubject} onChange={(e) => setEmailSubject(e.target.value)} autoComplete="off" placeholder="What the email is about" className={inputClass} />
              </div>
              <div>
                <label htmlFor="qr-email-body" className={labelClass}>Message <span className="font-semibold text-slate-500">(optional)</span></label>
                <textarea id="qr-email-body" value={emailBody} onChange={(e) => setEmailBody(e.target.value)} rows={3} autoComplete="off" placeholder="Pre-filled message text" className={inputClass} />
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
                <input id="qr-phone" type="tel" value={phoneNumber} onChange={(e) => setPhoneNumber(e.target.value)} autoComplete="off" spellCheck={false} placeholder="+92 300 1234567" className={inputClass} />
                <p className="mt-2 text-[13px] leading-relaxed text-slate-500">
                  Include the country code (for example +92) so it works from anywhere.
                </p>
              </div>
              {phoneMode === "sms" && (
                <div>
                  <label htmlFor="qr-sms" className={labelClass}>Message <span className="font-semibold text-slate-500">(optional)</span></label>
                  <textarea id="qr-sms" value={smsMessage} onChange={(e) => setSmsMessage(e.target.value)} rows={3} autoComplete="off" placeholder="Pre-filled text message" className={inputClass} />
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
            <p role="alert" className="mt-4 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm leading-relaxed text-amber-900">
              {contrast.inverted
                ? "This code is inverted (light on dark). Many scanners expect a dark code on a light background and may refuse to read it — swap the colours to be safe."
                : `Low contrast (${contrast.ratio.toFixed(1)}:1). Scanners need a clear dark-on-light difference; below about 3:1 many phones will struggle. Darken the code colour or lighten the background.`}
            </p>
          )}
        </div>

        <div className="flex flex-col items-center">
          <div className="flex h-64 w-64 items-center justify-center rounded-2xl border border-[#e5e7eb] bg-[#FAFBFD] p-3 shadow-sm">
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
            <p role="alert" className="mt-4 max-w-64 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-relaxed text-red-800">
              {qrError}
            </p>
          )}

          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {dataUrl ? (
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
          <p className="mt-3 min-h-5 text-center text-[13px] font-medium text-slate-500" aria-live="polite">{status}</p>
        </div>
      </div>

      {payload && (
        <div className="mt-6 rounded-2xl border border-[#e5e7eb] bg-[#FAFBFD] p-4 sm:p-5">
          <p className="text-[13px] font-bold uppercase tracking-widest text-slate-500">Exactly what the code contains</p>
          <p className="mt-2 break-all font-mono text-[13px] leading-relaxed text-slate-700">{payload}</p>
        </div>
      )}

      <p className="mt-5 flex items-center gap-2 text-[13px] leading-relaxed text-slate-500">
        <span aria-hidden="true" className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-700">✓</span>
        Generated only in your browser — nothing is uploaded, stored, or logged, and the code never expires.
      </p>
    </div>
  );
}
