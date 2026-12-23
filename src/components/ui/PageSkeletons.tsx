import { Navbar } from '@/components/home/Navbar';
import { Footer } from '@/components/home/Footer';

export function DirectoryPageSkeleton({ cardCount = 8, columns = 4 }: { cardCount?: number; columns?: 3 | 4 }) {
  const gridCols = columns === 3 ? 'sm:grid-cols-2 lg:grid-cols-3' : 'sm:grid-cols-2 lg:grid-cols-4';
  return (
    <div className="min-h-screen bg-white dark:bg-canvas text-slate-900 dark:text-slate-100 flex flex-col justify-between">
      <Navbar />
      <main className="flex-1 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full pt-28 pb-20">
        <div className="space-y-3 pb-8 border-b border-slate-200 dark:border-slate-800">
          <div className="h-9 w-56 rounded-lg bg-slate-100 dark:bg-slate-800/70 motion-safe:animate-pulse" />
          <div className="h-4 w-96 max-w-full rounded bg-slate-100 dark:bg-slate-800/70 motion-safe:animate-pulse" />
        </div>
        <div className={`grid grid-cols-1 ${gridCols} gap-5 pt-8`}>
          {Array.from({ length: cardCount }).map((_, idx) => (
            <div
              key={idx}
              className="h-48 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/40 motion-safe:animate-pulse"
            />
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}

export function WorkbenchPageSkeleton() {
  return (
    <div className="min-h-screen bg-white dark:bg-canvas text-slate-900 dark:text-slate-100 flex flex-col justify-between">
      <Navbar />
      <main className="flex-1 pt-24 sm:pt-28 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="space-y-2.5">
            <div className="h-4 w-48 rounded bg-slate-100 dark:bg-slate-800/70 motion-safe:animate-pulse" />
            <div className="h-9 w-80 max-w-full rounded-lg bg-slate-100 dark:bg-slate-800/70 motion-safe:animate-pulse" />
            <div className="h-4 w-[520px] max-w-full rounded bg-slate-100 dark:bg-slate-800/70 motion-safe:animate-pulse" />
          </div>
          <div className="h-[440px] rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/40 motion-safe:animate-pulse" />
        </div>
      </main>
      <Footer />
    </div>
  );
}

export function ArticlePageSkeleton() {
  return (
    <div className="min-h-screen bg-white dark:bg-canvas text-slate-900 dark:text-slate-100 flex flex-col justify-between">
      <Navbar />
      <main className="flex-1 max-w-4xl mx-auto w-full px-4 sm:px-6 pt-28 pb-20 space-y-6">
        <div className="h-4 w-48 rounded bg-slate-100 dark:bg-slate-800/70 motion-safe:animate-pulse" />
        <div className="h-10 w-5/6 rounded-lg bg-slate-100 dark:bg-slate-800/70 motion-safe:animate-pulse" />
        <div className="h-64 sm:h-80 w-full rounded-2xl bg-slate-100 dark:bg-slate-800/70 motion-safe:animate-pulse" />
        <div className="space-y-3 pt-2">
          <div className="h-4 w-full rounded bg-slate-100 dark:bg-slate-800/70 motion-safe:animate-pulse" />
          <div className="h-4 w-11/12 rounded bg-slate-100 dark:bg-slate-800/70 motion-safe:animate-pulse" />
          <div className="h-4 w-4/5 rounded bg-slate-100 dark:bg-slate-800/70 motion-safe:animate-pulse" />
        </div>
      </main>
      <Footer />
    </div>
  );
}
