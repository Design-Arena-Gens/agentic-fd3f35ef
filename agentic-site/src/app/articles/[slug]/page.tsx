import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { AdSlot } from "../../../components/ad-slot";
import { ArticleSidebar } from "../../../components/ArticleSidebar";
import { articles, getArticleSummaries, getArticleBySlug } from "../../../data/articles";

export const generateStaticParams = () => articles.map((article) => ({ slug: article.slug }));

export const dynamicParams = false;

export const generateMetadata = ({ params }: { params: { slug: string } }): Metadata => {
  const article = getArticleBySlug(params.slug);

  if (!article) {
    return {
      title: "Article Not Found",
    };
  }

  return {
    title: article.title,
    description: article.excerpt,
    alternates: {
      canonical: `/articles/${article.slug}`,
    },
    keywords: article.keywords,
    authors: [{ name: article.author }],
  };
};

export default function ArticlePage({ params }: { params: { slug: string } }) {
  const article = getArticleBySlug(params.slug);

  if (!article) {
    notFound();
  }

  const latest = getArticleSummaries().filter((item) => item.slug !== article.slug).slice(0, 6);

  return (
    <article className="bg-white py-12 dark:bg-slate-950">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <nav className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">
          <Link href="/" className="hover:text-emerald-600">
            Home
          </Link>
          <span>/</span>
          <Link href="/articles" className="hover:text-emerald-600">
            Articles
          </Link>
          <span>/</span>
          <span className="text-slate-700 dark:text-slate-200">{article.title}</span>
        </nav>

        <header className="mt-10 flex flex-col gap-6 rounded-3xl bg-slate-100 p-8 shadow-inner dark:bg-slate-900/70">
          <span className="inline-flex items-center self-start rounded-full bg-white/70 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:bg-slate-950/40 dark:text-slate-300">
            {article.category}
          </span>
          <h1 className="text-4xl font-bold tracking-tight text-slate-900 dark:text-white">{article.title}</h1>
          <p className="max-w-3xl text-base text-slate-700 dark:text-slate-300">{article.excerpt}</p>
          <div className="flex flex-wrap items-center gap-4 text-sm uppercase tracking-wide text-slate-500 dark:text-slate-400">
            <span className="font-semibold text-slate-800 dark:text-slate-100">{article.author}</span>
            <span aria-hidden>•</span>
            <time dateTime={article.date}>{new Date(article.date).toLocaleDateString(undefined, { month: "long", day: "numeric", year: "numeric" })}</time>
            <span aria-hidden>•</span>
            <span>{article.readTime}</span>
            <span aria-hidden>•</span>
            <span>{article.wordCount.toLocaleString()} words</span>
          </div>
        </header>

        {/* AdSense Slot: article-top-leaderboard */}
        <div className="mt-8">
          <AdSlot slotId="article-top-leaderboard" className="w-full rounded-2xl" />
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div className="space-y-10 text-slate-700 dark:text-slate-300">
            {article.sections.map((section) => (
              <section key={section.heading} className="scroll-mt-24">
                <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">{section.heading}</h2>
                <div className="mt-4 space-y-4 text-base leading-relaxed">
                  {section.paragraphs.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
                {/* AdSense Slot: in-article-rectangle */}
                <div className="mt-8">
                  <AdSlot slotId="in-article-rectangle" className="w-full rounded-2xl" />
                </div>
              </section>
            ))}

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900/60">
              <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">Continue the Blueprint</h2>
              <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
                Need implementation support, data visualisation, or managed editorial production? Our studio partners with mission-driven teams
                to translate these strategies into campaigns, workshops, and executive briefings.
              </p>
              <Link
                href="/contact"
                className="mt-5 inline-flex items-center justify-center rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-700 dark:bg-slate-200 dark:text-slate-900 dark:hover:bg-white"
              >
                Request a consult
              </Link>
            </div>

            {/* AdSense Slot: article-footer-banner */}
            <AdSlot slotId="article-footer-banner" className="w-full rounded-2xl" />
          </div>
          <ArticleSidebar latest={latest} />
        </div>
      </div>
    </article>
  );
}
