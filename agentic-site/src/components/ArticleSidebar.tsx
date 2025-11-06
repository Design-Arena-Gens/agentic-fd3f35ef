import Link from "next/link";
import type { ArticleSummary } from "../data/articles";
import { AdSlot } from "./ad-slot";

export function ArticleSidebar({ latest }: { latest: ArticleSummary[] }) {
  return (
    <aside className="space-y-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/60">
        <h4 className="text-sm font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-300">Latest Guides</h4>
        <ul className="mt-4 space-y-4 text-sm text-slate-600 dark:text-slate-300">
          {latest.map((article) => (
            <li key={article.slug}>
              <Link href={`/articles/${article.slug}`} className="font-semibold text-slate-800 transition hover:text-slate-600 dark:text-slate-100 dark:hover:text-slate-300">
                {article.title}
              </Link>
              <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                {article.category}
              </p>
            </li>
          ))}
        </ul>
      </div>

      {/* AdSense Slot: sidebar-rectangle */}
      <AdSlot slotId="sidebar-rectangle" className="w-full rounded-2xl" />

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/60">
        <h4 className="text-sm font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-300">Download Toolkit</h4>
        <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
          Get our quarterly sustainability forecasting templates, impact scorecards, and investor outreach emails.
        </p>
        <Link
          href="/contact"
          className="mt-4 inline-flex items-center justify-center rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700 dark:bg-slate-200 dark:text-slate-900 dark:hover:bg-white"
        >
          Request Access
        </Link>
      </div>
    </aside>
  );
}
