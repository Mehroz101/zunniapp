import type { Metadata } from 'next';
import { getAllCalculators } from '@/lib/config/calculators';
import { CalculatorsDirectoryView } from '@/components/calculators/CalculatorsDirectoryView';
import { Navbar } from '@/components/home/Navbar';
import { Footer } from '@/components/home/Footer';

export const metadata: Metadata = {
  title: 'Free Online Calculators — Finance, Math & Science | TOOLty',
  description:
    'Browse 20 free online calculators for finance, loans, business margins, math, physics, geometry, health, and chemistry.',
  openGraph: {
    title: 'Free Online Calculators — Finance, Math & Science',
    description: 'Browse free calculation engines with real-time formulas and breakdowns.',
    url: 'https://toolty.online/calculators',
    siteName: 'TOOLty',
  },
  alternates: {
    canonical: 'https://toolty.online/calculators',
  },
};

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default function CalculatorsHubPage() {
  const calculators = getAllCalculators();

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://toolty.online',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Calculators',
        item: 'https://toolty.online/calculators',
      },
    ],
  };

  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'TOOLty Financial & Scientific Calculators',
    description: `Browse ${calculators.length} financial, scientific, and specialized calculators.`,
    url: 'https://toolty.online/calculators',
    hasPart: calculators.map((c) => ({
      '@type': 'SoftwareApplication',
      name: c.title,
      applicationCategory: 'UtilityApplication',
      operatingSystem: 'All',
      url: `https://toolty.online/calculators/${c.slug}`,
    })),
  };

  return (
    <div className="min-h-screen bg-white dark:bg-[#05070c] text-slate-900 dark:text-slate-100 flex flex-col justify-between selection:bg-[#FF8A00]/30 selection:text-slate-950">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />

      <Navbar />

      <main className="flex-1 pt-28 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <CalculatorsDirectoryView calculators={calculators} />
        </div>
      </main>

      <Footer />
    </div>
  );
}
