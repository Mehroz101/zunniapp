import type { Metadata } from 'next';
import { CalculatorsDirectoryView } from '@/components/calculators/CalculatorsDirectoryView';
import { Navbar } from '@/components/home/Navbar';
import { Footer } from '@/components/home/Footer';

export const metadata: Metadata = {
  title: 'Financial & Commercial Calculators — Loans, Investments & ROI | TOOLty',
  description:
    'Online calculators for auto trade-in equity, mortgage payments, compound interest, loan amortization, business margins, and tax estimates.',
  openGraph: {
    title: 'Financial & Commercial Calculators — Loans, Investments & ROI',
    description: 'Calculate loans, compound interest, trade-in equity, and business margins in your browser.',
    url: 'https://toolty.online/calculators/finance',
    siteName: 'TOOLty',
  },
  alternates: {
    canonical: 'https://toolty.online/calculators/finance',
  },
};

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default function FinanceCalculatorsPage() {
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
        name: 'Finance',
        item: 'https://toolty.online/calculators/finance',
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
            initialCategory="financial"
            headingTitle="Financial and Loan Calculators"
            headingSubtitle="Calculate auto loan trade-in equity, compound interest, mortgage schedules, business margins, and tax estimates right in your browser."
          />
        </div>
      </main>

      <Footer />
    </div>
  );
}
