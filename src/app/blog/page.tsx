import type { Metadata } from 'next';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { prisma } from '@/lib/prisma';
import { getArticlePublicPath, getCmsArticles } from '@/lib/cms';
import { slugify } from '@/lib/utils';
import {
  buildCollectionPageSchema,
  buildBreadcrumbSchema,
  buildGeoMetaTags,
} from '@/lib/seo';
import { Navbar } from '@/components/home/Navbar';
import { Footer } from '@/components/home/Footer';
import {
  BlogFilterGrid,
  type DirectoryPost,
  type DirectoryContentCategory,
} from '@/components/blog/BlogFilterGrid';
import { NewsletterForm } from '@/components/newsletter/NewsletterForm';

export const metadata: Metadata = {
  title: 'Latest AI News, Insights & Guides | TOOLty',
  description:
    'Stay ahead with breaking artificial intelligence news, deep technical guides, in-depth tutorials, and frontier LLM reviews. Updated daily for engineers, founders, and creators.',
  alternates: {
    canonical: 'https://toolty.online/blog',
  },
  openGraph: {
    title: 'Latest AI News, Insights & Guides | TOOLty',
    description:
      'Daily AI intelligence, machine learning breakdowns, tutorials, and model comparisons.',
    url: 'https://toolty.online/blog',
    siteName: 'TOOLty',
    images: [{ url: '/og-default.png', width: 1200, height: 630 }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Latest AI News, Insights & Guides | TOOLty',
    description: 'Explore the definitive publication for artificial intelligence news and guides.',
    images: ['/og-default.png'],
  },
  other: buildGeoMetaTags({
    summary:
      'The authoritative knowledge base for artificial intelligence developments, model benchmarks, and production workflows.',
    entities: ['TOOLty', 'AI News', 'Machine Learning', 'Artificial Intelligence', 'LLM'],
  }),
};

export const dynamic = 'force-dynamic';
export const revalidate = 0;

interface BlogArchivePageProps {
  searchParams?: Promise<{ category?: string }>;
}

export default async function BlogArchivePage({ searchParams }: BlogArchivePageProps) {
  const resolvedParams = searchParams ? await searchParams : {};
  const defaultCategory = resolvedParams?.category || 'all';
  let rawCategories: Array<any> = [];

  const [cmsPosts, prismaCats] = await Promise.all([
    getCmsArticles('ALL', 100),
    prisma.contentCategory
      .findMany({
        where: { isActive: true },
        include: {
          _count: {
            select: {
              posts: {
                where: { status: 'PUBLISHED' },
              },
            },
          },
        },
        orderBy: { displayOrder: 'asc' },
      })
      .catch(() => []),
  ]);
  rawCategories = prismaCats;

  // 2. Serialize posts across D1/Dashboard and MongoDB with canonical format URLs
  const posts: DirectoryPost[] = cmsPosts.map((p) => {
    const catSlug = slugify(p.categoryName || 'ai-news');
    const postTags = (p.tags || []).map((t) => ({
      id: t,
      name: t,
      slug: slugify(t),
    }));

    return {
      id: p.id,
      title: p.title,
      slug: p.slug,
      href: getArticlePublicPath(p.slug, p.contentType),
      contentType: p.contentType,
      excerpt: p.excerpt,
      readingTimeMins: p.readingTimeMins || 3,
      publishedAt: p.publishedAt || p.createdAt || null,
      viewCount: p.viewCount || 0,
      category: {
        id: p.categoryId || catSlug,
        name: p.categoryName || 'AI News',
        slug: catSlug,
      },
      author: {
        id: 'editorial',
        name: p.authorName || 'TOOLty Editorial',
      },
      tags: postTags,
    };
  });

  // 3. Serialize categories (derive from DB categories or active posts)
  const categoryMap = new Map<string, DirectoryContentCategory>();

  rawCategories.forEach((c) => {
    categoryMap.set(c.slug, {
      id: c.id,
      name: c.name,
      slug: c.slug,
      count: c._count?.posts || 0,
    });
  });

  // Ensure all categories present on published posts exist in filters
  posts.forEach((p) => {
    const existing = categoryMap.get(p.category.slug);
    if (existing) {
      existing.count = Math.max(existing.count, 1);
    } else {
      categoryMap.set(p.category.slug, {
        id: p.category.id,
        name: p.category.name,
        slug: p.category.slug,
        count: 1,
      });
    }
  });

  const categories: DirectoryContentCategory[] = Array.from(categoryMap.values());

  // 4. Schema.org JSON-LD
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', item: 'https://toolty.online' },
    { name: 'Blog', item: 'https://toolty.online/blog' },
  ]);

  const collectionSchema = buildCollectionPageSchema({
    name: 'Latest AI News, Insights & Guides',
    description:
      'Curated intelligence covering artificial intelligence breakthroughs, foundational models, workflows, and machine learning tutorials.',
    url: 'https://toolty.online/blog',
    items: posts.slice(0, 15).map((p) => ({
      name: p.title,
      url: `https://toolty.online${p.href || `/blog/${p.slug}`}`,
      description: p.excerpt,
    })),
  });

  return (
    <div className="min-h-screen bg-white dark:bg-[#05070c] text-slate-900 dark:text-slate-100 flex flex-col justify-between selection:bg-[#FF8A00]/30 selection:text-slate-950">
      {/* JSON-LD Schemas */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />

      <Navbar />

      <main className="flex-1 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full pt-28 pb-20">
        {/* Breadcrumb Header */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-6"
        >
          <Link href="/" className="hover:text-slate-900 dark:hover:text-white transition-colors">
            Home
          </Link>
          <ChevronRight className="h-3 w-3 text-slate-400 dark:text-slate-600" />
          <span className="text-slate-900 dark:text-slate-200 font-medium">Blog</span>
        </nav>

        {/* Hero Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-slate-200 dark:border-slate-800">
          <div className="max-w-2xl space-y-3">
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-950 dark:text-white">
              Blog
            </h1>
            <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed">
              Practical articles, walkthroughs, and updates on web development, SEO, and online tools.
            </p>
          </div>

          <div className="text-xs text-slate-500 dark:text-slate-400 font-medium">
            {posts.length} published articles
          </div>
        </div>

        {/* Filter and Article Grid */}
        <section className="pt-10">
          <BlogFilterGrid
            initialPosts={posts}
            categories={categories}
            defaultCategory={defaultCategory}
          />
        </section>

        {/* Newsletter Section */}
        <section className="mt-20 border-t border-slate-200 dark:border-slate-800 pt-14 pb-4 text-center max-w-2xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-3">
            Get new articles by email
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md mx-auto mb-6">
            Subscribe to receive occasional updates when new articles and tools are published.
          </p>
          <div className="max-w-md mx-auto">
            <NewsletterForm />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
