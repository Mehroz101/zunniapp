import type { Metadata } from 'next';
import { buildArticlePageMetadata, UnifiedArticlePage } from '@/lib/article-page';
import { getCmsArticles } from '@/lib/cms';

export const revalidate = 120;

export async function generateStaticParams() {
  try {
    const articles = await getCmsArticles('ALL', 40);
    return articles.filter((a) => Boolean(a.slug)).map((a) => ({ slug: a.slug }));
  } catch {
    return [];
  }
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  return buildArticlePageMetadata(slug);
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  return <UnifiedArticlePage slug={slug} />;
}
