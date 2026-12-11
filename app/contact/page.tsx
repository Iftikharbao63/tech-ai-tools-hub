import type { Metadata } from "next";
import { SITE_NAME, SITE_URL } from "@/lib/articles";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Tech & AI Tools Hub: send a question, correction or suggestion for a future AI and tech guide.",
  alternates: { canonical: `${SITE_URL}/contact` },
  openGraph: {
    title: `Contact | ${SITE_NAME}`,
    description:
      "Contact Tech & AI Tools Hub: send a question, correction or suggestion for a future AI and tech guide.",
    url: `${SITE_URL}/contact`,
    type: "website",
  },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:py-14">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#2563EB]">Contact</p>
      <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl">Contact us</h1>
      <p className="mt-4 leading-relaxed text-slate-600">
        Have a question about an article, spotted a mistake, or want us to
        cover a tool or topic? Fill in the form below and it will open a
        ready-written draft in your email app — you send it from your own
        email account. This site has no mail server of its own, so nothing
        is sent or stored until you send the email yourself.
      </p>
      <div className="mt-8 rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-sm sm:p-8">
        <h2 className="mb-5 text-lg font-bold text-[#111827]">Send a message</h2>
        <ContactForm />
      </div>
      <p className="mt-6 text-sm text-slate-500">
        Please do not use this form for advertising, link exchanges or sales
        enquiries — those messages will not receive a reply.
      </p>
      <div className="mt-8 rounded-2xl border border-[#E5E7EB] bg-[#F1F5F9] px-5 py-5 sm:px-6">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-500">More from Tech &amp; AI Tools Hub</p>
        <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
          <a href="/about" className="text-sm font-semibold text-[#111827] hover:text-[#2563EB]">About the site</a>
          <a href="/editorial-policy" className="text-sm font-semibold text-[#111827] hover:text-[#2563EB]">Editorial Policy</a>
          <a href="/privacy-policy" className="text-sm font-semibold text-[#111827] hover:text-[#2563EB]">Privacy Policy</a>
        </div>
      </div>
    </div>
  );
}
