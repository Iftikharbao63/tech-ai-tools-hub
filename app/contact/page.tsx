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
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">Contact us</h1>
      <p className="mt-3 leading-relaxed text-slate-600">
        Have a question about an article, spotted a mistake, or want us to cover
        a tool or topic? Send us a message using the form below. We read every
        message and aim to reply within a few working days.
      </p>
      <div className="mt-8 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <ContactForm />
      </div>
      <p className="mt-6 text-sm text-slate-500">
        Please do not use this form for advertising, link exchanges or sales
        enquiries — those messages will not receive a reply.
      </p>
    </div>
  );
}
