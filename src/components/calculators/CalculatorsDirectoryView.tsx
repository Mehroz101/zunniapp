'use client';

import { useState, useMemo, useRef, useEffect } from 'react';
import Link from 'next/link';
import {
  Search,
  Command,
  ArrowRight,
  DollarSign,
  TrendingUp,
  Receipt,
  Target,
  PiggyBank,
  Briefcase,
  Home,
  Hammer,
  Activity,
  Dumbbell,
  GraduationCap,
  Box,
  Percent,
  BarChart2,
  Atom,
  Zap,
  FlaskConical,
  Car,
  Sprout,
  Calculator,
} from 'lucide-react';
import { getAllCalculators, type CalculatorDefinition, type CalculatorCategory } from '@/lib/config/calculators';

const ICON_MAP: Record<string, React.ElementType> = {
  DollarSign,
  TrendingUp,
  Receipt,
  Target,
  PiggyBank,
  Briefcase,
  Home,
  Hammer,
  Activity,
  Dumbbell,
  GraduationCap,
  Box,
  Percent,
  BarChart2,
  Atom,
  Zap,
  FlaskConical,
  Car,
  Sprout,
};

interface CalculatorsDirectoryViewProps {
  calculators?: CalculatorDefinition[];
  initialCategory?: 'all' | CalculatorCategory;
  headingTitle?: string;
  headingSubtitle?: string;
}

export function CalculatorsDirectoryView({
  calculators: propCalculators,
  initialCategory = 'all',
  headingTitle = 'Calculators for Finance and Science',
  headingSubtitle,
}: CalculatorsDirectoryViewProps = {}) {
  const calculators = useMemo(() => propCalculators || getAllCalculators(), [propCalculators]);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const [activeTab, setActiveTab] = useState<'all' | CalculatorCategory>(initialCategory);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const filteredCalculators = useMemo(() => {
    let list = calculators;
    if (activeTab !== 'all') {
      list = list.filter((c) => c.category === activeTab);
    }
    const q = searchQuery.trim().toLowerCase();
    if (!q) return list;

    return list.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q) ||
        c.tagline.toLowerCase().includes(q) ||
        c.categoryLabel.toLowerCase().includes(q) ||
        c.tags.some((tag) => tag.toLowerCase().includes(q))
    );
  }, [calculators, activeTab, searchQuery]);

  const totalCount = calculators.length;
  const financialCount = calculators.filter((c) => c.category === 'financial').length;
  const specializedCount = calculators.filter((c) => c.category === 'specialized').length;

  const resolvedSubtitle =
    headingSubtitle ||
    `Browse ${totalCount} free browser-based financial, health, chemistry, physics, and engineering calculators.`;

  return (
    <div className="w-full">
      {/* Directory Header & Search */}
      <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-12">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-[-0.03em] leading-[1.12] text-slate-950 dark:text-white">
          {headingTitle}
        </h1>

        <p className="mt-4 text-[15px] sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl mx-auto">
          {resolvedSubtitle}
        </p>

        {/* Search Input */}
        <div className="mt-7 relative max-w-xl mx-auto">
          <div className="relative flex items-center rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#07090f] focus-within:border-[#FF8A00]">
            <div className="pl-4 flex items-center pointer-events-none text-slate-400 dark:text-slate-500">
              <Search className="h-4 w-4" />
            </div>

            <input
              ref={searchInputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={`Search ${totalCount} calculators (e.g. loan, bmr, investment, dilution)...`}
              className="w-full py-3 pl-3 pr-20 text-sm font-medium text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 bg-transparent outline-none focus:ring-0"
            />

            <div className="absolute right-3 flex items-center gap-1.5">
              <kbd className="hidden sm:inline-flex items-center gap-0.5 rounded border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 text-[11px] font-mono text-slate-500 dark:text-slate-400">
                <Command className="h-3 w-3" />
                <span>K</span>
              </kbd>
            </div>
          </div>
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
        <button
          type="button"
          onClick={() => setActiveTab('all')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors duration-150 cursor-pointer ${
            activeTab === 'all'
              ? 'bg-slate-950 dark:bg-[#FF8A00] text-white dark:text-slate-950'
              : 'border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#07090f] text-slate-600 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-700'
          }`}
        >
          <span>All calculators</span>
          <span className="font-mono text-xs tabular-nums opacity-75">{totalCount}</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('financial')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors duration-150 cursor-pointer ${
            activeTab === 'financial'
              ? 'bg-slate-950 dark:bg-[#FF8A00] text-white dark:text-slate-950'
              : 'border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#07090f] text-slate-600 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-700'
          }`}
        >
          <DollarSign className="h-4 w-4" />
          <span>Finance</span>
          <span className="font-mono text-xs tabular-nums opacity-75">{financialCount}</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('specialized')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors duration-150 cursor-pointer ${
            activeTab === 'specialized'
              ? 'bg-slate-950 dark:bg-[#FF8A00] text-white dark:text-slate-950'
              : 'border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#07090f] text-slate-600 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-700'
          }`}
        >
          <Atom className="h-4 w-4" />
          <span>Science and specialized</span>
          <span className="font-mono text-xs tabular-nums opacity-75">{specializedCount}</span>
        </button>
      </div>

      {/* Active Result Count */}
      <div className="flex items-center justify-between mb-6 text-xs text-slate-500 dark:text-slate-400">
        <span>Showing {filteredCalculators.length} of {totalCount} calculators</span>
        {searchQuery && (
          <button
            type="button"
            onClick={() => setSearchQuery('')}
            className="text-[#FF8A00] hover:underline font-medium cursor-pointer"
          >
            Clear search
          </button>
        )}
      </div>

      {/* Calculator Grid */}
      {filteredCalculators.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredCalculators.map((calc) => {
            const Icon = ICON_MAP[calc.icon] || Calculator;

            return (
              <Link
                key={calc.slug}
                href={`/calculators/${calc.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#07090f] p-6 hover:border-[#FF8A00]/60 transition-colors duration-150"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800/80 text-[#FF8A00]">
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>

                  <h2 className="text-base font-bold text-slate-950 dark:text-white tracking-tight group-hover:text-[#FF8A00] transition-colors duration-150">
                    {calc.title}
                  </h2>

                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-2">
                    {calc.tagline}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs">
                  <span className="text-slate-500 dark:text-slate-400 font-medium">
                    {calc.categoryLabel}
                  </span>

                  <span className="inline-flex items-center gap-1 font-semibold text-slate-900 dark:text-slate-100 group-hover:text-[#FF8A00] transition-colors duration-150">
                    <span>Open</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-800 p-12 text-center">
          <Calculator className="h-9 w-9 text-slate-400 mx-auto mb-3" />
          <h3 className="text-base font-semibold text-slate-900 dark:text-white">No calculators found</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            No calculators matched &quot;{searchQuery}&quot;. Try different keywords or switch category.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setActiveTab('all');
            }}
            className="mt-4 px-4 py-2 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-semibold cursor-pointer"
          >
            Reset filters
          </button>
        </div>
      )}
    </div>
  );
}
