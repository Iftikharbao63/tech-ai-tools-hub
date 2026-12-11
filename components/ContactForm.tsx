"use client";

import { useState } from "react";

// The site does not publish a contact email address, so no recipient is
// set here. When the site owner publishes a contact address, set it below
// and the form will address the draft to it automatically.
const CONTACT_EMAIL = "";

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
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState<string>(TOPICS[0]);
  const [message, setMessage] = useState("");
  const [composed, setComposed] = useState("");

  function buildDraft() {
    const subject = `[Tech & AI Tools Hub] ${topic} — ${name.trim()}`;
    const body = [
      `Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      `Topic: ${topic}`,
      "",
      "Message:",
      message.trim(),
    ].join("\n");
    return { subject, body };
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !message.trim()) {
      setError("Please fill in your name and message.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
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
      setCopied(true);
    } catch {
      setError("Copy didn't work in this browser — please select the text manually.");
    }
  }

  if (draftReady) {
    return (
      <div>
        <p role="status" className="rounded-lg bg-blue-50 px-4 py-4 text-sm font-semibold text-blue-900">
          Your message is ready as a draft in your email app. Please send it
          from there — nothing has been sent yet, and this site has not
          received or stored your message.
        </p>
        <p className="mt-3 text-sm text-slate-600">
          If your email app didn&apos;t open, you can copy the message below
          and paste it into an email yourself.
        </p>
        <pre className="mt-3 max-h-64 overflow-auto whitespace-pre-wrap rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-xs text-slate-700">
          {composed}
        </pre>
        <div className="mt-4 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={copyMessage}
            className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-blue-700"
          >
            {copied ? "Copied" : "Copy message"}
          </button>
          <button
            type="button"
            onClick={() => {
              setDraftReady(false);
              setCopied(false);
              setMessage("");
            }}
            className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-bold text-slate-700 hover:bg-slate-50"
          >
            Write another message
          </button>
        </div>
        {error && <p className="mt-2 text-sm font-medium text-red-600">{error}</p>}
      </div>
    );
  }

  const inputCls =
    "w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100";

  return (
    <form onSubmit={submit} noValidate className="space-y-4">
      <div>
        <label htmlFor="contact-name" className="mb-1 block text-sm font-bold text-slate-900">Your name</label>
        <input id="contact-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" className={inputCls} />
      </div>
      <div>
        <label htmlFor="contact-email" className="mb-1 block text-sm font-bold text-slate-900">Email address</label>
        <input id="contact-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className={inputCls} />
      </div>
      <div>
        <label htmlFor="contact-topic" className="mb-1 block text-sm font-bold text-slate-900">Topic</label>
        <select id="contact-topic" value={topic} onChange={(e) => setTopic(e.target.value)} className={inputCls}>
          {TOPICS.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="contact-message" className="mb-1 block text-sm font-bold text-slate-900">Message</label>
        <textarea id="contact-message" rows={6} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="How can we help?" className={inputCls} />
      </div>
      {error && <p className="text-sm font-medium text-red-600">{error}</p>}
      <button type="submit" className="rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-bold text-white hover:bg-blue-700">
        Open in my email app
      </button>
      <p className="text-xs leading-relaxed text-slate-500">
        This form does not send your message itself. It prepares a draft in
        your email app, and you send it from your own email account. We do
        not receive or store anything you type here until you send the email
        yourself. This form is for reader enquiries only. We do not sell
        products or services through this site.
      </p>
    </form>
  );
}
