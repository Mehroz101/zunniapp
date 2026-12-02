import Link from 'next/link';
import { HeroSearchConsole } from './HeroSearchConsole';
import type { LivePlatformStats } from '@/lib/data';

interface HeroProps {
  stats?: LivePlatformStats;
}

const POPULAR_CHIPS = [
  { label: 'Code Converters', href: '/tools' },
  { label: 'Developer Utilities', href: '/tools?category=dev' },
  { label: 'Finance Calculators', href: '/calculators/finance' },
  { label: 'Scientific Calculators', href: '/calculators/scientific' },
];

export function Hero({ stats: _stats }: HeroProps) {
  return (
    <section className="relative bg-white dark:bg-[#05070c] pt-28 sm:pt-36 lg:pt-40 pb-16 lg:pb-24 overflow-x-clip transition-colors duration-200 border-b border-slate-200/70 dark:border-slate-800/70">
      <div className="relative z-10 mx-auto max-w-5xl w-full px-4 sm:px-8 lg:px-12 text-center flex flex-col items-center">
        <h1 className="text-[32px] sm:text-5xl lg:text-6xl font-extrabold tracking-[-0.03em] leading-[1.12] text-slate-950 dark:text-white max-w-4xl">
          Online tools and calculators for everyday work
        </h1>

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
      </div>
    </section>
  );
}
