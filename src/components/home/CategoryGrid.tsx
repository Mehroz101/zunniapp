import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import type { LiveCategory } from '@/lib/data';

interface CategoryGridProps {
  categories: LiveCategory[];
}

const DEFAULT_CATEGORY_FALLBACKS: LiveCategory[] = [
  {
    id: '1',
    name: 'Code & Format Converters',
    slug: 'coding',
    description: 'Convert HTML, CSS, JSON, YAML, SVG, and SQL into ready-to-use code.',
    toolCount: 0,
  },
  {
    id: '2',
    name: 'Text & Writing Utilities',
    slug: 'text',
    description: 'Summarize passages, check readability scores, and structure prompts.',
    toolCount: 0,
  },
  {
    id: '3',
    name: 'SEO & Webmaster Tools',
    slug: 'seo',
    description: 'Generate robots.txt, XML sitemaps, meta tags, and JSON-LD schema markup.',
    toolCount: 0,
  },
  {
    id: '4',
    name: 'Developer Utilities',
    slug: 'writing',
    description: 'Markdown editors, syntax checkers, regex testers, and code formatters.',
    toolCount: 0,
  },
  {
    id: '5',
    name: 'Data Converters',
    slug: 'data',
    description: 'Convert between CSV, JSON, XML, and TypeScript interfaces cleanly.',
    toolCount: 0,
  },
  {
    id: '6',
    name: 'Color & SVG Tools',
    slug: 'image',
    description: 'Match Hex colors to Pantone swatches and convert SVG graphics to JSX.',
    toolCount: 0,
  },
];

export function CategoryGrid({ categories }: CategoryGridProps) {
  const displayList = categories.length > 0 ? categories : DEFAULT_CATEGORY_FALLBACKS;

  return (
    <section
      className="bg-slate-50/70 dark:bg-slate-950/40 border-t border-slate-200/80 dark:border-slate-800/80 px-4 sm:px-8 lg:px-12 py-16 sm:py-24 transition-colors duration-200"
      id="categories"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-12 max-w-2xl">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-slate-900 dark:text-slate-50">
            Browse by category
          </h2>
          <p className="mt-2.5 text-slate-600 dark:text-slate-300 font-normal leading-relaxed text-[15px] sm:text-base">
            Jump straight to the utilities that fit your workflow.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {displayList.map((cat) => (
            <Link
              key={cat.slug}
              href={`/ai-tools/${cat.slug}`}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 p-6 transition-colors duration-200 hover:border-[#FF8A00]/60"
            >
              <div>
                <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100 group-hover:text-[#FF8A00] transition-colors">
                  {cat.name}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400 line-clamp-2">
                  {cat.description ?? `Explore ${cat.name} online tools.`}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-slate-100 dark:border-slate-800 pt-4 text-xs font-semibold text-slate-700 dark:text-slate-300 group-hover:text-[#FF8A00] transition-colors">
                <span>
                  {cat.toolCount > 0 ? `${cat.toolCount} tools` : 'Browse category'}
                </span>
                <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
