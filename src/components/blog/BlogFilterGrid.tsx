'use client';

import { useState, useMemo, useEffect, useCallback, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  Search,
  X,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { formatDate } from '@/lib/utils';

export interface DirectoryPost {
  id: string;
  title: string;
  slug: string;
  href?: string;
  contentType?: string;
  coverImage?: string | null;
  excerpt: string;
  readingTimeMins: number;
  publishedAt: string | null;
  viewCount: number;
  category: {
    id: string;
    name: string;
    slug: string;
  };
  author: {
    id: string;
    name: string;
  } | null;
  tags: Array<{
    id: string;
    name: string;
    slug: string;
  }>;
}

export interface DirectoryContentCategory {
  id: string;
  name: string;
  slug: string;
  count: number;
}

interface BlogFilterGridProps {
  initialPosts: DirectoryPost[];
  categories: DirectoryContentCategory[];
  defaultCategory?: string;
}

const ITEMS_PER_PAGE = 12;

function BlogQuerySync({ onSync }: { onSync: (category: string) => void }) {
  const searchParams = useSearchParams();
  useEffect(() => {
    const cat = searchParams.get('category');
    if (cat) {
      onSync(cat);
    }
  }, [searchParams, onSync]);
  return null;
}

export function BlogFilterGrid({
  initialPosts,
  categories,
  defaultCategory,
}: BlogFilterGridProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>(defaultCategory || 'all');
  const [sortBy, setSortBy] = useState<'newest' | 'popular'>('newest');
  const [currentPage, setCurrentPage] = useState(1);

  const handleSyncCategory = useCallback((cat: string) => {
    setSelectedCategory(cat);
    setCurrentPage(1);
  }, []);

  // Filter & Sort Logic
  const filteredPosts = useMemo(() => {
    let result = [...initialPosts];

    // 1. Search Query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        (post) =>
          post.title.toLowerCase().includes(q) ||
          post.excerpt.toLowerCase().includes(q) ||
          post.category.name.toLowerCase().includes(q) ||
          (post.author?.name && post.author.name.toLowerCase().includes(q)) ||
          post.tags.some((t) => t.name.toLowerCase().includes(q))
      );
    }

    // 2. Category Filter
    if (selectedCategory !== 'all') {
      result = result.filter((post) => post.category.slug === selectedCategory);
    }

    // 3. Sorting
    result.sort((a, b) => {
      if (sortBy === 'popular') {
        return b.viewCount - a.viewCount;
      }
      const dateA = a.publishedAt ? new Date(a.publishedAt).getTime() : 0;
      const dateB = b.publishedAt ? new Date(b.publishedAt).getTime() : 0;
      return dateB - dateA;
    });

    return result;
  }, [initialPosts, searchQuery, selectedCategory, sortBy]);

  // Pagination calculation
  const totalPages = Math.ceil(filteredPosts.length / ITEMS_PER_PAGE) || 1;
  const paginatedPosts = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredPosts.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredPosts, currentPage]);

  const handleClearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSortBy('newest');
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

  return (
    <div className="space-y-8">
      {!defaultCategory && (
        <Suspense fallback={null}>
          <BlogQuerySync onSync={handleSyncCategory} />
        </Suspense>
      )}
      {/* ── Search & Filter Controls Bar ── */}
      <div className="space-y-4 pb-6 border-b border-slate-200/80 dark:border-slate-800">
        {/* Top: Instant Search Input + Sort Dropdown */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 max-w-xl">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder="Search articles by title, topic, author, or keyword..."
              className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 pl-10 pr-10 py-3 text-xs sm:text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:border-[#FF8A00] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => handleSearchChange('')}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'newest' | 'popular')}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3.5 py-3 text-xs font-medium text-slate-800 dark:text-slate-200 focus:border-[#FF8A00] focus:outline-none cursor-pointer"
            >
              <option value="newest">Recently Published</option>
              <option value="popular">Most Read / Popular</option>
            </select>
          </div>
        </div>

        {/* Bottom: Category Pill Filters */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 pt-1 no-scrollbar">
          <button
            type="button"
            onClick={() => handleCategoryChange('all')}
            className={`flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
              selectedCategory === 'all'
                ? 'bg-[#FF8A00] text-slate-950 font-semibold'
                : 'border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-700'
            }`}
          >
            <span>All Articles</span>
            <span className="text-[11px] opacity-80">
              {initialPosts.length}
            </span>
          </button>

          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => handleCategoryChange(cat.slug)}
              className={`flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                selectedCategory === cat.slug
                  ? 'bg-[#FF8A00] text-slate-950 font-semibold'
                  : 'border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-700'
              }`}
            >
              <span>{cat.name}</span>
              <span className="text-[11px] opacity-80">
                {cat.count}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* ── Active Results Counter & Reset ── */}
      <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
        <div>
          Showing <span className="font-semibold text-slate-900 dark:text-white">{filteredPosts.length}</span> articles
          {selectedCategory !== 'all' && (
            <span>
              {' '}
              in{' '}
              <span className="text-[#FF8A00] font-semibold">
                {categories.find((c) => c.slug === selectedCategory)?.name}
              </span>
            </span>
          )}
        </div>

        {(searchQuery || selectedCategory !== 'all') && (
          <button
            type="button"
            onClick={handleClearFilters}
            className="flex items-center gap-1 text-[#FF8A00] hover:underline font-semibold transition-colors cursor-pointer"
          >
            <X className="h-3 w-3" />
            <span>Reset filters</span>
          </button>
        )}
      </div>

      {/* ── Articles Card Grid (4 per row, minimal half-image + full title) ── */}
      {filteredPosts.length > 0 ? (
        <div className="grid gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {paginatedPosts.map((post, idx) => (
            <Link
              key={post.id}
              href={post.href || `/blog/${post.slug}`}
              prefetch={true}
              className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/40 transition-colors duration-150 hover:border-[#FF8A00]/60"
            >
              {/* Top Half Cover Image */}
              <div className="relative h-40 w-full shrink-0 overflow-hidden bg-slate-100 dark:bg-slate-800/70 border-b border-slate-100 dark:border-slate-800">
                {post.coverImage ? (
                  <img
                    src={post.coverImage}
                    alt={post.title}
                    loading={idx < 4 ? 'eager' : 'lazy'}
                    fetchPriority={idx < 4 ? 'high' : undefined}
                    className="h-full w-full object-cover object-center motion-safe:transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-slate-100 via-orange-50/40 to-slate-200 dark:from-slate-800 dark:via-slate-900 dark:to-slate-950 px-3 text-center">
                    <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      {post.category.name}
                    </span>
                  </div>
                )}
              </div>

              {/* Minimal Bottom Content: Category, Date & Full Title */}
              <div className="flex flex-1 flex-col justify-between p-3.5">
                <h3 className="text-[13.5px] font-bold leading-snug text-slate-900 dark:text-slate-100 group-hover:text-[#FF8A00] transition-colors">
                  {post.title}
                </h3>

                <div className="mt-3 flex items-center justify-between gap-2 border-t border-slate-100 dark:border-slate-800 pt-2.5 text-[11px] text-slate-500 dark:text-slate-400">
                  <span className="truncate font-medium text-slate-600 dark:text-slate-300">
                    {post.category.name}
                  </span>
                  {post.publishedAt && (
                    <span className="shrink-0">{formatDate(post.publishedAt)}</span>
                  )}
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        /* ── Zero-State Message ── */
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/40 p-10 text-center">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">No articles found</h3>
          <p className="mt-2 mx-auto max-w-md text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            No posts matched your search or category filter. Try a different keyword or reset the filters.
          </p>
          <button
            type="button"
            onClick={handleClearFilters}
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#FF8A00] hover:bg-[#ff9e2e] px-5 py-2 text-xs font-semibold text-slate-950 transition-colors cursor-pointer"
          >
            Reset filters
          </button>
        </div>
      )}

      {/* ── Pagination Controls ── */}
      {totalPages > 1 && (
        <div className="flex flex-col items-center justify-between gap-4 border-t border-slate-200 dark:border-slate-800 pt-8 sm:flex-row">
          <div className="text-xs text-slate-500 dark:text-slate-400">
            Page <span className="font-semibold text-slate-900 dark:text-white">{currentPage}</span> of{' '}
            <span className="font-semibold text-slate-900 dark:text-white">{totalPages}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="flex items-center gap-1 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors disabled:opacity-30 disabled:pointer-events-none"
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
                  className={`h-8 w-8 rounded-lg text-xs font-medium transition-colors ${
                    currentPage === page
                      ? 'bg-[#FF8A00] text-slate-950 font-bold'
                      : 'border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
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
              className="flex items-center gap-1 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors disabled:opacity-30 disabled:pointer-events-none"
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
