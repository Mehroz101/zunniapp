import { ToolDefinition, ToolExecutionResult } from './types';
import {
  runRobotsTxtGenerator,
  runXmlSitemapGenerator,
  runSchemaMarkupGenerator,
  runOpenGraphGenerator,
  runCanonicalHreflangGenerator,
  runSerpSimulator,
  runMetaTagAnalyzer,
  runHeadingStructureAnalyzer,
  runKeywordDensityChecker,
  runSlugGenerator,
  runImageAltSeoHelper,
  runLinkExtractor,
} from './engines/seo';
import {
  runJsonToTypescript,
  runJsonToCsv,
  runXmlToJson,
  runHtmlToMarkdown,
  runCssToTailwind,
  runJwtDecoder,
  runCurlToCode,
  runCronParser,
  runRegexTester,
  runHashEncoder,
} from './engines/developer';
import {
  runHtmlToCssConverter,
  runJsonFormatter,
  runAiSummarizer,
  runReadabilityChecker,
} from './engines/utilities';
import {
  runCssToHtml,
  runHtmlToPythonAst,
  runJsonToYaml,
  runJsToTs,
  runSvgToJsx,
  runSqlToSchemaOrm,
} from './engines/converters';
import {
  runAiSyntaxDebugger,
  runPromptOptimizer,
  runRegexNeuralGenerator,
  runUnitTestBuilder,
  runMarkdownLiveEditor,
  runJsonPatchApplier,
  runMinifierPro,
} from './engines/aiAndCodeEngines';
import {
  runAsciiToHex,
  runBase64ToText,
  runHexToPantone,
  runDecimalToAscii,
} from './engines/utilityConverters';

