import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getCalculatorBySlug, getAllCalculators } from '@/lib/config/calculators';
import { CalculatorWorkbench } from '@/components/calculators/CalculatorWorkbench';
import { Navbar } from '@/components/home/Navbar';
import { Footer } from '@/components/home/Footer';
import { RelatedBlogStrip } from '@/components/blog/RelatedBlogStrip';
import { getCmsArticles, type CmsArticle } from '@/lib/cms';
import { findRelevantArticles } from '@/lib/tools/relatedArticles';
import { getCanonicalSiteUrl } from '@/lib/seo';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const revalidate = 120;

export function generateStaticParams() {
  return getAllCalculators().map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const calc = getCalculatorBySlug(slug);

  if (!calc) {
    return {
      title: 'Calculator Not Found | TOOLty',
      description: 'The requested calculation engine could not be located in our directory.',
    };
  }

  const siteUrl = getCanonicalSiteUrl();
  const canonicalUrl = `${siteUrl}/calculators/${calc.slug}`;

  return {
    title: `${calc.title} — Free Online Tool`,
    description: calc.description,
    keywords: [...calc.tags, 'calculator', 'online tool', 'free calculator', calc.category],
    openGraph: {
      title: `${calc.title} — Free Online Tool`,
      description: calc.description,
      url: canonicalUrl,
      siteName: 'TOOLty',
      type: 'website',
    },
    alternates: {
      canonical: canonicalUrl,
    },
  };
}

export default async function CalculatorDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const calc = getCalculatorBySlug(slug);

  if (!calc) {
    notFound();
  }

  const siteUrl = getCanonicalSiteUrl();

  let relevantArticles: CmsArticle[] = [];
  try {
    const cmsPosts = await getCmsArticles('ALL', 100);
    relevantArticles = findRelevantArticles(
      {
        slug: calc.slug,
        title: calc.title,
        keywords: calc.tags,
        category: calc.categoryLabel,
      },
      cmsPosts,
      4
    );
  } catch {
    // Non-fatal if CMS is unavailable
  }

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: siteUrl,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Calculators',
        item: `${siteUrl}/calculators`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: calc.title,
        item: `${siteUrl}/calculators/${calc.slug}`,
      },
    ],
  };

  const softwareSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: calc.title,
    description: calc.description,
    applicationCategory: 'UtilityApplication',
    operatingSystem: 'All',
    url: `${siteUrl}/calculators/${calc.slug}`,
    offers: {
      '@type': 'Offer',
      price: '0.00',
      priceCurrency: 'USD',
    },
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: calc.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return (
    <div className="min-h-screen bg-white dark:bg-canvas text-slate-900 dark:text-slate-100 flex flex-col justify-between selection:bg-brand/30 selection:text-slate-950">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <Navbar />

      <main className="flex-1 pt-28 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <CalculatorWorkbench slug={calc.slug} />
          <RelatedBlogStrip articles={relevantArticles} subjectName={calc.title} />
        </div>
      </main>

      <Footer />
    </div>
  );
}
