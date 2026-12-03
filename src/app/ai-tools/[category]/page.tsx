import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound, permanentRedirect } from 'next/navigation';
import { ChevronRight } from 'lucide-react';
import { prisma } from '@/lib/prisma';
import {
  buildCollectionPageSchema,
  buildBreadcrumbSchema,
  buildGeoMetaTags,
  getCanonicalSiteUrl,
} from '@/lib/seo';
import { Navbar } from '@/components/home/Navbar';
import { Footer } from '@/components/home/Footer';
import {
  ToolsFilterGrid,
  type DirectoryTool,
  type DirectoryCategory,
} from '@/components/tools/ToolsFilterGrid';
import { getToolBySlug, getAllTools } from '@/lib/tools/registry';

interface PageProps {
  params: Promise<{
    category: string;
  }>;
}

export const dynamic = 'force-dynamic';
export const revalidate = 0;

const STATIC_CATEGORY_FALLBACKS: Record<string, { name: string; description: string }> = {
  coding: {
    name: 'Code Converters & Transpilers',
    description: 'AST transcoders, formatters, schema generators, and strict type compilers.',
  },
  dev: {
    name: 'Developer Utilities',
    description: 'Code formatters, transpilers, token parsers, and regex workbenches.',
  },
  seo: {
    name: 'SEO & Structured Data Builders',
    description: 'Robots.txt generators, XML sitemap builders, JSON-LD schemas, and SERP auditors.',
  },
  text: {
    name: 'Text & Writing Utilities',
    description: 'Text formatting helpers, readability checkers, and summarization utilities.',
  },
  writing: {
    name: 'Developer Text & NLP Tools',
    description: 'Markdown editors, prompt compilers, and technical writing helpers.',
  },
  data: {
    name: 'Data Pipeline & Schema Converters',
    description: 'JSON, CSV, YAML, XML, and structured data format converters.',
  },
  security: {
    name: 'Security & Cryptography',
    description: 'Zero-log JWT decoders, hash generators, and browser-native security utilities.',
  },
  image: {
    name: 'Vision AI & Graphics Pipeline',
    description: 'SVG optimizers, color converters, and vector JSX components.',
  },
};

async function resolveCategoryMeta(slug: string) {
  try {
    const dbCat = await prisma.toolCategory.findUnique({ where: { slug } });
    if (dbCat && dbCat.isActive) {
      return {
        id: dbCat.id,
        name: dbCat.name,
        slug: dbCat.slug,
        description: dbCat.description || undefined,
      };
    }
  } catch {
    // Fall back gracefully if MongoDB is unavailable
  }

  const staticCat = STATIC_CATEGORY_FALLBACKS[slug.toLowerCase()];
  if (staticCat) {
    return {
      id: `cat-${slug}`,
      name: staticCat.name,
      slug: slug.toLowerCase(),
      description: staticCat.description,
    };
  }
  return null;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { category: slug } = await params;
  const siteUrl = getCanonicalSiteUrl();

  const matchedTool = getToolBySlug(slug);
  if (matchedTool) {
    return {
      title: `${matchedTool.name} — Free Online Tool`,
      description: matchedTool.tagline || matchedTool.description,
      alternates: { canonical: `${siteUrl}/tools/${matchedTool.slug}` },
    };
  }

  const category = await resolveCategoryMeta(slug);
  if (!category) {
    return {
      title: 'Category Not Found | TOOLty',
      description: 'The requested AI tools category could not be found.',
    };
  }

  const title = `${category.name} — Free Browser Tools Directory`;
  const description =
    category.description ||
    `Browse our curated collection of free ${category.name} developer and AI utilities.`;
  const canonicalUrl = `${siteUrl}/ai-tools/${category.slug}`;

  return {
    title,
    description,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title: `${title} | TOOLty`,
      description,
      url: canonicalUrl,
      siteName: 'TOOLty',
      images: [{ url: `${siteUrl}/og-default.png`, width: 1200, height: 630 }],
      type: 'website',
    },
    other: buildGeoMetaTags({
      summary: `${category.name} tools directory on TOOLty. ${description}`,
      entities: [category.name, 'AI Tools', 'TOOLty', 'Developer Utilities'],
    }),
  };
}

