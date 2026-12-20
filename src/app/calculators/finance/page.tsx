import Link from 'next/link';
import type { Metadata } from 'next';
import { CalculatorsDirectoryView } from '@/components/calculators/CalculatorsDirectoryView';
import { Navbar } from '@/components/home/Navbar';
import { Footer } from '@/components/home/Footer';

export const metadata: Metadata = {
  title: 'Financial & Commercial Calculators — Loans, Investments & ROI',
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
    <div className="min-h-screen bg-white dark:bg-canvas text-slate-900 dark:text-slate-100 flex flex-col justify-between selection:bg-brand/30 selection:text-slate-950">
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

          <section className="mt-16 pt-12 border-t border-slate-200 dark:border-slate-800 space-y-10">
            <div className="max-w-[70ch] space-y-3.5">
              <h2 className="text-xl sm:text-2xl font-bold tracking-[-0.02em] text-slate-950 dark:text-white">
                Transparent financial planning, lending, and unit-economics models
              </h2>
              <p className="text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed">
                Financial decisions hinge on compounding timelines, marginal brackets, and hidden fees that simple approximations miss. Our financial calculation suite lets borrowers, founders, and investors test exact scenarios side by side (from measuring whether a dealer auto trade-in sales tax credit beats a private-party offer, to verifying how many monthly units are needed to clear fixed business overhead).
              </p>
              <p className="text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed">
                Every model pairs instant percentage breakdowns with explicit equations and assumption checks so you can sanity-check APR terms, FICA payroll withholdings, marketing ROAS thresholds, and rental property Cap Rates before signing contracts or allocating budgets.
              </p>
              <p className="text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed">
                Using consistent variables (nominal vs. inflation-adjusted returns, gross vs. net margins, and principal vs. cumulative interest) makes it easier to compare competing loans, investments, and pricing tiers without spreadsheet formula mistakes.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/30 p-5 space-y-2">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  Auto Trade-In &amp; Loans
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Compute net trade-in equity, rollover risk, state sales tax trade-in credits, and monthly EMI amortization curves across 36- to 84-month terms.
                </p>
                <Link href="/calculators/auto-loan-trade-in-equity-calculator" className="inline-block text-xs font-semibold text-brand hover:underline">
                  Auto Trade-In Equity
                </Link>
              </div>

              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/30 p-5 space-y-2">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  Investing &amp; Budgeting
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Forecast multi-decade compound returns with recurring deposits, allocate net income via the 50/30/20 framework, and plan emergency cash runways.
                </p>
                <Link href="/calculators/investment-calculator" className="inline-block text-xs font-semibold text-brand hover:underline">
                  Compound Investment ROI
                </Link>
              </div>

              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/30 p-5 space-y-2">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  Business &amp; Marketing ROI
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Track contribution margin per unit, fixed overhead break-even volume, customer acquisition cost (CAC), and margin-adjusted ROAS profitability.
                </p>
                <Link href="/calculators/business-calculator" className="inline-block text-xs font-semibold text-brand hover:underline">
                  Break-Even Calculator
                </Link>
              </div>

              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/30 p-5 space-y-2">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  Tax &amp; Real Estate Yield
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Separate marginal vs. effective income tax rates alongside FICA deductions, or underwrite rental NOI, Cap Rate, and Cash-on-Cash returns.
                </p>
                <Link href="/calculators/real-estate-calculator" className="inline-block text-xs font-semibold text-brand hover:underline">
                  Real Estate Cap Rate
                </Link>
              </div>
            </div>

            <div className="max-w-[70ch] space-y-4">
              <h2 className="text-lg sm:text-xl font-bold tracking-[-0.02em] text-slate-950 dark:text-white">
                Financial calculation questions
              </h2>
              <div className="divide-y divide-slate-200 dark:divide-slate-800 border-y border-slate-200 dark:border-slate-800">
                <div className="py-4 space-y-1">
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                    Why do loan calculators separate principal and cumulative interest?
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    Lower monthly payments stretched across 72 or 84 months hide higher total borrowing cost; seeing cumulative interest upfront makes term comparisons clear.
                  </p>
                </div>
                <div className="py-4 space-y-1">
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                    Are tax and investment results stored or shared?
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    Never. All salary, loan payoff, and cash-flow calculations execute locally inside browser JavaScript without saving user records.
                  </p>
                </div>
                <div className="py-4 space-y-1">
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                    How do effective tax rates differ from top marginal brackets?
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    Under progressive brackets, only income above each threshold is taxed at the higher rate, so effective overall tax rates sit noticeably below your top marginal bracket.
                  </p>
                </div>
                <div className="py-4 space-y-1">
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                    Where can I find math, engineering, and health formulas?
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    Browse the <Link href="/calculators/scientific" className="font-semibold text-brand hover:underline">Scientific &amp; Engineering Calculators</Link> hub for geometry, physics, chemistry, statistics, and health tools.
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
