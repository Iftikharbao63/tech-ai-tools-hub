import type { Metadata } from "next";
import { CATEGORIES, SITE_NAME, SITE_URL, formatDate, getAllArticles } from "@/lib/articles";

export const metadata: Metadata = {
  title: "About the Author",
  description:
    "About the Tech & AI Tools Hub Editorial Team: who writes our AI and technology guides, what we cover, and the editorial standards we follow.",
  alternates: { canonical: `${SITE_URL}/author` },
  openGraph: {
    title: `About the Author | ${SITE_NAME}`,
    description:
      "About the Tech & AI Tools Hub Editorial Team: who writes our AI and technology guides, what we cover, and the editorial standards we follow.",
    url: `${SITE_URL}/author`,
    type: "website",
  },
};

export default function AuthorPage() {
  const articles = getAllArticles();
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">About the Author</h1>
      <p className="mt-3 text-sm text-slate-500">Last updated: 11 December 2026</p>
      <div className="article-body mt-6">
        <p>
          Articles on Tech &amp; AI Tools Hub are written by the{" "}
          <strong>Tech &amp; AI Tools Hub Editorial Team</strong> — a small
          team that writes about practical technology for everyday readers.
          We write under the team name because the work is collaborative:
          articles are researched, drafted and reviewed by the team together,
          rather than by a single named writer.
        </p>
        <h2>What we cover</h2>
        <ul>
          <li><strong>AI Tools:</strong> what the most useful AI assistants and apps can actually do, and how to use them well.</li>
          <li><strong>Tech Guides:</strong> simple explanations of technology, from artificial intelligence to online safety.</li>
          <li><strong>Software &amp; Apps:</strong> free and affordable tools for editing photos and videos, writing, and getting organised.</li>
          <li><strong>How-To:</strong> step-by-step tutorials you can follow in a few minutes.</li>
          <li><strong>Reviews:</strong> honest comparisons that focus on real use, not hype.</li>
          <li><strong>Tech News:</strong> what is changing in technology, and what it means for everyday work.</li>
        </ul>
        <h2>How we work</h2>
        <p>
          We write in plain English, show practical steps, and say clearly
          when a tool has limits. We check facts against official
          documentation before publishing, and we update articles when tools
          and features change. AI tools may help with drafting, but every
          article is reviewed by a human editor before it is published.
        </p>
        <p>
          We do not claim qualifications, degrees or professional titles we
          do not hold, and we do not present ourselves as experts in fields
          outside technology. Our articles are general information, not
          professional advice.
        </p>
        <h2>Editorial standards</h2>
        <p>
          Our full standards — how we choose topics, research articles,
          handle corrections, and stay independent from advertisers — are set
          out in our <a href="/editorial-policy">Editorial Policy</a>. In
          short: we write original content, we do not invent tests, results
          or credentials, and no advertiser influences what we write.
        </p>
        <h2>Contact the team</h2>
        <p>
          Questions, corrections or suggestions for a future guide? Please
          use our <a href="/contact">contact page</a>. We read every message.
          You can also learn more about the site on our{" "}
          <a href="/about">About page</a>.
        </p>
        <h2>Articles by the Editorial Team</h2>
        <p>
          Every article on this site is written by the Editorial Team. The
          full archive is listed below, grouped by category — {articles.length}{" "}
          articles in total.
        </p>
        {CATEGORIES.map((category) => {
          const inCategory = articles.filter((a) => a.category === category);
          if (inCategory.length === 0) return null;
          return (
            <div key={category}>
              <h3>
                {category} ({inCategory.length})
              </h3>
              <ul>
                {inCategory.map((article) => (
                  <li key={article.slug}>
                    <a href={`/blog/${article.slug}`}>{article.title}</a> —{" "}
                    {formatDate(article.date)} · {article.readingTime} min read
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
}
