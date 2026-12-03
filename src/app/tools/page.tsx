import type { Metadata } from 'next';
import { Navbar } from '@/components/home/Navbar';
import { Footer } from '@/components/home/Footer';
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
      `Browse ${tools.length} free browser-based code converters, SEO utilities, and text formatters.`,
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
        </div>
      </main>

      {/* Global Footer */}
      <Footer />
    </div>
  );
}
