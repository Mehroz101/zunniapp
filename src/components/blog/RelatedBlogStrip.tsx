/* eslint-disable @next/next/no-img-element */
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { CmsArticle } from '@/lib/cms';
import { getArticlePublicPath } from '@/lib/cms';

interface RelatedBlogStripProps {
  articles: CmsArticle[];
  subjectName: string;
}

function formatShortDate(raw?: string | null): string {
  if (!raw) return '';
  const iso = raw.includes('T') ? raw : `${raw.replace(' ', 'T')}Z`;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

export function RelatedBlogStrip({ articles, subjectName }: RelatedBlogStripProps) {
  if (!articles || articles.length === 0) {
    return null;
  }

  return (
    <section className="mt-14 pt-10 border-t border-slate-200 dark:border-slate-800">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
        <div>
          <h2 className="text-xl font-bold tracking-[-0.02em] text-slate-900 dark:text-white">
            Related articles for {subjectName}
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Guides and walkthroughs covering related concepts and workflows.
          </p>
        </div>

        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand hover:underline whitespace-nowrap"
        >
          <span>All articles</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className="grid gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {articles.map((post) => {
          const href = getArticlePublicPath(post.slug, post.contentType);
          const dateLabel = formatShortDate(post.publishedAt || post.createdAt);

          return (
            <Link
              key={post.id}
              href={href}
              className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-surface hover:border-brand/60 transition-colors duration-150"
            >
              <div className="relative h-36 w-full shrink-0 overflow-hidden bg-slate-100 dark:bg-slate-800/70 border-b border-slate-100 dark:border-slate-800">
                {post.coverImage ? (
                  <img
                    src={post.coverImage}
                    alt={post.title}
                    className="h-full w-full object-cover object-center"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-slate-100 dark:bg-slate-900 px-3 text-center">
                    <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      {post.categoryName || 'Blog'}
                    </span>
                  </div>
                )}
              </div>

              <div className="flex flex-1 flex-col justify-between p-3.5">
                <h3 className="text-[13.5px] font-bold leading-snug text-slate-900 dark:text-slate-100 group-hover:text-brand transition-colors">
                  {post.title}
                </h3>

                <div className="mt-3 flex items-center justify-between gap-2 border-t border-slate-100 dark:border-slate-800 pt-2.5 text-[11px] text-slate-500 dark:text-slate-400">
                  <span className="truncate font-medium text-slate-600 dark:text-slate-300">
                    {post.categoryName || 'Blog'}
                  </span>
                  {dateLabel && <span className="shrink-0">{dateLabel}</span>}
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
