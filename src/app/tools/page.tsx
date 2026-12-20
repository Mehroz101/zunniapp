import Link from 'next/link';
import type { Metadata } from 'next';
import { Navbar } from '@/components/home/Navbar';
import { Footer } from '@/components/home/Footer';
import { ToolsDirectoryView } from '@/components/tools/ToolsDirectoryView';
import { getAllTools } from '@/lib/tools/registry';
import { prisma } from '@/lib/prisma';
import { ToolDefinition } from '@/lib/tools/types';
import { buildCollectionPageSchema, buildBreadcrumbSchema } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Free Developer & Technical SEO Tools',
  description:
    'Explore free browser-based developer tools, code converters, formatters, and technical SEO checkers with no signup required.',
  alternates: {
    canonical: 'https://toolty.online/tools',
  },
  openGraph: {
    title: 'Free Developer & Technical SEO Tools | TOOLty',
    description:
      'Explore free browser-based developer tools, code converters, formatters, and SEO checkers.',
    url: 'https://toolty.online/tools',
    siteName: 'TOOLty',
    images: [{ url: '/og-default.png', width: 1200, height: 630 }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Free Developer & Technical SEO Tools | TOOLty',
    description:
      'Free browser-based developer tools, code converters, and SEO checkers.',
    images: ['/og-default.png'],
  },
};

export const dynamic = 'force-dynamic';
export const revalidate = 0;

interface ToolsHubPageProps {
  searchParams?: Promise<{ category?: string; q?: string }>;
}

export default async function ToolsHubPage({ searchParams }: ToolsHubPageProps) {
  const resolvedParams = searchParams ? await searchParams : {};
  const initialCategory = resolvedParams?.category || 'all';
  const initialQuery = resolvedParams?.q || '';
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
      features: (t.config as any)?.features || ['Runs in browser', 'No account required'],
      howToSteps: [
        { title: 'Input your data', description: 'Paste or upload content.' },
        { title: 'Run tool', description: 'Process your data instantly.' },
      ],
      faqs: [{ question: `What is ${t.name}?`, answer: t.description }],
      seoKeywords: [t.name, 'developer tool'],
      primaryGroup: 'ai-utilities',
    }));

  const tools = [...registryTools, ...mappedDbTools];

  const breadcrumbs = buildBreadcrumbSchema([
    { name: 'Home', item: 'https://toolty.online' },
    { name: 'Tools Directory', item: 'https://toolty.online/tools' },
  ]);

  const collectionSchema = buildCollectionPageSchema({
    name: 'TOOLty Developer & SEO Tools Directory',
    description:
      `Browse ${tools.length} free browser-based code converters, SEO utilities, and text formatters.`,
    url: 'https://toolty.online/tools',
    items: tools.map((t) => ({
      name: t.name,
      url: `https://toolty.online/tools/${t.slug}`,
      description: t.tagline,
    })),
  });

  return (
    <div className="min-h-screen bg-white dark:bg-canvas text-slate-900 dark:text-slate-100 flex flex-col justify-between selection:bg-brand/30 selection:text-slate-950">
      {/* Schema.org Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />

      {/* Global Navbar */}
      <Navbar />

      <main className="flex-1 pt-28 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Interactive Tools Directory */}
          <ToolsDirectoryView
            tools={tools}
            initialCategory={initialCategory}
            initialQuery={initialQuery}
          />

          <section className="mt-16 pt-12 border-t border-slate-200 dark:border-slate-800 space-y-10">
            <div className="max-w-[70ch] space-y-3.5">
              <h2 className="text-xl sm:text-2xl font-bold tracking-[-0.02em] text-slate-950 dark:text-white">
                Browser-native developer and technical SEO utilities
              </h2>
              <p className="text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed">
                The TOOLty utility directory brings together code formatters, bidirectional schema and configuration converters, cryptographic hash helpers, encoding translators, and technical SEO auditors in a unified workspace. Every utility opens directly in your browser without account walls, rate-limited API keys, or trial paywalls.
              </p>
              <p className="text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed">
                Because text encoding, JSON validation, CSS-to-Tailwind translation, cURL parsing, and regex inspection execute inside local browser memory, teams can safely format webhook payloads, inspect JWT claims, and debug production HTML snippets without transmitting sensitive strings over third-party servers.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/30 p-5 space-y-2">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  Data &amp; Schema Converters
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Translate JSON, YAML, CSV, XML, SQL DDL, TypeScript interfaces, and JSX vectors cleanly with RFC-compliant serialization.
                </p>
                <div className="flex flex-wrap gap-3 pt-1 text-xs font-semibold text-brand">
                  <Link href="/tools/json-to-yaml" className="hover:underline">JSON to YAML</Link>
                  <Link href="/tools/sql-to-schema-orm" className="hover:underline">SQL to ORM</Link>
                  <Link href="/tools/svg-to-jsx" className="hover:underline">SVG to JSX</Link>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/30 p-5 space-y-2">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  Technical SEO &amp; Publishing
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Audit HTML head meta tags, H1-H6 headings, canonical hreflang clusters, robots.txt crawl rules, XML sitemaps, and pixel SERP snippets.
                </p>
                <div className="flex flex-wrap gap-3 pt-1 text-xs font-semibold text-brand">
                  <Link href="/tools/robots-txt-generator" className="hover:underline">Robots.txt</Link>
                  <Link href="/tools/canonical-hreflang-generator" className="hover:underline">Hreflang</Link>
                  <Link href="/tools/schema-markup-generator" className="hover:underline">JSON-LD</Link>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/30 p-5 space-y-2">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  Encoders, Security &amp; Debugging
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Decode Base64, ASCII hex, and decimal character codes; inspect JWT payloads; compute SHA-256 digests; test cron schedules and regexes.
                </p>
                <div className="flex flex-wrap gap-3 pt-1 text-xs font-semibold text-brand">
                  <Link href="/tools/ascii-to-hex" className="hover:underline">ASCII to Hex</Link>
                  <Link href="/tools/base64-to-text" className="hover:underline">Base64</Link>
                  <Link href="/tools/cron-parser" className="hover:underline">Cron Parser</Link>
                </div>
              </div>
            </div>

            <div className="max-w-[70ch] space-y-4">
              <h2 className="text-lg sm:text-xl font-bold tracking-[-0.02em] text-slate-950 dark:text-white">
                Directory questions
              </h2>
              <div className="divide-y divide-slate-200 dark:divide-slate-800 border-y border-slate-200 dark:border-slate-800">
                <div className="py-4 space-y-1">
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                    Are input files or JSON payloads saved on TOOLty servers?
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    Client-side converters, formatters, and calculators process input locally in browser memory. Only explicit URL-fetch audits request public remote metadata headers on demand.
                  </p>
                </div>
                <div className="py-4 space-y-1">
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                    Which keyboard shortcuts speed up searching tools?
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    Type directly into the directory filter box or switch category pills above the grid; inside tool workbenches, press Ctrl+Enter to execute conversions immediately.
                  </p>
                </div>
                <div className="py-4 space-y-1">
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                    Where can I find financial, math, and science calculation engines?
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    Visit the <Link href="/calculators" className="font-semibold text-brand hover:underline">Calculators Directory</Link> for 20 interactive finance, engineering, chemistry, and health formulas.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Global Footer */}
      <Footer />
    </div>
  );
}
