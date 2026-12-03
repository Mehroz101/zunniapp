'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  Search,
  ArrowRight,
  Eye,
  X,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { formatNumber } from '@/lib/utils';

export interface DirectoryTool {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  description: string;
  renderType: string;
  isFeatured: boolean;
  isFree: boolean;
  viewCount: number;
  publishedAt: string | null;
  config: Record<string, unknown>;
  category: {
    id: string;
    name: string;
    slug: string;
    icon?: string | null;
  };
  tags: Array<{
    id: string;
    name: string;
    slug: string;
  }>;
}

export interface DirectoryCategory {
  id: string;
  name: string;
  slug: string;
  count: number;
}

interface ToolsFilterGridProps {
  initialTools: DirectoryTool[];
  categories: DirectoryCategory[];
  defaultCategory?: string;
}

const ITEMS_PER_PAGE = 12;

export function ToolsFilterGrid({
  initialTools,
  categories,
  defaultCategory,
}: ToolsFilterGridProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>(defaultCategory || 'all');
  const [selectedPricing, setSelectedPricing] = useState<'all' | 'free' | 'freemium' | 'paid'>('all');
  const [sortBy, setSortBy] = useState<'popular' | 'newest' | 'featured'>('featured');
  const [currentPage, setCurrentPage] = useState(1);

  const filteredTools = useMemo(() => {
    let result = [...initialTools];

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        (tool) =>
          tool.name.toLowerCase().includes(q) ||
          tool.tagline.toLowerCase().includes(q) ||
          tool.description.toLowerCase().includes(q) ||
          tool.tags.some((t) => t.name.toLowerCase().includes(q))
      );
    }

    if (selectedCategory !== 'all') {
      result = result.filter((tool) => tool.category.slug === selectedCategory);
    }

    if (selectedPricing !== 'all') {
      if (selectedPricing === 'free') {
        result = result.filter(
          (tool) => tool.isFree || (tool.config?.pricing as string)?.toLowerCase() === 'free'
        );
      } else if (selectedPricing === 'freemium') {
        result = result.filter(
          (tool) => (tool.config?.pricing as string)?.toLowerCase() === 'freemium'
        );
      } else if (selectedPricing === 'paid') {
        result = result.filter(
          (tool) =>
            !tool.isFree &&
            (tool.config?.pricing as string)?.toLowerCase() !== 'free' &&
            (tool.config?.pricing as string)?.toLowerCase() !== 'freemium'
        );
      }
    }

    result.sort((a, b) => {
      if (sortBy === 'popular') {
        return b.viewCount - a.viewCount;
      }
      if (sortBy === 'newest') {
        const dateA = a.publishedAt ? new Date(a.publishedAt).getTime() : 0;
        const dateB = b.publishedAt ? new Date(b.publishedAt).getTime() : 0;
        return dateB - dateA;
      }
      if (sortBy === 'featured') {
        if (a.isFeatured !== b.isFeatured) {
          return a.isFeatured ? -1 : 1;
        }
        return b.viewCount - a.viewCount;
      }
      return 0;
    });

    return result;
  }, [initialTools, searchQuery, selectedCategory, selectedPricing, sortBy]);

  const totalPages = Math.ceil(filteredTools.length / ITEMS_PER_PAGE) || 1;
  const paginatedTools = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredTools.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredTools, currentPage]);

  const handleClearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSelectedPricing('all');
    setSortBy('featured');
    setCurrentPage(1);
  };

  const handleSearchChange = (val: string) => {
    setSearchQuery(val);
    setCurrentPage(1);
  };

  const handleCategoryChange = (slug: string) => {
    setSelectedCategory(slug);
    setCurrentPage(1);
  };

  const handlePricingChange = (pricing: 'all' | 'free' | 'freemium' | 'paid') => {
    setSelectedPricing(pricing);
    setCurrentPage(1);
  };

  return (
    <div className="space-y-8">
      {/* Search & Filter Controls Bar */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#07090f] p-4 sm:p-5 space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 dark:text-slate-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder="Search tools by name or keyword..."
              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 pl-10 pr-10 py-2.5 text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:border-[#FF8A00] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => handleSearchChange('')}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-1 text-xs">
              {(
                [
                  { id: 'all', label: 'All' },
                  { id: 'free', label: 'Free' },
                  { id: 'freemium', label: 'Freemium' },
                  { id: 'paid', label: 'Paid' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handlePricingChange(tab.id)}
                  className={`rounded-lg px-2.5 py-1.5 font-medium transition-colors duration-150 cursor-pointer ${
                    selectedPricing === tab.id
                      ? 'bg-slate-950 text-white dark:bg-[#FF8A00] dark:text-slate-950 font-semibold'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'popular' | 'newest' | 'featured')}
              className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs font-medium text-slate-800 dark:text-slate-200 focus:border-[#FF8A00] focus:outline-none cursor-pointer"
            >
              <option value="featured">Featured first</option>
              <option value="popular">Most popular</option>
              <option value="newest">Recently added</option>
            </select>
          </div>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1 pt-1 scrollbar-none">
          <button
            type="button"
            onClick={() => handleCategoryChange('all')}
            className={`flex flex-shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 cursor-pointer ${
              selectedCategory === 'all'
                ? 'border border-slate-950 bg-slate-950 text-white dark:border-[#FF8A00] dark:bg-[#FF8A00] dark:text-slate-950 font-semibold'
                : 'border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-600'
            }`}
          >
            <span>All tools</span>
            <span className="font-mono text-[11px] tabular-nums opacity-75">
              {initialTools.length}
            </span>
          </button>

          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => handleCategoryChange(cat.slug)}
              className={`flex flex-shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 cursor-pointer ${
                selectedCategory === cat.slug
                  ? 'border border-slate-950 bg-slate-950 text-white dark:border-[#FF8A00] dark:bg-[#FF8A00] dark:text-slate-950 font-semibold'
                  : 'border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-600'
              }`}
            >
              <span>{cat.name}</span>
              <span className="font-mono text-[11px] tabular-nums opacity-75">
                {cat.count}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Results Counter & Reset */}
      <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
        <div>
          Showing <span className="font-semibold text-slate-900 dark:text-white">{filteredTools.length}</span> tools
          {selectedCategory !== 'all' && (
            <span> in <span className="text-[#FF8A00] font-semibold">{categories.find((c) => c.slug === selectedCategory)?.name}</span></span>
          )}
          {selectedPricing !== 'all' && (
            <span> ({selectedPricing})</span>
          )}
        </div>

        {(searchQuery || selectedCategory !== 'all' || selectedPricing !== 'all') && (
          <button
            type="button"
            onClick={handleClearFilters}
            className="flex items-center gap-1 text-[#FF8A00] hover:underline font-semibold cursor-pointer"
          >
            <X className="h-3 w-3" />
            <span>Reset filters</span>
          </button>
        )}
      </div>

      {/* Tools Card Grid */}
      {filteredTools.length > 0 ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {paginatedTools.map((tool) => {
            const isFree = tool.isFree || (tool.config?.pricing as string)?.toLowerCase() === 'free';
            const pricingLabel = (tool.config?.pricing as string) || (isFree ? 'Free' : 'Freemium');

            return (
              <Link
                key={tool.id}
                href={`/tools/${tool.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#07090f] p-6 hover:border-[#FF8A00]/60 transition-colors duration-150"
              >
                <div>
                  <h2 className="text-base font-bold text-slate-950 dark:text-white group-hover:text-[#FF8A00] transition-colors duration-150">
                    {tool.name}
                  </h2>

                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
                    {tool.tagline || tool.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-slate-100 dark:border-slate-800/80 pt-4 text-xs">
                  <div className="flex items-center gap-3 text-slate-500 dark:text-slate-400">
                    <span className="font-medium text-slate-700 dark:text-slate-300">
                      {tool.category.name}
                    </span>
                    <span className="text-slate-400">{pricingLabel}</span>
                    {tool.viewCount > 0 && (
                      <span className="inline-flex items-center gap-1 font-mono text-[11px] tabular-nums">
                        <Eye className="h-3 w-3" />
                        {formatNumber(tool.viewCount)}
                      </span>
                    )}
                  </div>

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
          <Search className="h-8 w-8 text-slate-400 mx-auto mb-3" />
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">No tools found</h3>
          <p className="mt-2 mx-auto max-w-md text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
            No tools matched your current filters. Adjust your search keywords or reset filters to view all tools.
          </p>
          <button
            type="button"
            onClick={handleClearFilters}
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#FF8A00] hover:bg-[#e87d00] px-5 py-2.5 text-xs font-bold text-slate-950 transition-colors duration-150 cursor-pointer"
          >
            Reset filters
          </button>
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex flex-col items-center justify-between gap-4 border-t border-slate-200 dark:border-slate-800 pt-8 sm:flex-row">
          <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            Page <span className="font-semibold text-slate-900 dark:text-white">{currentPage}</span> of{' '}
            <span className="font-semibold text-slate-900 dark:text-white">{totalPages}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="flex items-center gap-1 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors duration-150 disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
              <span>Previous</span>
            </button>

            <div className="flex items-center gap-1">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  type="button"
                  onClick={() => setCurrentPage(page)}
                  className={`h-8 w-8 rounded-lg text-xs font-medium transition-colors duration-150 cursor-pointer tabular-nums ${
                    currentPage === page
                      ? 'bg-[#FF8A00] text-slate-950 font-bold'
                      : 'border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  {page}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="flex items-center gap-1 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors duration-150 disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
            >
              <span>Next</span>
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
