import type { Metadata } from "next";
import Link from "next/link";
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
    images: [
      {
        url: `${SITE_URL}/og-image.png`,
        width: 1200,
        height: 630,
        alt: `${SITE_NAME} — Practical AI Tools, Tech Guides & Reviews`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Contact | ${SITE_NAME}`,
    description: "Contact Tech & AI Tools Hub: send a question, correction or suggestion for a future AI and tech guide.",
    images: [
      {
        url: `${SITE_URL}/og-image.png`,
        alt: `${SITE_NAME} — Practical AI Tools, Tech Guides & Reviews`,
      },
    ],
  },
};

export default function ContactPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ContactPage",
        "@id": `${SITE_URL}/contact#webpage`,
        url: `${SITE_URL}/contact`,
        name: `Contact | ${SITE_NAME}`,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#organization` },
        inLanguage: "en-GB",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Contact", item: `${SITE_URL}/contact` },
        ],
      },
    ],
  };
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <p className="font-mono text-[13px] font-bold uppercase tracking-[0.22em] text-blue-700">Contact</p>
      <h1 className="font-display mt-5 text-balance text-4xl font-black leading-[1.05] tracking-tight text-[#111827] sm:text-5xl">Contact us</h1>
      <p className="mt-4 leading-relaxed text-slate-600">
        Have a question about an article, spotted a mistake, or want us to
        cover a tool or topic? Fill in the form below and it will open a
        ready-written draft in your email app — you send it from your own
        email account. This site has no mail server of its own, so nothing
        is sent or stored until you send the email yourself. You can also
        email us directly at{" "}
        <a href="mailto:iftikharbao63@gmail.com" className="inline-flex min-h-[44px] items-center font-semibold text-[#2563EB] hover:underline">iftikharbao63@gmail.com</a>.
        We read every message.
      </p>
      <div className="mt-6 rounded-2xl border border-[#E5E7EB] bg-white px-5 py-5 shadow-sm sm:px-6">
        <h2 className="font-display text-xl font-black tracking-tight text-[#111827]">What happens next</h2>
        <ol className="mt-2 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-slate-600">
          <li>You write the message below and it opens as a draft in your own email app.</li>
          <li>You check it and press send yourself — nothing reaches us until you do.</li>
          <li>We read every message. Corrections are checked against official sources before anything changes; topic suggestions go into the list we choose future guides from.</li>
        </ol>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          We do not promise a reply to every message, and we would rather say
          that plainly than invent a response time we might not keep.
        </p>
      </div>
      <div className="mt-6 rounded-2xl border border-[#E5E7EB] bg-white px-5 py-5 shadow-sm sm:px-6">
        <h2 className="font-display text-xl font-black tracking-tight text-[#111827]">Reporting a correction?</h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          Please include the article title or link, what is wrong, and where
          the correct information can be checked (ideally the tool&apos;s
          official documentation). We verify every report against official
          sources and correct confirmed errors — see our{" "}
          <Link href="/editorial-policy#corrections-policy" className="inline-flex min-h-[44px] items-center font-semibold text-[#2563EB] hover:underline">corrections policy</Link>.
        </p>
      </div>
      <div className="mt-8 rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-sm sm:p-8">
        <h2 className="font-display mb-5 text-2xl font-black tracking-tight text-[#111827]">Send a message</h2>
        <ContactForm />
      </div>
      <p className="mt-6 text-sm leading-relaxed text-slate-600">
        Please do not use this form for advertising, link exchanges or sales
        enquiries — those messages will not receive a reply.
      </p>
      <div className="mt-8 rounded-2xl border border-[#E5E7EB] bg-[#F1F5F9] px-5 py-5 sm:px-6">
        <p className="font-mono text-[13px] font-bold uppercase tracking-[0.18em] text-slate-600">More from Tech &amp; AI Tools Hub</p>
        <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
          <Link href="/about" className="inline-flex min-h-[44px] items-center text-sm font-semibold text-[#111827] hover:text-[#2563EB]">About the site</Link>
          <Link href="/editorial-policy" className="inline-flex min-h-[44px] items-center text-sm font-semibold text-[#111827] hover:text-[#2563EB]">Editorial Policy</Link>
          <Link href="/privacy-policy" className="inline-flex min-h-[44px] items-center text-sm font-semibold text-[#111827] hover:text-[#2563EB]">Privacy Policy</Link>
        </div>
      </div>
    </div>
  );
}
