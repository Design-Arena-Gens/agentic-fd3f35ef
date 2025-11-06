export default function ArticleNotFound() {
  return (
    <div className="bg-white py-24 dark:bg-slate-950">
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 px-4 text-center text-slate-600 dark:text-slate-300">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Article not available</h1>
        <p>
          We recently refreshed our editorial archive. The piece you were looking for may have been renamed or moved. Browse the latest
          research on the home page or connect with our editors for assistance.
        </p>
      </div>
    </div>
  );
}
