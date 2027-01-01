"use client";

import { useEffect, useRef, useState } from "react";

// Recipient for the mailto draft this form composes. Submitting opens a
// ready-written draft in the visitor's own email app addressed here;
// nothing is sent or stored until the visitor sends that email.
const CONTACT_EMAIL = "iftikharbao63@gmail.com";

const TOPICS = [
  "Question about an article",
  "Correction to an article",
  "Topic or tool suggestion",
  "Other",
] as const;

export function ContactForm() {
  const [draftReady, setDraftReady] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");
  const [invalidField, setInvalidField] = useState<"name" | "email" | "message" | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState<string>(TOPICS[0]);
  const [message, setMessage] = useState("");
  const [composed, setComposed] = useState("");
  const statusRef = useRef<HTMLParagraphElement>(null);
  const returnFocusRef = useRef(false);

  // The form is replaced on submit; move focus to the status message
  // so keyboard/screen-reader users land on the outcome.
  useEffect(() => {
    if (draftReady) statusRef.current?.focus();
  }, [draftReady]);

  // "Write another message" unmounts itself and remounts the form;
  // land focus on the (cleared) message field, not on <body>.
  useEffect(() => {
    if (!draftReady && returnFocusRef.current) {
      returnFocusRef.current = false;
      document.getElementById("contact-message")?.focus();
    }
  }, [draftReady]);

  function buildDraft() {
    // Single-line fields: strip CR/LF so a crafted name/email cannot
    // inject extra headers/lines into the mailto subject or body.
    const cleanName = name.replace(/[\r\n]+/g, " ").trim().slice(0, 100);
    const cleanEmail = email.replace(/[\r\n\s]+/g, "").slice(0, 254);
    const subject = `[Tech & AI Tools Hub] ${topic} — ${cleanName}`;
    const body = [
      `Name: ${cleanName}`,
      `Email: ${cleanEmail}`,
      `Topic: ${topic}`,
      "",
      "Message:",
      message.trim(),
    ].join("\n");
    return { subject, body };
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const fail = (field: "name" | "email" | "message", msg: string) => {
      setError(msg);
      setInvalidField(field);
      document.getElementById(`contact-${field}`)?.focus();
    };
    if (!name.trim()) return fail("name", "Please fill in your name.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return fail("email", "Please enter a valid email address.");
    }
    if (!message.trim()) return fail("message", "Please write a message.");
    setError("");
    setInvalidField(null);
    const { subject, body } = buildDraft();
    setComposed(`Subject: ${subject}\n\n${body}`);
    const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
    setDraftReady(true);
  }

  async function copyMessage() {
    try {
      await navigator.clipboard.writeText(composed);
      setError("");
      setCopied(true);
    } catch {
      setError("Copy didn't work in this browser — please select the text manually.");
    }
  }

  if (draftReady) {
    return (
      <div>
        <p ref={statusRef} tabIndex={-1} role="status" className="rounded-2xl border border-blue-100 bg-blue-50 px-5 py-4 text-sm font-semibold text-blue-900 outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2">
          Your message is ready as a draft in your email app. Please send it
          from there — nothing has been sent yet, and this site has not
          received or stored your message.
        </p>
        <p className="mt-3 text-sm text-slate-600">
          If your email app didn&apos;t open, you can copy the message below
          and paste it into an email yourself.
        </p>
        <pre tabIndex={0} role="region" aria-label="Composed message" className="mt-3 max-h-64 overflow-auto whitespace-pre-wrap rounded-xl border border-[#E5E7EB] bg-[#F1F5F9] px-4 py-3 text-[13px] leading-relaxed text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600">
          {composed}
        </pre>
        <div className="mt-4 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={copyMessage}
            className="inline-flex min-h-[44px] items-center rounded-xl bg-[#2563EB] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#1d4ed8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
          >
            {copied ? "Copied" : "Copy message"}
          </button>
          <button
            type="button"
            onClick={() => {
              returnFocusRef.current = true;
              setDraftReady(false);
              setCopied(false);
              setError("");
              setMessage("");
            }}
            className="inline-flex min-h-[44px] items-center rounded-xl border border-[#E5E7EB] bg-white px-5 py-2.5 text-sm font-bold text-slate-700 shadow-sm transition hover:bg-[#F1F5F9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
          >
            Write another message
          </button>
        </div>
        <span aria-live="polite" role="status" className="sr-only">
          {copied ? "Message copied to clipboard." : ""}
        </span>
        {error && <p role="alert" className="mt-2 text-sm font-medium text-red-600">{error}</p>}
      </div>
    );
  }

  const inputCls =
    "w-full rounded-xl border border-[#E5E7EB] bg-[#FAFBFD] px-4 py-3 text-base text-slate-900 outline-none transition focus:border-[#2563EB] focus:bg-white focus:ring-4 focus:ring-blue-100";

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      <div>
        <label htmlFor="contact-name" className="mb-1.5 block text-sm font-semibold text-[#111827]">Your name</label>
        <input id="contact-name" autoComplete="name" maxLength={100} value={name} onChange={(e) => { setName(e.target.value); if (invalidField === "name") { setInvalidField(null); setError(""); } }} placeholder="Your name" className={inputCls} aria-invalid={invalidField === "name"} aria-describedby={invalidField === "name" ? "contact-error" : undefined} />
      </div>
      <div>
        <label htmlFor="contact-email" className="mb-1.5 block text-sm font-semibold text-[#111827]">Email address</label>
        <input id="contact-email" type="email" autoComplete="email" maxLength={254} value={email} onChange={(e) => { setEmail(e.target.value); if (invalidField === "email") { setInvalidField(null); setError(""); } }} placeholder="you@example.com" className={inputCls} aria-invalid={invalidField === "email"} aria-describedby={invalidField === "email" ? "contact-error" : undefined} />
      </div>
      <div>
        <label htmlFor="contact-topic" className="mb-1.5 block text-sm font-semibold text-[#111827]">Topic</label>
        <select id="contact-topic" value={topic} onChange={(e) => setTopic(e.target.value)} className={inputCls}>
          {TOPICS.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="contact-message" className="mb-1.5 block text-sm font-semibold text-[#111827]">Message</label>
        <textarea id="contact-message" rows={6} maxLength={5000} value={message} onChange={(e) => { setMessage(e.target.value); if (invalidField === "message") { setInvalidField(null); setError(""); } }} placeholder="How can we help?" className={inputCls} aria-invalid={invalidField === "message"} aria-describedby={invalidField === "message" ? "contact-error" : undefined} />
      </div>
      {error && <p id="contact-error" role="alert" className="text-sm font-medium text-red-600">{error}</p>}
      <button type="submit" className="inline-flex min-h-[44px] items-center rounded-xl bg-[#2563EB] px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#1d4ed8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2">
        Open in my email app
      </button>
      <p className="text-[13px] leading-relaxed text-slate-600">
        This form does not send your message itself. It prepares a draft in
        your email app, and you send it from your own email account. We do
        not receive or store anything you type here until you send the email
        yourself. This form is for reader enquiries only. We do not sell
        products or services through this site.
      </p>
    </form>
  );
}
