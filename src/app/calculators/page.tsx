import Link from 'next/link';
import type { Metadata } from 'next';
import { getAllCalculators } from '@/lib/config/calculators';
import { CalculatorsDirectoryView } from '@/components/calculators/CalculatorsDirectoryView';
import { Navbar } from '@/components/home/Navbar';
import { Footer } from '@/components/home/Footer';

export const metadata: Metadata = {
  title: 'Free Online Calculators — Finance, Math & Science',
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
    <div className="min-h-screen bg-white dark:bg-canvas text-slate-900 dark:text-slate-100 flex flex-col justify-between selection:bg-brand/30 selection:text-slate-950">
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
          <CalculatorsDirectoryView />

          <section className="mt-16 pt-12 border-t border-slate-200 dark:border-slate-800 space-y-10">
            <div className="max-w-[70ch] space-y-3.5">
              <h2 className="text-xl sm:text-2xl font-bold tracking-[-0.02em] text-slate-950 dark:text-white">
                Formula-driven financial and scientific calculators
              </h2>
              <p className="text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed">
                Every calculator in the TOOLty directory runs live mathematical formulas inside your browser with full intermediate breakdowns, formula steps, and copyable summary reports. Rather than hiding black-box outputs behind one number, each workbench exposes the underlying equations—whether computing fixed-rate loan amortization, state sales tax trade-in credits, rental Cap Rates, or M1V1 = M2V2 chemical dilutions.
              </p>
              <p className="text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed">
                Calculators are organized into two focused tracks: personal and commercial finance tools for budgeting, investing, borrowing, and underwriting, alongside applied STEM calculators covering geometry, physics kinematics, electronics circuits, statistics, concrete construction, fitness, and agriculture.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/30 p-6 space-y-2.5">
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  Financial &amp; Commercial Calculators
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Model auto trade-in equity, EMI loan schedules, progressive tax brackets, compound returns, 50/30/20 budgets, SaaS break-even margins, marketing ROAS/CAC, and rental Cap Rate yields.
                </p>
                <Link href="/calculators/finance" className="inline-block text-xs font-semibold text-brand hover:underline">
                  Explore Finance Calculators
                </Link>
              </div>

              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/30 p-6 space-y-2.5">
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  Scientific, Health &amp; Engineering Calculators
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Calculate Ohm law voltage dividers, 2D/3D areas and volumes, molar dilutions, sample standard deviations, 1RM barbell zones, Mifflin-St Jeor TDEE calories, concrete yards, and NPK rates.
                </p>
                <Link href="/calculators/scientific" className="inline-block text-xs font-semibold text-brand hover:underline">
                  Explore Scientific Calculators
                </Link>
              </div>
            </div>

            <div className="max-w-[70ch] space-y-4">
              <h2 className="text-lg sm:text-xl font-bold tracking-[-0.02em] text-slate-950 dark:text-white">
                Frequently asked questions about calculators
              </h2>
              <div className="divide-y divide-slate-200 dark:divide-slate-800 border-y border-slate-200 dark:border-slate-800">
                <div className="py-4 space-y-1">
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                    Do calculator inputs stay private on my device?
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    Yes. Income figures, loan balances, health stats, and lab numbers compute strictly inside client-side JavaScript without database logging.
                  </p>
                </div>
                <div className="py-4 space-y-1">
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                    Can I verify the exact formulas used in each result?
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    Yes. Every calculator page lists the exact equations, variable definitions, and worked practical notes directly below the input panel.
                  </p>
                </div>
                <div className="py-4 space-y-1">
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                    Can I export or copy calculation breakdowns?
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    Click Copy summary inside any result panel to copy formatted primary outputs and line-item metrics cleanly to your clipboard.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
