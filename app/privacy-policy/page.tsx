import type { Metadata } from "next";
import Link from "next/link";
import { SITE_NAME, SITE_URL } from "@/lib/articles";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for Tech & AI Tools Hub: what data we do and do not collect, and how cookies and Google AdSense advertising would work if introduced.",
  alternates: { canonical: `${SITE_URL}/privacy-policy` },
  openGraph: {
    title: `Privacy Policy | ${SITE_NAME}`,
    description:
      "Privacy Policy for Tech & AI Tools Hub: what data we do and do not collect, and how cookies and advertising would work if introduced.",
    url: `${SITE_URL}/privacy-policy`,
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
    title: `Privacy Policy | ${SITE_NAME}`,
    description: "Privacy Policy for Tech & AI Tools Hub: what data we do and do not collect, and how cookies and advertising would work if introduced.",
    images: [
      {
        url: `${SITE_URL}/og-image.png`,
        alt: `${SITE_NAME} — Practical AI Tools, Tech Guides & Reviews`,
      },
    ],
  },
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <p className="font-mono text-[13px] font-bold uppercase tracking-[0.22em] text-blue-700">Legal · Privacy</p>
      <h1 className="font-display mt-5 text-balance text-4xl font-black leading-[1.05] tracking-tight text-[#111827] sm:text-5xl">Privacy Policy</h1>
      <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-[13px] font-semibold text-slate-600 ring-1 ring-slate-200/80 shadow-sm">
        <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" aria-hidden="true" />
        Last updated: 11 December 2026
      </p>
      <nav aria-label="On this page" className="mt-6 rounded-2xl border border-[#E5E7EB] bg-white px-5 py-4 shadow-sm sm:px-6">
        <p className="font-mono text-[13px] font-bold uppercase tracking-[0.18em] text-slate-600">On this page</p>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
          <li><a href="#information-we-collect" className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#2563EB] hover:underline">Information we collect</a></li>
          <li><a href="#cookies-and-advertising" className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#2563EB] hover:underline">Cookies and advertising</a></li>
          <li><a href="#consent" className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#2563EB] hover:underline">Consent</a></li>
          <li><a href="#analytics" className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#2563EB] hover:underline">Analytics</a></li>
          <li><a href="#links-to-other-websites" className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#2563EB] hover:underline">Links to other websites</a></li>
          <li><a href="#children-s-privacy" className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#2563EB] hover:underline">Children’s privacy</a></li>
          <li><a href="#your-choices" className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#2563EB] hover:underline">Your choices</a></li>
          <li><a href="#changes-to-this-policy" className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#2563EB] hover:underline">Changes to this policy</a></li>
          <li><a href="#contact" className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#2563EB] hover:underline">Contact</a></li>
        </ul>
      </nav>
      <div className="article-body mt-6 rounded-2xl border border-[#E5E7EB] bg-white px-5 py-6 shadow-sm sm:px-8 sm:py-8">
        <p>
          Tech &amp; AI Tools Hub (“we”, “us”, “our”) operates this website.
          This Privacy Policy explains what information we collect, how we use
          it, and the choices you have. By using this site, you agree to this policy.
        </p>
        <h2 id="information-we-collect" className="scroll-mt-24">Information we collect</h2>
        <p>
          We collect very little information directly. Our contact form does
          not send or store anything itself: it opens a draft in your own
          email app, and we only receive your name, email address and message
          if you choose to send that email. We use them only to reply to you.
        </p>
        <p>
          Our newsletter is not yet available, so we do not currently collect
          email addresses for it. When a newsletter launches, this policy
          will be updated to explain what is collected and how to unsubscribe.
        </p>
        <p>
          We do not ask for passwords, payment details or government ID, and we
          do not sell personal information to anyone.
        </p>
        <h2 id="cookies-and-advertising" className="scroll-mt-24">Cookies and advertising</h2>
        <div className="mb-4 rounded-xl border border-blue-100 bg-blue-50 px-4 py-4">
          <p>
            This website itself currently sets no cookies, runs no analytics,
            and displays no advertising. There is nothing to opt out of while
            that is the case.
          </p>
        </div>
        <p>
          In the future, this site may display ads through Google AdSense.
          If and when that happens, Google and its partners may use cookies
          and similar technologies to show ads that are relevant to you, to
          measure ad performance, and to prevent fraud. Third-party vendors,
          including Google, use cookies to serve ads based on your prior
          visits to this website or other websites.
        </p>
        <p>
          Google’s use of advertising cookies enables it and its partners to
          serve ads to you based on your visit to this site and/or other sites
          on the internet. You may opt out of personalised advertising by
          visiting Google Ads Settings at <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer">adssettings.google.com<span className="sr-only"> (opens in new tab)</span></a>. You may also
          opt out of a third-party vendor’s use of cookies for personalised
          advertising by visiting <a href="https://aboutads.info/choices" target="_blank" rel="noopener noreferrer">aboutads.info/choices<span className="sr-only"> (opens in new tab)</span></a>. You can learn more in
          Google’s Privacy &amp; Terms at <a href="https://policies.google.com/technologies/ads" target="_blank" rel="noopener noreferrer">policies.google.com/technologies/ads<span className="sr-only"> (opens in new tab)</span></a>.
        </p>
        <h2 id="consent" className="scroll-mt-24">Consent</h2>
        <p>
          No tracking consent banner is shown on this site, because no
          tracking currently runs — we set no cookies, use no analytics, and
          show no advertising. If tracking or advertising is added in the
          future, we will ask for your consent first where required, and this
          policy will be updated to explain what is collected and how to opt
          out. For personalised advertising specifically, you can opt out at
          any time through Google Ads Settings at <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer">adssettings.google.com<span className="sr-only"> (opens in new tab)</span></a> or
          at <a href="https://aboutads.info/choices" target="_blank" rel="noopener noreferrer">aboutads.info/choices<span className="sr-only"> (opens in new tab)</span></a>, as described above — opting out does not
          remove advertising from the site, but the ads you see will no
          longer be personalised.
        </p>
        <h2 id="analytics" className="scroll-mt-24">Analytics</h2>
        <p>
          We currently use no analytics tool on this site. We do not track
          individual readers, and we do not record which articles you read.
          If we add analytics in the future, this policy will be updated to
          name the tool and explain what aggregate information it collects.
        </p>
        <h2 id="links-to-other-websites" className="scroll-mt-24">Links to other websites</h2>
        <p>
          Our articles may link to other websites, such as the official websites
          of tools we review. We are not responsible for the privacy practices
          of those websites. Please read their privacy policies when you visit them.
        </p>
        <h2 id="children-s-privacy" className="scroll-mt-24">Children’s privacy</h2>
        <p>
          This site is intended for readers aged 16 and over. We do not knowingly
          collect personal information from children under 16.
        </p>
        <h2 id="your-choices" className="scroll-mt-24">Your choices</h2>
        <p>
          You can disable cookies in your browser settings and ask us to
          delete a message you sent us by contacting us through the contact page.
        </p>
        <h2 id="changes-to-this-policy" className="scroll-mt-24">Changes to this policy</h2>
        <p>
          We may update this Privacy Policy from time to time. The “last updated”
          date at the top of this page will change when we do, and the new
          policy will apply from that date.
        </p>
        <h2 id="contact" className="scroll-mt-24">Contact</h2>
        <p>
          If you have any questions about this Privacy Policy, please contact us
          through our <Link href="/contact">contact page</Link>.
        </p>
      </div>
      <div className="mt-8 rounded-2xl border border-[#E5E7EB] bg-[#F1F5F9] px-5 py-5 sm:px-6">
        <p className="font-mono text-[13px] font-bold uppercase tracking-[0.18em] text-slate-600">More from Tech &amp; AI Tools Hub</p>
        <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
          <Link href="/terms" className="inline-flex min-h-[44px] items-center text-sm font-semibold text-[#111827] hover:text-[#2563EB]">Terms of Service</Link>
          <Link href="/disclaimer" className="inline-flex min-h-[44px] items-center text-sm font-semibold text-[#111827] hover:text-[#2563EB]">Disclaimer</Link>
          <Link href="/contact" className="inline-flex min-h-[44px] items-center text-sm font-semibold text-[#111827] hover:text-[#2563EB]">Contact us</Link>
        </div>
      </div>
    </div>
  );
}
