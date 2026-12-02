import type { Metadata } from 'next';
import { Navbar } from '@/components/home/Navbar';
import { Footer } from '@/components/home/Footer';
import { NewsletterForm } from '@/components/newsletter/NewsletterForm';
import { ToolsDirectoryView } from '@/components/tools/ToolsDirectoryView';
import { getAllTools } from '@/lib/tools/registry';
import { prisma } from '@/lib/prisma';
import { ToolDefinition } from '@/lib/tools/types';
import { buildCollectionPageSchema, buildBreadcrumbSchema } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Free Developer & Technical SEO Tools | TOOLty',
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
      'Explore 26+ production-ready developer compilers, AST code converters, and technical SEO diagnostic suites.',
    url: 'https://toolty.online/tools',
    items: tools.map((t) => ({
      name: t.name,
      url: `https://toolty.online/tools/${t.slug}`,
      description: t.tagline,
    })),
  });

  return (
    <div className="min-h-screen bg-white dark:bg-[#05070c] text-slate-900 dark:text-slate-100 flex flex-col justify-between selection:bg-[#FF8A00]/30 selection:text-slate-950">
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

          {/* Value Summary */}
          <div className="mt-20 rounded-3xl border border-slate-200 dark:border-slate-800/80 bg-slate-50 dark:bg-[#07090f] p-8 sm:p-10">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="space-y-2">
                <h3 className="text-base font-bold text-slate-900 dark:text-white">Runs in Your Browser</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  Tools run directly inside your browser tab so formatting and conversions happen right away.
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="text-base font-bold text-slate-900 dark:text-white">Private by Default</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  Tokens, strings, and code snippets in client-side tools stay on your device.
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="text-base font-bold text-slate-900 dark:text-white">Consistent Formatting</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  Standard parsers keep conversions predictable across JSON, YAML, HTML, CSS, SQL, and regex patterns.
                </p>
              </div>
            </div>
          </div>

          {/* Newsletter Call to Action */}
          <div className="mt-20 text-center max-w-xl mx-auto">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">Get Updates on New Tools</h3>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              Receive occasional emails when new converters and SEO checkers are added.
            </p>
            <div className="mt-6">
              <NewsletterForm />
            </div>
          </div>
        </div>
      </main>

      {/* Global Footer */}
      <Footer />
    </div>
  );
}
