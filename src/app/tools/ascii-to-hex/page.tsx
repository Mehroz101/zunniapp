import type { Metadata } from 'next';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { Navbar } from '@/components/home/Navbar';
import { Footer } from '@/components/home/Footer';
import { AsciiHexWorkbench } from '@/components/tools/converters/AsciiHexWorkbench';
import { ConverterGuideSection } from '@/components/tools/ConverterGuideSection';
import { RelatedBlogStrip } from '@/components/blog/RelatedBlogStrip';
import { getCmsArticles, type CmsArticle } from '@/lib/cms';
import { findRelevantArticles } from '@/lib/tools/relatedArticles';
import { buildSoftwareApplicationSchema, buildBreadcrumbSchema } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'ASCII to Hex Converter — Free Online Character Encoder',
  description:
    'Convert ASCII and UTF-8 text strings to hexadecimal notation instantly. Free online ASCII to Hex converter with custom delimiters (space, comma, 0x, \\x), uppercase/lowercase options, and two-way hex decoding.',
  keywords: [
    'ascii to hex',
    'ascii to hex converter',
    'hex converter',
    'convert ascii to hexadecimal',
    'text to hex',
    'hex to ascii',
    'utf-8 to hex',
    'developer utilities',
  ],
  alternates: {
    canonical: 'https://toolty.online/tools/ascii-to-hex',
  },
  openGraph: {
    title: 'ASCII to Hex Converter — Free Online Character Encoder',
    description:
      'Convert ASCII and UTF-8 characters to clean hexadecimal representations directly in your browser.',
    url: 'https://toolty.online/tools/ascii-to-hex',
    siteName: 'TOOLty',
    images: [{ url: '/og-default.png', width: 1200, height: 630, alt: 'ASCII to Hex Converter' }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ASCII to Hex Converter — Free Online Character Encoder',
    description: 'Instant client-side ASCII and UTF-8 to Hex converter with customizable delimiters.',
    images: ['/og-default.png'],
  },
};

const ASCII_HEX_ROWS = [
  ['Space', '32', '20', '00100000'],
  ['!', '33', '21', '00100001'],
  ['"', '34', '22', '00100010'],
  ['#', '35', '23', '00100011'],
  ['$', '36', '24', '00100100'],
  ['%', '37', '25', '00100101'],
  ['&', '38', '26', '00100110'],
  ["'", '39', '27', '00100111'],
  ['0', '48', '30', '00110000'],
  ['1', '49', '31', '00110001'],
  ['9', '57', '39', '00111001'],
  ['A', '65', '41', '01000001'],
  ['B', '66', '42', '01000010'],
  ['M', '77', '4D', '01001101'],
  ['Z', '90', '5A', '01011010'],
  ['a', '97', '61', '01100001'],
  ['b', '98', '62', '01100010'],
  ['m', '109', '6D', '01101101'],
  ['z', '122', '7A', '01111010'],
];

const FAQS = [
  {
    question: 'How does ASCII to Hex conversion work?',
    answer:
      'Each character in ASCII or UTF-8 maps to a byte value between 0 and 255. The converter encodes each byte as a two-digit base-16 number, so "A" (decimal 65) becomes hex 41.',
  },
  {
    question: 'Does this converter support Unicode and emojis?',
    answer:
      'Yes. It encodes text with UTF-8 via TextEncoder and TextDecoder, so accented characters, non-Latin scripts, and multi-byte emojis convert cleanly in both directions.',
  },
  {
    question: 'What is the difference between uppercase and lowercase hex?',
    answer:
      'Hexadecimal digits 0-9 and letters A-F represent the same values regardless of case. Lowercase hex is common in web code and CSS, while uppercase is often used in protocol logs and firmware docs.',
  },
  {
    question: 'Can I convert hexadecimal strings back to ASCII text?',
    answer:
      'Yes. Click the swap direction button at the top left of the workbench to switch to Hex to ASCII mode and paste hex values with spaces, commas, or 0x prefixes.',
  },
  {
    question: 'Is my input sent to any external server?',
    answer:
      'No. Encoding and decoding run directly inside your browser tab without storing or transmitting your text.',
  },
  {
    question: 'Why do emojis or accented characters turn into multiple hex bytes?',
    answer:
      'ASCII covers single-byte characters 0-127, whereas UTF-8 encodes accented letters into 2 bytes and emojis into 4 hex bytes (for example, a rocket emoji encodes to F0 9F 9A 80).',
  },
  {
    question: 'How do 0x and \\x formats differ when pasting into code?',
    answer:
      'Comma-separated 0x41, 0x42 bytes drop straight into C, C++, Rust, and JavaScript uint8 arrays, while \\x41\\x42 matches Python, Go, and bash byte-string escape syntax.',
  },
];

