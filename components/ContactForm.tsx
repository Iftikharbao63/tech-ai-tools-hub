"use client";

import { useState } from "react";

export function ContactForm() {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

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
    setSent(true);
  }

  if (sent) {
    return (
      <p role="status" className="rounded-lg bg-green-50 px-4 py-4 text-sm font-semibold text-green-800">
        Thank you, {name.trim()}. Your message has been noted. We read every
        message and aim to reply within a few working days.
      </p>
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
        <label htmlFor="contact-message" className="mb-1 block text-sm font-bold text-slate-900">Message</label>
        <textarea id="contact-message" rows={6} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="How can we help?" className={inputCls} />
      </div>
      {error && <p className="text-sm font-medium text-red-600">{error}</p>}
      <button type="submit" className="rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-bold text-white hover:bg-blue-700">
        Send message
      </button>
      <p className="text-xs text-slate-500">
        This form is for reader enquiries only. We do not sell products or services through this site.
      </p>
    </form>
  );
}