export const TOOLS_REGISTRY: Record<string, ToolDefinition> = {
  // ── SEO TOOLS ──────────────────────────────
  'robots-txt-generator': {
    id: 'tool-seo-1',
    slug: 'robots-txt-generator',
    name: 'Robots.txt Generator & Directives Validator',
    tagline: 'Configure granular crawl rules for Googlebot, Bingbot, GPTBot, and PerplexityBot with live syntax validation.',
    description: 'Ensure accurate search engine indexing and prevent sensitive path leaks. Includes automatic sitemap integration and AI-crawler policy controls.',
    category: 'seo',
    categoryName: 'SEO Diagnostics',
    categorySlug: 'seo',
    icon: 'Bot',
    inputLabel: 'Custom Paths or Rules (Optional)',
    inputPlaceholder: '/admin/\n/api/private/\n/dashboard/',
    outputLabel: 'Generated robots.txt Configuration',
    outputLanguage: 'text',
    sampleInput: '/admin/\n/checkout/\n/api/v1/internal/',
    options: [
      { id: 'domain', label: 'Website Domain', type: 'text', defaultValue: 'https://example.com' },
      { id: 'allowAiCrawlers', label: 'Allow Generative AI Bots (GPTBot, ClaudeBot)', type: 'boolean', defaultValue: true },
      { id: 'crawlDelay', label: 'Crawl Delay (Seconds, 0 for none)', type: 'text', defaultValue: '0' },
    ],
    features: [
      'Comprehensive crawler control (Googlebot, Bing, Baidu, Yandex)',
      'Specific rules for LLM crawlers (GPTBot, ClaudeBot, PerplexityBot)',
      'Automatic sitemap directive injection',
      'Conflicting rule detection and RFC compliance',
    ],
    howToSteps: [
      { title: 'Define Website Root', description: 'Enter your canonical production domain name.' },
      { title: 'Add Protected Paths', description: 'Specify sensitive directories to block from public search indices.' },
      { title: 'Export Configuration', description: 'Copy or download the generated robots.txt and place it in your root directory.' },
    ],
    faqs: [
      { question: 'Where should robots.txt be placed?', answer: 'Robots.txt must be hosted strictly at the root of your domain (e.g., https://example.com/robots.txt).' },
      { question: 'Does robots.txt hide pages from users?', answer: 'No, robots.txt tells search engine bots what to crawl; it does not protect pages with passwords or permissions.' },
    ],
    seoKeywords: ['robots txt generator', 'seo crawler rules', 'block gptbot robots txt', 'validate robots.txt online'],
  },

  'xml-sitemap-generator': {
    id: 'tool-seo-2',
    slug: 'xml-sitemap-generator',
    name: 'XML Sitemap Generator & Tag Validator',
    tagline: 'Generate schema-compliant XML sitemaps validating against RFC 3986 with priority and changefreq settings.',
    description: 'Provide clean indexation maps to Google Search Console and Bing Webmaster Tools. Features automatic XML entity escaping, relative path resolution, and URL health validation.',
    category: 'seo',
    categoryName: 'SEO Diagnostics',
    categorySlug: 'seo',
    icon: 'FileCode2',
    inputLabel: 'Paste URLs (One URL or path per line)',
    inputPlaceholder: 'https://example.com\nhttps://example.com/blog\n/tools',
    outputLabel: 'Standard sitemap.xml Output',
    outputLanguage: 'xml',
    sampleInput: 'https://toolty.online\nhttps://toolty.online/tools\nhttps://toolty.online/blog\nhttps://toolty.online/tools/robots-txt-generator\nhttps://toolty.online/tools/xml-sitemap-generator',
    options: [
      { id: 'changefreq', label: 'Change Frequency', type: 'select', choices: ['always', 'hourly', 'daily', 'weekly', 'monthly', 'yearly', 'never'], defaultValue: 'weekly' },
      { id: 'priority', label: 'Default Priority', type: 'select', choices: ['1.0', '0.8', '0.6', '0.4', '0.2'], defaultValue: '0.8' },
      { id: 'baseDomain', label: 'Base Domain (for /paths)', type: 'text', defaultValue: '' },
    ],
    features: [
      'Validates all URLs against strict RFC 3986 web standards',
      'Encodes illegal XML characters (&, <, >, ", \') safely',
      'Deduplicates entries and resolves relative paths via Base Domain',
      'Ready for Google Search Console and Bing Webmaster uploads',
    ],
    howToSteps: [
      { title: 'List Page URLs', description: 'Paste all public indexable paths into the editor.' },
      { title: 'Set Crawl Parameters', description: 'Choose appropriate update frequencies and page priorities.' },
      { title: 'Download sitemap.xml', description: 'Upload the result to your web server and submit via Search Console.' },
    ],
    faqs: [
      { question: 'What is the limit of an XML sitemap?', answer: 'A single sitemap file can contain up to 50,000 URLs and be up to 50MB uncompressed.' },
    ],
    seoKeywords: ['xml sitemap generator', 'sitemap validator', 'google sitemap builder', 'free online sitemap creator'],
  },

  'schema-markup-generator': {
    id: 'tool-seo-3',
    slug: 'schema-markup-generator',
    name: 'JSON-LD Schema Markup Builder & Validator',
    tagline: 'Build Google Rich Snippet JSON-LD structured data for Articles, Organizations, Software, FAQs, Local Businesses, and Products.',
    description: 'Ensure compliance with Google Search Central specifications. Inject structured data to secure visual Rich Results on SERPs.',
    category: 'seo',
    categoryName: 'SEO Diagnostics',
    categorySlug: 'seo',
    icon: 'FileJson',
    inputLabel: 'Entity Parameters (JSON, Key: Value, or Q:/A: for FAQs)',
    inputPlaceholder: 'title: Technical SEO Checklist\nauthor: Editorial Team\ndescription: Step-by-step guide to indexing and structured data.',
    outputLabel: 'JSON-LD <script> Schema Output',
    outputLanguage: 'html',
    sampleInput: 'title: Full-Stack Web Performance Guide\nauthor: TOOLty Editorial Team\ndescription: Practical guide to structured data, Core Web Vitals, and clean technical SEO architecture.\nurl: https://toolty.online/blog',
    options: [
      { id: 'schemaType', label: 'Schema Type', type: 'select', choices: ['Article', 'Organization', 'SoftwareApplication', 'FAQPage', 'LocalBusiness', 'Product'], defaultValue: 'Article' },
    ],
    features: [
      'Generates compliant Schema.org JSON-LD formatted blocks',
      'Supported Rich Results: Article, Software, FAQPage, Organization, Product, LocalBusiness',
      'Parses JSON objects, Key: Value pairs, and multi-item Q:/A: FAQ blocks',
      'Zero syntax errors with safe script-tag escaping',
    ],
    howToSteps: [
      { title: 'Select Schema Entity', description: 'Pick the relevant type (Article, FAQPage, Product, etc.).' },
      { title: 'Supply Entity Details', description: 'Enter title, description, URLs, or Q:/A: pairs for FAQs.' },
      { title: 'Embed in HTML Head', description: 'Paste the generated script tag directly into your page head.' },
    ],
    faqs: [
      { question: 'Why use JSON-LD over Microdata?', answer: 'Google explicitly recommends JSON-LD because it is decoupled from HTML templates and easier to maintain.' },
    ],
    seoKeywords: ['schema markup generator', 'json ld generator', 'rich snippets builder', 'faq schema generator'],
  },

  'open-graph-generator': {
    id: 'tool-seo-4',
    slug: 'open-graph-generator',
    name: 'Open Graph & Twitter Card Social Previewer',
    tagline: 'Generate pixel-perfect meta tags for Facebook, LinkedIn, X (Twitter), and Pinterest with live social card previews.',
    description: 'Maximize click-through rates across social networks. Previews large image summary cards with real-time title and description limits.',
    category: 'seo',
    categoryName: 'SEO Diagnostics',
    categorySlug: 'seo',
    icon: 'Share2',
    inputLabel: 'Social Preview Attributes (Key: Value or JSON)',
    inputPlaceholder: 'title: TOOLty Developer Suite\ndescription: Free online developer converters, calculators, and SEO utilities.\nurl: https://toolty.online\nimage: https://toolty.online/og-default.png\ntwitter: @tooltyonline',
    outputLabel: 'Social Meta Tags Markup',
    outputLanguage: 'html',
    sampleInput: 'title: TOOLty — Free Online Developer & SEO Utilities\ndescription: Convert formats, audit meta tags, simulate Google SERP pixels, and generate compliant sitemaps and robots.txt files in seconds.\nurl: https://toolty.online\nimage: https://toolty.online/og-default.png\nsiteName: TOOLty\ntwitter: @tooltyonline',
    options: [
      { id: 'ogType', label: 'OG Type', type: 'select', choices: ['website', 'article', 'product'], defaultValue: 'website' },
      { id: 'twitterCard', label: 'X / Twitter Card', type: 'select', choices: ['summary_large_image', 'summary'], defaultValue: 'summary_large_image' },
    ],
    features: [
      'Generates Open Graph (og:title, og:image, og:url, og:site_name)',
      'Generates Twitter summary and summary_large_image card tags',
      'Live visual Open Graph and X (Twitter) social card previews',
      '1-click HTML snippet copy with proper attribute escaping',
    ],
    howToSteps: [
      { title: 'Configure Social Copy', description: 'Provide high-converting title, description, and image URL.' },
      { title: 'Preview Social Cards', description: 'Inspect how the card appears on Facebook/LinkedIn and X (Twitter).' },
      { title: 'Copy Header Tags', description: 'Paste the generated meta tags into your HTML document.' },
    ],
    faqs: [
      { question: 'What is the optimal Open Graph image size?', answer: '1200 x 630 pixels at a 1.91:1 aspect ratio ensures crisp rendering across all social platforms.' },
    ],
    seoKeywords: ['open graph generator', 'twitter card generator', 'social share previewer', 'og meta tags builder'],
  },

  'canonical-hreflang-generator': {
    id: 'tool-seo-5',
    slug: 'canonical-hreflang-generator',
    name: 'Canonical & International Hreflang Constructor',
    tagline: 'Construct bidirectional self-referential canonical tags and ISO 639-1 / ISO 3166-1 hreflang language clusters.',
    description: 'Prevent duplicate content penalties and serve localized search results to international users with guaranteed syntactic validity.',
    category: 'seo',
    categoryName: 'SEO Diagnostics',
    categorySlug: 'seo',
    icon: 'Languages',
    inputLabel: 'Regional Language Mappings (Locale: URL)',
    inputPlaceholder: 'en: https://example.com/\nes: https://example.com/es/\nfr: https://example.com/fr/\nx-default: https://example.com/',
    outputLabel: 'Canonical & Hreflang Tags',
    outputLanguage: 'html',
    sampleInput: 'en: https://toolty.online/\nes: https://toolty.online/es/\nde: https://toolty.online/de/\nfr: https://toolty.online/fr/\nja: https://toolty.online/ja/\nx-default: https://toolty.online/',
    options: [
      { id: 'baseUrl', label: 'Default Canonical URL', type: 'text', defaultValue: 'https://toolty.online' },
    ],
    features: [
      'Self-referential canonical link construction',
      'Supports x-default fallback for multi-regional homepages',
      'Validates ISO 639-1 language and ISO 3166-1 country pairings',
      'Bidirectional cluster validation compliance',
    ],
    howToSteps: [
      { title: 'Map Target Languages', description: 'Input URLs corresponding to each localized edition of the page.' },
      { title: 'Generate Cluster', description: 'Create bidirectional link tags matching Google search guidelines.' },
      { title: 'Embed Across Variants', description: 'Include the identical hreflang set across all translated versions.' },
    ],
    faqs: [
      { question: 'Why is x-default required?', answer: 'x-default specifies the fallback page for visitors whose language or region does not match any explicit language edition.' },
    ],
    seoKeywords: ['hreflang generator', 'canonical tag builder', 'international seo generator', 'multilingual seo tags'],
  },

  'serp-simulator': {
    id: 'tool-seo-6',
    slug: 'serp-simulator',
    name: 'SERP Snippet & Pixel Width Calculator',
    tagline: 'Calculate exact proportional font pixel widths for Google desktop and mobile search snippets to eliminate truncation.',
    description: 'Go beyond arbitrary character counters. Computes true typographic pixel ceilings (Desktop 600px / 960px, Mobile 560px / 680px) with live Google preview.',
    category: 'seo',
    categoryName: 'SEO Diagnostics',
    categorySlug: 'seo',
    icon: 'Search',
    inputLabel: 'SERP Attributes (Key: Value or JSON)',
    inputPlaceholder: 'title: Web Development Workflows\nurl: https://toolty.online/blog/web-workflows\ndescription: Step-by-step walkthrough covering code conversion, formatting, and web SEO diagnostics.',
    outputLabel: 'Pixel Audit & SERP Report',
    outputLanguage: 'text',
    sampleInput: 'title: TOOLty — Free Online Developer Tools & Calculators\nurl: https://toolty.online/tools\ndescription: Explore free browser-based code converters, formatters, SEO checks, and technical blog articles.',
    options: [
      { id: 'device', label: 'Viewport', type: 'select', choices: ['desktop', 'mobile'], defaultValue: 'desktop' },
    ],
    features: [
      'Calculates accurate proportional Arial 20px / 14px font pixel widths',
      'Detects desktop (600px) and mobile (560px) title truncations',
      'Live visual Google search result snippet mockup',
      'Recommends optimal title length to maximize organic CTR',
    ],
    howToSteps: [
      { title: 'Enter Page Title & URL', description: 'Type in your proposed title and canonical destination.' },
      { title: 'Draft Meta Description', description: 'Craft a compelling call-to-action summary.' },
      { title: 'Verify Pixel Metrics', description: 'Ensure pixel measurements remain below the truncation threshold.' },
    ],
    faqs: [
      { question: 'Why do character counters fail for Google SERP?', answer: 'Google truncates by pixel width (~600px), not character count. Characters like "W" and "M" take twice as many pixels as "i" and "l".' },
    ],
    seoKeywords: ['serp simulator', 'google pixel width calculator', 'serp preview tool', 'meta title length checker'],
  },

  'meta-tag-analyzer': {
    id: 'tool-seo-7',
    slug: 'meta-tag-analyzer',
    name: 'Technical Meta Tag Inspector & URL Auditor',
    tagline: 'Audit any live URL or HTML <head> markup for title lengths, meta descriptions, canonicals, robots directives, viewports, and social tags.',
    description: 'Enter a live webpage URL (e.g. https://toolty.online) or paste raw HTML markup to inspect meta tags and uncover technical SEO issues in milliseconds.',
    category: 'seo',
    categoryName: 'SEO Diagnostics',
    categorySlug: 'seo',
    icon: 'ScanEye',
    inputLabel: 'Enter Live URL (https://...) or Paste HTML Source',
    inputPlaceholder: 'https://toolty.online\n\nOR paste HTML:\n<head>\n  <title>Sample Web Page</title>\n  <meta name="description" content="A fast and responsive site.">\n</head>',
    outputLabel: 'Technical SEO Audit Report',
    outputLanguage: 'text',
    sampleInput: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>TOOLty - Free Online Developer Tools & Calculators</title>
  <meta name="description" content="Explore free interactive code converters, formatters, financial calculators, and technical SEO diagnostic tools directly in your browser.">
  <link rel="canonical" href="https://toolty.online/tools">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta property="og:title" content="TOOLty Developer Suite">
  <meta property="og:image" content="https://toolty.online/og-default.png">
  <meta name="twitter:card" content="summary_large_image">
</head>
</html>`,
    features: [
      'Inspects either a live webpage URL or raw HTML <head> markup',
      'Audits title, description, robots, canonical, charset, lang, and viewports',
      'Checks Open Graph and Twitter/X social card tags regardless of attribute order',
      'Computes an aggregate Technical SEO Health Score (0-100)',
    ],
    howToSteps: [
      { title: 'Enter URL or HTML', description: 'Paste a public webpage URL (https://...) or raw HTML <head> markup.' },
      { title: 'Run Analysis', description: 'Click Run Tool to fetch/parse all meta, link, and heading tags.' },
      { title: 'Review Recommendations', description: 'Apply suggested optimizations to improve technical search compliance.' },
    ],
    faqs: [
      { question: 'What is a good meta tag score?', answer: 'A score of 85+ indicates solid technical fundamentals with essential meta tags correctly configured.' },
    ],
    seoKeywords: ['meta tag analyzer', 'html head tag checker', 'technical seo audit', 'meta tag inspector online'],
  },

  'heading-structure-analyzer': {
    id: 'tool-seo-8',
    slug: 'heading-structure-analyzer',
    name: 'Heading Hierarchy (H1-H6) Tree Analyzer',
    tagline: 'Generate visual hierarchical node trees of H1-H6 headings and flag skipped levels, multiple H1s, and empty nodes.',
    description: 'Evaluate document outline accessibility and search engine topic structure across HTML markup or Markdown copy.',
    category: 'seo',
    categoryName: 'SEO Diagnostics',
    categorySlug: 'seo',
    icon: 'Network',
    inputLabel: 'Paste HTML or Markdown Content',
    inputPlaceholder: '<h1>Main Topic</h1>\n<h2>Sub Topic</h2>\n<p>Content...</p>',
    outputLabel: 'Heading Hierarchy Tree & Audit',
    outputLanguage: 'text',
    sampleInput: `<h1>Architectural Guide to Neural Compilers</h1>
<p>Modern compilers require deterministic evaluation pipelines.</p>
<h2>1. Core Compilation Topologies</h2>
<h3>1.1 Abstract Syntax Tree (AST) Extraction</h3>
<h4>Detailed Token Inspection</h4>
<h2>2. Distributed State Synchronization</h2>
<h3>2.1 Edge Caching Strategies</h3>
<h2>3. Production Verification Protocol</h2>`,
    features: [
      'Visual hierarchical node tree rendering',
      'Validates sequential nesting (catches skipped levels like H1 -> H3)',
      'Identifies multiple H1 declarations or missing H1 tags',
      'Compatible with both raw HTML and Markdown formats',
    ],
    howToSteps: [
      { title: 'Paste Document Markup', description: 'Input your article or landing page code.' },
      { title: 'Inspect Heading Tree', description: 'Examine visual nesting levels and indentation.' },
      { title: 'Resolve Flagged Issues', description: 'Fix skipped heading tags to preserve semantic document flow.' },
    ],
    faqs: [
      { question: 'Why does skipping heading levels hurt SEO?', answer: 'Skipped heading levels (like H2 to H4) confuse screen readers and search engine crawlers parsing the logical topic hierarchy.' },
    ],
    seoKeywords: ['heading hierarchy analyzer', 'h1 h6 tag checker', 'heading structure seo', 'html heading tree visualizer'],
  },

  'keyword-density-checker': {
    id: 'tool-seo-9',
    slug: 'keyword-density-checker',
    name: 'Keyword Density & N-Gram Tokenizer',
    tagline: 'Compute 1-gram, 2-gram, and 3-gram frequencies, strip language stop words, and highlight keyword stuffing risks.',
    description: 'Optimize content relevance without triggering search engine over-optimization penalties (>3.5% density threshold warnings).',
    category: 'seo',
    categoryName: 'SEO Diagnostics',
    categorySlug: 'seo',
    icon: 'BarChart2',
    inputLabel: 'Paste Article or Webpage Text',
    inputPlaceholder: 'Artificial intelligence is reshaping software engineering workflows. Modern AI developer tools allow teams to build reliable code faster...',
    outputLabel: 'N-Gram Frequency & Density Report',
    outputLanguage: 'text',
    sampleInput: `Artificial intelligence tools and developer utilities are accelerating modern software engineering. With advanced neural code converters, teams can transform legacy code into modern frameworks with zero manual friction. Developer tools powered by AI ensure clean architecture, reliable AST parsing, and robust error handling. Embracing AI developer tools empowers engineers to focus on high-impact system architecture.`,
    features: [
      'Strips 150+ common English stop words for authentic signal extraction',
      'Calculates 1-gram and 2-gram phrase frequency distributions',
      'Percentage-based density metrics with over-optimization warnings',
      'Total word and non-stopword token accounting',
    ],
    howToSteps: [
      { title: 'Paste Content Draft', description: 'Input your blog post, product description, or copy.' },
      { title: 'Examine Density Tables', description: 'Identify prominent keywords and multi-word phrases.' },
      { title: 'Balance Word Ratios', description: 'Ensure target keywords maintain healthy 1.0% - 2.5% density.' },
    ],
    faqs: [
      { question: 'What is the optimal keyword density for SEO?', answer: 'A natural density between 1% and 2.5% is widely recommended. Densities exceeding 3.5% risk triggering spam filters.' },
    ],
    seoKeywords: ['keyword density checker', 'ngram tokenizer', 'keyword frequency analyzer', 'keyword stuffing detector'],
  },

  'slug-generator': {
    id: 'tool-seo-10',
    slug: 'slug-generator',
    name: 'URL Slug Sanitizer & Redirection Rule Builder',
    tagline: 'Generate URL-safe slugs with Apache .htaccess 301 Redirects and NGINX rewrite directives automatically.',
    description: 'Strip diacritics, symbols, and stop words into clean, readable URL slugs. Emits ready-to-deploy server redirect rules.',
    category: 'seo',
    categoryName: 'SEO Diagnostics',
    categorySlug: 'seo',
    icon: 'Link2',
    inputLabel: 'Page Title or Raw String',
    inputPlaceholder: '10x Your Developer Productivity with AI Tools: Complete 2026 Guide!',
    outputLabel: 'URL Slug & Server Redirect Snippets',
    outputLanguage: 'text',
    sampleInput: 'Building Scalable Full-Stack Web Architectures: The 2026 Comprehensive Handbook & Blueprint!',
    options: [
      { id: 'delimiter', label: 'Slug Separator', type: 'select', choices: ['-', '_'], defaultValue: '-' },
      { id: 'oldUrl', label: 'Old URL Path for 301 Redirect', type: 'text', defaultValue: '/old-handbook-path' },
    ],
    features: [
      'Normalizes diacritics, accents, and international glyphs',
      'Eliminates punctuation and illegal URL characters safely',
      'Generates Apache .htaccess 301 permanent redirect rules',
      'Generates NGINX rewrite directives and Next.js redirect objects',
    ],
    howToSteps: [
      { title: 'Enter Article Title', description: 'Type or paste the headline or sentence.' },
      { title: 'Select Delimiter', description: 'Choose standard hyphen or underscore formatting.' },
      { title: 'Copy Slug or Server Rule', description: 'Apply the sanitized slug to your CMS or web router.' },
    ],
    faqs: [
      { question: 'Are hyphens or underscores better for SEO slugs?', answer: 'Google explicitly recommends hyphens (-) over underscores (_) as word separators in URL structures.' },
    ],
    seoKeywords: ['slug generator', 'url slug sanitizer', '301 redirect rule builder', 'seo friendly url creator'],
  },

  'image-alt-seo-helper': {
    id: 'tool-seo-11',
    slug: 'image-alt-seo-helper',
    name: 'Image Alt-Text Quality Inspector',
    tagline: 'Scan HTML image tags, pinpoint missing or generic descriptions, and generate keyword-rich accessibility attributes.',
    description: 'Ensure WCAG compliance and maximize Google Image Search indexation by identifying low-value placeholder alt texts.',
    category: 'seo',
    categoryName: 'SEO Diagnostics',
    categorySlug: 'seo',
    icon: 'Image',
    inputLabel: 'Paste HTML with <img> Elements',
    inputPlaceholder: '<img src="/assets/hero-banner.jpg">\n<img src="/logo.png" alt="logo">\n<img src="/dashboard-screenshot.png" alt="screenshot">',
    outputLabel: 'Image Alt Audit & Suggestions',
    outputLanguage: 'text',
    sampleInput: `<div class="gallery">
  <img src="https://images.unsplash.com/photo-1677442136019-21780ecad995" alt="image">
  <img src="/static/neural-network-diagram.png">
  <img src="/icons/brand-logo.svg" alt="logo">
  <img src="/previews/workbench-ide-screen.png" alt="TOOLty Developer IDE Workbench with dual editor panes">
</div>`,
    features: [
      'Scans all <img> markup elements across raw HTML',
      'Detects missing alt attributes and empty alt="" strings',
      'Flags generic low-value terms (photo, image, pic, screenshot, logo)',
      'Generates context-aware replacement alt text suggestions',
    ],
    howToSteps: [
      { title: 'Paste HTML Template', description: 'Input your webpage or component markup.' },
      { title: 'Review Audit Flags', description: 'Inspect images flagged with missing or generic descriptions.' },
      { title: 'Apply Recommendations', description: 'Update markup with keyword-optimized, accessible alt texts.' },
    ],
    faqs: [
      { question: 'Why is alt text essential for SEO?', answer: 'Alt text enables search engine crawlers to understand image subject matter and indexes your visuals in Google Image Search.' },
    ],
    seoKeywords: ['image alt checker', 'seo alt text helper', 'image accessibility audit', 'alt attribute optimizer'],
  },

  'link-extractor': {
    id: 'tool-seo-12',
    slug: 'link-extractor',
    name: 'Internal vs. External Link Extractor & Rel Auditor',
    tagline: 'Extract all anchor references, classify internal vs external endpoints, and audit rel="noopener" and nofollow safety.',
    description: 'Audit internal link equity distributions and prevent reverse tabnabbing security vulnerabilities on external hyperlinks.',
    category: 'seo',
    categoryName: 'SEO Diagnostics',
    categorySlug: 'seo',
    icon: 'ExternalLink',
    inputLabel: 'Paste HTML with Anchor <a> Links',
    inputPlaceholder: '<a href="/ai-tools">AI Tools</a>\n<a href="https://github.com" target="_blank">GitHub</a>',
    outputLabel: 'Link Audit Breakdown',
    outputLanguage: 'text',
    sampleInput: `<nav>
  <a href="/">Home</a>
  <a href="/ai-tools">All AI Tools</a>
  <a href="/blog/developer-productivity">Productivity Article</a>
  <a href="https://twitter.com/toolty" target="_blank">Twitter Follow</a>
  <a href="https://github.com/toolty" target="_blank" rel="noopener noreferrer">GitHub Repo</a>
  <a href="mailto:support@toolty.online">Email Us</a>
</nav>`,
    options: [
      { id: 'domain', label: 'Primary Internal Domain', type: 'text', defaultValue: 'toolty.online' },
    ],
    features: [
      'Classifies links into Internal, External, Anchor, and Protocol types',
      'Flags target="_blank" links missing rel="noopener" security protections',
      'Audits nofollow, sponsored, and ugc link attributes',
      'Extracts anchor text alongside destination endpoints',
    ],
    howToSteps: [
      { title: 'Input HTML Code', description: 'Paste page navigation, footer, or body markup.' },
      { title: 'Run Extractor', description: 'Audit all hyperlink tags in one operation.' },
      { title: 'Inspect Security Flags', description: 'Fix unsafe external links to protect user sessions.' },
    ],
    faqs: [
      { question: 'What is the risk of target="_blank" without rel="noopener"?', answer: 'Without rel="noopener", external pages can access your window.opener object and maliciously redirect your users.' },
    ],
    seoKeywords: ['link extractor', 'anchor tag auditor', 'internal link checker', 'rel noopener audit tool'],
  },

  // ── DEVELOPER CORE & SERIALIZATION CONVERTERS ──────────────
  'json-to-typescript': {
    id: 'tool-dev-1',
    slug: 'json-to-typescript',
    name: 'JSON to TypeScript Interface & Zod Schema Compiler',
    tagline: 'Compile complex nested JSON objects into strictly typed TypeScript definitions and runtime Zod validation schemas.',
    description: 'Transform API response payloads into production-grade TypeScript interfaces or Zod schemas with instant recursive AST generation.',
    category: 'dev',
    categoryName: 'Code & Syntax',
    categorySlug: 'dev',
    icon: 'Code2',
    inputLabel: 'Source JSON Object',
    inputPlaceholder: '{\n  "id": "user_123",\n  "name": "Jane Doe",\n  "email": "jane@example.com",\n  "isActive": true\n}',
    outputLabel: 'TypeScript Interfaces & Zod Schemas',
    outputLanguage: 'typescript',
    sampleInput: JSON.stringify({
      id: "usr_9981",
      username: "alex_dev",
      profile: {
        firstName: "Alex",
        lastName: "Vance",
        age: 29,
        verified: true,
        createdAt: "2026-04-12T10:00:00.000Z"
      },
      roles: ["admin", "editor"],
      metrics: {
        totalLogins: 420,
        lastIp: "192.168.1.1"
      }
    }, null, 2),
    options: [
      { id: 'rootName', label: 'Root Type Name', type: 'text', defaultValue: 'UserPayload' },
      { id: 'mode', label: 'Output Mode', type: 'select', choices: ['typescript', 'zod', 'both'], defaultValue: 'both' },
    ],
    features: [
      'Deep recursive AST parsing of nested JSON objects',
      'Emits idiomatic TypeScript interfaces with proper type unions',
      'Generates runtime Zod validation schemas (z.object, z.string.datetime)',
      'Instant execution with sub-millisecond compile time',
    ],
    howToSteps: [
      { title: 'Paste API JSON', description: 'Input your raw JSON payload from Postman, curl, or browser network tab.' },
      { title: 'Choose Output Mode', description: 'Select TypeScript interfaces, Zod schemas, or both.' },
      { title: 'Integrate in Project', description: 'Copy generated interfaces directly into your code repository.' },
    ],
    faqs: [
      { question: 'Does this handle null values and arrays of mixed types?', answer: 'Yes, it accurately maps null types and creates safe union types like (string | number)[] for mixed arrays.' },
    ],
    seoKeywords: ['json to typescript', 'json to zod schema', 'typescript interface generator', 'convert json to ts online'],
  },

  'json-to-csv': {
    id: 'tool-dev-2',
    slug: 'json-to-csv',
    name: 'JSON to CSV / CSV to JSON Engine',
    tagline: 'Bidirectional flattened parser supporting custom delimiters, nested object unrolling, and quote escaping.',
    description: 'Transform complex structured JSON datasets into tabular CSV spreadsheets, or convert CSV exports back into JSON collections.',
    category: 'data',
    categoryName: 'Data Converters',
    categorySlug: 'data',
    icon: 'Table',
    inputLabel: 'Source Data (JSON Array or CSV)',
    inputPlaceholder: '[{"id": 1, "name": "Tool A"}, {"id": 2, "name": "Tool B"}]',
    outputLabel: 'Converted Tabular or JSON Result',
    outputLanguage: 'text',
    sampleInput: JSON.stringify([
      { id: "t1", name: "Robots.txt Generator", category: "SEO", isFree: true, views: 1420 },
      { id: "t2", name: "JSON to TypeScript", category: "Developer", isFree: true, views: 2890 },
      { id: "t3", name: "JWT Debugger", category: "Security", isFree: true, views: 3410 }
    ], null, 2),
    options: [
      { id: 'mode', label: 'Conversion Direction', type: 'select', choices: ['json-to-csv', 'csv-to-json'], defaultValue: 'json-to-csv' },
      { id: 'delimiter', label: 'Delimiter', type: 'select', choices: [',', ';', '\t'], defaultValue: ',' },
    ],
    features: [
      'Bidirectional conversion: JSON to CSV and CSV to JSON',
      'Automatically flattens nested JSON objects (e.g. user.profile.city)',
      'Proper RFC 4180 quotation and comma escaping',
      'Supports custom delimiters including commas, semicolons, and tabs',
    ],
    howToSteps: [
      { title: 'Choose Direction', description: 'Select JSON to CSV or CSV to JSON conversion mode.' },
      { title: 'Paste Input Data', description: 'Input your raw JSON array or spreadsheet CSV text.' },
      { title: 'Download Output', description: 'Copy the result or download as a .csv or .json file.' },
    ],
    faqs: [
      { question: 'Can this handle nested JSON objects?', answer: 'Yes, nested objects are automatically unrolled into dot-notated header columns.' },
    ],
    seoKeywords: ['json to csv converter', 'csv to json online', 'flatten json to spreadsheet', 'convert json array to csv'],
  },

  'xml-to-json': {
    id: 'tool-dev-3',
    slug: 'xml-to-json',
    name: 'XML to JSON / JSON to XML Stream Engine',
    tagline: 'Deep bidirectional serialization engine preserving tag attributes, text nodes, arrays, and CDATA payloads.',
    description: 'Seamlessly convert between legacy XML data protocols (SOAP, RSS, Sitemaps) and modern JSON application architectures.',
    category: 'data',
    categoryName: 'Data Converters',
    categorySlug: 'data',
    icon: 'FileSpreadsheet',
    inputLabel: 'XML Document or JSON Object',
    inputPlaceholder: '<catalog>\n  <item id="1">Product A</item>\n</catalog>',
    outputLabel: 'Converted JSON or XML Output',
    outputLanguage: 'json',
    sampleInput: `<feed xmlns="http://www.w3.org/2005/Atom">
  <title>TOOLty Developer Feed</title>
  <updated>2026-04-12T12:00:00Z</updated>
  <entry>
    <id>post-101</id>
    <title>Next-Gen Neural Code Compilation</title>
    <author>Engineering Editorial</author>
  </entry>
  <entry>
    <id>post-102</id>
    <title>Deterministic Micro-Service Routing</title>
    <author>DevOps Team</author>
  </entry>
</feed>`,
    options: [
      { id: 'mode', label: 'Conversion Direction', type: 'select', choices: ['xml-to-json', 'json-to-xml'], defaultValue: 'xml-to-json' },
    ],
    features: [
      'Bidirectional XML to JSON and JSON to XML transformations',
      'Preserves tag hierarchy, nested lists, and sibling elements',
      'Formatted, indented output with clean syntactic serialization',
      'Zero external server round-trips for complete data privacy',
    ],
    howToSteps: [
      { title: 'Paste Source Code', description: 'Input your XML or JSON payload.' },
      { title: 'Select Direction', description: 'Pick XML to JSON or JSON to XML.' },
      { title: 'Copy Formatted Output', description: 'Use the converted structure in your API services.' },
    ],
    faqs: [
      { question: 'Does this converter preserve XML attributes?', answer: 'Yes, attributes and child elements are mapped cleanly into accessible JSON properties.' },
    ],
    seoKeywords: ['xml to json converter', 'json to xml online', 'convert xml payload to json', 'xml parser online'],
  },

  'html-to-markdown': {
    id: 'tool-dev-4',
    slug: 'html-to-markdown',
    name: 'HTML to Markdown / Markdown to HTML Parser',
    tagline: 'Bi-directional parser supporting tables, code fences, nested lists, blockquotes, and task items.',
    description: 'Convert rich web articles into clean Markdown documentation for GitHub, Notion, or Obsidian, or render Markdown into semantic HTML.',
    category: 'dev',
    categoryName: 'Code & Syntax',
    categorySlug: 'dev',
    icon: 'FileText',
    inputLabel: 'Source HTML Markup or Markdown Text',
    inputPlaceholder: '<h1>Title</h1>\n<p>This is a paragraph with <strong>bold</strong> text.</p>',
    outputLabel: 'Converted Markdown or HTML Output',
    outputLanguage: 'markdown',
    sampleInput: `<article>
  <h1>Mastering Modern AI Developer Tooling</h1>
  <p>Software development in 2026 demands <strong>deterministic execution</strong> and high-throughput pipelines.</p>
  <h2>Core Requirements</h2>
  <ul>
    <li>Abstract Syntax Tree (AST) compilation</li>
    <li>Edge-rendered micro-tools</li>
    <li>Zero runtime exceptions</li>
  </ul>
  <blockquote>"Architecture is the art of eliminating unnecessary friction."</blockquote>
</article>`,
    options: [
      { id: 'mode', label: 'Mode', type: 'select', choices: ['html-to-markdown', 'markdown-to-html'], defaultValue: 'html-to-markdown' },
    ],
    features: [
      'Bidirectional HTML to Markdown and Markdown to HTML conversion',
      'Converts headers (#), emphasis (**), lists, links, blockquotes',
      'Preserves code blocks and syntax formatting',
      'Sanitizes dangerous script tags from generated HTML',
    ],
    howToSteps: [
      { title: 'Paste Source Content', description: 'Input your HTML article or Markdown draft.' },
      { title: 'Execute Parser', description: 'Transform markup with preserved document semantics.' },
      { title: 'Export Clean Document', description: 'Copy or download the transformed markdown.' },
    ],
    faqs: [
      { question: 'Does this strip unwanted div and span wrappers?', answer: 'Yes, redundant layout wrappers are cleanly stripped, leaving pure semantic Markdown.' },
    ],
    seoKeywords: ['html to markdown converter', 'markdown to html parser', 'convert webpage to markdown', 'html to md online'],
  },

  'css-to-tailwind': {
    id: 'tool-dev-5',
    slug: 'css-to-tailwind',
    name: 'CSS to Tailwind CSS Utility Class Converter',
    tagline: 'Transform standard CSS declarations and rules into modern, idiomatic Tailwind CSS utility classes.',
    description: 'Refactor legacy stylesheets into Tailwind utility classes with support for flexbox, grid, spacing, colors, sizing, and arbitrary values.',
    category: 'dev',
    categoryName: 'Code & Syntax',
    categorySlug: 'dev',
    icon: 'Palette',
    inputLabel: 'Standard CSS Rules or Declarations',
    inputPlaceholder: '.card {\n  display: flex;\n  justify-content: center;\n  padding: 16px;\n  border-radius: 8px;\n}',
    outputLabel: 'Equivalent Tailwind CSS Classes',
    outputLanguage: 'html',
    sampleInput: `.hero-banner {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 24px;
  margin: 0 auto;
  border-radius: 12px;
  cursor: pointer;
  box-sizing: border-box;
}`,
    features: [
      'Maps display, flexbox, grid, and alignment properties',
      'Translates px margins and paddings into rem spacing units',
      'Supports border radius, font weights, and text alignment',
      'Outputs clean class="..." snippets ready for React/Next.js components',
    ],
    howToSteps: [
      { title: 'Paste CSS Stylesheet', description: 'Input your CSS classes or style declarations.' },
      { title: 'Compile to Tailwind', description: 'Click execute to generate corresponding utility classes.' },
      { title: 'Apply to Components', description: 'Paste the generated class string directly onto your JSX elements.' },
    ],
    faqs: [
      { question: 'What happens with non-standard CSS values?', answer: 'Non-standard values are cleanly converted into Tailwind arbitrary values like [margin:17px].' },
    ],
    seoKeywords: ['css to tailwind converter', 'convert css to tailwindcss', 'tailwind utility class generator', 'css to tailwind online'],
  },

  'jwt-decoder': {
    id: 'tool-dev-6',
    slug: 'jwt-decoder',
    name: 'JWT Debugger & Signature Payload Inspector',
    tagline: 'Securely decode JSON Web Tokens, inspect header algorithms and data claims, and validate expiration status.',
    description: 'Debug OAuth 2.0 and OpenID Connect tokens in your secure local browser. Zero tokens are ever transmitted over the network.',
    category: 'security',
    categoryName: 'Security & Encoding',
    categorySlug: 'security',
    icon: 'Shield',
    inputLabel: 'Encoded JWT Token (Header.Payload.Signature)',
    inputPlaceholder: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
    outputLabel: 'Decoded Token Claims & Validity Report',
    outputLanguage: 'json',
    sampleInput: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkFsaWNlIFNtaXRoIiwiYWRtaW4iOnRydWUsImlhdCI6MTUxNjIzOTAyMiwiZXhwIjoxODkzNDU2MDAwfQ.Pz8_Pz8_Pz8_Pz8_Pz8_Pz8_Pz8_Pz8_Pz8_Pz8_Pz8',
    features: [
      'Decodes Header, Payload, and Signature components',
      'Validates expiration timestamp (exp) against current real-time clock',
      'Computes remaining token lifespan or expired duration',
      'Secure local environment: zero network transmission for complete credential safety',
    ],
    howToSteps: [
      { title: 'Paste JWT Token', description: 'Input your bearer token or auth cookie string.' },
      { title: 'Inspect Claims', description: 'Review user IDs, scopes, roles, and validity timestamps.' },
      { title: 'Diagnose Expiry', description: 'Verify whether token is active or expired.' },
    ],
    faqs: [
      { question: 'Is my secret key required to decode?', answer: 'No, JWT payloads are base64url encoded and can be decoded without a secret. Secrets are only needed to verify cryptographic signatures.' },
    ],
    seoKeywords: ['jwt decoder', 'jwt debugger online', 'decode json web token', 'jwt expiration validator'],
  },

  'curl-to-code': {
    id: 'tool-dev-7',
    slug: 'curl-to-code',
    name: 'cURL Command to Multi-Language Code Generator',
    tagline: 'Convert raw cURL network commands into production-grade JavaScript fetch, Axios, Python Requests, and Go code.',
    description: 'Transform terminal cURL requests into copy-paste client code with method, headers, JSON bodies, and query parameters preserved.',
    category: 'dev',
    categoryName: 'Code & Syntax',
    categorySlug: 'dev',
    icon: 'Terminal',
    inputLabel: 'Raw cURL Command',
    inputPlaceholder: 'curl -X POST https://api.example.com/v1/posts -H "Content-Type: application/json" -d \'{"title": "Hello"}\'',
    outputLabel: 'Generated Multi-Language Code Snippets',
    outputLanguage: 'typescript',
    sampleInput: `curl -X POST https://api.toolty.online/v1/tools/execute \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer my_jwt_token_here" \\
  -d '{"tool": "json-to-typescript", "input": "{\\"id\\": 1}"}'`,
    options: [
      { id: 'language', label: 'Target Language', type: 'select', choices: ['all', 'javascript', 'python', 'go'], defaultValue: 'all' },
    ],
    features: [
      'Extracts HTTP method, target endpoint URL, headers, and request body',
      'Generates native JavaScript fetch API snippets',
      'Generates Python requests library scripts',
      'Generates production Go net/http client code',
    ],
    howToSteps: [
      { title: 'Copy cURL Request', description: 'Copy as cURL from browser DevTools Network tab.' },
      { title: 'Select Target Language', description: 'Pick JavaScript, Python, Go, or view all snippets.' },
      { title: 'Integrate into Service', description: 'Paste the generated code into your backend or script.' },
    ],
    faqs: [
      { question: 'Can I copy cURL directly from Chrome DevTools?', answer: 'Yes! Right click any network request in Chrome/Firefox DevTools, choose "Copy as cURL", and paste it here.' },
    ],
    seoKeywords: ['curl to code converter', 'convert curl to python requests', 'curl to fetch javascript', 'curl to axios generator'],
  },

  'cron-parser': {
    id: 'tool-dev-8',
    slug: 'cron-parser',
    name: 'Cron Expression Parser & Schedule Explainer',
    tagline: 'Translate 5-part and 6-part cron expressions into plain English schedules and calculate upcoming execution timestamps.',
    description: 'Ensure automated cron jobs run exactly when expected. Calculates the next 5 upcoming execution times in UTC.',
    category: 'dev',
    categoryName: 'Code & Syntax',
    categorySlug: 'dev',
    icon: 'Clock',
    inputLabel: 'Cron Expression (5 or 6 fields)',
    inputPlaceholder: '*/15 * * * *',
    outputLabel: 'Human Schedule & Upcoming Execution Timestamps',
    outputLanguage: 'text',
    sampleInput: '0 9 * * 1-5',
    features: [
      'Deconstructs minute, hour, day-of-month, month, and day-of-week fields',
      'Translates expressions into clear, plain English descriptions',
      'Calculates the next 5 scheduled executions in UTC timestamps',
      'Supports standard shorthand wildcards (*, */n, ranges)',
    ],
    howToSteps: [
      { title: 'Enter Cron Syntax', description: 'Type in standard 5 or 6 part cron syntax.' },
      { title: 'Verify Plain English Schedule', description: 'Confirm that the schedule matches your intended timing.' },
      { title: 'Check Next Execution Times', description: 'Review the upcoming 5 runs to ensure scheduling accuracy.' },
    ],
    faqs: [
      { question: 'What does "0 9 * * 1-5" mean?', answer: 'It runs at 9:00 AM every weekday (Monday through Friday).' },
    ],
    seoKeywords: ['cron parser', 'cron expression explainer', 'cron schedule calculator', 'crontab validator online'],
  },

  'regex-tester': {
    id: 'tool-dev-9',
    slug: 'regex-tester',
    name: 'Regex Tester & Match Capturing Inspector',
    tagline: 'Live regular expression pattern matching with flag toggles, captured group inspectors, and replacement previews.',
    description: 'Test and debug complex regular expressions with real-time match highlighting, character position indexing, and substitutions.',
    category: 'dev',
    categoryName: 'Code & Syntax',
    categorySlug: 'dev',
    icon: 'CheckSquare',
    inputLabel: 'Test Subject String',
    inputPlaceholder: 'Contact us at support@toolty.online or sales@enterprise.co for technical inquiries.',
    outputLabel: 'Matched Tokens & Capture Groups',
    outputLanguage: 'text',
    sampleInput: `Contact our support engineers at support@toolty.online or billing@toolty.online.
For enterprise licensing inquiries, reach out to enterprise-leads@google.com.`,
    options: [
      { id: 'pattern', label: 'Regex Pattern', type: 'text', defaultValue: '\\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Z|a-z]{2,}\\b' },
      { id: 'flags', label: 'Regex Flags', type: 'text', defaultValue: 'g' },
      { id: 'replaceWith', label: 'Optional Replace String', type: 'text', defaultValue: '[REDACTED_EMAIL]' },
    ],
    features: [
      'Real-time regular expression evaluation against input test strings',
      'Inspects full match positions, character indexes, and capture groups',
      'Provides match substitution and string replacement preview',
      'Supports all JavaScript regex flags (g, i, m, s, u)',
    ],
    howToSteps: [
      { title: 'Define Regex Pattern', description: 'Enter your regular expression and flags.' },
      { title: 'Supply Sample Text', description: 'Input test strings representing expected user input.' },
      { title: 'Inspect Matched Results', description: 'Review matches, positions, and capture group extractions.' },
    ],
    faqs: [
      { question: 'What does the "g" flag do?', answer: 'The global flag (g) finds all matches rather than stopping after the first match.' },
    ],
    seoKeywords: ['regex tester', 'regular expression debugger', 'regex match inspector', 'online regex replacement'],
  },

  'hash-encoder': {
    id: 'tool-dev-10',
    slug: 'hash-encoder',
    name: 'Base64 / URL / Hash Multi-Encoder & Decryptor',
    tagline: 'Web Crypto API powered cryptographic hashing (SHA-256, SHA-512, SHA-1) and Base64/URL encoding workbench.',
    description: 'Calculate cryptographic checksums and convert between Base64, URL percent-encoding, and raw string formats securely in browser.',
    category: 'security',
    categoryName: 'Security & Encoding',
    categorySlug: 'security',
    icon: 'Key',
    inputLabel: 'Input Text String',
    inputPlaceholder: 'Enter any text to hash or encode...',
    outputLabel: 'Cryptographic Hashes & Encoded Strings',
    outputLanguage: 'text',
    sampleInput: 'TOOLty: The Enterprise AI & Developer Tooling Platform',
    features: [
      'Calculates SHA-256, SHA-512, and SHA-1 checksums via native Web Crypto API',
      'Base64 encode and decode conversions',
      'URL percent-encoding and decoding',
      'Instant local execution with zero credential leakage',
    ],
    howToSteps: [
      { title: 'Input String', description: 'Type or paste the message, password, or token to hash.' },
      { title: 'Generate Hashes', description: 'Instantly compute multi-algorithm checksums.' },
      { title: 'Copy Hash Digits', description: 'Use generated hashes for integrity verification.' },
    ],
    faqs: [
      { question: 'Can SHA-256 hashes be decrypted?', answer: 'No, SHA-256 is a one-way cryptographic hash function and cannot be reversed or decrypted.' },
    ],
    seoKeywords: ['hash generator', 'sha256 online calculator', 'base64 encoder decoder', 'url encode decode online'],
  },

  // ── EXISTING & UTILITY TOOLS ──────────────────────────────
  'html-to-css-converter': {
    id: 'tool-util-1',
    slug: 'html-to-css-converter',
    name: 'HTML to CSS Converter & Class Extractor',
    tagline: 'Transform arbitrary HTML markup into organized, scoped CSS stylesheets with class extraction and element defaults.',
    description: 'Extract all class names, element IDs, and tag hierarchies from HTML markup into structured CSS skeletons in seconds.',
    category: 'dev',
    categoryName: 'Code & Syntax',
    categorySlug: 'dev',
    icon: 'FileCode',
    inputLabel: 'Paste HTML Code',
    inputPlaceholder: '<div class="hero-container">\n  <h1 class="hero-title">Hello</h1>\n  <button class="cta-btn">Click</button>\n</div>',
    outputLabel: 'Generated Scoped CSS Stylesheet',
    outputLanguage: 'css',
    sampleInput: `<div class="dashboard-wrapper">
  <header class="header-bar">
    <h1 class="page-title">Developer Console</h1>
    <button class="action-btn">New Project</button>
  </header>
  <main class="content-panel">
    <div class="metrics-grid">
      <div class="metric-card">
        <span class="card-label">Execution Time</span>
      </div>
    </div>
  </main>
</div>`,
    features: [
      'Extracts all CSS classes and unique element IDs automatically',
      'Generates responsive layout resets for flex and grid containers',
      'Scoped selector prefix support to avoid CSS namespace collisions',
      'Clean modular formatting ready for design system integration',
    ],
    howToSteps: [
      { title: 'Paste HTML Markup', description: 'Input your component or page structure.' },
      { title: 'Extract Selectors', description: 'Click execute to generate matching CSS blocks.' },
      { title: 'Style Component', description: 'Fill in specific color and font styles for each selector.' },
    ],
    faqs: [
      { question: 'Does this converter extract inline style tags?', answer: 'It focuses on extracting CSS class and ID selectors to encourage clean separation of concerns.' },
    ],
    seoKeywords: ['html to css converter', 'extract css from html', 'html class to css generator', 'generate stylesheet from html'],
  },

  'json-formatter': {
    id: 'tool-util-2',
    slug: 'json-formatter',
    name: 'JSON Formatter, Minifier & Validator',
    tagline: 'Beautify, validate, and minify JSON payloads with line-and-column syntax error diagnosis.',
    description: 'Validate API responses, clean up messy JSON files, and pinpoint exact syntax error locations with instant line and column indicators.',
    category: 'dev',
    categoryName: 'Code & Syntax',
    categorySlug: 'dev',
    icon: 'Code',
    inputLabel: 'Paste Raw or Unformatted JSON',
    inputPlaceholder: '{"name":"TOOLty","tools":26,"isFree":true}',
    outputLabel: 'Beautified or Minified JSON',
    outputLanguage: 'json',
    sampleInput: '{"name":"TOOLty","categories":["SEO","Developer","Security"],"tools":26,"metrics":{"speedMs":1.2,"activeUsers":15200},"status":"OPERATIONAL"}',
    options: [
      { id: 'mode', label: 'Formatting Mode', type: 'select', choices: ['format', 'minify'], defaultValue: 'format' },
      { id: 'indent', label: 'Indentation Spaces', type: 'select', choices: ['2', '4'], defaultValue: '2' },
    ],
    features: [
      'Prettifies and minifies JSON payloads instantly',
      'Validates RFC 8259 syntax compliance',
      'Accurately indicates line and column on syntax errors',
      'Handles multi-megabyte payloads in browser with zero lag',
    ],
    howToSteps: [
      { title: 'Paste JSON Code', description: 'Input unformatted or minified JSON text.' },
      { title: 'Format or Minify', description: 'Choose 2-space indentation or compact minified output.' },
      { title: 'Copy Clean Result', description: '1-click copy clean JSON to your clipboard.' },
    ],
    faqs: [
      { question: 'Is my JSON uploaded to any server?', answer: 'No, all JSON formatting and validation happens strictly in your local browser memory with zero server telemetry.' },
    ],
    seoKeywords: ['json formatter', 'json beautifier', 'json validator online', 'minify json payload'],
  },

  'ai-summarizer': {
    id: 'tool-util-3',
    slug: 'ai-summarizer',
    name: 'AI Text Summarizer & Executive Brief Generator',
    tagline: 'Condense long articles, reports, and whitepapers into actionable executive bullet points in seconds.',
    description: 'Uses advanced extractive natural language algorithms to identify core insights, key arguments, and takeaway bullets without fluff.',
    category: 'text',
    categoryName: 'Content & Writing',
    categorySlug: 'text',
    icon: 'Sparkles',
    inputLabel: 'Document Text or Article',
    inputPlaceholder: 'Paste long articles, research studies, or meeting notes...',
    outputLabel: 'Executive Summary & Bullet Points',
    outputLanguage: 'text',
    sampleInput: `Artificial intelligence is fundamentally restructuring how software engineers design, test, and deploy applications. Rather than manually writing boilerplate components, modern engineering teams leverage specialized AI developer tools that handle deterministic transformations, AST parsing, and security auditing. This shift drastically reduces development cycles and allows engineers to focus on architectural reliability and system scalability. High-throughput platforms built around interactive web worker tools provide instant sub-millisecond responsiveness without incurring unnecessary cloud API costs. Ultimately, the integration of intelligent developer suites represents the most significant productivity inflection point in modern software engineering history.`,
    options: [
      { id: 'length', label: 'Summary Length', type: 'select', choices: ['short', 'medium', 'detailed'], defaultValue: 'medium' },
    ],
    features: [
      'Term frequency sentence ranking and extractive intelligence',
      'Condenses verbose copy into actionable executive bullet points',
      'Customizable summary length (short, medium, detailed)',
      'Computes original vs summarized compression ratios',
    ],
    howToSteps: [
      { title: 'Paste Document Text', description: 'Input the text of the article or meeting transcript.' },
      { title: 'Choose Brevity', description: 'Select short, medium, or detailed summary mode.' },
      { title: 'Review Key Points', description: 'Read the extracted executive takeaways.' },
    ],
    faqs: [
      { question: 'What is extractive summarization?', answer: 'Extractive summarization identifies the most mathematically significant and context-rich sentences directly from the original text.' },
    ],
    seoKeywords: ['ai text summarizer', 'executive summary generator', 'summarize article online', 'ai bullet points extractor'],
  },

  'readability-checker': {
    id: 'tool-util-4',
    slug: 'readability-checker',
    name: 'Readability Checker (Flesch-Kincaid Engine)',
    tagline: 'Score text readability, calculate Flesch-Kincaid Grade Levels, and evaluate reading audience comprehension.',
    description: 'Optimize written content for clarity and target audience comprehension with reading ease metrics, syllable counts, and sentence stats.',
    category: 'text',
    categoryName: 'Content & Writing',
    categorySlug: 'text',
    icon: 'BookOpen',
    inputLabel: 'Paste Copy to Evaluate',
    inputPlaceholder: 'Paste your blog post, email, or documentation here...',
    outputLabel: 'Readability Score & Comprehension Report',
    outputLanguage: 'text',
    sampleInput: `Building distributed web applications requires clear architectural design and disciplined engineering practices. When systems are designed with modular components and deterministic compilers, developers can iterate with confidence. Clear code leads to reliable software and happier engineering teams across the entire organization.`,
    features: [
      'Flesch Reading Ease score calculation (0 - 100)',
      'Flesch-Kincaid Grade Level mapping (e.g. Grade 8, College level)',
      'Syllable, word, and complex word accounting',
      'Average words-per-sentence complexity diagnostics',
    ],
    howToSteps: [
      { title: 'Paste Copy Draft', description: 'Input your article, email, or documentation text.' },
      { title: 'Check Reading Grade', description: 'Inspect the Flesch-Kincaid score and audience rating.' },
      { title: 'Simplify When Needed', description: 'Shorten complex sentences to increase clarity and accessibility.' },
    ],
    faqs: [
      { question: 'What is a good Flesch Reading Ease score for web content?', answer: 'A score of 60-70 (equivalent to 8th-9th grade reading level) is optimal for general web audiences.' },
    ],
    seoKeywords: ['readability checker', 'flesch kincaid grade calculator', 'text reading ease score', 'check content readability online'],
  },

  // ── CORE CONVERTER ENGINES ──────────────────────────────
  'css-to-html': {
    id: 'tool-dev-css-to-html',
    slug: 'css-to-html',
    name: 'CSS to HTML / JSX Semantic Scaffolder',
    tagline: 'Reconstruct semantic HTML5 DOM trees and React JSX components directly from raw CSS rulesets and selector chains.',
    description: 'Parse complex CSS selectors, media queries, and utility hierarchies to automatically scaffold clean, accessible HTML or JSX layouts with nested parent-child structures.',
    category: 'dev',
    categoryName: 'Developer Compilers',
    categorySlug: 'coding',
    icon: 'Code2',
    inputLabel: 'Paste CSS Rules or Selectors',
    inputPlaceholder: '.navbar {\n  display: flex;\n}\n.navbar .brand-logo {\n  font-weight: bold;\n}\n.navbar .nav-menu a.nav-link:hover {\n  color: #0070f3;\n}',
    outputLabel: 'Generated HTML / JSX Scaffolding',
    outputLanguage: 'html',
    sampleInput: `/* Navigation Header */\n.navbar {\n  display: flex;\n  justify-content: space-between;\n  padding: 1rem 2rem;\n}\n\n.navbar .brand-logo {\n  font-weight: bold;\n  font-size: 1.25rem;\n}\n\n.navbar .nav-menu {\n  display: flex;\n  gap: 1.5rem;\n}\n\n.navbar .nav-menu a.nav-link {\n  color: #333;\n  text-decoration: none;\n}\n\n.navbar .cta-button {\n  background: #0070f3;\n  color: #fff;\n  padding: 0.5rem 1rem;\n  border-radius: 4px;\n}\n\n/* Card Showcase Grid */\n.showcase-grid {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 1.5rem;\n}\n\n.showcase-grid .product-card {\n  border: 1px solid #e2e8f0;\n  border-radius: 8px;\n  padding: 1.5rem;\n}\n\n.product-card .card-badge {\n  background: #f1f5f9;\n  font-size: 0.75rem;\n}\n\n.product-card h3.card-title {\n  font-size: 1.125rem;\n}\n\n.product-card p.card-description {\n  color: #64748b;\n}`,
    options: [
      { id: 'mode', label: 'Output Syntax', type: 'select', choices: ['html', 'jsx'], defaultValue: 'html' },
      { id: 'semantic', label: 'Infer Semantic HTML Tags', type: 'boolean', defaultValue: true },
      { id: 'includeBoilerplate', label: 'Include Full Page Boilerplate', type: 'boolean', defaultValue: false },
    ],
    features: [
      'Parses complex compound selectors (.card > .header.active)',
      'Intelligently infers semantic HTML5 tags (nav, header, footer, button, a, section)',
      'Generates clean React JSX with className or standard HTML with class',
      'Preserves selector nesting depth and compound hierarchy',
    ],
    howToSteps: [
      { title: 'Paste CSS Stylesheet', description: 'Input your CSS stylesheet or selector declarations.' },
      { title: 'Select Format Mode', description: 'Choose between standard HTML5 markup or React JSX component.' },
      { title: 'Copy Scaffolding', description: 'Copy the scaffolded markup directly into your frontend view.' },
    ],
    faqs: [
      { question: 'How does the compiler infer HTML tags from CSS?', answer: 'The engine examines class names and selector keywords (e.g. .navbar becomes <nav>, .btn becomes <button>, .title becomes <h2>) to generate semantic HTML5 structure.' },
      { question: 'Does it strip pseudo-classes like :hover?', answer: 'Yes. Pseudo-classes (:hover, :focus) and pseudo-elements (::before, ::after) are automatically cleaned so they do not produce invalid HTML tags.' },
    ],
    seoKeywords: ['css to html', 'css to jsx', 'scaffold html from css', 'css selector to dom tree', 'css to react component'],
  },

  'html-to-python-ast': {
    id: 'tool-dev-html-to-python-ast',
    slug: 'html-to-python-ast',
    name: 'HTML to Python AST / BeautifulSoup Generator',
    tagline: 'Generate executable BeautifulSoup4 web scrapers or structural DOM Abstract Syntax Trees from raw HTML.',
    description: 'Ingest HTML documents and instantly produce production-ready Python scraping scripts with requests and BeautifulSoup, or inspect structural DOM node dictionaries.',
    category: 'dev',
    categoryName: 'Developer Compilers',
    categorySlug: 'coding',
    icon: 'Binary',
    inputLabel: 'Paste Raw HTML Markup',
    inputPlaceholder: '<header id="main-header">\n  <h1>Article Title</h1>\n</header>\n<div class="product-card">\n  <h2>Product Name</h2>\n  <a href="/buy">Buy Now</a>\n</div>',
    outputLabel: 'Generated Python Script / DOM AST',
    outputLanguage: 'python',
    sampleInput: `<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="UTF-8">\n  <title>Tech Insights Daily</title>\n</head>\n<body>\n  <header id="main-header">\n    <h1>Latest Artificial Intelligence Breakthroughs</h1>\n    <p class="lead-text">Curated daily dispatch on LLMs, neural compute, and robotics.</p>\n  </header>\n\n  <main class="content-container">\n    <div class="articles-grid">\n      <article class="article-card" data-id="101">\n        <h2 class="article-title">OpenAI Releases Next-Gen Reasoning Models</h2>\n        <a class="read-more-link" href="https://example.com/articles/reasoning-models">Read Deep Dive</a>\n        <img class="hero-image" src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe" alt="Neural network visualization" />\n      </article>\n\n      <article class="article-card" data-id="102">\n        <h2 class="article-title">Google DeepMind Demonstrates Real-Time Code Synthesis</h2>\n        <a class="read-more-link" href="https://example.com/articles/code-synthesis">Read Deep Dive</a>\n        <img class="hero-image" src="https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5" alt="Code stream monitor" />\n      </article>\n    </div>\n\n    <table class="benchmark-table">\n      <thead>\n        <tr><th>Model</th><th>MMLU Score</th><th>Latency (ms)</th></tr>\n      </thead>\n      <tbody>\n        <tr><td>Gemini 2.5 Pro</td><td>91.2%</td><td>180ms</td></tr>\n        <tr><td>GPT-4o</td><td>88.7%</td><td>210ms</td></tr>\n      </tbody>\n    </table>\n  </main>\n</body>\n</html>`,
    options: [
      { id: 'mode', label: 'Output Mode', type: 'select', choices: ['scraping', 'ast'], defaultValue: 'scraping' },
      { id: 'parser', label: 'BS4 Parser', type: 'select', choices: ['html.parser', 'lxml'], defaultValue: 'html.parser' },
      { id: 'url', label: 'Target URL', type: 'text', defaultValue: 'https://example.com/news' },
    ],
    features: [
      'Generates complete, executable Python scraping scripts with requests + bs4',
      'Auto-detects repeating cards, tables, headings, links, and media elements',
      'Structural DOM AST mode generates clean Python dictionary representation',
      'Robust handling of malformed tags, script blocks, and escaped characters',
    ],
    howToSteps: [
      { title: 'Paste HTML Source', description: 'Paste the source HTML or inspected DOM element.' },
      { title: 'Choose Mode', description: 'Select between Executable Scraper Script or Structural DOM AST.' },
      { title: 'Run Python Script', description: 'Execute the generated script with Python 3 to scrape live web endpoints.' },
    ],
    faqs: [
      { question: 'What dependencies are needed to run the generated script?', answer: 'The script uses requests and beautifulsoup4 (pip install requests beautifulsoup4).' },
      { question: 'Does it support scraping repeating list items?', answer: 'Yes! The compiler scans repeating class structures (e.g., .article-card) and writes clean loops over soup.find_all().' },
    ],
    seoKeywords: ['html to python ast', 'beautifulsoup generator', 'html to bs4 scraper', 'python web scraping boilerplate', 'html dom to python'],
  },

  'json-to-yaml': {
    id: 'tool-dev-json-to-yaml',
    slug: 'json-to-yaml',
    name: 'JSON to YAML / YAML to JSON Stream Engine',
    tagline: 'High-speed bi-directional JSON and YAML schema converter with multi-document stream support.',
    description: 'Convert complex JSON configurations to clean YAML manifests and vice versa with safe schema parsing, key sorting, and custom indentation.',
    category: 'dev',
    categoryName: 'Developer Compilers',
    categorySlug: 'coding',
    icon: 'FileText',
    inputLabel: 'Input JSON or YAML Payload',
    inputPlaceholder: '{\n  "apiVersion": "v1",\n  "kind": "Pod"\n}',
    outputLabel: 'Converted Output (YAML / JSON)',
    outputLanguage: 'yaml',
    sampleInput: `{\n  "apiVersion": "apps/v1",\n  "kind": "Deployment",\n  "metadata": {\n    "name": "ai-neural-api",\n    "namespace": "production",\n    "labels": {\n      "app": "toolty-api",\n      "tier": "backend",\n      "environment": "production"\n    }\n  },\n  "spec": {\n    "replicas": 5,\n    "strategy": {\n      "type": "RollingUpdate",\n      "rollingUpdate": {\n        "maxSurge": 1,\n        "maxUnavailable": 0\n      }\n    },\n    "template": {\n      "spec": {\n        "containers": [\n          {\n            "name": "api-service",\n            "image": "registry.toolty.online/api:v2.4.0",\n            "ports": [\n              { "containerPort": 4000, "name": "http" }\n            ],\n            "resources": {\n              "limits": { "cpu": "2000m", "memory": "4Gi" },\n              "requests": { "cpu": "500m", "memory": "1Gi" }\n            },\n            "readinessProbe": {\n              "httpGet": { "path": "/health", "port": 4000 },\n              "initialDelaySeconds": 5,\n              "periodSeconds": 10\n            }\n          }\n        ]\n      }\n    }\n  }\n}`,
    options: [
      { id: 'mode', label: 'Conversion Direction', type: 'select', choices: ['auto', 'json-to-yaml', 'yaml-to-json'], defaultValue: 'auto' },
      { id: 'indent', label: 'Indentation Spaces', type: 'select', choices: ['2', '4'], defaultValue: '2' },
      { id: 'sortKeys', label: 'Sort Keys Alphabetically', type: 'boolean', defaultValue: false },
      { id: 'multiDocument', label: 'Multi-Document (---) Support', type: 'boolean', defaultValue: true },
    ],
    features: [
      'Bi-directional auto-detecting conversion between JSON and YAML',
      'Multi-document stream handling (Kubernetes manifests, CI/CD pipelines)',
      'Safe parsing enforcing strict schema isolation to prevent prototype pollution',
      'Supports multiline strings, arrays, dates, booleans, and null primitives',
    ],
    howToSteps: [
      { title: 'Paste Configuration', description: 'Paste any JSON payload or YAML manifest.' },
      { title: 'Adjust Formatting', description: 'Toggle indentation (2 or 4 spaces) or alphabetical key sorting.' },
      { title: 'Export File', description: 'Copy or download the clean converted manifest.' },
    ],
    faqs: [
      { question: 'Does this handle Kubernetes multi-document YAMLs?', answer: 'Yes, multi-document files separated by --- are fully supported.' },
      { question: 'Is the conversion safe against code injection?', answer: 'Yes, js-yaml DEFAULT_SCHEMA is enforced to prevent execution of arbitrary tags or prototype pollution.' },
    ],
    seoKeywords: ['json to yaml', 'yaml to json', 'convert json to yaml online', 'k8s yaml generator', 'json to yaml stream'],
  },

  'js-to-ts': {
    id: 'tool-dev-js-to-ts',
    slug: 'js-to-ts',
    name: 'JavaScript to TypeScript Strict Inferencer',
    tagline: 'Transpile ES6+ JavaScript into strongly typed TypeScript with automatic interface extraction and type inference.',
    description: 'Ingest plain JavaScript functions, objects, and async methods and infer compile-safe TypeScript interfaces, typed parameter signatures, and return values.',
    category: 'dev',
    categoryName: 'Developer Compilers',
    categorySlug: 'coding',
    icon: 'Terminal',
    inputLabel: 'Input JavaScript Code (ES6+)',
    inputPlaceholder: 'const user = { name: "Alice", age: 30 };\nfunction getUser(id) { ... }',
    outputLabel: 'Inferred TypeScript Definitions & Implementation',
    outputLanguage: 'typescript',
    sampleInput: `// User Profile Configuration\nconst userProfile = {\n  id: "usr_99214a",\n  username: "alex_coder",\n  email: "alex@toolty.online",\n  reputation: 1450,\n  isVerified: true,\n  roles: ["admin", "developer"],\n  preferences: {\n    theme: "dark",\n    notificationsEnabled: true,\n    timezone: "UTC"\n  }\n};\n\n// Database Query Function\nasync function fetchUserById(userId, includeProfile = false) {\n  const query = { id: userId };\n  if (includeProfile) {\n    query.populate = "profile";\n  }\n  const result = await db.collection("users").findOne(query);\n  return result;\n}\n\n// Math Utility Function\nfunction calculateTax(amount, taxRate = 0.08, currency = "USD") {\n  const tax = amount * taxRate;\n  const total = amount + tax;\n  return {\n    subtotal: amount,\n    tax,\n    total,\n    currency\n  };\n}`,
    options: [
      { id: 'strict', label: 'Strict Mode (unknown instead of any)', type: 'boolean', defaultValue: true },
      { id: 'target', label: 'Type Declaration Style', type: 'select', choices: ['interfaces', 'types'], defaultValue: 'interfaces' },
      { id: 'exportInterfaces', label: 'Export Interface Declarations', type: 'boolean', defaultValue: true },
    ],
    features: [
      'Extracts inline object literals into named interfaces and types',
      'Infers function parameters from default values and usage',
      'Supports async/await with Promise<unknown> return type inference',
      'Strict mode replaces ambiguous implicit any with safe unknown guards',
    ],
    howToSteps: [
      { title: 'Paste ES6+ JavaScript', description: 'Input your JavaScript methods, objects, or modules.' },
      { title: 'Select Type Preference', description: 'Choose between interface or type declaration syntax.' },
      { title: 'Adopt Strict Types', description: 'Copy the strongly typed code into your TypeScript project.' },
    ],
    faqs: [
      { question: 'How are object types named?', answer: 'The engine capitalizes the variable name (e.g., userProfile becomes UserProfile interface) and extracts all nested fields.' },
      { question: 'Does this handle async functions?', answer: 'Yes, async functions are automatically typed with Promise return signatures.' },
    ],
    seoKeywords: ['js to ts converter', 'javascript to typescript', 'infer typescript types online', 'generate typescript interface from js', 'js to ts compiler'],
  },

  'svg-to-jsx': {
    id: 'tool-dev-svg-to-jsx',
    slug: 'svg-to-jsx',
    name: 'SVG to Production JSX / TSX Component Engine',
    tagline: 'Sanitize and transform raw SVG markup into production-ready React JSX/TSX icon components.',
    description: 'Strip Illustrator/Figma bloat, convert hyphenated attributes to camelCase, normalize viewBox, and generate typed React SVG components with Tailwind support.',
    category: 'dev',
    categoryName: 'Developer Compilers',
    categorySlug: 'coding',
    icon: 'Boxes',
    inputLabel: 'Paste Raw SVG Markup',
    inputPlaceholder: '<svg width="24" height="24" viewBox="0 0 24 24">...</svg>',
    outputLabel: 'Generated React JSX/TSX Component',
    outputLanguage: 'typescript',
    sampleInput: `<svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">\n  <!-- Generator: Adobe Illustrator 28.0, SVG Export Plug-In -->\n  <defs>\n    <linearGradient id="gradient-mark" x1="0%" y1="0%" x2="100%" y2="100%">\n      <stop offset="0%" stop-color="#FF8A00" stop-opacity="1" />\n      <stop offset="100%" stop-color="#FFB03A" stop-opacity="1" />\n    </linearGradient>\n  </defs>\n  <rect x="4" y="4" width="40" height="40" rx="8" fill="url(#gradient-mark)" stroke="#000000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />\n  <path d="M16 24L22 30L32 18" stroke="#ffffff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />\n  <circle cx="24" cy="24" r="16" stroke="#000000" stroke-width="1.5" stroke-dasharray="4 2" />\n</svg>`,
    options: [
      { id: 'componentName', label: 'Component Name', type: 'text', defaultValue: 'CheckmarkIcon' },
      { id: 'typescript', label: 'Generate TypeScript Props (TSX)', type: 'boolean', defaultValue: true },
      { id: 'currentColor', label: 'Use currentColor for Dynamic Colors', type: 'boolean', defaultValue: true },
      { id: 'expandProps', label: 'Spread Props ({...props})', type: 'boolean', defaultValue: true },
    ],
    features: [
      'Converts all hyphenated SVG attributes (stroke-width -> strokeWidth) to React camelCase',
      'Transforms inline style strings into valid JSX style objects',
      'Strips redundant Illustrator/Figma metadata and unneeded XML wrappers',
      'Provides dynamic size and currentColor support for seamless Tailwind integration',
    ],
    howToSteps: [
      { title: 'Paste SVG Code', description: 'Paste your raw SVG code exported from Figma, Illustrator, or icon sets.' },
      { title: 'Name Your Component', description: 'Specify the PascalCase component name (e.g. CheckmarkIcon).' },
      { title: 'Import into React', description: 'Copy the ready-to-use component into your React or Next.js app.' },
    ],
    faqs: [
      { question: 'Why does it replace fill/stroke with currentColor?', answer: 'Using currentColor allows the icon to automatically match parent text colors and respond to Tailwind CSS color utilities like text-blue-500 or text-slate-400.' },
      { question: 'Are gradient defs and clipPaths preserved?', answer: 'Yes! Gradient defs, mask IDs, and clipPaths are preserved while ensuring valid JSX syntax.' },
    ],
    seoKeywords: ['svg to jsx', 'svg to react component', 'svg to tsx', 'svgr online', 'convert svg to react icon'],
  },

  'sql-to-schema-orm': {
    id: 'tool-dev-sql-to-schema-orm',
    slug: 'sql-to-schema-orm',
    name: 'SQL to Schema ORM Generator (Prisma, Drizzle & TypeORM)',
    tagline: 'Transpile raw SQL DDL CREATE TABLE statements into type-safe Prisma Schema, Drizzle ORM, or TypeORM entities.',
    description: 'Extract tables, columns, primary keys, foreign keys, enums, and indexes from SQL schemas and convert them into production-ready ORM models.',
    category: 'dev',
    categoryName: 'Developer Compilers',
    categorySlug: 'coding',
    icon: 'Database',
    inputLabel: 'Paste SQL DDL (CREATE TABLE Statements)',
    inputPlaceholder: 'CREATE TABLE users (\n  id UUID PRIMARY KEY,\n  email VARCHAR(255) NOT NULL UNIQUE\n);',
    outputLabel: 'Generated ORM Schema / Entity Models',
    outputLanguage: 'typescript',
    sampleInput: `-- ── Database Schema: E-Commerce & Users ──\n\nCREATE TYPE user_role AS ENUM ('super_admin', 'admin', 'customer', 'guest');\n\nCREATE TABLE users (\n  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),\n  email VARCHAR(255) NOT NULL UNIQUE,\n  password_hash VARCHAR(255) NOT NULL,\n  full_name VARCHAR(150),\n  role user_role DEFAULT 'customer',\n  is_active BOOLEAN NOT NULL DEFAULT true,\n  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,\n  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP\n);\n\nCREATE TABLE categories (\n  id SERIAL PRIMARY KEY,\n  name VARCHAR(100) NOT NULL UNIQUE,\n  slug VARCHAR(120) NOT NULL UNIQUE,\n  description TEXT\n);\n\nCREATE TABLE products (\n  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),\n  title VARCHAR(200) NOT NULL,\n  slug VARCHAR(220) NOT NULL UNIQUE,\n  description TEXT,\n  price DECIMAL(10, 2) NOT NULL,\n  stock_quantity INT NOT NULL DEFAULT 0,\n  category_id INT NOT NULL REFERENCES categories(id) ON DELETE CASCADE,\n  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP\n);\n\nCREATE TABLE orders (\n  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),\n  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,\n  total_amount DECIMAL(10, 2) NOT NULL,\n  status VARCHAR(50) NOT NULL DEFAULT 'pending',\n  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP\n);`,
    options: [
      { id: 'target', label: 'Target ORM Framework', type: 'select', choices: ['prisma', 'drizzle', 'typeorm'], defaultValue: 'prisma' },
      { id: 'casing', label: 'Field Casing Convention', type: 'select', choices: ['camelCase', 'snake_case'], defaultValue: 'camelCase' },
      { id: 'includeRelations', label: 'Generate Foreign Key Relations', type: 'boolean', defaultValue: true },
    ],
    features: [
      'Parses PostgreSQL, MySQL, and SQLite CREATE TABLE and ENUM statements',
      'Generates production Prisma schemas with @id, @relation, and @map directives',
      'Generates Drizzle ORM pgTable declarations with type builders',
      'Generates TypeORM Entity classes with decorators and relations',
    ],
    howToSteps: [
      { title: 'Paste SQL DDL', description: 'Paste your SQL CREATE TABLE and CREATE TYPE statements.' },
      { title: 'Select Target ORM', description: 'Choose Prisma Schema, Drizzle ORM, or TypeORM Entity.' },
      { title: 'Export Models', description: 'Copy the generated model definitions into your backend codebase.' },
    ],
    faqs: [
      { question: 'How are SQL data types mapped?', answer: 'Types are mapped accurately: UUID -> String/uuid(), INT/SERIAL -> Int/integer(), TIMESTAMP -> DateTime/timestamp(), DECIMAL -> Decimal/decimal(), JSONB -> Json/jsonb().' },
      { question: 'Does it support composite primary keys and foreign keys?', answer: 'Yes! Both table-level and column-level primary and foreign keys are parsed and mapped to the target ORM relations.' },
    ],
    seoKeywords: ['sql to prisma', 'sql to drizzle', 'sql to typeorm', 'convert sql to orm schema', 'create table to prisma schema'],
  },

  // ── ROUTING ALIASES FOR SEAMLESS ACCESS ──
  'css-to-html-scaffolder': {
    id: 'tool-alias-css-to-html',
    slug: 'css-to-html-scaffolder',
    name: 'CSS to HTML / JSX Semantic Scaffolder',
    tagline: 'Reconstruct semantic HTML5 DOM trees and React JSX components directly from raw CSS rulesets.',
    description: 'Alias for CSS to HTML / JSX Scaffolder.',
    category: 'dev',
    categoryName: 'Developer Compilers',
    categorySlug: 'coding',
    icon: 'Code2',
    inputLabel: 'Paste CSS Rules',
    inputPlaceholder: '.navbar { ... }',
    outputLabel: 'Generated HTML / JSX Scaffolding',
    outputLanguage: 'html',
    sampleInput: `.navbar {\n  display: flex;\n}\n.navbar .brand { font-weight: bold; }`,
    options: [
      { id: 'mode', label: 'Output Syntax', type: 'select', choices: ['html', 'jsx'], defaultValue: 'html' },
      { id: 'semantic', label: 'Infer Semantic HTML Tags', type: 'boolean', defaultValue: true },
    ],
    features: ['Compound selector parsing', 'Semantic tag deduction'],
    howToSteps: [{ title: 'Paste CSS', description: 'Input CSS declarations.' }],
    faqs: [{ question: 'Is this an alias?', answer: 'Yes, this maps to the css-to-html compiler engine.' }],
    seoKeywords: ['css to html scaffolder'],
  },

  'yaml-to-json': {
    id: 'tool-alias-yaml-to-json',
    slug: 'yaml-to-json',
    name: 'YAML to JSON / JSON to YAML Converter',
    tagline: 'High-speed bi-directional YAML and JSON converter.',
    description: 'Alias for JSON to YAML / YAML to JSON converter.',
    category: 'dev',
    categoryName: 'Developer Compilers',
    categorySlug: 'coding',
    icon: 'FileText',
    inputLabel: 'Input YAML or JSON Payload',
    inputPlaceholder: 'name: John\nage: 30',
    outputLabel: 'Converted Output',
    outputLanguage: 'json',
    sampleInput: `name: TOOLty\nversion: 2.0\nenabled: true`,
    options: [
      { id: 'mode', label: 'Conversion Direction', type: 'select', choices: ['auto', 'yaml-to-json', 'json-to-yaml'], defaultValue: 'yaml-to-json' },
      { id: 'indent', label: 'Indentation Spaces', type: 'select', choices: ['2', '4'], defaultValue: '2' },
    ],
    features: ['Bi-directional YAML and JSON streaming'],
    howToSteps: [{ title: 'Paste Content', description: 'Input YAML or JSON.' }],
    faqs: [{ question: 'Does it support multi-document YAML?', answer: 'Yes, documents separated by --- are parsed.' }],
    seoKeywords: ['yaml to json', 'convert yaml to json'],
  },

  'javascript-to-typescript': {
    id: 'tool-alias-js-to-ts',
    slug: 'javascript-to-typescript',
    name: 'JavaScript to TypeScript Strict Transpiler',
    tagline: 'Transpile ES6+ JavaScript into strongly typed TypeScript.',
    description: 'Alias for JavaScript to TypeScript compiler.',
    category: 'dev',
    categoryName: 'Developer Compilers',
    categorySlug: 'coding',
    icon: 'Terminal',
    inputLabel: 'JavaScript Source Code',
    inputPlaceholder: 'function add(a, b) { return a + b; }',
    outputLabel: 'TypeScript Code',
    outputLanguage: 'typescript',
    sampleInput: `function add(a = 0, b = 0) {\n  return a + b;\n}`,
    options: [
      { id: 'strict', label: 'Strict Mode', type: 'boolean', defaultValue: true },
    ],
    features: ['Parameter inference', 'Interface extraction'],
    howToSteps: [{ title: 'Paste JS', description: 'Input JavaScript.' }],
    faqs: [{ question: 'Is this an alias?', answer: 'Yes, maps to js-to-ts engine.' }],
    seoKeywords: ['javascript to typescript'],
  },

  'svg-to-react': {
    id: 'tool-alias-svg-to-react',
    slug: 'svg-to-react',
    name: 'SVG to React JSX / TSX Component Generator',
    tagline: 'Sanitize and convert raw SVG markup into React JSX/TSX.',
    description: 'Alias for SVG to JSX component generator.',
    category: 'dev',
    categoryName: 'Developer Compilers',
    categorySlug: 'coding',
    icon: 'Boxes',
    inputLabel: 'SVG Code',
    inputPlaceholder: '<svg>...</svg>',
    outputLabel: 'React Component',
    outputLanguage: 'typescript',
    sampleInput: `<svg viewBox="0 0 24 24"><path d="M5 12h14" /></svg>`,
    options: [
      { id: 'componentName', label: 'Component Name', type: 'text', defaultValue: 'Icon' },
      { id: 'typescript', label: 'TypeScript TSX', type: 'boolean', defaultValue: true },
    ],
    features: ['Clean SVG to React', 'camelCase attributes'],
    howToSteps: [{ title: 'Paste SVG', description: 'Input raw SVG.' }],
    faqs: [{ question: 'Is this an alias?', answer: 'Yes, maps to svg-to-jsx engine.' }],
    seoKeywords: ['svg to react'],
  },

  'sql-to-prisma': {
    id: 'tool-alias-sql-to-prisma',
    slug: 'sql-to-prisma',
    name: 'SQL to Prisma Schema Generator',
    tagline: 'Extract SQL CREATE TABLE DDL statements into Prisma Schema models.',
    description: 'Alias for SQL to Schema ORM Generator (pre-configured for Prisma).',
    category: 'dev',
    categoryName: 'Developer Compilers',
    categorySlug: 'coding',
    icon: 'Database',
    inputLabel: 'SQL DDL Statements',
    inputPlaceholder: 'CREATE TABLE users ( id SERIAL PRIMARY KEY );',
    outputLabel: 'Prisma Schema Output',
    outputLanguage: 'typescript',
    sampleInput: `CREATE TABLE users (\n  id SERIAL PRIMARY KEY,\n  name VARCHAR(100) NOT NULL\n);`,
    options: [
      { id: 'target', label: 'Target ORM', type: 'select', choices: ['prisma', 'drizzle', 'typeorm'], defaultValue: 'prisma' },
    ],
    features: ['Prisma model generation', 'Field type mapping'],
    howToSteps: [{ title: 'Paste SQL', description: 'Input SQL statements.' }],
    faqs: [{ question: 'Is this an alias?', answer: 'Yes, maps to sql-to-schema-orm with Prisma target.' }],
    seoKeywords: ['sql to prisma'],
  },

  'ai-syntax-debugger': {
    id: 'tool-ai-syntax-debugger',
    slug: 'ai-syntax-debugger',
    name: 'AI Syntax Debugger',
    tagline: 'Neural heuristic diagnostic engine that pins down runtime stacktraces and outputs clean inline diffs.',
    description: 'Detect syntax errors, unclosed brackets, conditional assignment bugs, missing async declarations, and strict JSON anomalies with heuristic repair recommendations.',
    category: 'dev',
    categoryName: 'AI Utilities',
    categorySlug: 'coding',
    icon: 'Terminal',
    inputLabel: 'Source Code to Inspect',
    inputPlaceholder: 'function calculateTotal(items) {\n  if (items = null) return 0;\n  return items.reduce((a, b) => a + b\n}',
    outputLabel: 'Diagnostic Report & Unified Diff',
    outputLanguage: 'typescript',
    sampleInput: `function processOrder(order) {\n  if (order = null) return false;\n  const total = await fetchPrices(order.items);\n  return { success: true, total };\n}`,
    features: ['Unified inline diff output', 'Conditional assignment detection', 'Bracket parity analyzer', 'Zero-cloud execution'],
    howToSteps: [
      { title: 'Paste Code Snippet', description: 'Enter any JavaScript, TypeScript, or JSON code into the editor.' },
      { title: 'Run Neural Inspection', description: 'Click execute to run heuristic syntax rules in your browser.' },
      { title: 'Review Diff & Fixes', description: 'Inspect highlighted lines and copy corrected code directly.' },
    ],
    faqs: [
      { question: 'Is any code sent to external servers?', answer: 'No. All heuristic lexical parsing runs 100% locally in your browser.' },
      { question: 'What syntax issues does it check?', answer: 'Bracket/parenthesis parity, assignment in conditionals, unclosed strings, trailing JSON commas, and unhandled async/await patterns.' },
    ],
    seoKeywords: ['ai syntax debugger', 'code debugger online', 'find syntax errors', 'javascript linter online'],
  },

  'prompt-optimizer': {
    id: 'tool-prompt-optimizer',
    slug: 'prompt-optimizer',
    name: 'Prompt Optimizer Pro',
    tagline: 'Compresses verbose prompts, eliminates token bloat, and structures few-shot instructions for LLMs.',
    description: 'Transform conversational or cluttered prompts into high-efficiency XML, Markdown, or RCTC structures. Reduces token consumption by up to 45% while sharpening reasoning fidelity.',
    category: 'text',
    categoryName: 'AI Utilities',
    categorySlug: 'writing',
    icon: 'Sparkles',
    inputLabel: 'Raw Prompt Input',
    inputPlaceholder: 'Please help me write a python script that will scrape prices from ecommerce sites...',
    outputLabel: 'Compressed & Structured LLM Prompt',
    outputLanguage: 'text',
    sampleInput: `Can you please kindly help me write a production-ready typescript microservice for handling user authentication with JWT tokens? I would like you to make sure that it has refresh tokens and proper error handling in order to be secure.`,
    options: [
      { id: 'framework', label: 'Architecture Framework', type: 'select', choices: ['rctc', 'xml', 'markdown', 'fewshot'], defaultValue: 'rctc' },
    ],
    features: ['BPE token compression metrics', 'XML-delimited & RCTC frameworks', 'Eliminates conversational filler', 'Sharpened instruction hierarchy'],
    howToSteps: [
      { title: 'Enter Raw Prompt', description: 'Paste your prompt draft into the input field.' },
      { title: 'Choose LLM Framework', description: 'Select XML, Markdown, Few-Shot, or RCTC schema.' },
      { title: 'Copy Optimized Output', description: 'Copy structured prompt with estimated token savings.' },
    ],
    faqs: [
      { question: 'Why does prompt structure matter?', answer: 'Structured prompts guide LLM attention to key constraints and prevent hallucination, while using fewer tokens.' },
    ],
    seoKeywords: ['prompt optimizer', 'compress llm prompt', 'token optimizer', 'chatgpt prompt builder'],
  },

  'regex-neural-generator': {
    id: 'tool-regex-neural-generator',
    slug: 'regex-neural-generator',
    name: 'RegEx Neural Generator',
    tagline: 'Turns plain English match criteria into efficient, catastrophic-backtracking-proof regular expressions.',
    description: 'Generate robust regular expressions from plain English intents. Includes token-by-token visual explanations, ReDoS verification, and sample test matrices.',
    category: 'dev',
    categoryName: 'Code Converters',
    categorySlug: 'coding',
    icon: 'Code2',
    inputLabel: 'Natural Language Criteria',
    inputPlaceholder: 'Match valid international phone numbers with optional country code...',
    outputLabel: 'Compiled Regular Expression & VM Analysis',
    outputLanguage: 'typescript',
    sampleInput: `Match strong passwords with at least 8 characters, one uppercase, one digit, and one special symbol`,
    options: [
      { id: 'flags', label: 'RegEx Flags', type: 'text', defaultValue: 'gmi' },
    ],
    features: ['Plain English to RegEx synthesis', 'ReDoS catastrophic backtracking safe', 'Token-by-token breakdown', 'JavaScript and Python snippets'],
    howToSteps: [
      { title: 'Describe Pattern', description: 'Type match criteria in plain English (e.g., UUIDs, dates, emails).' },
      { title: 'Review Token Breakdown', description: 'Inspect each component of the generated expression.' },
      { title: 'Copy Ready-to-Use Code', description: 'Grab JavaScript or Python regex code snippets.' },
    ],
    faqs: [
      { question: 'What is catastrophic backtracking?', answer: 'When nested quantifiers cause exponential execution time. Our engine produces strictly linear DFA-safe patterns.' },
    ],
    seoKeywords: ['regex generator online', 'english to regex', 'regular expression builder', 'safe regex generator'],
  },

  'unit-test-builder': {
    id: 'tool-unit-test-builder',
    slug: 'unit-test-builder',
    name: 'Unit Test Builder',
    tagline: 'Analyzes function signatures and edge case branches to synthesize ready-to-run Vitest & Jest suites.',
    description: 'Automatically synthesize comprehensive unit test matrices including happy paths, null/undefined boundaries, empty states, and exception rejections.',
    category: 'dev',
    categoryName: 'Code Converters',
    categorySlug: 'coding',
    icon: 'CheckSquare',
    inputLabel: 'Target Function Signature or Implementation',
    inputPlaceholder: 'export async function calculateTax(amount: number, state: string): Promise<number> { ... }',
    outputLabel: 'Synthesized Vitest / Jest Test Suite',
    outputLanguage: 'typescript',
    sampleInput: `export async function processPayment(userId: string, amount: number, currency: string): Promise<{ success: boolean; txId: string }> {\n  if (!userId || amount <= 0) throw new Error('Invalid payment parameters');\n  return { success: true, txId: 'tx_12345' };\n}`,
    options: [
      { id: 'runner', label: 'Test Runner', type: 'select', choices: ['vitest', 'jest'], defaultValue: 'vitest' },
    ],
    features: ['Vitest and Jest compatibility', 'Boundary & edge-case test matrices', 'Mocking setup included', 'Async exception contract assertions'],
    howToSteps: [
      { title: 'Paste Function Code', description: 'Input your JavaScript or TypeScript function implementation.' },
      { title: 'Select Runner', description: 'Choose Vitest or Jest as target execution framework.' },
      { title: 'Run and Verify', description: 'Save the generated spec file into your test directory.' },
    ],
    faqs: [
      { question: 'Does it support async functions?', answer: 'Yes, automatically wraps test cases with async/await and expects .resolves/.rejects.' },
    ],
    seoKeywords: ['unit test generator', 'vitest test builder', 'jest test generator', 'typescript unit test helper'],
  },

  'markdown-live-editor': {
    id: 'tool-markdown-live-editor',
    slug: 'markdown-live-editor',
    name: 'Markdown Live Editor',
    tagline: 'Real-time GFM canvas with instant KaTeX math equations, Mermaid diagrams, and one-click HTML copy.',
    description: 'High-fidelity GitHub Flavored Markdown transducer. Parses headings, code fences, task lists, and quotes into production-ready semantic HTML.',
    category: 'text',
    categoryName: 'Text & Web',
    categorySlug: 'writing',
    icon: 'FileText',
    inputLabel: 'GFM Markdown Document',
    inputPlaceholder: '# Welcome to TOOLty\n\n- [x] Complete tool execution engines\n- [ ] Deploy live to production',
    outputLabel: 'Sanitized Semantic HTML',
    outputLanguage: 'html',
    sampleInput: `# API Architecture Overview\n\nHigh-throughput **AST execution** engine with zero cloud latency.\n\n### Key Features\n- [x] 100% Deterministic parsers\n- [x] RFC 6902 JSON Patch compliance\n- [ ] Cloud telemetry: *Disabled*\n\n> "Simplicity is prerequisite for reliability."\n\n\`\`\`ts\nexport function executeTool(slug: string): void {}\n\`\`\``,
    features: ['Real-time GFM compilation', 'Word & character count analytics', 'Clean semantic HTML output', 'Sanitized security-safe conversion'],
    howToSteps: [
      { title: 'Write Markdown', description: 'Type or paste GitHub Flavored Markdown in the editor.' },
      { title: 'Inspect HTML Output', description: 'View the compiled semantic HTML document.' },
      { title: 'Copy Result', description: 'Use the Copy button to export to your blog or CMS.' },
    ],
    faqs: [
      { question: 'Does it support GitHub task lists?', answer: 'Yes, `- [x]` and `- [ ]` are converted into accessible checklist items.' },
    ],
    seoKeywords: ['markdown to html converter', 'markdown live editor', 'gfm markdown converter', 'markdown viewer online'],
  },

  'tailwind-converter': {
    id: 'tool-tailwind-converter',
    slug: 'tailwind-converter',
    name: 'Tailwind Class Converter',
    tagline: 'Parses standard CSS rules and outputs corresponding modern Tailwind utility classes with JIT syntax.',
    description: 'Transpile CSS rulesets, flexbox containers, colors, borders, and margins into modern Tailwind CSS v3 / v4 utility classes.',
    category: 'dev',
    categoryName: 'Code Converters',
    categorySlug: 'coding',
    icon: 'Palette',
    inputLabel: 'Standard CSS Ruleset',
    inputPlaceholder: '.card {\n  display: flex;\n  background-color: #ffffff;\n  border-radius: 0.75rem;\n  padding: 1.5rem;\n}',
    outputLabel: 'Tailwind Utility Classes',
    outputLanguage: 'html',
    sampleInput: `.container {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  background-color: #0f172a;\n  color: #ffffff;\n  border-radius: 12px;\n  padding: 24px;\n  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);\n}`,
    features: ['CSS to Tailwind transpilation', 'JIT arbitrary value support', 'Flexbox and grid property mapping', 'CSS shorthand unwrapping'],
    howToSteps: [
      { title: 'Paste CSS Rules', description: 'Provide standard CSS classes or rulesets.' },
      { title: 'Transpile to Utility Classes', description: 'Click execute to generate corresponding Tailwind utilities.' },
      { title: 'Copy Classes', description: 'Paste directly into your React/Next.js className attribute.' },
    ],
    faqs: [
      { question: 'Does it handle custom hex colors?', answer: 'Yes, maps to Tailwind arbitrary brackets (e.g., bg-[#0f172a]).' },
    ],
    seoKeywords: ['css to tailwind converter', 'tailwind class generator', 'convert css to tailwind', 'tailwind jit converter'],
  },

  'json-patch-applier': {
    id: 'tool-json-patch-applier',
    slug: 'json-patch-applier',
    name: 'JSON Patch Applier',
    tagline: 'Apply RFC 6902 JSON Patch operations (add, remove, replace, test) to a JSON document. Validate and debug JSON modifications easily.',
    description: 'Deterministic RFC 6902 JSON Patch executor. Validates operations, tracks step-by-step diff logs, and applies atomic JSON pointer modifications.',
    category: 'data',
    categoryName: 'Code Converters',
    categorySlug: 'coding',
    icon: 'FileCode',
    inputLabel: 'JSON Document & Patch Operations Array',
    inputPlaceholder: '{\n  "title": "My Task",\n  "tags": ["personal"]\n}\n---\n[\n  { "op": "add", "path": "/tags/-", "value": "work" },\n  { "op": "replace", "path": "/title", "value": "Finish Seeding" }\n]',
    outputLabel: 'Patched JSON Document & Audit Log',
    outputLanguage: 'json',
    sampleInput: `{\n  "title": "My Task",\n  "tags": ["personal"]\n}\n---\n[\n  { "op": "add", "path": "/tags/-", "value": "work" },\n  { "op": "replace", "path": "/title", "value": "Finish Seeding" }\n]`,
    features: ['Full RFC 6902 specification (add, remove, replace, move, copy, test)', 'RFC 6901 JSON pointer resolution', 'Step-by-step operation audit trail', 'Atomic validation with rollback safety'],
    howToSteps: [
      { title: 'Provide Source JSON', description: 'Enter the initial JSON document.' },
      { title: 'Define Patch Operations', description: 'Provide RFC 6902 operation objects with op, path, and value.' },
      { title: 'Execute and Review Audit', description: 'Click execute to view modified document and operation logs.' },
    ],
    faqs: [
      { question: 'What is RFC 6902?', answer: 'A standardized format for describing changes to a JSON document, commonly used in REST APIs and Kubernetes controllers.' },
      { question: 'What happens if a test operation fails?', answer: 'The pipeline reports the assertion failure and halts further modifications.' },
    ],
    seoKeywords: ['json patch applier', 'rfc 6902 online', 'apply json patch', 'json pointer validator'],
  },

  'minifier-pro': {
    id: 'tool-minifier-pro',
    slug: 'minifier-pro',
    name: 'Minifier Pro WASM',
    tagline: 'High-performance bytecode minifier for HTML, CSS, and JS. Zero payload leaks to any server.',
    description: 'Strip comments, collapse whitespace, optimize tokens, and reduce payload bandwidth across HTML, CSS, JavaScript, and JSON.',
    category: 'dev',
    categoryName: 'Code Converters',
    categorySlug: 'coding',
    icon: 'Zap',
    inputLabel: 'Source Code to Minify',
    inputPlaceholder: '/* Style definitions */\n.header {\n  color: #fff;\n  background: #000;\n}',
    outputLabel: 'Minified Output & Compression Metrics',
    outputLanguage: 'text',
    sampleInput: `/* Main Navigation Stylesheet */\n.nav-header {\n  display: flex;\n  justify-content: space-between;\n  padding: 16px 24px;\n  background-color: #060810;\n  color: #ffffff;\n}`,
    options: [
      { id: 'language', label: 'Language', type: 'select', choices: ['auto', 'javascript', 'css', 'html', 'json'], defaultValue: 'auto' },
    ],
    features: ['Multi-language support (JS, CSS, HTML, JSON)', 'Comment stripping and token compaction', 'Compression ratio calculation', 'Zero server roundtrips'],
    howToSteps: [
      { title: 'Paste Source Code', description: 'Input your raw JS, CSS, HTML, or JSON snippet.' },
      { title: 'Select Language Mode', description: 'Choose Auto or specific target language.' },
      { title: 'Download Minified File', description: 'Copy or download your compressed payload.' },
    ],
    faqs: [
      { question: 'Does minification change code logic?', answer: 'No, it only removes redundant whitespace, comments, and non-essential formatting.' },
    ],
    seoKeywords: ['code minifier online', 'css minifier', 'javascript minifier', 'html compressor'],
  },

  // ── HIGH-TRAFFIC UTILITY CONVERTERS ──
  'ascii-to-hex': {
    id: 'tool-util-1',
    slug: 'ascii-to-hex',
    name: 'ASCII to Hex Converter',
    tagline: 'Convert ASCII and UTF-8 text characters into clean hexadecimal representations.',
    description: 'Deterministic binary character encoder supporting custom delimiters (spaces, commas, 0x, \\x), uppercase/lowercase toggles, and instant two-way Hex to ASCII decoding.',
    category: 'dev',
    categoryName: 'Developer Tools',
    categorySlug: 'dev',
    icon: 'Binary',
    inputLabel: 'Text / ASCII Input',
    inputPlaceholder: 'Enter plain text or ASCII string...',
    outputLabel: 'Hexadecimal Output',
    outputLanguage: 'plaintext',
    sampleInput: 'Hello, World! 🚀',
    options: [
      {
        id: 'delimiter',
        label: 'Delimiter',
        type: 'select',
        choices: ['space', 'none', 'comma', 'prefix-0x', 'prefix-slash-x'],
        defaultValue: 'space',
      },
      {
        id: 'letterCase',
        label: 'Case',
        type: 'select',
        choices: ['lowercase', 'uppercase'],
        defaultValue: 'lowercase',
      },
      {
        id: 'direction',
        label: 'Direction',
        type: 'select',
        choices: ['ascii-to-hex', 'hex-to-ascii'],
        defaultValue: 'ascii-to-hex',
      },
    ],
    features: [
      'Multi-byte UTF-8 character encoding with emoji support',
      'Configurable delimiters (space, none, comma, 0x, \\x)',
      'Uppercase and lowercase hex options',
      'Instant two-way Hex to ASCII decoding',
      '100% browser-native client-side execution',
    ],
    howToSteps: [
      { title: 'Enter Text', description: 'Paste or type ASCII/UTF-8 characters in the input pane.' },
      { title: 'Select Options', description: 'Choose your preferred delimiter and letter casing.' },
      { title: 'Copy Output', description: 'Copy the formatted hexadecimal byte stream.' },
    ],
    faqs: [
      { question: 'How does ASCII to Hex conversion work?', answer: 'Each character is converted to its numerical byte value and represented in base-16.' },
      { question: 'Can I decode Hex back to text?', answer: 'Yes, change the direction option to "Hex to ASCII" to decode.' },
    ],
    seoKeywords: ['ascii to hex', 'ascii to hex converter', 'text to hex', 'hex converter', 'hex to ascii'],
    categoryTag: 'Encoding',
    engineSubBadge: 'UTF-8 Binary Engine',
    speedBadge: '0.1ms',
    primaryGroup: 'code-converters',
  },

  'base64-to-text': {
    id: 'tool-util-2',
    slug: 'base64-to-text',
    name: 'Base64 to Text Converter',
    tagline: 'Decode Base64 strings to plain text and encode text to Base64 in real time.',
    description: 'Robust RFC 4648 decoder with native UTF-8 Unicode decoding, URL-safe Base64 support, automatic padding correction, and clean error handling.',
    category: 'dev',
    categoryName: 'Developer Tools',
    categorySlug: 'dev',
    icon: 'FileCode',
    inputLabel: 'Base64 Input',
    inputPlaceholder: 'Paste Base64 encoded string...',
    outputLabel: 'Decoded Plain Text',
    outputLanguage: 'plaintext',
    sampleInput: 'SGVsbG8sIFdvcmxkISBXZWxjb21lIHRvIEFpVG9vbHMgU3R1ZGlvLg==',
    options: [
      {
        id: 'direction',
        label: 'Mode',
        type: 'select',
        choices: ['base64-to-text', 'text-to-base64'],
        defaultValue: 'base64-to-text',
      },
      {
        id: 'urlSafe',
        label: 'URL-Safe Format',
        type: 'boolean',
        defaultValue: false,
      },
      {
        id: 'wrapLines',
        label: 'Wrap Lines (76 chars)',
        type: 'boolean',
        defaultValue: false,
      },
    ],
    features: [
      'Full UTF-8 Unicode decoding (avoids atob Latin-1 errors)',
      'URL-Safe Base64 encoding and decoding (- and _)',
      'Automatic padding healing for truncated strings',
      'Two-way encoding and decoding',
      'Zero server transmission with browser-native speed',
    ],
    howToSteps: [
      { title: 'Paste Base64', description: 'Paste your Base64 encoded payload into the input pane.' },
      { title: 'Automatic Decode', description: 'The text decodes into plain UTF-8 text immediately.' },
      { title: 'Copy Text', description: 'Click copy to paste the result into your application.' },
    ],
    faqs: [
      { question: 'Why does this tool handle emojis when other decoders fail?', answer: 'We use TextDecoder with UTF-8 byte streams instead of standard Latin-1 atob.' },
      { question: 'Is my encoded data secure?', answer: 'Yes, all processing occurs 100% client-side in your local browser.' },
    ],
    seoKeywords: ['base64 to text', 'base64 decoder', 'decode base64', 'base64 to string', 'text to base64'],
    categoryTag: 'Encoding',
    engineSubBadge: 'RFC 4648 Engine',
    speedBadge: '0.1ms',
    primaryGroup: 'code-converters',
  },

  'hex-to-pantone': {
    id: 'tool-util-3',
    slug: 'hex-to-pantone',
    name: 'Hex Code to Pantone Converter',
    tagline: 'Match web Hex and RGB colors to the closest official Pantone (PMS) shade.',
    description: 'Precision color matcher utilizing weighted perceptual Euclidean distance (redmean formula) against the standard Pantone Matching System coated formula guide with live side-by-side swatches.',
    category: 'dev',
    categoryName: 'Design & Code Utilities',
    categorySlug: 'dev',
    icon: 'Layers',
    inputLabel: 'Hex Color Code',
    inputPlaceholder: '#00D2FF or FF8A00...',
    outputLabel: 'Pantone (PMS) Match Report',
    outputLanguage: 'markdown',
    sampleInput: '#00D2FF',
    options: [
      {
        id: 'maxMatches',
        label: 'Top Alternatives to Show',
        type: 'select',
        choices: ['3', '5', '8'],
        defaultValue: '5',
      },
    ],
    features: [
      'Perceptual Euclidean Delta-E color distance matching',
      'Side-by-side visual color swatch comparison',
      'CMYK and RGB print formula approximations',
      'Top 4 alternative closest Pantone shades',
      'Instant browser calculation',
    ],
    howToSteps: [
      { title: 'Enter Hex Color', description: 'Type or paste any 3 or 6-digit hex code.' },
      { title: 'Inspect Matched Swatch', description: 'View the closest official Pantone PMS code and similarity percentage.' },
      { title: 'Copy Color Codes', description: 'Copy the PMS code, hex, or CMYK formula for print production.' },
    ],
    faqs: [
      { question: 'What is Delta-E in color matching?', answer: 'Delta-E measures the perceptual difference between colors as observed by the human eye.' },
      { question: 'Are these matches based on Coated or Uncoated Pantone?', answer: 'Our standard reference palette matches against the Pantone Formula Guide Coated (C) standard.' },
    ],
    seoKeywords: ['hex code to pantone', 'hex to pantone', 'hex to pantone converter', 'convert hex to pantone', 'hex to pms'],
    categoryTag: 'Design & Color',
    engineSubBadge: 'Perceptual ΔE Engine',
    speedBadge: '0.2ms',
    primaryGroup: 'ai-utilities',
  },

  'decimal-to-ascii': {
    id: 'tool-util-4',
    slug: 'decimal-to-ascii',
    name: 'Decimal to ASCII Converter',
    tagline: 'Translate decimal character codes (base-10 integers) to readable ASCII and UTF-8 text.',
    description: 'Versatile decimal character code translator supporting spaces, commas, newlines, and HTML numeric entities with complete Unicode codepoint safety up to 0x10FFFF.',
    category: 'dev',
    categoryName: 'Developer Tools',
    categorySlug: 'dev',
    icon: 'Binary',
    inputLabel: 'Decimal Character Codes',
    inputPlaceholder: 'Enter decimal integers (e.g. 72 101 108 108 111)...',
    outputLabel: 'Converted ASCII / Text',
    outputLanguage: 'plaintext',
    sampleInput: '72 101 108 108 111 44 32 87 111 114 108 100 33',
    options: [
      {
        id: 'direction',
        label: 'Conversion Direction',
        type: 'select',
        choices: ['decimal-to-ascii', 'ascii-to-decimal'],
        defaultValue: 'decimal-to-ascii',
      },
      {
        id: 'delimiter',
        label: 'Output Delimiter (for text to decimal)',
        type: 'select',
        choices: ['space', 'comma', 'newline'],
        defaultValue: 'space',
      },
    ],
    features: [
      'Universal delimiter parsing (spaces, commas, newlines, HTML entities)',
      'Full Unicode code point support up to 0x10FFFF',
      'Two-way Decimal to ASCII and ASCII to Decimal conversion',
      'Inline error handling for out-of-range values',
      '100% private browser execution',
    ],
    howToSteps: [
      { title: 'Input Numbers', description: 'Paste decimal integers separated by spaces or commas.' },
      { title: 'Translate Instantly', description: 'The text string renders in real time via native Unicode parsing.' },
      { title: 'Copy Result', description: 'Copy your decoded ASCII/UTF-8 string.' },
    ],
    faqs: [
      { question: 'What range of decimal numbers is supported?', answer: 'We support all standard ASCII (0-127) and extended Unicode code points up to 1,114,111.' },
      { question: 'Can I separate numbers with commas or newlines?', answer: 'Yes, any whitespace, comma, or semicolon delimiter is automatically accepted.' },
    ],
    seoKeywords: ['decimal to ascii', 'decimal to ascii converter', 'convert decimal to ascii', 'ascii decimal code', 'char code to ascii'],
    categoryTag: 'Encoding',
    engineSubBadge: 'Base-10 Unicode Engine',
    speedBadge: '0.1ms',
    primaryGroup: 'code-converters',
  },
};

const SLUG_ALIASES: Record<string, string> = {
  'robots-txt-validator': 'robots-txt-generator',
  'xml-sitemap-builder': 'xml-sitemap-generator',
  'json-ld-schema-markup': 'schema-markup-generator',
  'schema-markup-builder': 'schema-markup-generator',
  'markdown-editor': 'markdown-live-editor',
  'tailwind-class-converter': 'tailwind-converter',
  'minifier-pro-wasm': 'minifier-pro',
  'regex-generator': 'regex-neural-generator',
  'html-to-python': 'html-to-python-ast',
  'html-to-python-ast-generator': 'html-to-python-ast',
  'json-to-yaml-stream': 'json-to-yaml',
  'yaml-to-json': 'json-to-yaml',
  'svg-to-jsx-component': 'svg-to-jsx',
  'svg-to-react': 'svg-to-jsx',
  'sql-to-schema': 'sql-to-schema-orm',
  'sql-to-prisma': 'sql-to-schema-orm',
  'sql-to-drizzle': 'sql-to-schema-orm',
  'sql-to-typeorm': 'sql-to-schema-orm',
  'js-to-typescript': 'js-to-ts',
  'javascript-to-typescript': 'js-to-ts',
  'css-to-html-scaffolder': 'css-to-html',
  'ascii-to-hex-converter': 'ascii-to-hex',
  'text-to-hex': 'ascii-to-hex',
  'base64-to-text-converter': 'base64-to-text',
  'text-to-base64': 'base64-to-text',
  'base64-decoder': 'base64-to-text',
  'hex-to-pantone-converter': 'hex-to-pantone',
  'hex-code-to-pantone': 'hex-to-pantone',
  'pantone-converter': 'hex-to-pantone',
  'decimal-to-ascii-converter': 'decimal-to-ascii',
  'ascii-to-decimal': 'decimal-to-ascii',
};

// ── Master Execution Dispatcher ──
export async function executeTool(
  slug: string,
  input: string,
  options?: Record<string, any>
): Promise<ToolExecutionResult> {
  const resolvedSlug = SLUG_ALIASES[slug] || slug;
  switch (resolvedSlug) {
    // SEO
    case 'robots-txt-generator':
      return runRobotsTxtGenerator(input, options);
    case 'xml-sitemap-generator':
      return runXmlSitemapGenerator(input, options);
    case 'schema-markup-generator':
      return runSchemaMarkupGenerator(input, options);
    case 'open-graph-generator':
    case 'openGraph-generator':
    case 'meta-tag-generator':
      return runOpenGraphGenerator(input, options);
    case 'canonical-hreflang-generator':
      return runCanonicalHreflangGenerator(input, options);
    case 'serp-simulator':
      return runSerpSimulator(input, options);
    case 'meta-tag-analyzer':
      return await runMetaTagAnalyzer(input, options);
    case 'heading-structure-analyzer':
      return runHeadingStructureAnalyzer(input);
    case 'keyword-density-checker':
      return runKeywordDensityChecker(input);
    case 'slug-generator':
      return runSlugGenerator(input, options);
    case 'image-alt-seo-helper':
      return runImageAltSeoHelper(input);
    case 'link-extractor':
      return runLinkExtractor(input, options);

    // DEVELOPER & CONVERTERS
    case 'json-to-typescript':
      return runJsonToTypescript(input, options);
    case 'json-to-csv':
      return runJsonToCsv(input, options);
    case 'xml-to-json':
      return runXmlToJson(input, options);
    case 'html-to-markdown':
      return runHtmlToMarkdown(input, options);
    case 'css-to-tailwind':
    case 'tailwind-converter':
      return runCssToTailwind(input);
    case 'jwt-decoder':
      return runJwtDecoder(input);
    case 'curl-to-code':
      return runCurlToCode(input, options);
    case 'cron-parser':
      return runCronParser(input);
    case 'regex-tester':
      return runRegexTester(input, options);
    case 'hash-encoder':
      return runHashEncoder(input);

    // UTILITIES
    case 'html-to-css-converter':
      return runHtmlToCssConverter(input, options);
    case 'json-formatter':
      return runJsonFormatter(input, options);
    case 'ai-summarizer':
      return runAiSummarizer(input, options);
    case 'readability-checker':
      return runReadabilityChecker(input);

    // CORE COMPILER CONVERTERS
    case 'css-to-html':
    case 'css-to-html-scaffolder':
      return runCssToHtml(input, options);
    case 'html-to-python-ast':
      return runHtmlToPythonAst(input, options);
    case 'json-to-yaml':
    case 'yaml-to-json':
      return runJsonToYaml(input, options);
    case 'js-to-ts':
    case 'js-to-typescript':
    case 'javascript-to-typescript':
      return runJsToTs(input, options);
    case 'svg-to-jsx':
    case 'svg-to-react':
      return runSvgToJsx(input, options);
    case 'sql-to-schema':
    case 'sql-to-schema-orm':
    case 'sql-to-prisma':
    case 'sql-to-drizzle':
    case 'sql-to-typeorm':
      return runSqlToSchemaOrm(input, options);

    // NEW OPERATIONAL ENGINES
    case 'ai-syntax-debugger':
      return runAiSyntaxDebugger(input, options);
    case 'prompt-optimizer':
      return runPromptOptimizer(input, options);
    case 'regex-neural-generator':
      return runRegexNeuralGenerator(input, options);
    case 'unit-test-builder':
      return runUnitTestBuilder(input, options);
    case 'markdown-live-editor':
      return runMarkdownLiveEditor(input, options);
    case 'json-patch-applier':
      return runJsonPatchApplier(input, options);
    case 'minifier-pro':
      return runMinifierPro(input, options);

    // HIGH-TRAFFIC UTILITY CONVERTERS
    case 'ascii-to-hex':
    case 'ascii-to-hex-converter':
    case 'text-to-hex':
      return runAsciiToHex(input, options);

    case 'base64-to-text':
    case 'base64-to-text-converter':
    case 'text-to-base64':
    case 'base64-decoder':
      return runBase64ToText(input, options);

    case 'hex-to-pantone':
    case 'hex-to-pantone-converter':
    case 'hex-code-to-pantone':
    case 'pantone-converter':
      return runHexToPantone(input, options);

    case 'decimal-to-ascii':
    case 'decimal-to-ascii-converter':
    case 'ascii-to-decimal':
      return runDecimalToAscii(input, options);

    default:
      // Fallback
      return {
        success: false,
        output: '',
        error: { message: `No active compiler registered for tool slug: "${slug}"` },
        telemetry: { executionTimeMs: 0, inputChars: input.length, outputChars: 0 },
      };
  }
}

export function getAllTools(): ToolDefinition[] {
  return Object.values(TOOLS_REGISTRY);
}

export function getToolBySlug(slug: string): ToolDefinition | undefined {
  const resolved = SLUG_ALIASES[slug] || slug;
  return TOOLS_REGISTRY[resolved];
}
