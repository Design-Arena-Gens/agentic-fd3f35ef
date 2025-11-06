import { Metadata } from "next";
import Link from "next/link";
import { ArticleCard } from "../../components/ArticleCard";
import { AdSlot } from "../../components/ad-slot";
import { getArticleSummaries } from "../../data/articles";

export const metadata: Metadata = {
  title: "Research Library",
  description:
    "Browse Evergreen Prosperity Journal's library of long-form guides on sustainable living, ethical finance, regenerative design, and climate-resilient leadership.",
  alternates: {
    canonical: "/articles",
  },
};

export default function ArticlesPage() {
  const articles = getArticleSummaries();
  const categories = Array.from(new Set(articles.map((article) => article.category)));

  return (
    <div className="bg-white py-16 dark:bg-slate-950">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-3xl space-y-4">
            <h1 className="text-4xl font-bold tracking-tight text-slate-900 dark:text-white">Research Library</h1>
            <p className="text-base text-slate-600 dark:text-slate-300">
              Every article combines original reporting, practitioner interviews, and implementation frameworks. Expect 2,000+ words of value,
              clear semantic structure, and ad placements that never compromise the reader experience. Use the category navigator to explore
              by theme.
            </p>
            <div className="flex flex-wrap gap-2 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-300">
              {categories.map((category) => (
                <span key={category} className="rounded-full border border-slate-200 px-4 py-2 dark:border-slate-700">
                  {category}
                </span>
              ))}
            </div>
          </div>
          <div className="flex w-full flex-col gap-4 lg:w-80">
            {/* AdSense Slot: article-list-sidebar */}
            <AdSlot slotId="article-list-sidebar" className="h-40 w-full rounded-2xl" />
            <div className="rounded-2xl border border-slate-200 bg-white p-5 text-sm shadow-sm dark:border-slate-800 dark:bg-slate-900/60">
              <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-300">Editorial Highlights</h2>
              <p className="mt-3 text-slate-600 dark:text-slate-300">
                Our articles average {Math.round(articles.reduce((sum, item) => sum + item.wordCount, 0) / articles.length)} words, giving you depth
                without fluff. Bookmark this library or subscribe below for weekly releases.
              </p>
              <Link
                href="/contact"
                className="mt-4 inline-flex items-center justify-center rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700 dark:bg-slate-200 dark:text-slate-900 dark:hover:bg-white"
              >
                Pitch a collaboration
              </Link>
            </div>
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {articles.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-8 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900/60">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">Need download-ready formats?</h2>
          <p className="mt-4 text-sm text-slate-600 dark:text-slate-300">
            We transform these guides into gated content upgrades, lead-generation assets, and investor packets tailored to your go-to-market
            strategy.
          </p>
          <Link
            href="/contact"
            className="mt-6 inline-flex items-center justify-center rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:text-slate-900 dark:border-slate-700 dark:text-slate-200 dark:hover:border-slate-500"
          >
            Let&apos;s design together
          </Link>
        </div>
      </div>
    </div>
  );
}
