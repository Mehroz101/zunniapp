import type { Metadata } from 'next';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { Navbar } from '@/components/home/Navbar';
import { Footer } from '@/components/home/Footer';
import { Base64TextWorkbench } from '@/components/tools/converters/Base64TextWorkbench';
import { ConverterGuideSection } from '@/components/tools/ConverterGuideSection';
import { RelatedBlogStrip } from '@/components/blog/RelatedBlogStrip';
import { getCmsArticles, type CmsArticle } from '@/lib/cms';
import { findRelevantArticles } from '@/lib/tools/relatedArticles';
import { buildSoftwareApplicationSchema, buildBreadcrumbSchema } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Base64 to Text Converter — Free Online Decoder & Encoder | TOOLty',
  description:
    'Decode Base64 strings to plain text or encode text to Base64 in your browser. Includes UTF-8 Unicode decoding, URL-safe Base64 support, and automatic padding correction.',
  keywords: [
    'base64 to text',
    'base64 decoder',
    'decode base64',
    'base64 to string',
    'text to base64',
    'base64 encoder',
    'url safe base64',
    'developer tools',
  ],
  alternates: {
    canonical: 'https://toolty.online/tools/base64-to-text',
  },
  openGraph: {
    title: 'Base64 to Text Converter — Free Online Decoder & Encoder',
    description:
      'Instant, secure Base64 to text converter with full UTF-8 Unicode decoding and URL-safe formatting options.',
    url: 'https://toolty.online/tools/base64-to-text',
    siteName: 'TOOLty',
    images: [{ url: '/og-default.png', width: 1200, height: 630, alt: 'Base64 to Text Converter' }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Base64 to Text Converter — Free Online Decoder',
    description: 'Decode Base64 to UTF-8 text with strict error boundaries and zero server transmission.',
    images: ['/og-default.png'],
  },
};

const BASE64_INDEX_ROWS = [
  ['0 to 25', 'A to Z', '000000 to 011001'],
  ['26 to 51', 'a to z', '011010 to 110011'],
  ['52 to 61', '0 to 9', '110100 to 111101'],
  ['62', '+ (or - in URL-Safe)', '111110'],
  ['63', '/ (or _ in URL-Safe)', '111111'],
  ['Padding', '=', 'Zero-fill pad'],
];

const FAQS = [
  {
    question: 'How does Base64 encoding and decoding work?',
    answer:
      'Base64 (RFC 4648) groups 3 bytes (24 bits) into four 6-bit chunks and maps each chunk to 64 printable ASCII characters (A-Z, a-z, 0-9, +, /). Decoding reverses the mapping back into raw UTF-8 bytes.',
  },
  {
    question: 'Does this decoder handle emojis and international characters?',
    answer:
      'Yes. Unlike plain window.atob(), which treats output as Latin-1 bytes, this converter uses TextDecoder with UTF-8 so accented letters, scripts, and emojis decode without corruption.',
  },
  {
    question: 'What is URL-safe Base64?',
    answer:
      'Standard Base64 uses "+" and "/", which have special meaning in URLs. URL-safe Base64 substitutes "-" and "_" so encoded payloads pass cleanly through query parameters and paths.',
  },
  {
    question: 'What triggers an invalid Base64 sequence notice?',
    answer:
      'Characters outside the Base64 alphabet or invalid group lengths cause decoding errors. Standard whitespace and missing trailing "=" padding are cleaned automatically.',
  },
  {
    question: 'Is it safe to decode tokens or config values here?',
    answer:
      'Yes. All decoding and encoding happens inside your local browser tab without sending data to a backend server.',
  },
  {
    question: 'Why does Base64 increase text size by about 33 percent?',
    answer:
      'Base64 packs every 3 bytes (24 bits) of binary data into 4 printable 6-bit ASCII characters, expanding output length at a fixed 4:3 ratio plus up to two trailing "=" padding bytes.',
  },
  {
    question: 'How is Base64 different from encryption or hashing?',
    answer:
      'Base64 is a completely reversible transport encoding with no secret key. Anyone can decode a Base64 string back to plain text, so never treat Base64 alone as a security boundary.',
  },
];

