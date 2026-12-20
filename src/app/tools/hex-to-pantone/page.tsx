import type { Metadata } from 'next';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { Navbar } from '@/components/home/Navbar';
import { Footer } from '@/components/home/Footer';
import { HexPantoneWorkbench } from '@/components/tools/converters/HexPantoneWorkbench';
import { ConverterGuideSection } from '@/components/tools/ConverterGuideSection';
import { RelatedBlogStrip } from '@/components/blog/RelatedBlogStrip';
import { getCmsArticles, type CmsArticle } from '@/lib/cms';
import { findRelevantArticles } from '@/lib/tools/relatedArticles';
import { buildSoftwareApplicationSchema, buildBreadcrumbSchema } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Hex Code to Pantone Converter — Nearest PMS Color Matcher | TOOLty',
  description:
    'Convert any web Hex color code to the closest official Pantone Matching System (PMS) color swatch. Features live side-by-side swatch comparison, Delta-E Euclidean perceptual color distance calculations, RGB/CMYK breakdowns, and alternative matches.',
  keywords: [
    'hex code to pantone',
    'hex to pantone',
    'hex to pantone converter',
    'convert hex to pantone',
    'pantone color finder',
    'hex to pms',
    'pantone matching system',
    'color converter',
    'design utilities',
  ],
  alternates: {
    canonical: 'https://toolty.online/tools/hex-to-pantone',
  },
  openGraph: {
    title: 'Hex Code to Pantone Converter — Nearest PMS Color Matcher',
    description:
      'Match any web Hex code to official Pantone PMS colors with live visual swatches, perceptual distance algorithms, and CMYK approximations.',
    url: 'https://toolty.online/tools/hex-to-pantone',
    siteName: 'TOOLty',
    images: [{ url: '/og-default.png', width: 1200, height: 630, alt: 'Hex to Pantone Converter' }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Hex Code to Pantone Converter — Nearest PMS Color Matcher',
    description: 'Instant client-side Hex to Pantone PMS matcher with live side-by-side swatch comparisons.',
    images: ['/og-default.png'],
  },
};

const COMMON_PANTONE_ROWS = [
  ['Warm Orange', '#FF8A00', 'PMS 151 C', '#FF8200', '98.5%'],
  ['Bright Cyan', '#00B4D8', 'PMS 306 C', '#00B5E2', '99.1%'],
  ['Crimson Red', '#E03C31', 'PMS 179 C', '#E03C31', '100%'],
  ['Royal Blue', '#0033A0', 'PMS 286 C', '#0033A0', '100%'],
  ['Forest Green', '#009639', 'PMS 355 C', '#009639', '100%'],
  ['Deep Violet', '#582C83', 'PMS 268 C', '#582C83', '100%'],
  ['Warm Gray', '#BFB8AF', 'PMS Warm Gray 3 C', '#BFB8AF', '100%'],
  ['Jet Black', '#101820', 'PMS Black 6 C', '#101820', '100%'],
];

const FAQS = [
  {
    question: 'How does the Hex to Pantone converter find the closest color match?',
    answer:
      'It converts your Hex color into linear RGB channels and computes perceptual weighted color distance against coated Pantone Formula Guide swatches, returning the closest PMS match, similarity percentage, and Delta-E metric.',
  },
  {
    question: 'What is Delta-E in color matching?',
    answer:
      'Delta-E measures perceptual difference between two colors. A value under 1.0 is practically indistinguishable to the human eye, while values between 2.0 and 10.0 indicate a close visual match across screen and print gamuts.',
  },
  {
    question: 'Why do print Pantone inks differ from screen Hex colors?',
    answer:
      'Screens mix additive RGB light, while commercial presses print subtractive inks on paper. Some bright digital shades fall outside print gamut, so matching to the closest PMS ink keeps branding consistent across vendors.',
  },
  {
    question: 'Can I pick a color visually instead of typing Hex?',
    answer:
      'Yes. Click the color swatch square next to the Hex field to open your browser color picker and inspect matches in real time.',
  },
  {
    question: 'What does the C suffix mean in Pantone codes?',
    answer:
      '"C" stands for Coated paper stock (smooth surface where ink sits crisp and vivid), whereas "U" denotes Uncoated paper stock.',
  },
  {
    question: 'How close is the nearest Pantone match for neon web colors?',
    answer:
      'Highly saturated RGB shades (like #00FF66) lie outside standard four-color CMYK printing inks, so check the Delta-E score and request a physical ink proof from your print vendor when exact saturation is critical.',
  },
  {
    question: 'Should designers specify PMS codes or CMYK percentages to printers?',
    answer:
      'Spot PMS inks guarantee consistent brand color on packaging, stationery, and merchandise across presses, while CMYK values are used when combining photography and text in four-color process printing.',
  },
];

