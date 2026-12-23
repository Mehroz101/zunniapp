'use client';

import { useState, useMemo, useEffect, useCallback, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Search, ArrowRight } from 'lucide-react';
import { ToolDefinition } from '@/lib/tools/types';

interface ToolsDirectoryViewProps {
  tools: ToolDefinition[];
  initialQuery?: string;
  initialCategory?: string;
  headingTitle?: string;
  headingSubtitle?: string;
}

const CATEGORY_TABS: Array<{ id: string; label: string }> = [
  { id: 'all', label: 'All Utilities' },
  { id: 'code-converters', label: 'Code Converters' },
  { id: 'ai-utilities', label: 'Code & Text Helpers' },
  { id: 'text-web', label: 'Text & Web' },
];

export function normalizeToolsCategoryParam(raw?: string | null): string {
  const clean = String(raw || '').trim().toLowerCase();
  if (!clean || clean === 'all') return 'all';
  if (['seo', 'web', 'text-web', 'diagnostics'].includes(clean)) return 'text-web';
  if (['dev', 'coding', 'code', 'code-converters', 'converters', 'data'].includes(clean)) {
    return 'code-converters';
  }
  if (['ai', 'ai-utilities', 'text', 'writing', 'prompt'].includes(clean)) {
    return 'ai-utilities';
  }
  return 'all';
}

export const SUITE_TOOLS_ORDER = [
  'css-to-html',
  'html-to-python-ast',
  'json-to-yaml',
  'js-to-ts',
  'svg-to-jsx',
  'sql-to-schema-orm',
  'ai-syntax-debugger',
  'prompt-optimizer',
  'regex-neural-generator',
  'unit-test-builder',
  'markdown-live-editor',
  'tailwind-converter',
  'minifier-pro',
];

interface ToolBadgeInfo {
  tag: string;
  title: string;
  desc: string;
  group: 'code-converters' | 'ai-utilities' | 'text-web';
}

const SUITE_TOOL_METADATA: Record<string, ToolBadgeInfo> = {
  'css-to-html': {
    tag: 'HTML & CSS',
    title: 'CSS to HTML Converter',
    desc: 'Convert CSS selectors, grid definitions, and flex rules into semantic HTML markup.',
    group: 'code-converters',
  },
  'html-to-python-ast': {
    tag: 'Python',
    title: 'HTML to Python Converter',
    desc: 'Turn HTML markup into BeautifulSoup and Playwright extraction scripts.',
    group: 'code-converters',
  },
  'json-to-yaml': {
    tag: 'Config',
    title: 'JSON to YAML Converter',
    desc: 'Convert configuration files cleanly between JSON and YAML.',
    group: 'code-converters',
  },
  'js-to-ts': {
    tag: 'TypeScript',
    title: 'JavaScript to TypeScript',
    desc: 'Generate TypeScript interfaces and type definitions from JavaScript objects.',
    group: 'code-converters',
  },
  'svg-to-jsx': {
    tag: 'React JSX',
    title: 'SVG to JSX Converter',
    desc: 'Clean and convert raw SVG graphics into reusable React components.',
    group: 'code-converters',
  },
  'sql-to-schema-orm': {
    tag: 'Database',
    title: 'SQL to Schema ORM',
    desc: 'Turn SQL CREATE TABLE statements into Prisma, Drizzle, and TypeScript schemas.',
    group: 'code-converters',
  },
  'ai-syntax-debugger': {
    tag: 'Diagnostics',
    title: 'Code Syntax Checker',
    desc: 'Inspect code and JSON snippets for common syntax issues with clean inline diffs.',
    group: 'ai-utilities',
  },
  'prompt-optimizer': {
    tag: 'Writing',
    title: 'Prompt Formatter',
    desc: 'Tighten verbose instructions and structure clear prompts.',
    group: 'ai-utilities',
  },
  'regex-neural-generator': {
    tag: 'Patterns',
    title: 'Regex Helper & Builder',
    desc: 'Build clean regular expressions from common text matching rules.',
    group: 'ai-utilities',
  },
  'unit-test-builder': {
    tag: 'Testing',
    title: 'Unit Test Generator',
    desc: 'Scaffold starter Vitest and Jest unit tests from function signatures.',
    group: 'ai-utilities',
  },
  'markdown-live-editor': {
    tag: 'Markdown',
    title: 'Markdown to HTML Editor',
    desc: 'Write Markdown with live HTML preview and one-click HTML output.',
    group: 'text-web',
  },
  'tailwind-converter': {
    tag: 'CSS & Tailwind',
    title: 'Tailwind Class Converter',
    desc: 'Translate standard CSS declarations into Tailwind utility classes.',
    group: 'text-web',
  },
  'minifier-pro': {
    tag: 'Web',
    title: 'HTML, CSS & JS Minifier',
    desc: 'Compress HTML, CSS, and JavaScript files cleanly in your browser.',
    group: 'text-web',
  },
};

