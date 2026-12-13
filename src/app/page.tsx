import type { Metadata } from 'next';
import { Navbar } from '@/components/home/Navbar';
import { Hero } from '@/components/home/Hero';
import { DeveloperToolsShowcase } from '@/components/home/DeveloperToolsShowcase';
import { CategoryGrid } from '@/components/home/CategoryGrid';
import { FaqSection } from '@/components/home/FaqSection';
import { NewsletterForm } from '@/components/newsletter/NewsletterForm';
import { Footer } from '@/components/home/Footer';
import { fetchLiveLandingData } from '@/lib/data';

export const metadata: Metadata = {
  title: 'TOOLty — Free Online Tools & Calculators Directory',
  description:
    'TOOLty is a free online directory of developer tools, file converters, and financial or scientific calculators running directly in your browser.',
  alternates: {
    canonical: 'https://toolty.online/',
  },
  openGraph: {
    title: 'TOOLty — Free Online Tools & Calculators Directory',
    description:
      'Explore free developer tools, file converters, and financial or scientific calculators.',
    url: 'https://toolty.online/',
    siteName: 'TOOLty',
    images: [{ url: '/og-default.png', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TOOLty — Free Online Tools & Calculators Directory',
    description:
      'Explore free developer tools, file converters, and financial or scientific calculators.',
  },
};

const HOME_WEBSITE_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'TOOLty',
  url: 'https://toolty.online/',
  potentialAction: {
    '@type': 'SearchAction',
    target: 'https://toolty.online/search?q={search_term_string}',
    'query-input': 'required name=search_term_string',
  },
};

const HOME_ORGANIZATION_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'TOOLty',
  url: 'https://toolty.online/',
  logo: 'https://toolty.online/icon.png',
};

export const revalidate = 300;

export default async function HomePage() {
  const { categories, stats } = await fetchLiveLandingData();

  return (
    <div className="min-h-screen bg-white dark:bg-[#05070c] text-slate-900 dark:text-slate-100 selection:bg-[#FF8A00]/30 selection:text-slate-950 font-sans overflow-x-clip transition-colors duration-200">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(HOME_WEBSITE_SCHEMA) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(HOME_ORGANIZATION_SCHEMA) }}
      />
      <Navbar />

      <main className="relative">
        <Hero stats={stats} />

        <DeveloperToolsShowcase />

        <CategoryGrid categories={categories} />

        <section className="bg-white dark:bg-[#05070c] border-t border-slate-200/80 dark:border-slate-800 px-4 sm:px-8 lg:px-12 py-16 sm:py-24">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-slate-900 dark:text-slate-50">
              Get updates when new tools are added
            </h2>

            <p className="mt-3 mb-8 text-slate-600 dark:text-slate-300 font-normal leading-relaxed text-[15px] sm:text-base">
              Receive occasional emails when we add new converters, calculators, or blog articles.
            </p>

            <NewsletterForm />
          </div>
        </section>

        <FaqSection />
      </main>

      <Footer />
    </div>
  );
}