export default function HexToPantonePage() {
  const canonicalUrl = 'https://toolty.online/tools/hex-to-pantone';

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', item: 'https://toolty.online' },
    { name: 'Tools', item: 'https://toolty.online/tools' },
    { name: 'Hex Code to Pantone Converter', item: canonicalUrl },
  ]);

  const appSchema = buildSoftwareApplicationSchema({
    name: 'Hex Code to Pantone Converter',
    description: 'Convert web Hex color codes to nearest Pantone Matching System (PMS) swatches with visual side-by-side comparison.',
    url: canonicalUrl,
    applicationCategory: 'DesignApplication',
    isFree: true,
    featureList: [
      'Perceptual color distance matching',
      'Side-by-side visual swatches',
      'Built-in color picker',
      'RGB and CMYK values',
      'Alternative close PMS shades',
    ],
  });

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((faq) => ({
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <Navbar />

      <main className="flex-1 pt-28 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-6">
            <Link href="/" className="hover:text-brand transition-colors duration-150">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
            <Link href="/tools" className="hover:text-brand transition-colors duration-150">
              Tools
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
            <span className="text-slate-900 dark:text-slate-100 font-medium">Hex to Pantone Converter</span>
          </nav>

          <div className="max-w-3xl mb-8">
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] leading-[1.12] text-slate-950 dark:text-white">
              Hex Code to Pantone Converter
            </h1>
            <p className="mt-3 text-[15px] sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Match digital Hex and RGB brand colors to the nearest coated Pantone (PMS) swatch with side-by-side visual comparison and CMYK print values.
            </p>
            <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              Bridge web UI tokens and physical packaging specs quickly using perceptual Delta-E distance scoring and four closest alternative coated swatches.
            </p>
          </div>

          <HexPantoneWorkbench />

          <ConverterGuideSection
            aboutTitle="What this matcher handles"
            aboutParagraphs={[
              'Matches 3-digit shorthand (#F80) or 6-digit (#FF8A00) web Hex colors against coated Pantone Matching System (PMS) Formula Guide references using perceptually weighted RGB distance rather than naive linear arithmetic.',
              'Alongside the nearest primary PMS swatch, the inspector displays live side-by-side color blocks, RGB channel tuples, process CMYK percentages, perceptual Delta-E similarity scores, and four close runner-up coated swatches so designers can compare subtle warm vs. cool shifts.',
              'Brand designers and product teams use Hex-to-Pantone matching when translating Tailwind, CSS, or Figma digital palettes into physical trade-show banners, box packaging, screen-printed apparel, or printed style guides where spot inks keep brand colors consistent across print vendors.',
              'Because additive sRGB monitors emit light while physical presses deposit subtractive ink onto coated or uncoated paper stocks, very bright digital hues can sit slightly outside ink gamut—making visual side-by-side proofing and runner-up swatch inspection essential before final press sign-off.',
            ]}
            stepsTitle="How to match Hex colors to Pantone"
            steps={[
              {
                title: 'Enter or pick a Hex color',
                description: 'Type any 3 or 6-digit Hex value, choose a preset chip, or click the color square to use the visual color picker.',
              },
              {
                title: 'Compare visual swatches',
                description: 'Review the matched PMS code, color name, similarity score, and alternative coated shades on the right.',
              },
              {
                title: 'Copy print coordinates',
                description: 'Copy the single PMS code or use Copy report for RGB, CMYK, and Delta-E specs.',
              },
            ]}
            referenceTable={{
              title: 'Common brand colors and coated PMS equivalents',
              headers: ['Color', 'Input Hex', 'Matched PMS', 'Pantone Hex', 'Similarity'],
              rows: COMMON_PANTONE_ROWS,
            }}
            faqs={FAQS}
            relatedLinks={[
              { href: '/tools/css-to-tailwind', label: 'CSS to Tailwind Converter' },
              { href: '/tools/svg-to-jsx', label: 'SVG to JSX Converter' },
              { href: '/tools/ascii-to-hex', label: 'ASCII to Hex Converter' },
              { href: '/tools', label: 'Browse all tools' },
            ]}
          />
          <HexPantoneRelatedBlogs />
        </div>
      </main>

      <Footer />
    </div>
  );
}

async function HexPantoneRelatedBlogs() {
  let relevantArticles: CmsArticle[] = [];
  try {
    const cmsPosts = await getCmsArticles('ALL', 100);
    relevantArticles = findRelevantArticles(
      {
        slug: 'hex-to-pantone',
        title: 'Hex Code to Pantone Converter',
        keywords: ['hex', 'pantone', 'color', 'pms', 'rgb', 'cmyk'],
        category: 'Design & Code Utilities',
      },
      cmsPosts,
      4
    );
  } catch {
    // Non-fatal
  }
  return <RelatedBlogStrip articles={relevantArticles} subjectName="Hex Code to Pantone Converter" />;
}
