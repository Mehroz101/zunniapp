import type { Metadata } from 'next';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { Navbar } from '@/components/home/Navbar';
import { Footer } from '@/components/home/Footer';
import { DecimalAsciiWorkbench } from '@/components/tools/converters/DecimalAsciiWorkbench';
import { ConverterGuideSection } from '@/components/tools/ConverterGuideSection';
import { RelatedBlogStrip } from '@/components/blog/RelatedBlogStrip';
import { getCmsArticles, type CmsArticle } from '@/lib/cms';
import { findRelevantArticles } from '@/lib/tools/relatedArticles';
import { buildSoftwareApplicationSchema, buildBreadcrumbSchema } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Decimal to ASCII Converter — Character Code Translator | TOOLty',
  description:
    'Convert decimal numbers (base-10 character codes) to ASCII and UTF-8 characters instantly. Free online Decimal to ASCII converter with support for spaces, commas, newlines, HTML entities, and reverse ASCII to Decimal encoding.',
  keywords: [
    'decimal to ascii',
    'decimal to ascii converter',
    'convert decimal to ascii',
    'ascii decimal code',
    'ascii table',
    'char code to text',
    'ascii to decimal',
    'developer tools',
  ],
  alternates: {
    canonical: 'https://toolty.online/tools/decimal-to-ascii',
  },
  openGraph: {
    title: 'Decimal to ASCII Converter — Character Code Translator',
    description:
      'Translate decimal byte integers into human-readable ASCII and UTF-8 strings directly in your browser.',
    url: 'https://toolty.online/tools/decimal-to-ascii',
    siteName: 'TOOLty',
    images: [{ url: '/og-default.png', width: 1200, height: 630, alt: 'Decimal to ASCII Converter' }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Decimal to ASCII Converter — Character Code Translator',
    description: 'Instant client-side Decimal to ASCII and ASCII to Decimal converter with full Unicode codepoint safety.',
    images: ['/og-default.png'],
  },
};

const DECIMAL_ASCII_ROWS = [
  ['32', 'Space', 'Space character'],
  ['33', '!', 'Exclamation mark'],
  ['35', '#', 'Number sign'],
  ['38', '&', 'Ampersand'],
  ['48', '0', 'Digit zero'],
  ['49', '1', 'Digit one'],
  ['64', '@', 'At sign'],
  ['65', 'A', 'Uppercase A'],
  ['66', 'B', 'Uppercase B'],
  ['90', 'Z', 'Uppercase Z'],
  ['97', 'a', 'Lowercase a'],
  ['98', 'b', 'Lowercase b'],
  ['122', 'z', 'Lowercase z'],
];

const FAQS = [
  {
    question: 'How does Decimal to ASCII conversion work?',
    answer:
      'Every text character maps to a numeric code point. Standard ASCII maps 0 through 127 to letters, digits, punctuation, and control characters, so 72 101 108 108 111 decodes to "Hello".',
  },
  {
    question: 'Can this tool handle Unicode code points above 127?',
    answer:
      'Yes. It supports Unicode code points up to 1,114,111 (0x10FFFF) via String.fromCodePoint(), covering international alphabets, math symbols, and emojis.',
  },
  {
    question: 'How should I separate decimal numbers in the input?',
    answer:
      'Separate decimal values with spaces, commas, semicolons, line breaks, or numeric HTML entities such as &#72;&#101;. Invalid tokens trigger an inline error message.',
  },
  {
    question: 'Can I convert text back to decimal numbers?',
    answer:
      'Yes. Click the direction toggle in the toolbar to switch to ASCII to Decimal mode and format output with spaces, commas, or new lines.',
  },
  {
    question: 'Is my input sent to any server?',
    answer:
      'No. All decimal and text conversion runs directly inside your browser tab without transmitting or saving input.',
  },
  {
    question: 'What happens with ASCII control codes between 0 and 31?',
    answer:
      'Codes 0 through 31 represent non-printing control signals such as newline (10), carriage return (13), and horizontal tab (9). Printable letters, digits, and punctuation start at decimal 32 (space) through 126 (~).',
  },
  {
    question: 'Can this tool decode numeric HTML entities like &#65;&#66;?',
    answer:
      'Yes. Decimal character references such as &#72;&#101;&#108;&#108;&#111; parse cleanly into readable text alongside space-separated and comma-separated integers.',
  },
];

