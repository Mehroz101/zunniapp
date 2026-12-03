import type { Metadata } from 'next';
import { CalculatorsDirectoryView } from '@/components/calculators/CalculatorsDirectoryView';
import { Navbar } from '@/components/home/Navbar';
import { Footer } from '@/components/home/Footer';

export const metadata: Metadata = {
  title: 'Scientific, Physics & Engineering Calculators | TOOLty',
  description:
    'Online calculators for kinematics, Ohm law, 3D geometry, molar mass, statistics, unit conversions, and health metrics.',
  openGraph: {
    title: 'Scientific, Physics & Engineering Calculators',
    description: 'Calculate physics formulas, Ohm law, geometry, statistics, and health metrics in your browser.',
    url: 'https://toolty.online/calculators/scientific',
    siteName: 'TOOLty',
  },
  alternates: {
    canonical: 'https://toolty.online/calculators/scientific',
  },
};

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default function ScientificCalculatorsPage() {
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
      {
        '@type': 'ListItem',
        position: 3,
        name: 'Scientific',
        item: 'https://toolty.online/calculators/scientific',
      },
    ],
  };

  return (
    <div className="min-h-screen bg-white dark:bg-[#05070c] text-slate-900 dark:text-slate-100 flex flex-col justify-between selection:bg-[#FF8A00]/30 selection:text-slate-950">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <Navbar />

      <main className="flex-1 pt-28 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <CalculatorsDirectoryView
            initialCategory="specialized"
            headingTitle="Scientific and Engineering Calculators"
            headingSubtitle="Run math, physics, electronics, chemistry, geometry, and health calculations directly in your browser."
          />
        </div>
      </main>

      <Footer />
    </div>
  );
}
