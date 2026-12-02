import Link from 'next/link';
import { BookOpen, Compass, Home } from 'lucide-react';
import { Navbar } from '@/components/home/Navbar';
import { Footer } from '@/components/home/Footer';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-white dark:bg-[#05070c] text-slate-900 dark:text-slate-100 flex flex-col justify-between selection:bg-orange-500/30 selection:text-orange-950 dark:selection:text-orange-200">
      <Navbar />

      <main className="flex-1 flex items-center justify-center px-6 py-28 relative overflow-hidden">
        <div className="relative z-10 max-w-xl w-full text-center space-y-6">
          <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
            HTTP 404 · Page Not Found
          </p>

          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight">
            Page Not Found
          </h1>

          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-md mx-auto leading-relaxed">
            The page, article, or tool you are looking for may have moved or does not exist.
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

          <div className="pt-8 border-t border-slate-200/60 dark:border-slate-800/60">
            <p className="text-xs font-medium text-slate-400 dark:text-slate-500 mb-3">
              Popular Sections
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2">
              {[
                { name: 'Blog', href: '/blog' },
                { name: 'Code Converters', href: '/tools' },
                { name: 'Calculators', href: '/calculators' },
                { name: 'Financial Calculators', href: '/calculators/finance' },
              ].map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="px-3 py-1 rounded-lg border border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400 hover:text-[#FF8A00] dark:hover:text-[#FF8A00] transition-colors"
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
