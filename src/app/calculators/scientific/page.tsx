import Link from 'next/link';
import type { Metadata } from 'next';
import { CalculatorsDirectoryView } from '@/components/calculators/CalculatorsDirectoryView';
import { Navbar } from '@/components/home/Navbar';
import { Footer } from '@/components/home/Footer';

export const metadata: Metadata = {
  title: 'Scientific, Physics & Engineering Calculators',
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
    <div className="min-h-screen bg-white dark:bg-canvas text-slate-900 dark:text-slate-100 flex flex-col justify-between selection:bg-brand/30 selection:text-slate-950">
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

          <section className="mt-16 pt-12 border-t border-slate-200 dark:border-slate-800 space-y-10">
            <div className="max-w-[70ch] space-y-3.5">
              <h2 className="text-xl sm:text-2xl font-bold tracking-[-0.02em] text-slate-950 dark:text-white">
                Applied STEM, health, and field engineering calculation engines
              </h2>
              <p className="text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed">
                Engineering benches, science labs, classrooms, and job sites frequently need rapid sanity checks with consistent units and transparent formulas. Instead of juggling generic spreadsheet sheets, each specialized calculator formats standard equations—from Ohm law voltage dividers and M1V1 = M2V2 molar dilutions to Bessel-corrected sample standard deviations and cubic-yard concrete estimates.
              </p>
              <p className="text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed">
                Each module documents variable units (SI meters/kilograms/Joules vs. US customary feet/yards/lbs) alongside edge-case tolerances and worked examples right below the live solver so results remain verifiable for lab reports, hardware prototypes, and field orders.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/30 p-5 space-y-2">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  Physics &amp; Electronics
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Solve constant-acceleration kinematics and kinetic energy in SI units, or size resistive voltage dividers with wattage headroom checks.
                </p>
                <Link href="/calculators/electronics-calculator" className="inline-block text-xs font-semibold text-brand hover:underline">
                  Ohm Law &amp; Dividers
                </Link>
              </div>

              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/30 p-5 space-y-2">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  Math, Stats &amp; Geometry
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Compute 2D areas and 3D solid volumes, reverse percentage markups, and sample vs. population variance and standard deviation.
                </p>
                <Link href="/calculators/statistics-calculator" className="inline-block text-xs font-semibold text-brand hover:underline">
                  Statistics Calculator
                </Link>
              </div>

              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/30 p-5 space-y-2">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  Chemistry &amp; Field Ops
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Plan stock reagent aliquots via M1V1 = M2V2, estimate cubic yards of slab concrete plus 80-lb bag counts, and scale N-P-K fertilizer acreage.
                </p>
                <Link href="/calculators/chemistry-calculator" className="inline-block text-xs font-semibold text-brand hover:underline">
                  Solution Dilution
                </Link>
              </div>

              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/30 p-5 space-y-2">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  Health, Fitness &amp; GPA
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Calculate Mifflin-St Jeor BMR and TDEE calorie targets, Epley/Brzycki 1RM strength zones, weighted final exam goals, and MPG trip costs.
                </p>
                <Link href="/calculators/health-calculator" className="inline-block text-xs font-semibold text-brand hover:underline">
                  BMR &amp; TDEE Calculator
                </Link>
              </div>
            </div>

            <div className="max-w-[70ch] space-y-4">
              <h2 className="text-lg sm:text-xl font-bold tracking-[-0.02em] text-slate-950 dark:text-white">
                Scientific calculator questions
              </h2>
              <div className="divide-y divide-slate-200 dark:divide-slate-800 border-y border-slate-200 dark:border-slate-800">
                <div className="py-4 space-y-1">
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                    Do scientific solvers show step-by-step equations?
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    Yes. Every scientific and engineering page includes its mathematical formulas and practical unit-consistency checks directly below the output panel.
                  </p>
                </div>
                <div className="py-4 space-y-1">
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                    Are calculations rounded before final output?
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    Intermediate steps retain full IEEE 754 floating-point precision in JavaScript and round cleanly only at final display formatting.
                  </p>
                </div>
                <div className="py-4 space-y-1">
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                    Looking for loan, ROI, or tax calculators instead?
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    Switch over to the <Link href="/calculators/finance" className="font-semibold text-brand hover:underline">Financial Calculators</Link> hub for amortization, business break-even, and investment projections.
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
