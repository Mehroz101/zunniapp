import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import {
  extractArticleHeadings,
  getArticlePublicPath,
  getCmsArticleBySlug,
  getCmsArticles,
  type CmsFormatKey,
} from '@/lib/cms';
import {
  buildBreadcrumbSchema,
  buildGeoMetaTags,
  buildTechArticleSchema,
  getCanonicalSiteUrl,
} from '@/lib/seo';
import {
  PublicArticleView,
  type ArticleFormatType,
  type PublicArticleData,
  type RelatedArticleItem,
} from '@/components/article/PublicArticleView';

const BLOG_CFG: {
  viewType: ArticleFormatType;
  sectionLabel: string;
  titleSuffix: string;
  fallbackDescription: string;
} = {
  viewType: 'blog',
  sectionLabel: 'Blog',
  titleSuffix: 'Blog',
  fallbackDescription: 'Read technical articles, tutorials, and tool workflows on TOOLty.',
};

function resolveAbsoluteImage(img?: string | null): string {
  const siteUrl = getCanonicalSiteUrl();
  if (!img) return `${siteUrl}/icon.svg`;
  if (img.startsWith('http://') || img.startsWith('https://')) return img;
  return `${siteUrl}${img.startsWith('/') ? '' : '/'}${img}`;
}

export async function buildArticlePageMetadata(
  slug: string,
  _format: CmsFormatKey = 'blog'
): Promise<Metadata> {
  const siteUrl = getCanonicalSiteUrl();
  const article = await getCmsArticleBySlug(slug);

  if (!article) {
    const fallbackTitle = slug
      .replace(/-/g, ' ')
      .replace(/\b\w/g, (c) => c.toUpperCase());
    return {
      title: `${fallbackTitle} | ${BLOG_CFG.titleSuffix}`,
      description: BLOG_CFG.fallbackDescription,
    };
  }

  const pageTitle = article.seoMeta?.title || `${article.title} | ${BLOG_CFG.titleSuffix}`;
  const pageDescription =
    article.seoMeta?.description || article.excerpt || BLOG_CFG.fallbackDescription;
  const defaultCanonical = `${siteUrl}${getArticlePublicPath(article.slug, article.contentType)}`;
  const rawCanonical = article.seoMeta?.canonical;
  const isExternalCanonical =
    Boolean(rawCanonical?.startsWith('http')) && !rawCanonical?.startsWith(siteUrl);
  const canonicalUrl = isExternalCanonical && rawCanonical ? rawCanonical : defaultCanonical;
  const imageUrl = resolveAbsoluteImage(article.coverImage || article.seoMeta?.ogImage);

  return {
    title: pageTitle,
    description: pageDescription,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      type: 'article',
      title: pageTitle,
      description: pageDescription,
      url: canonicalUrl,
      siteName: 'TOOLty',
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
      authors: [article.authorName],
      section: article.categoryName,
      tags: article.tags,
      images: [{ url: imageUrl, width: 1200, height: 630, alt: article.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: pageTitle,
      description: pageDescription,
      images: [imageUrl],
    },
    other: buildGeoMetaTags({
      summary: `${article.title}. ${article.excerpt}`,
      entities: [article.title, article.categoryName, 'TOOLty', ...article.tags],
    }),
  };
}

export async function UnifiedArticlePage({
  slug,
  format = 'blog',
}: {
  slug: string;
  format?: CmsFormatKey;
}) {
  if (format !== 'blog') {
    permanentRedirect(`/blog/${slug}`);
  }

  const article = await getCmsArticleBySlug(slug);
  if (!article) {
    notFound();
  }

  const siteUrl = getCanonicalSiteUrl();
  const relatedRaw = await getCmsArticles('ALL', 6);
  const filteredRelated = relatedRaw
    .filter((r) => r.slug.toLowerCase() !== article.slug.toLowerCase())
    .slice(0, 3);

  const canonicalUrl = `${siteUrl}/blog/${article.slug}`;
  const imageUrl = resolveAbsoluteImage(article.coverImage || article.seoMeta?.ogImage);
  const tocItems = extractArticleHeadings(article.content);

  const formattedArticle: PublicArticleData = {
    id: article.id,
    title: article.title,
    slug: article.slug,
    excerpt: article.excerpt,
    content: article.content,
    type: 'blog',
    category: article.categoryName,
    featuredImage: article.coverImage || undefined,
    tags: article.tags,
    authorName: article.authorName,
    seo: {
      title: article.seoMeta?.title,
      description: article.seoMeta?.description,
    },
    readingTime: article.readingTimeMins,
    createdAt: article.publishedAt || article.createdAt,
    updatedAt: article.updatedAt,
  };

  const formattedRelated: RelatedArticleItem[] = filteredRelated.map((r) => ({
    id: r.id,
    title: r.title,
    slug: r.slug,
    category: r.categoryName,
    readingTime: r.readingTimeMins,
    type: 'blog',
    createdAt: r.publishedAt || r.createdAt,
    featuredImage: r.coverImage || undefined,
  }));

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', item: siteUrl },
    { name: BLOG_CFG.sectionLabel, item: `${siteUrl}/blog` },
    { name: article.title, item: canonicalUrl },
  ]);

  const articleSchema = buildTechArticleSchema({
    headline: article.title,
    description: article.excerpt,
    url: canonicalUrl,
    publishedAt: article.publishedAt,
    modifiedAt: article.updatedAt,
    authorName: article.authorName,
    imageUrl,
    articleSection: article.categoryName,
    keywords: article.tags,
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <PublicArticleView
        article={formattedArticle}
        relatedArticles={formattedRelated}
        tocItems={tocItems}
      />
    </>
  );
}
