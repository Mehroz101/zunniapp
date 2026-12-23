import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import { getCachedDbToolBySlug } from '@/lib/data';
import { getToolBySlug } from '@/lib/tools/registry';
import { getCanonicalSiteUrl } from '@/lib/seo';

interface PageProps {
  params: Promise<{
    category: string;
    slug: string;
  }>;
}

export const revalidate = 120;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const siteUrl = getCanonicalSiteUrl();
  const reg = getToolBySlug(slug);
  const dbTool = !reg ? await getCachedDbToolBySlug(slug).catch(() => null) : null;

  const name = reg?.name || (dbTool?.status === 'PUBLISHED' ? dbTool.name : undefined);
  const description =
    reg?.tagline ||
    reg?.description ||
    dbTool?.tagline ||
    dbTool?.description ||
    'Run this free online browser tool on TOOLty.';

  if (!name) {
    return {
      title: 'Tool Not Found | TOOLty',
      description: 'The requested utility could not be located.',
    };
  }

  const canonicalUrl = `${siteUrl}/tools/${slug}`;
  return {
    title: `${name} — Free Online Tool`,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
  };
}

export default async function LegacyCategoryToolRedirectPage({ params }: PageProps) {
  const { slug } = await params;
  const reg = getToolBySlug(slug);

  if (reg) {
    permanentRedirect(`/tools/${reg.slug}`);
  }

  const dbTool = await getCachedDbToolBySlug(slug).catch(() => null);
  if (dbTool && dbTool.status === 'PUBLISHED') {
    permanentRedirect(`/tools/${dbTool.slug}`);
  }

  notFound();
}