export default function DecimalToAsciiPage() {
  const canonicalUrl = 'https://toolty.online/tools/decimal-to-ascii';

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', item: 'https://toolty.online' },
    { name: 'Tools', item: 'https://toolty.online/tools' },
    { name: 'Decimal to ASCII Converter', item: canonicalUrl },
  ]);

  const appSchema = buildSoftwareApplicationSchema({
    name: 'Decimal to ASCII Converter',
    description: 'Convert decimal character codes to ASCII and UTF-8 characters with full Unicode safety.',
    url: canonicalUrl,
    applicationCategory: 'DeveloperApplication',
    isFree: true,
    featureList: [
      'Flexible input delimiters (spaces, commas, newlines, HTML entities)',
      'Full Unicode code point support up to 0x10FFFF',
      'Two-way Decimal to ASCII and ASCII to Decimal conversion',
      'Instant browser calculation',
      'Inline range validation',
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
            <span className="text-slate-900 dark:text-slate-100 font-medium">Decimal to ASCII Converter</span>
          </nav>

          <div className="max-w-3xl mb-8">
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] leading-[1.12] text-slate-950 dark:text-white">
              Decimal to ASCII Converter
            </h1>
            <p className="mt-3 text-[15px] sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Translate base-10 character codes into ASCII and Unicode text, or flip the mode to convert text into space, comma, or newline-delimited codes.
            </p>
            <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              Inspect decimal byte arrays from embedded serial logs, HTML character entities (&#65;), network packet dumps, and JavaScript String.fromCodePoint sequences.
            </p>
          </div>

          <DecimalAsciiWorkbench />

          <ConverterGuideSection
            aboutTitle="What this converter handles"
            aboutParagraphs={[
              'Parses base-10 integers separated by spaces, commas, semicolons, line breaks, or numeric HTML entities (for example &#72;&#101;) directly into readable UTF-8 text while flagging out-of-range or malformed tokens immediately.',
              'Standard 7-bit ASCII reserves decimal 0 through 31 for control signals (such as 9 for Tab and 10 for LF newline) and decimal 32 through 126 for printable characters—where digits 0-9 occupy 48-57, uppercase A-Z occupy 65-90, and lowercase a-z occupy 97-122. Extended Unicode code points up to 1,114,111 (0x10FFFF) decode safely via String.fromCodePoint().',
              'Engineers use Decimal-to-ASCII conversion when debugging microcontroller UART telemetry, parsing raw uint8 byte buffers in C or Python logs, decoding obfuscated HTML numeric entities, and verifying character encoding fixtures in unit tests.',
              'Reversing the direction encodes plain text back into decimal integers formatted with spaces, commas, or line breaks, making it easy to paste byte arrays straight into test assertions or firmware lookup tables.',
            ]}
            stepsTitle="How to convert decimal codes to ASCII"
            steps={[
              {
                title: 'Enter decimal character codes',
                description: 'Paste base-10 values such as 72 101 108 108 111 into the left editor pane.',
              },
              {
                title: 'Switch directions if encoding text',
                description: 'Click the direction toggle in the toolbar to convert text back to space, comma, or newline-separated integers.',
              },
              {
                title: 'Copy the decoded result',
                description: 'Copy the resulting text or numeric code list from the output header.',
              },
            ]}
            referenceTable={{
              title: 'Common Decimal to ASCII reference values',
              headers: ['Decimal', 'Character', 'Description'],
              rows: DECIMAL_ASCII_ROWS,
            }}
            faqs={FAQS}
            relatedLinks={[
              { href: '/tools/ascii-to-hex', label: 'ASCII to Hex Converter' },
              { href: '/tools/base64-to-text', label: 'Base64 to Text Converter' },
              { href: '/tools/hash-encoder', label: 'URL & Hash Encoder' },
              { href: '/tools', label: 'Browse all tools' },
            ]}
          />
          <DecimalAsciiRelatedBlogs />
        </div>
      </main>

      <Footer />
    </div>
  );
}

async function DecimalAsciiRelatedBlogs() {
  let relevantArticles: CmsArticle[] = [];
  try {
    const cmsPosts = await getCmsArticles('ALL', 100);
    relevantArticles = findRelevantArticles(
      {
        slug: 'decimal-to-ascii',
        title: 'Decimal to ASCII Converter',
        keywords: ['decimal', 'ascii', 'char code', 'encoding'],
        category: 'Developer Tools',
      },
      cmsPosts,
      4
    );
  } catch {
    // Non-fatal
  }
  return <RelatedBlogStrip articles={relevantArticles} subjectName="Decimal to ASCII Converter" />;
}