function ToolsQuerySync({
  onSync,
}: {
  onSync: (category: string | null, query: string | null) => void;
}) {
  const searchParams = useSearchParams();
  useEffect(() => {
    const cat = searchParams.get('category');
    const q = searchParams.get('q');
    if (cat !== null || q !== null) {
      onSync(cat, q);
    }
  }, [searchParams, onSync]);
  return null;
}

export function ToolsDirectoryView({
  tools,
  initialQuery = '',
  initialCategory = 'all',
  headingTitle = 'Developer and web tools',
  headingSubtitle = 'Code converters, formatters, encoders, and SEO tools for everyday work.',
}: ToolsDirectoryViewProps) {
  const [query, setQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState<string>(
    normalizeToolsCategoryParam(initialCategory)
  );

  const handleQuerySync = useCallback((cat: string | null, q: string | null) => {
    if (cat !== null) setSelectedCategory(normalizeToolsCategoryParam(cat));
    if (q !== null) setQuery(q);
  }, []);

  const allOrderedTools = useMemo(() => {
    const toolsMap = new Map<string, ToolDefinition>();
    tools.forEach((t) => toolsMap.set(t.slug, t));

    const suiteList: ToolDefinition[] = [];
    SUITE_TOOLS_ORDER.forEach((slug) => {
      const tool = toolsMap.get(slug);
      if (tool) {
        suiteList.push(tool);
        toolsMap.delete(slug);
      }
    });

    const otherList = Array.from(toolsMap.values());
    return [...suiteList, ...otherList];
  }, [tools]);

  const filteredTools = useMemo(() => {
    return allOrderedTools.filter((tool) => {
      const meta = SUITE_TOOL_METADATA[tool.slug];
      const group = meta?.group || (tool.category === 'seo' ? 'text-web' : 'code-converters');

      const matchesCategory =
        selectedCategory === 'all' || group === selectedCategory;

      if (!matchesCategory) return false;

      if (!query.trim()) return true;

      const q = query.toLowerCase();
      const inName =
        tool.name.toLowerCase().includes(q) ||
        Boolean(meta?.title && meta.title.toLowerCase().includes(q));
      const inTagline =
        (tool.tagline || '').toLowerCase().includes(q) ||
        Boolean(meta?.desc && meta.desc.toLowerCase().includes(q));
      const inTag = (meta?.tag || tool.categoryName || '').toLowerCase().includes(q);
      const inKeywords = (tool.seoKeywords || []).some((k) => k.toLowerCase().includes(q));

      return inName || inTagline || inTag || inKeywords;
    });
  }, [allOrderedTools, query, selectedCategory]);

  return (
    <div className="space-y-8">
      <Suspense fallback={null}>
        <ToolsQuerySync onSync={handleQuerySync} />
      </Suspense>
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 pb-2">
        <div className="space-y-2.5 max-w-2xl">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-[-0.03em] text-slate-950 dark:text-white leading-[1.12]">
            {headingTitle}
          </h1>

          <p className="text-[15px] sm:text-base text-slate-600 dark:text-slate-300 font-normal leading-relaxed">
            {headingSubtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 self-start lg:self-end">
          {CATEGORY_TABS.map((tab) => {
            const isActive = selectedCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSelectedCategory(tab.id)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold active:scale-[0.98] disabled:opacity-50 transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-brand text-slate-950 font-bold'
                    : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:border-slate-300'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="relative max-w-md w-full">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search tools by name or format..."
          className="w-full rounded-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 py-2.5 pl-10 pr-8 text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 outline-none transition-colors focus:border-brand"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
          >
            ✕
          </button>
        )}
      </div>

      {filteredTools.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-800 p-12 text-center text-slate-500">
          <p className="text-sm">No tools found matching &ldquo;{query}&rdquo;.</p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setSelectedCategory('all');
            }}
            className="mt-3 text-xs font-semibold text-orange-600 dark:text-brand hover:underline"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredTools.map((tool) => {
            const meta = SUITE_TOOL_METADATA[tool.slug];
            const rawTitle = meta?.title || tool.name;
            const displayTitle = rawTitle.replace(/\s*(?:➔|→|↔)\s*/g, ' to ');
            const displayDesc = meta?.desc || tool.tagline || tool.description;
            const tag = meta?.tag || tool.categoryName || 'Web Tool';

            return (
              <Link
                key={tool.slug}
                href={`/tools/${tool.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/40 p-5 transition-colors duration-150 hover:border-brand/60"
              >
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 group-hover:text-brand transition-colors leading-snug">
                    {displayTitle}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400 line-clamp-2 font-normal">
                    {displayDesc}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
                  <span>{tag}</span>
                  <span className="inline-flex items-center gap-1 font-semibold text-slate-700 dark:text-slate-200 group-hover:text-brand transition-colors">
                    Open tool
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
