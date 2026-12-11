# Tech & AI Tools Hub

A clean, fast, AdSense-ready tech blog — **Tech & AI Tools Hub**.

- Practical guides, honest reviews and simple explanations of AI tools and technology.
- **Static Next.js site (App Router, TypeScript, Tailwind). No database, no login, no checkout, no admin.**
- Articles are Markdown files in `content/` — add a file, rebuild, and the article, sitemap entry and related-article links appear automatically.
- **Separate from the user's 8 KYC marketplace sites.** No content about buying/selling verified accounts, and no links to those sites.

## Pages

| Route | What it is |
| --- | --- |
| `/` | Homepage — hero, search, featured articles, category cards, latest articles, newsletter signup (frontend only) |
| `/blog` | Article listing with search (`?q=`) and category filter (`?category=`) |
| `/blog/[slug]` | Individual article — meta, reading time, author, date, FAQ, related articles, JSON-LD |
| `/about` | About the blog |
| `/contact` | Contact form (frontend only, validates and shows a confirmation) |
| `/privacy-policy` | Privacy Policy — includes Google AdSense / third-party cookies and advertising disclosure |
| `/terms` | Terms of Service |
| `/disclaimer` | Disclaimer |
| `/sitemap.xml` | Sitemap (15 URLs at launch) — static file in `public/` |
| `/robots.txt` | Robots file in `public/` |
| `/ads.txt` | AdSense ads.txt in `public/` — **placeholder publisher ID, replace before applying** |

## SEO / AdSense readiness

- Unique title + meta description + Open Graph + Twitter + canonical on **every** page (Next.js Metadata API).
- JSON-LD: Organization + WebSite on the homepage, BlogPosting + FAQPage on every article.
- Semantic HTML, one H1 per page, proper H2/H3 hierarchy, sitemap, robots, ads.txt.
- Responsive, light theme, no placeholder / lorem ipsum, no coming-soon pages.
- Canonical base URL is `NEXT_PUBLIC_SITE_URL` (default `https://techaitools.blog`). Change it in Vercel environment variables to the real custom domain.

## Launch content (8 articles, 2026-12-11)

| Article | Category | Body words |
| --- | --- | --- |
| 10 Best Free AI Tools for Productivity in 2026 | AI Tools | 1,188 |
| ChatGPT vs Claude vs Gemini: Which AI Assistant Is Best in 2026? | AI Tools | 1,191 |
| How to Use AI Tools to Write Better Emails (Step-by-Step Guide) | How-To | 1,069 |
| 7 Best Free Photo Editing Apps for Beginners in 2026 | Software & Apps | 1,049 |
| What Is Artificial Intelligence? A Simple Guide for Beginners | Tech Guides | 1,178 |
| How to Stay Safe Online: 10 Essential Cybersecurity Tips for 2026 | Tech Guides | 1,197 |
| Best Free Video Editing Software for Windows and Mac in 2026 | Reviews | 1,145 |
| How AI Is Changing Everyday Work: Tools, Tips and Real Examples | Tech News | 1,081 |

Every article has headings, lists, practical tips and a Frequently Asked Questions section.

## Run locally

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build — must pass before deploying
npm start
```

## Deploy to Vercel (free hosting)

Vercel is **not connected yet** — nothing has been deployed. Two ways, once it is connected:

**Option A — Vercel dashboard (easiest, no CLI):**
1. Push this folder to a GitHub repository.
2. In Vercel: **Add New → Project → Import** the repo.
3. Framework preset: **Next.js** (auto-detected). No build-command changes needed.
4. Add environment variable `NEXT_PUBLIC_SITE_URL` = your custom domain (e.g. `https://techaitools.blog`).
5. Deploy. Vercel gives a free `*.vercel.app` URL immediately.

**Option B — Vercel CLI:**
```bash
npm install -g vercel
vercel login
vercel        # link the project, then deploy a preview
vercel --prod # deploy to production
```

## Before applying for Google AdSense

1. **Custom domain (required).** AdSense does not accept a free `*.vercel.app` subdomain alone — buy/connect a custom domain in Vercel (Project Settings → Domains) and set `NEXT_PUBLIC_SITE_URL` to it, then redeploy so canonicals, sitemap and robots point at the real domain.
2. **Replace the ads.txt placeholder.** In `public/ads.txt`, replace `pub-0000000000000000` with your real AdSense publisher ID.
3. **Publish and wait.** Keep the site live and add a few more articles if you can; AdSense review usually takes a few days, sometimes 2–4 weeks.
4. **Do not click your own ads** once they are live, and do not put AdSense code on the KYC marketplace sites.

## Adding a new article

1. Create `content/your-slug.md` with the same frontmatter as the existing files (`title`, `slug`, `description`, `category`, `date`, `author`, `readingTime`, `excerpt`, `featured`).
2. Write 900+ words in Markdown, ending with a `## Frequently Asked Questions` section.
3. Regenerate `public/sitemap.xml` (re-run the generator in the build notes, or add the new URL by hand) and rebuild.
4. Deploy via Vercel — a Git push auto-deploys if the repo is connected.
