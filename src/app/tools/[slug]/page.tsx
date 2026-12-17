import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ChevronRight,
  Sparkles,
  Zap,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  HelpCircle,
  Cpu,
  Layers,
} from 'lucide-react';
import { Navbar } from '@/components/home/Navbar';
import { Footer } from '@/components/home/Footer';
import { ToolView } from '@/components/tools/ToolView';
import { RelatedBlogStrip } from '@/components/blog/RelatedBlogStrip';
import { getCmsArticles, type CmsArticle } from '@/lib/cms';
import { findRelevantArticles } from '@/lib/tools/relatedArticles';
import { prisma } from '@/lib/prisma';
import { getToolBySlug, getAllTools } from '@/lib/tools/registry';
import {
  buildSoftwareApplicationSchema,
  buildBreadcrumbSchema,
  getCanonicalSiteUrl,
} from '@/lib/seo';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamic = 'force-dynamic';
export const revalidate = 0;

// ─────────────────────────────────────────────
// Dynamic SEO & OpenGraph Generation
// ─────────────────────────────────────────────
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  let dbTool: any = null;
  try {
    dbTool = await prisma.tool.findUnique({
      where: { slug },
      include: { category: true },
    });
  } catch (e) {
    // Graceful fallback
  }

  const tool = getToolBySlug(slug);
  const publishedDbTool = dbTool?.status === 'PUBLISHED' ? dbTool : null;
  const name = publishedDbTool?.name || tool?.name;
  const tagline = publishedDbTool?.tagline || tool?.tagline;
  const description = publishedDbTool?.description || tool?.description;

  if (!name) {
    const formatted = slug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
    return {
      title: `${formatted} — Free Tool | TOOLty`,
      description: `Run the free ${formatted} browser utility with instant execution.`,
    };
  }

  const title = `${name} — Free Online Tool`;
  const desc = tagline || description || `Free ${name} online utility.`;
  const siteUrl = getCanonicalSiteUrl();
  const resolvedSlug = publishedDbTool?.slug || tool?.slug || slug;
  const canonicalUrl = `${siteUrl}/tools/${resolvedSlug}`;

  return {
    title,
    description: desc,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `${title} | TOOLty`,
      description: desc,
      url: canonicalUrl,
      siteName: 'TOOLty',
      images: [{ url: `${siteUrl}/og-default.png`, width: 1200, height: 630 }],
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | TOOLty`,
      description: desc,
      images: [`${siteUrl}/og-default.png`],
    },
  };
}

export default async function ToolDetailPage({ params }: PageProps) {
  const { slug } = await params;

  // 1. Fetch from Database first
  let dbTool: any = null;
  try {
    dbTool = await prisma.tool.findUnique({
      where: { slug },
      include: { category: true },
    });
  } catch (e) {
    // Graceful fallback
  }

  // 2. Fetch from static registry if available
  let tool = getToolBySlug(slug);

  // If tool exists in DB but not static registry, synthesize a ToolDefinition
  if (!tool && dbTool) {
    tool = {
      id: dbTool.id,
      slug: dbTool.slug,
      name: dbTool.name,
      tagline: dbTool.tagline,
      description: dbTool.description,
      category: (dbTool.category?.slug as any) || 'dev',
      categoryName: dbTool.category?.name || 'Developer Tools',
      categorySlug: dbTool.category?.slug || 'dev',
      icon: 'Terminal',
      inputLabel: 'Input Data',
      inputPlaceholder: 'Paste your input here...',
      outputLabel: 'Processed Output',
      sampleInput: '',
      features: (dbTool.config as any)?.features || ['Instant browser output', 'Private local processing'],
      howToSteps: [
        { title: 'Input data', description: 'Paste or upload content to process.' },
        { title: 'Execute', description: 'Click run or press Ctrl+Enter to process.' },
      ],
      faqs: [
        { question: `What is ${dbTool.name}?`, answer: dbTool.description },
      ],
      seoKeywords: [dbTool.name, 'developer tool', 'online tool'],
    };
  }

  if (!tool) {
    notFound();
  }

  const allTools = getAllTools();
  const relatedTools = allTools
    .filter((t) => t.slug !== tool.slug && (t.category === tool.category || true))
    .slice(0, 3);

  let relevantArticles: CmsArticle[] = [];
  try {
    const cmsPosts = await getCmsArticles('ALL', 100);
    relevantArticles = findRelevantArticles(
      {
        slug: tool.slug,
        title: tool.name,
        keywords: tool.seoKeywords,
        category: tool.categoryName,
      },
      cmsPosts,
      4
    );
  } catch {
    // Non-fatal if CMS is unavailable
  }

  // Schema.org Structured Data
  const siteUrl = getCanonicalSiteUrl();
  const canonicalUrl = `${siteUrl}/tools/${tool.slug}`;
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', item: siteUrl },
    { name: 'Tools', item: `${siteUrl}/tools` },
    { name: tool.name, item: canonicalUrl },
  ]);

  const appSchema = buildSoftwareApplicationSchema({
    name: tool.name,
    description: tool.description,
    url: canonicalUrl,
    applicationCategory: 'DeveloperApplication',
    isFree: true,
    featureList: tool.features,
  });

  return (
    <div className="min-h-screen bg-white dark:bg-canvas text-slate-900 dark:text-slate-100 flex flex-col justify-between selection:bg-brand/30 selection:text-slate-950">
      {/* Schema.org Injections */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }}
      />

      {/* Global Navbar */}
      <Navbar />

      <main className="flex-1 pt-24 sm:pt-28 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ToolView
            tool={tool}
            seoContent={dbTool?.seoContent}
            relatedTools={relatedTools}
          />
          <RelatedBlogStrip articles={relevantArticles} subjectName={tool.name} />
        </div>
      </main>

      {/* Global Footer */}
      <Footer />
    </div>
  );
}