export default async function CategoryToolsPage({ params }: PageProps) {
  const { category: categorySlug } = await params;
  const siteUrl = getCanonicalSiteUrl();

  // Enforce single canonical tool URL: /tools/[slug]
  const matchedTool = getToolBySlug(categorySlug);
  if (matchedTool) {
    permanentRedirect(`/tools/${matchedTool.slug}`);
  }

  const currentCategory = await resolveCategoryMeta(categorySlug);
  if (!currentCategory) {
    notFound();
  }

  let dbTools: Array<any> = [];
  let dbCategories: Array<any> = [];
  try {
    [dbTools, dbCategories] = await Promise.all([
      prisma.tool.findMany({
        where: { status: 'PUBLISHED' },
        include: { category: true, tags: true },
        orderBy: [{ isFeatured: 'desc' }, { viewCount: 'desc' }],
      }),
      prisma.toolCategory.findMany({
        where: { isActive: true },
        include: { _count: { select: { tools: { where: { status: 'PUBLISHED' } } } } },
        orderBy: { displayOrder: 'asc' },
      }),
    ]);
  } catch {
    // Fallback seamlessly to built-in registry
  }

  const toolsMap = new Map<string, DirectoryTool>();
  for (const reg of getAllTools()) {
    const catSlug = reg.categorySlug || reg.category || 'dev';
    const catName =
      STATIC_CATEGORY_FALLBACKS[catSlug]?.name || reg.categoryName || 'Developer Utilities';
    toolsMap.set(reg.slug, {
      id: reg.id,
      name: reg.name,
      slug: reg.slug,
      tagline: reg.tagline,
      description: reg.description,
      renderType: 'CLIENT_SIDE',
      isFeatured: false,
      isFree: true,
      viewCount: 0,
      publishedAt: null,
      config: { pricing: '100% Free' },
      category: {
        id: `cat-${catSlug}`,
        name: catName,
        slug: catSlug,
      },
      tags: (reg.seoKeywords || []).slice(0, 3).map((kw) => ({
        id: kw,
        name: kw,
        slug: kw.toLowerCase().replace(/\s+/g, '-'),
      })),
    });
  }

  for (const t of dbTools) {
    if (!t.slug) continue;
    toolsMap.set(t.slug, {
      id: t.id,
      name: t.name,
      slug: t.slug,
      tagline: t.tagline,
      description: t.description,
      renderType: t.renderType,
      isFeatured: t.isFeatured,
      isFree: t.isFree,
      viewCount: t.viewCount,
      publishedAt: t.publishedAt ? t.publishedAt.toISOString() : null,
      config: (t.config as Record<string, unknown>) || {},
      category: {
        id: t.category?.id || `cat-${t.category?.slug || 'dev'}`,
        name: t.category?.name || 'Developer Utilities',
        slug: t.category?.slug || 'dev',
        icon: t.category?.icon,
      },
      tags: (t.tags || []).map((tag: any) => ({
        id: tag.id,
        name: tag.name,
        slug: tag.slug,
      })),
    });
  }

  const tools = Array.from(toolsMap.values());

  const categoryCountMap = new Map<string, DirectoryCategory>();
  dbCategories.forEach((c) => {
    categoryCountMap.set(c.slug, {
      id: c.id,
      name: c.name,
      slug: c.slug,
      count: c._count?.tools || 0,
    });
  });

  tools.forEach((t) => {
    const existing = categoryCountMap.get(t.category.slug);
    if (existing) {
      existing.count += 1;
    } else {
      categoryCountMap.set(t.category.slug, {
        id: t.category.id,
        name: t.category.name,
        slug: t.category.slug,
        count: 1,
      });
    }
  });

  if (!categoryCountMap.has(currentCategory.slug)) {
    categoryCountMap.set(currentCategory.slug, {
      id: currentCategory.id,
      name: currentCategory.name,
      slug: currentCategory.slug,
      count: 0,
    });
  }

  const categories = Array.from(categoryCountMap.values());

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', item: siteUrl },
    { name: 'AI Tools', item: `${siteUrl}/ai-tools` },
    { name: currentCategory.name, item: `${siteUrl}/ai-tools/${currentCategory.slug}` },
  ]);

  const collectionSchema = buildCollectionPageSchema({
    name: `${currentCategory.name} Directory`,
    description:
      currentCategory.description ||
      `Explore curated ${currentCategory.name} developer and AI utilities.`,
    url: `${siteUrl}/ai-tools/${currentCategory.slug}`,
    items: tools
      .filter((t) => t.category.slug === currentCategory.slug)
      .slice(0, 20)
      .map((t) => ({
        name: t.name,
        description: t.tagline,
        url: `${siteUrl}/tools/${t.slug}`,
      })),
  });

  return (
    <div className="min-h-screen bg-white dark:bg-[#05070c] text-slate-900 dark:text-slate-100 flex flex-col justify-between transition-colors duration-200">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />

      <Navbar />

      <main className="pt-28 pb-20 flex-1">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400"
          >
            <Link href="/" className="hover:text-[#FF8A00] transition-colors duration-150">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 opacity-60" />
            <Link href="/tools" className="hover:text-[#FF8A00] transition-colors duration-150">
              Tools
            </Link>
            <ChevronRight className="h-3.5 w-3.5 opacity-60" />
            <span className="text-slate-900 dark:text-white font-medium">
              {currentCategory.name}
            </span>
          </nav>

          <div className="mb-10 max-w-3xl space-y-3">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-[-0.03em] leading-[1.12] text-slate-950 dark:text-white">
              {currentCategory.name}
            </h1>

            <p className="text-[15px] sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              {currentCategory.description ||
                `Browse free ${currentCategory.name.toLowerCase()} utilities directly in your browser.`}
            </p>
          </div>

          <ToolsFilterGrid
            initialTools={tools}
            categories={categories}
            defaultCategory={currentCategory.slug}
          />
        </div>
      </main>

      <Footer />
    </div>
  );
}
