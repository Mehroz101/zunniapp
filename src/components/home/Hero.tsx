import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { HeroSearchConsole } from './HeroSearchConsole';
import type { LivePlatformStats } from '@/lib/data';

interface HeroProps {
  stats?: LivePlatformStats;
}

const POPULAR_CHIPS = [
  { label: 'Code Converters', href: '/tools' },
  { label: 'SEO Tools', href: '/tools?category=seo' },
  { label: 'Developer Utilities', href: '/tools?category=dev' },
  { label: 'Finance Calculators', href: '/calculators/finance' },
  { label: 'Scientific Calculators', href: '/calculators/scientific' },
  { label: 'Regex Tester', href: '/tools/regex-tester' },
];

export function Hero({ stats: _stats }: HeroProps) {
  return (
    <section className="relative bg-white dark:bg-[#05070c] pt-28 sm:pt-36 lg:pt-40 pb-16 lg:pb-24 overflow-x-clip transition-colors duration-200 border-b border-slate-200/70 dark:border-slate-800/70">
      <div className="relative z-10 mx-auto max-w-5xl w-full px-4 sm:px-8 lg:px-12 text-center flex flex-col items-center">
        <h1 className="text-[32px] sm:text-5xl lg:text-6xl font-extrabold tracking-[-0.03em] leading-[1.12] text-slate-950 dark:text-white max-w-4xl">
          Online tools and calculators for everyday work
        </h1>

        <p className="mt-4 sm:mt-6 max-w-2xl text-base sm:text-lg text-slate-600 dark:text-slate-300 font-normal leading-relaxed">
          Convert code, format data, validate SEO files, and run financial or scientific calculations right in your browser.
        </p>

        <HeroSearchConsole />

        <div className="mt-5 flex items-center gap-2 overflow-x-auto no-scrollbar flex-nowrap sm:flex-wrap sm:justify-center max-w-full px-2 py-0.5">
          <span className="text-slate-500 dark:text-slate-400 text-xs mr-1 shrink-0">
            Popular:
          </span>
          {POPULAR_CHIPS.map((chip) => (
            <Link
              key={chip.label}
              href={chip.href}
              className="rounded-full border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 px-3 py-1 text-slate-700 dark:text-slate-300 transition-colors hover:border-[#FF8A00]/60 hover:text-slate-950 dark:hover:text-white text-xs min-h-[30px] inline-flex items-center shrink-0"
            >
              {chip.label}
            </Link>
          ))}
        </div>

        <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-3 w-full max-w-sm sm:max-w-none">
          <Link
            href="/tools"
            className="w-full sm:w-auto rounded-full bg-[#FF8A00] hover:bg-[#ff9e2e] text-slate-950 px-7 py-3 text-sm font-bold transition-colors active:scale-95 flex items-center justify-center gap-2 cursor-pointer min-h-[44px]"
          >
            <span>Browse all tools</span>
            <ArrowRight className="h-4 w-4 shrink-0" />
          </Link>

          <Link
            href="/calculators"
            className="w-full sm:w-auto rounded-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-6 py-3 text-sm font-semibold text-slate-800 dark:text-slate-200 hover:border-slate-300 dark:hover:border-slate-700 transition-colors active:scale-95 flex items-center justify-center min-h-[44px]"
          >
            Open calculators
          </Link>
        </div>

        <ul className="mt-8 sm:mt-10 flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
          <li>Runs in your browser</li>
          <li>No signup required</li>
          <li>Free to use</li>
        </ul>
      </div>
    </section>
  );
}
