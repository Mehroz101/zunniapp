'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Search } from 'lucide-react';

type ToolCategory = 'all' | 'converters' | 'text' | 'web';

interface ToolItem {
  id: string;
  name: string;
  category: 'converters' | 'text' | 'web';
  tagline: string;
  label: string;
  href: string;
}

const TOOLS_SHOWCASE: ToolItem[] = [
  {
    id: 'css-to-html',
    name: 'CSS to HTML Converter',
    category: 'converters',
    tagline: 'Convert CSS selectors, grid definitions, and flex rules into semantic HTML markup.',
    label: 'Markup',
    href: '/tools/css-to-html',
  },
  {
    id: 'html-to-python',
    name: 'HTML to Python Converter',
    category: 'converters',
    tagline: 'Extract selectors from HTML markup into BeautifulSoup and Python parser scripts.',
    label: 'Python',
    href: '/tools/html-to-python-ast',
  },
  {
    id: 'json-to-yaml',
    name: 'JSON to YAML Converter',
    category: 'converters',
    tagline: 'Convert configuration files cleanly between JSON and YAML.',
    label: 'Config',
    href: '/tools/json-to-yaml',
  },
  {
    id: 'js-to-ts',
    name: 'JavaScript to TypeScript',
    category: 'converters',
    tagline: 'Generate TypeScript interfaces and type definitions from JavaScript objects.',
    label: 'TypeScript',
    href: '/tools/js-to-ts',
  },
  {
    id: 'svg-to-jsx',
    name: 'SVG to JSX Converter',
    category: 'converters',
    tagline: 'Clean and convert raw SVG graphics into reusable React JSX components.',
    label: 'Components',
    href: '/tools/svg-to-jsx',
  },
  {
    id: 'sql-to-schema',
    name: 'SQL to Schema ORM',
    category: 'converters',
    tagline: 'Turn SQL CREATE TABLE statements into Prisma and Drizzle ORM models.',
    label: 'Database',
    href: '/tools/sql-to-schema-orm',
  },
  {
    id: 'syntax-debugger',
    name: 'Code Syntax Checker',
    category: 'text',
    tagline: 'Inspect JavaScript, JSON, and markup snippets for common syntax issues.',
    label: 'Diagnostics',
    href: '/tools/ai-syntax-debugger',
  },
  {
    id: 'prompt-optimizer',
    name: 'Prompt Formatter',
    category: 'text',
    tagline: 'Tighten verbose instructions and structure prompts clearly before sending.',
    label: 'Writing',
    href: '/tools/prompt-optimizer',
  },
  {
    id: 'regex-generator',
    name: 'Regex Helper & Builder',
    category: 'text',
    tagline: 'Build regular expressions from common validation and matching rules.',
    label: 'Patterns',
    href: '/tools/regex-neural-generator',
  },
  {
    id: 'unit-test-builder',
    name: 'Unit Test Generator',
    category: 'text',
    tagline: 'Scaffold starter Vitest and Jest test suites from function signatures.',
    label: 'Testing',
    href: '/tools/unit-test-builder',
  },
  {
    id: 'markdown-live-editor',
    name: 'Markdown to HTML Editor',
    category: 'web',
    tagline: 'Write Markdown with live HTML preview and one-click formatted output.',
    label: 'Markdown',
    href: '/tools/markdown-live-editor',
  },
  {
    id: 'tailwind-class-converter',
    name: 'CSS to Tailwind Converter',
    category: 'web',
    tagline: 'Translate standard CSS declarations into clean Tailwind utility classes.',
    label: 'Styles',
    href: '/tools/tailwind-converter',
  },
  {
    id: 'minifier-pro',
    name: 'HTML, CSS & JS Minifier',
    category: 'web',
    tagline: 'Strip extra whitespace and compress markup, stylesheets, and scripts locally.',
    label: 'Web',
    href: '/tools/minifier-pro',
  },
];

export function DeveloperToolsShowcase() {
  const [activeCategory, setActiveCategory] = useState<ToolCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTools = TOOLS_SHOWCASE.filter((tool) => {
    const matchesCat = activeCategory === 'all' || tool.category === activeCategory;
    const matchesQuery =
      tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tool.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tool.label.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesQuery;
  });

  return (
    <section
      className="bg-white dark:bg-[#05070c] px-4 sm:px-8 lg:px-12 py-16 sm:py-24 transition-colors duration-200"
      id="tools"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-slate-900 dark:text-slate-50">
              Developer &amp; Web Tools
            </h2>
            <p className="mt-2.5 text-slate-600 dark:text-slate-300 font-normal leading-relaxed text-[15px] sm:text-base max-w-xl">
              Format, convert, and check code or text files directly in your browser.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: 'all', label: 'All Tools' },
              { id: 'converters', label: 'Code Converters' },
              { id: 'text', label: 'Code & Text Helpers' },
              { id: 'web', label: 'Web Utilities' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveCategory(tab.id as ToolCategory)}
                className={`px-4 py-2 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                  activeCategory === tab.id
                    ? 'bg-[#FF8A00] text-slate-950 font-semibold'
                    : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="relative mb-10 max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Filter tools by name or format..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-full pl-11 pr-4 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:border-[#FF8A00] transition-colors"
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredTools.map((tool) => (
            <Link
              key={tool.id}
              href={tool.href}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/40 p-6 transition-colors duration-200 hover:border-[#FF8A00]/60"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-medium text-[#FF8A00]">
                    {tool.label}
                  </span>
                </div>

                <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100 group-hover:text-[#FF8A00] transition-colors">
                  {tool.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400 line-clamp-2">
                  {tool.tagline}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300 group-hover:text-[#FF8A00] transition-colors">
                <span>Open tool</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
