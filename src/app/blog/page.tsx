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

export const metadata: Metadata = {
  title: 'Blog & Articles | TOOLty',
  description:
    'Explore practical engineering articles, step-by-step developer tutorials, technical SEO guides, and automation workflows for building fast web tools on TOOLty.',
  alternates: {
    canonical: 'https://toolty.online/blog',
  },
  openGraph: {
    title: 'Blog & Articles | TOOLty',
    description:
      'Explore practical engineering articles, step-by-step developer tutorials, technical SEO guides, and automation workflows for building fast web tools on TOOLty.',
    url: 'https://toolty.online/blog',
    siteName: 'TOOLty',
    images: [{ url: '/og-default.png', width: 1200, height: 630 }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Blog & Articles | TOOLty',
    description:
      'Explore practical engineering articles, developer tutorials, technical SEO guides, and automation workflows on TOOLty.',
    images: ['/og-default.png'],
  },
  other: buildGeoMetaTags({
    summary:
      'Practical articles, walkthroughs, and updates for developers, SEO work, and online tools.',
    entities: ['TOOLty', 'Blog', 'Web Development', 'Developer Tools', 'Calculators'],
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
    getCmsArticles('ALL', null),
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
    const catSlug = slugify(p.categoryName || 'general');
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
      coverImage: p.coverImage || p.seoMeta?.ogImage || null,
      excerpt: p.excerpt,
      readingTimeMins: p.readingTimeMins || 3,
      publishedAt: p.publishedAt || p.createdAt || null,
      viewCount: p.viewCount || 0,
      category: {
        id: p.categoryId || catSlug,
        name: p.categoryName || 'General',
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
    name: 'TOOLty Blog',
    description:
      'Practical articles, walkthroughs, and updates on web development, SEO, and online tools.',
    url: 'https://toolty.online/blog',
    items: posts.slice(0, 15).map((p) => ({
      name: p.title,
      url: `https://toolty.online${p.href || `/blog/${p.slug}`}`,
      description: p.excerpt,
    })),
  });

  return (
    <div className="min-h-screen bg-white dark:bg-canvas text-slate-900 dark:text-slate-100 flex flex-col justify-between selection:bg-brand/30 selection:text-slate-950">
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
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-slate-200 dark:border-slate-800">
          <div className="max-w-2xl space-y-2.5">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-[-0.03em] leading-[1.12] text-slate-950 dark:text-white">
              Blog
            </h1>
            <p className="text-[15px] sm:text-base text-slate-600 dark:text-slate-300 font-normal leading-relaxed">
              Practical articles, walkthroughs, and updates on web development, SEO, and everyday tools.
            </p>
            <p className="text-sm text-slate-500 dark:text-slate-400 font-normal leading-relaxed">
              Browse step-by-step guides covering structured data, REST API debugging, TypeScript migrations, CI/CD security checks, and applied financial formulas.
            </p>
          </div>

          <div className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-normal">
            {posts.length} published {posts.length === 1 ? 'article' : 'articles'}
          </div>
        </div>

        {/* Filter and Article Grid */}
        <section className="pt-8">
          <BlogFilterGrid
            initialPosts={posts}
            categories={categories}
            defaultCategory={defaultCategory}
          />
        </section>

        {/* Editorial Topic Overview & Guide Directory */}
        <section className="mt-16 pt-12 border-t border-slate-200 dark:border-slate-800 space-y-10">
          <div className="max-w-[70ch] space-y-3">
            <h2 className="text-xl sm:text-2xl font-bold tracking-[-0.02em] text-slate-950 dark:text-white">
              Topics covered in the TOOLty engineering blog
            </h2>
            <p className="text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed">
              Every article on TOOLty connects real production workflows with browser-based utilities so developers, technical SEOs, and analysts can move directly from reading a specification to validating live payloads, schemas, and formulas without leaving the page.
            </p>
            <p className="text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed">
              Guides focus on concrete implementation details (exact HTTP headers, RFC specifications, regex edge cases, Prisma DDL mappings, CI migration safety checks, and transparent financial equations) written for practitioners who prefer verifiable steps over surface-level summaries.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/30 p-5 space-y-2">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Technical SEO &amp; Indexing
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Canonicalization, hreflang tag matrices, robots.txt crawl rules, XML sitemaps, JSON-LD rich results, and heading hierarchy audits.
              </p>
              <Link href="/tools/meta-tag-analyzer" className="inline-block text-xs font-semibold text-brand hover:underline">
                Try SEO checkers
              </Link>
            </div>

            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/30 p-5 space-y-2">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Code &amp; Schema Converters
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                TypeScript interface inference, YAML and JSON Patch workflows, Prisma ORM DDL migrations, CSS-to-Tailwind rules, and SVG JSX cleanup.
              </p>
              <Link href="/tools/json-to-typescript" className="inline-block text-xs font-semibold text-brand hover:underline">
                Explore converters
              </Link>
            </div>

            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/30 p-5 space-y-2">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                API Security &amp; Reliability
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                JWT inspection, SHA-256 checksums, cURL debugging scripts, cron expression validation, incident runbooks, and dependency hardening.
              </p>
              <Link href="/tools/curl-to-code" className="inline-block text-xs font-semibold text-brand hover:underline">
                Open API utilities
              </Link>
            </div>

            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/30 p-5 space-y-2">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Financial &amp; STEM Math
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Break-even margins, compound investment returns, loan amortization schedules, dilution chemistry, Ohm law circuits, and statistical spread.
              </p>
              <Link href="/calculators" className="inline-block text-xs font-semibold text-brand hover:underline">
                Browse calculators
              </Link>
            </div>
          </div>

          <div className="max-w-[70ch] space-y-4">
            <h2 className="text-lg sm:text-xl font-bold tracking-[-0.02em] text-slate-950 dark:text-white">
              Frequently asked questions about TOOLty guides
            </h2>
            <div className="divide-y divide-slate-200 dark:divide-slate-800 border-y border-slate-200 dark:border-slate-800">
              <div className="py-4 space-y-1">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                  How are code examples and formulas tested?
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Command snippets, TypeScript types, and calculation walkthroughs follow the exact logic implemented in TOOLty client utilities so you can reproduce every output directly inside your browser.
                </p>
              </div>
              <div className="py-4 space-y-1">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                  Can I jump from an article straight into the matching tool?
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Yes. Tool and calculator pages surface contextually matched blog articles below each workbench, and articles link directly back to the relevant browser converters and calculators.
                </p>
              </div>
              <div className="py-4 space-y-1">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                  How frequently are new technical guides added?
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  New articles covering CI workflows, DevOps automation, technical SEO, and developer tooling are published regularly and indexed automatically via the RSS and XML sitemaps.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
