import Link from "next/link";

const FOOTER_LINKS = [
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms & Conditions" },
  { href: "/disclaimer", label: "Disclaimer" },
  { href: "/contact", label: "Contact" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/60">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <h3 className="text-xl font-bold text-slate-800 dark:text-white">Evergreen Prosperity Journal</h3>
            <p className="mt-3 max-w-lg text-sm text-slate-600 dark:text-slate-300">
              We publish practical guides, original research, and actionable frameworks that empower professionals to build
              resilient, ethical, and future-ready lifestyles.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">Resources</h4>
            <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition hover:text-slate-900 dark:hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">Newsletter</h4>
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
              Join 50k+ readers receiving our weekly digest of sustainable strategies and tools.
            </p>
            <form className="mt-4 flex gap-2" aria-label="Subscribe to newsletter">
              <input
                type="email"
                name="email"
                className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-200 dark:border-slate-700 dark:bg-slate-900/40 dark:text-slate-100"
                placeholder="you@example.com"
                required
              />
              <button
                type="submit"
                className="rounded-md bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700 dark:bg-slate-200 dark:text-slate-900 dark:hover:bg-white"
              >
                Join
              </button>
            </form>
          </div>
        </div>
        <div className="flex flex-col gap-4 border-t border-slate-200 pt-6 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} Evergreen Prosperity Journal. All rights reserved.</p>
          <p>Content includes affiliate links. Advertising partnerships comply with FTC guidelines.</p>
        </div>
      </div>
    </footer>
  );
}
