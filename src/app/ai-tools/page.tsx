import type { Metadata } from 'next';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { Navbar } from '@/components/home/Navbar';
import { Footer } from '@/components/home/Footer';
import { ToolsDirectoryView } from '@/components/tools/ToolsDirectoryView';
import { getAllTools } from '@/lib/tools/registry';
import { prisma } from '@/lib/prisma';
import { ToolDefinition } from '@/lib/tools/types';
import {
  buildCollectionPageSchema,
  buildBreadcrumbSchema,
  buildGeoMetaTags,
} from '@/lib/seo';

export const metadata: Metadata = {
  title: 'AI Tools & Code Automation Utilities',
  description:
    'Run browser-based AI syntax debuggers, prompt optimizers, unit test builders, regex generators, readability scorers, and code transpilers with zero signup.',
  alternates: {
    canonical: 'https://toolty.online/ai-tools',
  },
  openGraph: {
    title: 'AI Tools & Code Automation Utilities | TOOLty',
    description:
      'Browser-based syntax debugging, prompt optimization, unit test scaffolding, regex synthesis, and automated text utilities.',
    url: 'https://toolty.online/ai-tools',
    siteName: 'TOOLty',
    images: [{ url: '/og-default.png', width: 1200, height: 630 }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI Tools & Code Automation Utilities | TOOLty',
    description:
      'Browser-based syntax debugging, prompt optimization, unit test scaffolding, regex synthesis, and text utilities.',
    images: ['/og-default.png'],
  },
  other: buildGeoMetaTags({
    summary:
      'Curated browser-based AI automation, prompt structuring, syntax debugging, and code generation utilities.',
    entities: ['TOOLty', 'AI Tools', 'Code Automation', 'Prompt Optimizer', 'Unit Test Builder'],
  }),
};

const AI_SUITE_SLUGS = new Set([
  'ai-syntax-debugger',
  'prompt-optimizer',
  'regex-neural-generator',
  'unit-test-builder',
  'ai-summarizer',
  'readability-checker',
  'html-to-python-ast',
  'sql-to-schema-orm',
  'js-to-ts',
  'json-to-typescript',
  'svg-to-jsx',
  'curl-to-code',
  'schema-markup-generator',
  'canonical-hreflang-generator',
  'meta-tag-analyzer',
  'heading-structure-analyzer',
  'keyword-density-checker',
  'minifier-pro',
]);

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function AIToolsArchivePage() {
  const registryTools = getAllTools();
  let dbTools: any[] = [];
  try {
    dbTools = await prisma.tool.findMany({
      where: { status: 'PUBLISHED' },
      include: { category: true },
    });
  } catch (e) {
    // DB fallback
  }

  const registrySlugs = new Set(registryTools.map((t) => t.slug));
  const mappedDbTools: ToolDefinition[] = dbTools
    .filter((t) => !registrySlugs.has(t.slug))
    .map((t) => ({
      id: t.id,
      slug: t.slug,
      name: t.name,
      tagline: t.tagline,
      description: t.description,
      category: (t.category?.slug as any) || 'dev',
      categoryName: t.category?.name || 'Developer Tools',
      categorySlug: t.category?.slug || 'dev',
      icon: 'Terminal',
      inputLabel: 'Input Data',
      inputPlaceholder: 'Enter input...',
      outputLabel: 'Output',
      sampleInput: '',
      features: (t.config as any)?.features || ['Runs in browser', 'Free to use'],
      howToSteps: [
        { title: 'Input your data', description: 'Paste or upload content.' },
        { title: 'Run tool', description: 'Process your data instantly.' },
      ],
      faqs: [{ question: `What is ${t.name}?`, answer: t.description }],
      seoKeywords: [t.name, 'ai tool', 'developer tool'],
      primaryGroup: 'ai-utilities',
    }));

  const aiFocusedRegistry = registryTools.filter((t) => AI_SUITE_SLUGS.has(t.slug));
  const tools = [...aiFocusedRegistry, ...mappedDbTools];

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', item: 'https://toolty.online' },
    { name: 'AI & Automation Tools', item: 'https://toolty.online/ai-tools' },
  ]);

  const collectionSchema = buildCollectionPageSchema({
    name: 'TOOLty AI & Code Automation Tools',
    description:
      'Browser-based prompt optimizers, syntax debuggers, unit test builders, regex generators, and automated developer utilities.',
    url: 'https://toolty.online/ai-tools',
    items: tools.map((t) => ({
      name: t.name,
      description: t.tagline,
      url: `https://toolty.online/tools/${t.slug}`,
    })),
  });

  return (
    <div className="min-h-screen bg-white dark:bg-canvas text-slate-900 dark:text-slate-100 selection:bg-brand/30 selection:text-slate-950 font-sans transition-colors duration-200">
      {/* ── Schema.org JSON-LD ── */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />

      <Navbar />

      <main className="pt-28 pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400"
          >
            <Link href="/" className="hover:text-brand transition-colors duration-150">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-slate-300 dark:text-slate-600" />
            <span className="text-slate-900 dark:text-white font-semibold">AI &amp; Code Automation</span>
          </nav>

          <ToolsDirectoryView
            tools={tools}
            headingTitle="AI and code automation tools"
            headingSubtitle="Prompt structuring, syntax diagnostics, unit test scaffolding, regex synthesis, and automated AST transpilers running locally in your browser."
          />

          <section className="mt-16 pt-12 border-t border-slate-200 dark:border-slate-800 space-y-10">
            <div className="max-w-[70ch] space-y-3.5">
              <h2 className="text-xl sm:text-2xl font-bold tracking-[-0.02em] text-slate-950 dark:text-white">
                How TOOLty organizes AI and code automation utilities
              </h2>
              <p className="text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed">
                This curated hub focuses specifically on high-leverage automation helpers: tools that clean unstructured instructions, infer static types, scaffold Vitest or Pytest test suites, detect syntax defects before commits, and synthesize linear-time regular expressions without sending source code to third-party APIs.
              </p>
              <p className="text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed">
                Unlike generic cloud playgrounds that throttle requests behind login walls, every utility in this suite executes deterministically inside your browser tab using AST heuristics, schema inference, and frequency scoring so teams can test sensitive snippets safely.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/30 p-5 space-y-2">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  Prompt &amp; Text Engineering
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Structure raw instructions into XML or Few-Shot blocks with Prompt Optimizer Pro, summarize memos locally, and measure Flesch-Kincaid clarity.
                </p>
                <Link href="/tools/prompt-optimizer" className="inline-block text-xs font-semibold text-brand hover:underline">
                  Open Prompt Optimizer
                </Link>
              </div>

              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/30 p-5 space-y-2">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  Syntax &amp; Test Generation
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Spot assignment-in-conditional bugs, bracket imbalances, and generate starter Arrange-Act-Assert unit tests for TypeScript and Python.
                </p>
                <Link href="/tools/unit-test-builder" className="inline-block text-xs font-semibold text-brand hover:underline">
                  Open Unit Test Builder
                </Link>
              </div>

              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/30 p-5 space-y-2">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  Schema &amp; Type Inference
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Convert SQL DDL into Prisma or Drizzle models, infer strict Zod and TypeScript interfaces from JSON payloads, and clean raw SVG graphics.
                </p>
                <Link href="/ai-tools/coding" className="inline-block text-xs font-semibold text-brand hover:underline">
                  Browse Coding Category
                </Link>
              </div>

              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/30 p-5 space-y-2">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  SEO &amp; Content Diagnostics
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Generate JSON-LD rich result schemas, canonical hreflang clusters, and audit HTML head tags across staging builds.
                </p>
                <Link href="/ai-tools/seo" className="inline-block text-xs font-semibold text-brand hover:underline">
                  Browse SEO Category
                </Link>
              </div>
            </div>

            <div className="max-w-[70ch] space-y-4">
              <h2 className="text-lg sm:text-xl font-bold tracking-[-0.02em] text-slate-950 dark:text-white">
                Common questions about AI &amp; automation tools
              </h2>
              <div className="divide-y divide-slate-200 dark:divide-slate-800 border-y border-slate-200 dark:border-slate-800">
                <div className="py-4 space-y-1">
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                    How is /ai-tools different from the full /tools directory?
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    /tools indexes every encoding converter, formatter, and network parser across the site, while /ai-tools highlights prompt structuring, automated syntax checks, regex synthesis, test scaffolding, and schema inference workflows.
                  </p>
                </div>
                <div className="py-4 space-y-1">
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                    Do these utilities store prompts or proprietary code snippets?
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    No. Analysis, text summarization, regex synthesis, and schema compilation run client-side inside your browser session without logging input payloads.
                  </p>
                </div>
                <div className="py-4 space-y-1">
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                    Can I combine outputs across tools in one workflow?
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    Yes. Many teams infer TypeScript interfaces from JSON payloads first, scaffold unit tests from exported function signatures, and minify production assets before deployment.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
