import Link from 'next/link';
import { BookOpen, Compass, Home } from 'lucide-react';
import { Navbar } from '@/components/home/Navbar';
import { Footer } from '@/components/home/Footer';

export default function BlogNotFound() {
  return (
    <div className="min-h-screen bg-white dark:bg-[#05070c] text-slate-900 dark:text-slate-100 flex flex-col justify-between selection:bg-[#FF8A00]/30 selection:text-slate-950">
      <Navbar />

      <main className="flex-1 flex items-center justify-center px-6 py-28 relative overflow-hidden">
        <div className="relative z-10 max-w-xl w-full text-center space-y-6">
          <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
            HTTP 404 · Article Not Found
          </p>

          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight">
            Article Not Found
          </h1>

          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-md mx-auto leading-relaxed">
            The blog post you are looking for may have moved or has not been published yet.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <Link
              href="/blog"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:hover:bg-white text-white dark:text-slate-950 text-xs font-semibold shadow-sm transition-colors"
            >
              <BookOpen className="h-4 w-4 text-[#FF8A00]" />
              Browse Blog
            </Link>

            <Link
              href="/tools"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-semibold transition-colors"
            >
              <Compass className="h-4 w-4" />
              Browse All Tools
            </Link>

            <Link
              href="/"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-semibold transition-colors text-slate-600 dark:text-slate-300"
            >
              <Home className="h-4 w-4" />
              Homepage
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