export default function Base64ToTextPage() {
  const canonicalUrl = 'https://toolty.online/tools/base64-to-text';

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', item: 'https://toolty.online' },
    { name: 'Tools', item: 'https://toolty.online/tools' },
    { name: 'Base64 to Text Converter', item: canonicalUrl },
  ]);

  const appSchema = buildSoftwareApplicationSchema({
    name: 'Base64 to Text Converter',
    description: 'Decode Base64 strings to plain text or encode text to Base64 with UTF-8 Unicode decoding.',
    url: canonicalUrl,
    applicationCategory: 'DeveloperApplication',
    isFree: true,
    featureList: [
      'UTF-8 Unicode and emoji support',
      'URL-Safe Base64 toggle (- and _)',
      'Line break formatting at 76 characters',
      'Two-way decoding and encoding',
      'Browser-native execution',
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
            <span className="text-slate-900 dark:text-slate-100 font-medium">Base64 to Text Converter</span>
          </nav>

          <div className="max-w-3xl mb-8">
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] leading-[1.12] text-slate-950 dark:text-white">
              Base64 to Text Converter
            </h1>
            <p className="mt-3 text-[15px] sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Decode Base64 payloads to readable UTF-8 text or encode strings to standard and URL-safe Base64 directly in your browser.
            </p>
            <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              Built for inspecting HTTP Basic Auth headers, JSON Web Token claims, email MIME bodies, and inline data URIs with full multi-byte Unicode preservation.
            </p>
          </div>

          <Base64TextWorkbench />

          <ConverterGuideSection
            aboutTitle="What this converter handles"
            aboutParagraphs={[
              'Decodes standard (RFC 4648 Section 4) and URL-safe (Section 5) Base64 strings into clean UTF-8 text, automatically trimming line breaks and whitespace while repairing missing trailing "=" padding characters when decoding partial tokens.',
              'Switching to encode mode converts plain Unicode text into Base64 bytes using TextEncoder so accented characters, non-Latin alphabets, and emojis survive round-trip transport intact. Optional 76-character line wrapping supports MIME email headers and PEM certificate formatting.',
              'In everyday engineering, developers rely on Base64 to transmit JSON payloads inside HTTP Authorization headers, inspect OAuth or Kubernetes secret values from YAML manifests, and decode small SVG or text payloads stored inside data: URIs without risking byte corruption from legacy Latin-1 helpers.',
              'Keep in mind that Base64 is strictly a transport encoding rather than encryption: any decoder can invert an unencrypted Base64 string, and output size expands by roughly 33% (four ASCII bytes for every three raw bytes).',
            ]}
            stepsTitle="How to decode Base64 to text"
            steps={[
              {
                title: 'Paste Base64 input',
                description: 'Paste your encoded payload into the left pane. Newlines and extraneous whitespace are ignored automatically.',
              },
              {
                title: 'Review decoded UTF-8 output',
                description: 'Readable text updates immediately on the right with full Unicode and emoji fidelity.',
              },
              {
                title: 'Copy or switch to encode mode',
                description: 'Copy the decoded result, or toggle the top left switch button to encode plain text back to Base64.',
              },
            ]}
            referenceTable={{
              title: 'RFC 4648 Base64 alphabet index',
              headers: ['Index range', 'Characters', '6-bit binary range'],
              rows: BASE64_INDEX_ROWS,
            }}
            faqs={FAQS}
            relatedLinks={[
              { href: '/tools/ascii-to-hex', label: 'ASCII to Hex Converter' },
              { href: '/tools/decimal-to-ascii', label: 'Decimal to ASCII Converter' },
              { href: '/tools/jwt-decoder', label: 'JWT Decoder' },
              { href: '/tools', label: 'Browse all tools' },
            ]}
          />
          <Base64RelatedBlogs />
        </div>
      </main>

      <Footer />
    </div>
  );
}

async function Base64RelatedBlogs() {
  let relevantArticles: CmsArticle[] = [];
  try {
    const cmsPosts = await getCmsArticles('ALL', 100);
    relevantArticles = findRelevantArticles(
      {
        slug: 'base64-to-text',
        title: 'Base64 to Text Converter',
        keywords: ['base64', 'decode', 'encode', 'utf-8', 'encoding'],
        category: 'Developer Tools',
      },
      cmsPosts,
      4
    );
  } catch {
    // Non-fatal
  }
  return <RelatedBlogStrip articles={relevantArticles} subjectName="Base64 to Text Converter" />;
}
