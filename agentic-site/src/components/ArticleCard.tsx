import Link from "next/link";
import type { ArticleSummary } from "../data/articles";

export function ArticleCard({ article }: { article: ArticleSummary }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-1 flex-col gap-4 p-6">
        <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
          <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-600 dark:bg-slate-800 dark:text-slate-300">
            {article.category}
          </span>
          <span aria-hidden className="hidden text-slate-400 sm:inline">
            •
          </span>
          <span className="text-slate-500 dark:text-slate-400">{article.readTime}</span>
        </div>
        <h3 className="text-xl font-bold tracking-tight text-slate-900 transition group-hover:text-slate-700 dark:text-white dark:group-hover:text-slate-200">
          <Link href={`/articles/${article.slug}`}>{article.title}</Link>
        </h3>
        <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">{article.excerpt}</p>
        <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">
          <span>{article.author}</span>
          <span aria-hidden>•</span>
          <time dateTime={article.date}>{new Date(article.date).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" })}</time>
        </div>
      </div>
      <div className="border-t border-dashed border-slate-200 bg-slate-100 px-6 py-4 text-xs font-semibold uppercase text-slate-500 transition group-hover:bg-slate-200 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-400">
        Read the full blueprint
      </div>
    </article>
  );
}
