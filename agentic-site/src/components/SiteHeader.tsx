import Link from "next/link";
import { AdSlot } from "./ad-slot";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/articles", label: "Articles" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy-policy", label: "Privacy" },
];

export function SiteHeader() {
  return (
    <header className="border-b border-slate-200 bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/70 dark:border-slate-700 dark:bg-slate-900/70">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <Link href="/" className="font-semibold tracking-tight text-slate-900 dark:text-slate-50">
              <span className="block text-xs uppercase text-slate-500 dark:text-slate-400">
                Insightful Publishing Group
              </span>
              <span className="text-2xl font-black">
                Evergreen Prosperity Journal
              </span>
            </Link>
            <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-300">
              Actionable insights on sustainable living, ethical finance, and mindful entrepreneurship.
            </p>
          </div>
          <div className="flex w-full flex-col items-center gap-3 md:w-auto">
            {/* AdSense Slot: header-leaderboard */}
            <AdSlot slotId="header-leaderboard" className="w-full max-w-xl rounded-lg" />
          </div>
        </div>
        <nav className="flex flex-wrap items-center gap-3 text-sm font-medium uppercase tracking-wide text-slate-600 dark:text-slate-300">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-full border border-transparent px-4 py-2 transition hover:border-slate-200 hover:bg-slate-100 dark:hover:border-slate-700 dark:hover:bg-slate-800"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