export default function AsciiToHexPage() {
  const canonicalUrl = 'https://toolty.online/tools/ascii-to-hex';

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', item: 'https://toolty.online' },
    { name: 'Tools', item: 'https://toolty.online/tools' },
    { name: 'ASCII to Hex Converter', item: canonicalUrl },
  ]);

  const appSchema = buildSoftwareApplicationSchema({
    name: 'ASCII to Hex Converter',
    description: 'Convert ASCII and UTF-8 text strings to hexadecimal notation instantly with custom delimiters.',
    url: canonicalUrl,
    applicationCategory: 'DeveloperApplication',
    isFree: true,
    featureList: [
      'UTF-8 multi-byte encoding',
      'Configurable delimiters (space, comma, 0x, \\x)',
      'Uppercase and lowercase hex toggles',
      'Two-way Hex to ASCII reverse decoding',
      'Instant browser-based conversion',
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
            <span className="text-slate-900 dark:text-slate-100 font-medium">ASCII to Hex Converter</span>
          </nav>

          <div className="max-w-3xl mb-8">
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] leading-[1.12] text-slate-950 dark:text-white">
              ASCII to Hex Converter
            </h1>
            <p className="mt-3 text-[15px] sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Convert plain text and UTF-8 strings into formatted hexadecimal byte output, or swap modes to decode hex back into readable text.
            </p>
            <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              Format byte arrays for firmware UART buffers, Python byte literals (\x), C hex arrays (0x), and network packet analysis with strict client-side execution.
            </p>
          </div>

          <AsciiHexWorkbench />

          <ConverterGuideSection
            aboutTitle="What this converter handles"
            aboutParagraphs={[
              'Encodes 7-bit ASCII and multi-byte UTF-8 text into clean two-digit hexadecimal bytes (00 through FF), and reverses raw or delimited hex streams back into readable strings directly inside your browser tab.',
              'Choose space separation, comma lists, continuous hex bytes, C-style 0x prefixes, or \\x escape notation, and switch between lowercase and uppercase hex digits (A-F vs a-f) without retyping your input.',
              'Because each 8-bit byte pairs two 4-bit nibbles (0-9 and A-F), hexadecimal keeps raw memory and wire dumps far more compact and readable than 8-bit binary strings—for instance, "Hello" maps cleanly to 48 65 6C 6C 6F rather than 40 binary bits.',
              'Engineers use ASCII-to-Hex encoding when inspecting HTTP packet captures, preparing C/Arduino byte buffers, debugging serial microcontroller logs, or decoding percent-encoded and hex-escaped strings in security audits.',
            ]}
            stepsTitle="How to convert ASCII to Hex"
            steps={[
              {
                title: 'Enter text or hex bytes',
                description: 'Paste plain text into the left pane, or swap the direction control at the top left to decode an existing hex string.',
              },
              {
                title: 'Pick delimiter and letter case',
                description: 'Select spaces, commas, 0x prefixes, or \\x escape formatting, and pick lowercase or uppercase hex digits.',
              },
              {
                title: 'Copy the output',
                description: 'Copy the formatted byte string directly from the output header.',
              },
            ]}
            referenceTable={{
              title: 'Common ASCII to Hex reference values',
              headers: ['Character', 'Decimal', 'Hexadecimal', 'Binary (8-bit)'],
              rows: ASCII_HEX_ROWS,
            }}
            faqs={FAQS}
            relatedLinks={[
              { href: '/tools/decimal-to-ascii', label: 'Decimal to ASCII Converter' },
              { href: '/tools/base64-to-text', label: 'Base64 to Text Converter' },
              { href: '/tools/hex-to-pantone', label: 'Hex to Pantone Converter' },
              { href: '/tools', label: 'Browse all tools' },
            ]}
          />
          <AsciiHexRelatedBlogs />
        </div>
      </main>

      <Footer />
    </div>
  );
}

async function AsciiHexRelatedBlogs() {
  let relevantArticles: CmsArticle[] = [];
  try {
    const cmsPosts = await getCmsArticles('ALL', 100);
    relevantArticles = findRelevantArticles(
      {
        slug: 'ascii-to-hex',
        title: 'ASCII to Hex Converter',
        keywords: ['ascii', 'hex', 'hexadecimal', 'utf-8', 'encoding'],
        category: 'Developer Tools',
      },
      cmsPosts,
      4
    );
  } catch {
    // Non-fatal
  }
  return <RelatedBlogStrip articles={relevantArticles} subjectName="ASCII to Hex Converter" />;
}
