'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Search } from 'lucide-react';

type ToolCategory = 'converters' | 'text' | 'web';

interface ToolItem {
  id: string;
  name: string;
  category: ToolCategory;
  href: string;
}

const TOOLS_SHOWCASE: ToolItem[] = [
  // Code Converters (5 per row across 4 clean rows = all code converters)
  {
    id: 'css-to-html',
    name: 'CSS to HTML Converter',
    category: 'converters',
    href: '/tools/css-to-html',
  },
  {
    id: 'html-to-python',
    name: 'HTML to Python Converter',
    category: 'converters',
    href: '/tools/html-to-python-ast',
  },
  {
    id: 'json-to-yaml',
    name: 'JSON to YAML Converter',
    category: 'converters',
    href: '/tools/json-to-yaml',
  },
  {
    id: 'js-to-ts',
    name: 'JavaScript to TypeScript',
    category: 'converters',
    href: '/tools/js-to-ts',
  },
  {
    id: 'svg-to-jsx',
    name: 'SVG to JSX Converter',
    category: 'converters',
    href: '/tools/svg-to-jsx',
  },
  {
    id: 'sql-to-schema',
    name: 'SQL to Schema ORM',
    category: 'converters',
    href: '/tools/sql-to-schema-orm',
  },
  {
    id: 'json-to-typescript',
    name: 'JSON to TypeScript',
    category: 'converters',
    href: '/tools/json-to-typescript',
  },
  {
    id: 'json-to-csv',
    name: 'JSON to CSV Converter',
    category: 'converters',
    href: '/tools/json-to-csv',
  },
  {
    id: 'xml-to-json',
    name: 'XML to JSON Converter',
    category: 'converters',
    href: '/tools/xml-to-json',
  },
  {
    id: 'html-to-markdown',
    name: 'HTML to Markdown',
    category: 'converters',
    href: '/tools/html-to-markdown',
  },
  {
    id: 'html-to-css-converter',
    name: 'HTML to CSS Converter',
    category: 'converters',
    href: '/tools/html-to-css-converter',
  },
  {
    id: 'css-to-tailwind',
    name: 'CSS to Tailwind Converter',
    category: 'converters',
    href: '/tools/css-to-tailwind',
  },
  {
    id: 'curl-to-code',
    name: 'cURL to Code Converter',
    category: 'converters',
    href: '/tools/curl-to-code',
  },
  {
    id: 'ascii-to-hex',
    name: 'ASCII to Hex Converter',
    category: 'converters',
    href: '/tools/ascii-to-hex',
  },
  {
    id: 'base64-to-text',
    name: 'Base64 to Text Converter',
    category: 'converters',
    href: '/tools/base64-to-text',
  },
  {
    id: 'decimal-to-ascii',
    name: 'Decimal to ASCII Converter',
    category: 'converters',
    href: '/tools/decimal-to-ascii',
  },
  {
    id: 'hex-to-pantone',
    name: 'Hex to Pantone Converter',
    category: 'converters',
    href: '/tools/hex-to-pantone',
  },
  {
    id: 'yaml-to-json',
    name: 'YAML to JSON Converter',
    category: 'converters',
    href: '/tools/yaml-to-json',
  },
  {
    id: 'hash-encoder',
    name: 'Base64 & Hash Encoder',
    category: 'converters',
    href: '/tools/hash-encoder',
  },
  {
    id: 'markdown-converter',
    name: 'Markdown to HTML Editor',
    category: 'converters',
    href: '/tools/markdown-live-editor',
  },

  // Code & Text Helpers
  {
    id: 'syntax-debugger',
    name: 'Code Syntax Checker',
    category: 'text',
    href: '/tools/ai-syntax-debugger',
  },
  {
    id: 'prompt-optimizer',
    name: 'Prompt Formatter',
    category: 'text',
    href: '/tools/prompt-optimizer',
  },
  {
    id: 'regex-tester',
    name: 'Regex Pattern Tester',
    category: 'text',
    href: '/tools/regex-tester',
  },
  {
    id: 'regex-generator',
    name: 'Regex Helper & Builder',
    category: 'text',
    href: '/tools/regex-neural-generator',
  },
  {
    id: 'unit-test-builder',
    name: 'Unit Test Generator',
    category: 'text',
    href: '/tools/unit-test-builder',
  },
  {
    id: 'json-formatter',
    name: 'JSON Formatter & Validator',
    category: 'text',
    href: '/tools/json-formatter',
  },
  {
    id: 'json-patch-applier',
    name: 'JSON Patch Applier',
    category: 'text',
    href: '/tools/json-patch-applier',
  },
  {
    id: 'jwt-decoder',
    name: 'JWT Token Decoder',
    category: 'text',
    href: '/tools/jwt-decoder',
  },
  {
    id: 'cron-parser',
    name: 'Cron Expression Parser',
    category: 'text',
    href: '/tools/cron-parser',
  },
  {
    id: 'readability-checker',
    name: 'Readability Checker',
    category: 'text',
    href: '/tools/readability-checker',
  },

  // Web Utilities
  {
    id: 'markdown-live-editor',
    name: 'Markdown Live Editor',
    category: 'web',
    href: '/tools/markdown-live-editor',
  },
  {
    id: 'minifier-pro',
    name: 'HTML, CSS & JS Minifier',
    category: 'web',
    href: '/tools/minifier-pro',
  },
  {
    id: 'xml-sitemap-generator',
    name: 'XML Sitemap Generator',
    category: 'web',
    href: '/tools/xml-sitemap-generator',
  },
  {
    id: 'schema-markup-generator',
    name: 'JSON-LD Schema Builder',
    category: 'web',
    href: '/tools/schema-markup-generator',
  },
  {
    id: 'open-graph-generator',
    name: 'Open Graph Generator',
    category: 'web',
    href: '/tools/open-graph-generator',
  },
  {
    id: 'serp-simulator',
    name: 'SERP Snippet Preview',
    category: 'web',
    href: '/tools/serp-simulator',
  },
  {
    id: 'meta-tag-analyzer',
    name: 'Meta Tag Checker',
    category: 'web',
    href: '/tools/meta-tag-analyzer',
  },
  {
    id: 'heading-structure-analyzer',
    name: 'Heading Hierarchy Analyzer',
    category: 'web',
    href: '/tools/heading-structure-analyzer',
  },
  {
    id: 'link-extractor',
    name: 'Link Extractor & Auditor',
    category: 'web',
    href: '/tools/link-extractor',
  },
  {
    id: 'slug-generator',
    name: 'URL Slug Generator',
    category: 'web',
    href: '/tools/slug-generator',
  },
];

