'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Calendar,
  Clock,
  ArrowLeft,
  Share2,
  Check,
  ChevronRight,
} from 'lucide-react';
import { Navbar } from '@/components/home/Navbar';
import { Footer } from '@/components/home/Footer';
import { ArticleContent } from '@/components/blog/ArticleContent';
import { TableOfContents, type TocItem } from '@/components/blog/TableOfContents';

export type ArticleFormatType = 'blog' | 'guide' | 'news' | 'glossary' | 'compare';

export interface PublicArticleData {
  id: string;
  title: string;
  slug: string;
  excerpt?: string;
  content: string;
  type: ArticleFormatType;
  category: string;
  featuredImage?: string;
  tags?: string[];
  authorName?: string;
  seo?: {
    title?: string;
    description?: string;
  };
  readingTime: number;
  createdAt: string;
  updatedAt: string;
}

export interface RelatedArticleItem {
  id: string;
  title: string;
  slug: string;
  category: string;
  readingTime: number;
  type: ArticleFormatType;
  createdAt: string;
  featuredImage?: string;
}

interface PublicArticleViewProps {
  article: PublicArticleData;
  relatedArticles?: RelatedArticleItem[];
  tocItems?: TocItem[];
}

const FORMAT_META: Record<
  ArticleFormatType,
  { path: string; shortLabel: string; sectionLabel: string }
> = {
  blog: { path: '/blog', shortLabel: 'Blog', sectionLabel: 'Blog' },
  guide: { path: '/guides', shortLabel: 'Guides', sectionLabel: 'Guides' },
  news: { path: '/news', shortLabel: 'News', sectionLabel: 'News' },
  glossary: { path: '/glossary', shortLabel: 'Glossary', sectionLabel: 'Glossary' },
  compare: { path: '/compare', shortLabel: 'Compare', sectionLabel: 'Comparisons' },
};

export function PublicArticleView({
  article,
  relatedArticles = [],
  tocItems = [],
}: PublicArticleViewProps) {
  const [copied, setCopied] = useState(false);

  const meta = FORMAT_META[article.type] || FORMAT_META.blog;
  const hasToc = tocItems.length > 0;

  const formattedDate = new Date(article.createdAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  const handleCopy = () => {
    if (typeof window !== 'undefined') {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-[#05070c] text-slate-900 dark:text-slate-100 transition-colors duration-200 selection:bg-[#FF8A00]/30 selection:text-slate-950">
      <Navbar />

      <main className="pt-28 sm:pt-36 pb-20">
        <article
          className={`mx-auto px-4 sm:px-8 lg:px-10 ${
            hasToc ? 'max-w-6xl' : 'max-w-4xl'
          }`}
        >
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 overflow-x-auto no-scrollbar whitespace-nowrap"
          >
            <Link href="/" className="hover:text-slate-900 dark:hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 shrink-0 opacity-60" />
            <Link href={meta.path} className="hover:text-slate-900 dark:hover:text-white transition-colors">
              {meta.shortLabel}
            </Link>
            <ChevronRight className="w-3.5 h-3.5 shrink-0 opacity-60" />
            <span className="text-[#FF8A00] font-medium truncate max-w-[240px] sm:max-w-sm">
              {article.category}
            </span>
          </nav>

          {/* Article Header */}
          <header className="mb-10 space-y-5 max-w-4xl">
            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
              <span className="font-semibold text-[#FF8A00]">{article.category}</span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" />
                <time dateTime={article.createdAt}>{formattedDate}</time>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                <span>{article.readingTime || 3} min read</span>
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-950 dark:text-white tracking-tight leading-[1.15]">
              {article.title}
            </h1>

            {article.excerpt && article.excerpt !== article.title && (
              <p className="text-base sm:text-xl text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
                {article.excerpt}
              </p>
            )}

            <div className="pt-4 border-t border-slate-200/80 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-bold text-xs text-[#FF8A00]">
                  TY
                </div>
                <div>
                  <div className="text-sm font-semibold text-slate-900 dark:text-white">
                    {article.authorName || 'TOOLty Editorial'}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    Published in {meta.sectionLabel}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs font-medium text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:border-slate-300 dark:hover:border-slate-700 transition-colors cursor-pointer"
                title="Copy article link"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                    <span className="text-emerald-600 dark:text-emerald-400">Copied</span>
                  </>
                ) : (
                  <>
                    <Share2 className="w-3.5 h-3.5 text-slate-500" />
                    <span>Share</span>
                  </>
                )}
              </button>
            </div>
          </header>

          {/* Featured Image */}
          {article.featuredImage && (
            <div className="mb-10 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 aspect-video max-w-4xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={article.featuredImage}
                alt={article.title}
                className="w-full h-full object-cover"
                loading="eager"
              />
            </div>
          )}

          {/* Unboxed Editorial Body Layout (Wide Reading Measure, Zero Outer Card Clutter) */}
          <div
            className={
              hasToc
                ? 'grid gap-12 lg:grid-cols-[minmax(0,1fr)_240px] lg:items-start mb-16'
                : 'mb-16'
            }
          >
            <div className="min-w-0">
              <div className="article-prose max-w-none">
                <ArticleContent contentMd={article.content} />
              </div>

              {Array.isArray(article.tags) && article.tags.length > 0 && (
                <div className="mt-10 pt-6 border-t border-slate-200/80 dark:border-slate-800 flex flex-wrap gap-2">
                  {article.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 px-3 py-1 text-xs text-slate-600 dark:text-slate-300 font-medium"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {hasToc && (
              <aside className="hidden lg:block sticky top-28">
                <TableOfContents items={tocItems} />
              </aside>
            )}
          </div>

          {/* Utility Banner */}
          <div className="border-y border-slate-200/80 dark:border-slate-800 py-8 mb-14 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-1">
              <h2 className="text-lg sm:text-xl font-bold text-slate-950 dark:text-white">
                Need a quick converter or calculator?
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Try free browser-based code converters, SEO utilities, and financial calculators on TOOLty.
              </p>
            </div>
            <Link
              href="/tools"
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-[#FF8A00] hover:bg-[#ff9e2e] text-slate-950 text-xs sm:text-sm font-bold transition-colors shrink-0"
            >
              Browse All Tools
            </Link>
          </div>

          {/* Related Articles */}
          {relatedArticles.length > 0 && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-slate-950 dark:text-white">
                  More in {meta.sectionLabel}
                </h2>
                <Link
                  href={meta.path}
                  className="text-xs font-semibold text-[#FF8A00] hover:underline flex items-center gap-1"
                >
                  <span>View all</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {relatedArticles.map((rel) => {
                  const relMeta = FORMAT_META[rel.type] || FORMAT_META.blog;
                  return (
                    <Link
                      key={rel.id}
                      href={`${relMeta.path}/${rel.slug}`}
                      className="group rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/40 p-5 hover:border-[#FF8A00]/50 transition-colors flex flex-col justify-between"
                    >
                      <div>
                        <span className="text-xs font-medium text-[#FF8A00] block mb-2">
                          {rel.category}
                        </span>
                        <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 group-hover:text-[#FF8A00] transition-colors line-clamp-2 leading-snug">
                          {rel.title}
                        </h3>
                      </div>

                      <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                        <span>{rel.readingTime || 3} min read</span>
                        <span className="text-[#FF8A00] font-medium">Read more</span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          )}

          {/* Back Navigation */}
          <div className="mt-12 pt-6 border-t border-slate-200/80 dark:border-slate-800">
            <Link
              href={meta.path}
              className="inline-flex items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to {meta.sectionLabel}</span>
            </Link>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
}

export default PublicArticleView;
