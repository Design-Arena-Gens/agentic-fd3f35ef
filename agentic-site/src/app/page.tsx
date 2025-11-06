import Link from "next/link";
import { AdSlot } from "../components/ad-slot";
import { ArticleCard } from "../components/ArticleCard";
import { getArticleSummaries } from "../data/articles";

const categories = [
  "Sustainable Architecture",
  "Sustainable Finance",
  "Regenerative Agriculture",
  "Circular Economy",
  "Future of Work",
  "Sustainable Travel",
  "Sustainable Supply Chain",
  "Clean Energy",
  "Wellness & Leadership",
  "Community Impact",
  "Conscious Retail",
  "Inclusive Innovation",
  "Sustainable Hospitality",
  "Sustainable Logistics",
  "Personal Finance",
  "Industrial Transition",
  "Climate Intelligence",
  "Brand Strategy",
];

export default function Home() {
  const articles = getArticleSummaries();
  const featured = articles.slice(0, 3);
  const latest = articles.slice(3, 12);

  return (
    <div className="bg-white dark:bg-slate-950">
      <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-br from-slate-50 via-white to-emerald-50 py-16 dark:border-slate-800 dark:from-slate-900 dark:via-slate-950 dark:to-slate-900">
        <div className="mx-auto flex max-w-6xl flex-col gap-12 px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:items-center">
            <div className="space-y-6">
              <span className="inline-flex items-center rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-emerald-700 dark:border-emerald-500/40 dark:bg-emerald-500/10 dark:text-emerald-200">
                Trusted insights for AdSense-ready publishers
              </span>
              <h1 className="text-4xl font-black tracking-tight text-slate-900 sm:text-5xl dark:text-white">
                Evergreen Prosperity Journal
              </h1>
              <p className="text-lg leading-relaxed text-slate-600 dark:text-slate-300">
                We publish original, evidence-based playbooks for conscious builders, investors, and operators who align prosperity with
                planetary boundaries. Every article is engineered for clarity, ad-friendly formatting, and high-impact storytelling that
                satisfies Google AdSense guidelines.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/articles"
                  className="inline-flex items-center rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-700 dark:bg-slate-200 dark:text-slate-900 dark:hover:bg-white"
                >
                  Explore the knowledge library
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center rounded-full border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:text-slate-900 dark:border-slate-700 dark:text-slate-200 dark:hover:border-slate-500"
                >
                  Partner with our editorial lab
                </Link>
              </div>
            </div>
            <div className="space-y-6">
              {/* AdSense Slot: hero-rectangle */}
              <AdSlot slotId="hero-rectangle" className="min-h-[160px] w-full rounded-2xl bg-white/60 dark:bg-slate-950" />
              <div className="rounded-2xl border border-slate-200 bg-white/90 p-6 shadow-sm backdrop-blur-lg dark:border-slate-800 dark:bg-slate-900/60">
                <h2 className="text-base font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-300">Featured Coverage</h2>
                <ul className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-300">
                  {featured.map((article) => (
                    <li key={article.slug} className="flex items-start gap-3">
                      <span className="mt-1 h-2 w-2 rounded-full bg-emerald-500" />
                      <Link href={`/articles/${article.slug}`} className="font-semibold text-slate-800 hover:text-emerald-600 dark:text-slate-100">
                        {article.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          <div className="flex flex-wrap gap-3 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-300">
            {categories.map((category) => (
              <span
                key={category}
                className="rounded-full border border-slate-200 bg-white px-4 py-2 transition hover:border-emerald-200 hover:text-emerald-600 dark:border-slate-700 dark:bg-slate-900/60"
              >
                {category}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-white py-16 dark:border-slate-800 dark:bg-slate-950">
        <div className="mx-auto flex max-w-6xl flex-col gap-12 px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Latest Research &amp; Playbooks</h2>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                Each article ranges between 2,000 and 3,000 words and follows premium editorial standards to keep your AdSense reviewers
                satisfied.
              </p>
            </div>
            {/* AdSense Slot: latest-leaderboard */}
            <AdSlot slotId="latest-leaderboard" className="hidden rounded-2xl lg:flex lg:min-h-[120px] lg:min-w-[320px]" />
          </div>
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {latest.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-emerald-600 py-16 text-slate-900 dark:bg-emerald-500">
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-8 px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-3xl font-bold tracking-tight text-white">Monetize with Confidence</h2>
          <p className="text-center text-base leading-relaxed text-emerald-50">
            Evergreen Prosperity Journal is structured with compliant ad densities, semantic HTML5 hierarchy, and clear reader journey cues.
            Our editorial team balances storytelling, citations, and monetization to meet Google AdSense’s highest bar for quality.
          </p>
          <div className="flex w-full flex-col gap-4 rounded-2xl border border-white/30 bg-white/10 p-8 backdrop-blur">
            <div className="grid gap-4 text-sm text-white sm:grid-cols-2">
              <div>
                <span className="block text-xs font-semibold uppercase tracking-wide text-emerald-100">Ad Placements</span>
                <p>Header leaderboard, sidebar rectangles, in-article displays, and footer banners with clear labelling.</p>
              </div>
              <div>
                <span className="block text-xs font-semibold uppercase tracking-wide text-emerald-100">Technical Excellence</span>
                <p>Optimised for under two-second load times, mobile-first layouts, and accessible typography.</p>
              </div>
              <div>
                <span className="block text-xs font-semibold uppercase tracking-wide text-emerald-100">Content Depth</span>
                <p>Original reporting, practitioner toolkits, and repeatable frameworks to reduce bounce rates.</p>
              </div>
              <div>
                <span className="block text-xs font-semibold uppercase tracking-wide text-emerald-100">Compliance Ready</span>
                <p>Structured metadata, legal disclosures, and cookie-compliant UX ready for AdSense approval teams.</p>
              </div>
            </div>
            <Link
              href="/about"
              className="self-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-emerald-700 shadow-md transition hover:bg-emerald-50"
            >
              Meet the editorial collective
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200 bg-white py-16 dark:border-slate-800 dark:bg-slate-950">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[2fr_1fr] lg:px-8">
          <div className="space-y-6 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900/60">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              Editorial Standards &amp; AdSense Compliance Checklist
            </h2>
            <ul className="space-y-4 text-sm text-slate-600 dark:text-slate-300">
              <li>
                <span className="font-semibold text-slate-800 dark:text-slate-100">Semantic structure:</span> HTML5 landmarks, ARIA labels,
                and content grouping ensuring AdSense bots interpret page intent accurately.
              </li>
              <li>
                <span className="font-semibold text-slate-800 dark:text-slate-100">Ad-to-content ratio:</span> Preconfigured slots maintain
                a respectful balance while keeping manual insertion simple.
              </li>
              <li>
                <span className="font-semibold text-slate-800 dark:text-slate-100">Original insights:</span> Proprietary frameworks,
                step-by-step toolkits, and verified external references for authority.
              </li>
              <li>
                <span className="font-semibold text-slate-800 dark:text-slate-100">User experience:</span> Fast load times, legible typography,
                and inclusive colour contrast tuned for mobile-first design.
              </li>
              <li>
                <span className="font-semibold text-slate-800 dark:text-slate-100">Compliance guardrails:</span> Cookie consent messaging and
                policy documentation reflecting GDPR and CCPA expectations.
              </li>
            </ul>
          </div>
          <div className="space-y-6">
            {/* AdSense Slot: home-sidebar-rectangle */}
            <AdSlot slotId="home-sidebar-rectangle" className="w-full rounded-2xl" />
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/60">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-300">Need bespoke content?</h3>
              <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
                Our editorial studio co-produces whitepapers, lead magnets, and nurture sequences tuned for ethical brands.
              </p>
              <Link
                href="/contact"
                className="mt-4 inline-flex items-center justify-center rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700 dark:bg-slate-200 dark:text-slate-900 dark:hover:bg-white"
              >
                Start a project
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
