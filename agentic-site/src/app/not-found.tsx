import Link from "next/link";

export default function NotFound() {
  return (
    <div className="bg-white py-24 dark:bg-slate-950">
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 px-4 text-center text-slate-600 dark:text-slate-300">
        <h1 className="text-4xl font-bold tracking-tight text-slate-900 dark:text-white">Page not found</h1>
        <p>
          The resource you requested does not exist or has been archived. Explore our latest research or connect with us to locate the
          content you need.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            href="/"
            className="rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-700 dark:bg-slate-200 dark:text-slate-900 dark:hover:bg-white"
          >
            Return home
          </Link>
          <Link
            href="/contact"
            className="rounded-full border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:text-slate-900 dark:border-slate-700 dark:text-slate-200 dark:hover:border-slate-500"
          >
            Contact editors
          </Link>
        </div>
      </div>
    </div>
  );
}