export function DeveloperToolsShowcase() {
  const [activeCategory, setActiveCategory] = useState<ToolCategory>('converters');
  const [searchQuery, setSearchQuery] = useState('');

  const query = searchQuery.trim().toLowerCase();
  const filteredTools = TOOLS_SHOWCASE.filter((tool) => {
    const matchesCat = tool.category === activeCategory;
    const matchesQuery = !query || tool.name.toLowerCase().includes(query);
    return matchesCat && matchesQuery;
  });

  return (
    <section
      className="bg-white dark:bg-[#05070c] px-4 sm:px-8 lg:px-12 py-14 sm:py-20 transition-colors duration-200"
      id="tools"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-slate-900 dark:text-slate-50">
            Developer &amp; Web Tools
          </h2>

          <div className="flex flex-wrap items-center gap-2">
            {[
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

        <div className="relative mb-8 max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Filter tools by name or format..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-full pl-11 pr-4 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:border-[#FF8A00] transition-colors"
          />
        </div>

        <div className="grid gap-3 grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
          {filteredTools.map((tool) => (
            <Link
              key={tool.id}
              href={tool.href}
              className="group flex flex-col justify-between rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/40 p-3.5 sm:p-4 transition-colors duration-200 hover:border-[#FF8A00]/60"
            >
              <h3 className="text-[13px] sm:text-sm font-semibold text-slate-900 dark:text-slate-100 group-hover:text-[#FF8A00] transition-colors leading-snug">
                {tool.name}
              </h3>

              <div className="mt-3 pt-2.5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px] font-semibold text-slate-600 dark:text-slate-400 group-hover:text-[#FF8A00] transition-colors">
                <span>Open tool</span>
                <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5 shrink-0" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
