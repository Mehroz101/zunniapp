import type { CmsArticle } from '@/lib/cms';

export interface ArticleMatchInput {
  slug: string;
  title: string;
  keywords?: string[];
  category?: string;
}

const GENERIC_TOKENS = new Set([
  // English prepositions, conjunctions & stop words
  'to', 'in', 'on', 'of', 'at', 'by', 'as', 'or', 'is', 'it', 'an', 'be', 'do', 'no', 'up',
  'vs', 'for', 'and', 'with', 'from', 'into', 'the', 'that', 'this', 'your', 'are', 'not',
  'how', 'why', 'what', 'whats', 'all', 'new', 'one', 'two', '2025', '2026', 'using',
  // Domain-generic UI/publishing nouns & adjectives
  'tool', 'tools', 'utility', 'utilities', 'calculator', 'calculators', 'online', 'free',
  'generator', 'converter', 'convert', 'converting', 'checker', 'analyzer', 'builder',
  'editor', 'runner', 'engine', 'helper', 'viewer', 'formatter', 'validator', 'parser',
  'tester', 'guide', 'workflow', 'workflows', 'developer', 'developers', 'engineering',
  'modern', 'browser', 'code', 'data', 'text', 'file', 'files', 'web', 'app', 'apps',
  'best', 'practices', 'complete', 'pro', 'live', 'strict', 'production', 'semantic',
  'scaffolder', 'stream', 'instant', 'quick', 'simple', 'raw', 'legacy', 'enterprise',
  'automated', 'auto', 'real', 'time', 'latest', 'features', 'updates', 'implementation',
  'mastering', 'refactoring', 'migrating', 'clean', 'unique', 'fresh', 'custom', 'smart',
  'system', 'structure', 'analysis', 'audit', 'auditor', 'inspector', 'debugger',
  'explainer', 'estimator', 'simulator', 'constructor', 'sanitizer', 'minifier', 'matcher',
]);

// Narrow, strictly topical synonym pairs used as low-weight tie-breakers only when a core token hits
const TOPIC_SYNONYMS: Record<string, string[]> = {
  hreflang: ['canonical', 'multilingual', 'seo'],
  canonical: ['hreflang', 'duplicate', 'seo'],
  heading: ['headings', 'metadata', 'seo'],
  headings: ['heading', 'metadata', 'seo'],
  serp: ['meta', 'opengraph', 'seo'],
  opengraph: ['meta', 'serp', 'seo'],
  robots: ['sitemap', 'crawl', 'seo'],
  sitemap: ['robots', 'crawl', 'seo'],
  beautifulsoup: ['python', 'ast', 'dom'],
  tailwind: ['css', 'minify', 'minifier', 'minification'],
  minifier: ['minification', 'minify', 'css', 'tailwind'],
  minify: ['minification', 'minifier', 'css'],
  prisma: ['sql', 'drizzle', 'typeorm', 'orm', 'postgresql'],
  drizzle: ['sql', 'prisma', 'typeorm', 'orm'],
  typeorm: ['sql', 'prisma', 'drizzle', 'orm'],
  jwt: ['hash', 'token', 'auth'],
  sha256: ['hash', 'cryptographic'],
  cron: ['schedule', 'regex'],
  regex: ['regular', 'expressions', 'cron'],
  curl: ['rest', 'http', 'api'],
  roi: ['investment', 'compound', 'break-even', 'margin', 'finance'],
  cac: ['roas', 'roi', 'marketing'],
  roas: ['cac', 'roi', 'marketing'],
};

const SEO_SLUGS = new Set([
  'robots-txt-generator',
  'xml-sitemap-generator',
  'schema-markup-generator',
  'open-graph-generator',
  'canonical-hreflang-generator',
  'serp-simulator',
  'meta-tag-analyzer',
  'heading-structure-analyzer',
  'keyword-density-checker',
  'slug-generator',
  'image-alt-seo-helper',
  'link-extractor',
]);

function tokenize(raw: string): string[] {
  return String(raw || '')
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, ' ')
    .split(/\s+/)
    .flatMap((t) => (t.includes('-') ? [t, ...t.split('-')] : [t]))
    .map((t) => (t === 'minification' || t === 'minified' ? 'minifier' : t))
    .filter((t) => t.length >= 2 && !GENERIC_TOKENS.has(t));
}

export function findRelevantArticles(
  target: ArticleMatchInput,
  articles: CmsArticle[],
  limit = 4
): CmsArticle[] {
  if (!articles || articles.length === 0) return [];

  const slugTokens = new Set(tokenize(target.slug));
  const titleTokens = new Set(tokenize(target.title));
  const keywordTokens = new Set((target.keywords || []).flatMap((k) => tokenize(k)));

  const domainTokens = new Set<string>([...slugTokens, ...titleTokens, ...keywordTokens]);
  if (domainTokens.size === 0) return [];

  const isSeoTarget = SEO_SLUGS.has(target.slug) || domainTokens.has('seo');
  const isSeoSchemaTarget =
    domainTokens.has('json-ld') ||
    domainTokens.has('seo') ||
    domainTokens.has('markup') ||
    domainTokens.has('breadcrumbs');
  const isSqlTarget =
    domainTokens.has('sql') ||
    domainTokens.has('prisma') ||
    domainTokens.has('drizzle') ||
    domainTokens.has('typeorm');
  const isAiTarget = slugTokens.has('ai') || slugTokens.has('prompt');

  const expandedTokens = new Set<string>();
  for (const token of slugTokens) {
    const members = TOPIC_SYNONYMS[token];
    if (members) {
      members.forEach((m) => expandedTokens.add(m));
    }
  }

  const cleanSlugPhrase = target.slug.replace(/-/g, ' ');

  const scored = articles
    .map((article) => {
      const artTitleLower = (article.title || '').toLowerCase();
      const artSlugLower = (article.slug || '').toLowerCase();
      const artTitleTokens = new Set(tokenize(`${article.title} ${article.slug}`));
      const artBodyTokens = new Set(
        tokenize(`${(article.tags || []).join(' ')} ${article.excerpt || ''}`)
      );

      let score = 0;
      let directSlugHits = 0;
      let directTitleHits = 0;

      // Disambiguate SEO JSON-LD Schema Markup vs Database/SQL/GraphQL Schema Migrations
      const artIsDbSchema =
        artTitleTokens.has('database') ||
        artTitleTokens.has('migration') ||
        artTitleTokens.has('graphql') ||
        artTitleTokens.has('prisma') ||
        artTitleTokens.has('sql');
      const artIsSeo =
        artTitleTokens.has('seo') ||
        artTitleTokens.has('robots') ||
        artTitleTokens.has('sitemap') ||
        artTitleTokens.has('hreflang') ||
        artTitleTokens.has('serp') ||
        artTitleTokens.has('breadcrumbs') ||
        artTitleTokens.has('faqs') ||
        artTitleLower.includes('schema markup');

      if (isSeoSchemaTarget && artIsDbSchema) return { article, score: 0, directSlugHits: 0, directTitleHits: 0, synonymHits: 0 };
      if (isSqlTarget && artIsSeo) return { article, score: 0, directSlugHits: 0, directTitleHits: 0, synonymHits: 0 };
      if (!isSeoTarget && artIsSeo) return { article, score: 0, directSlugHits: 0, directTitleHits: 0, synonymHits: 0 };

      // Strong match if tool slug phrase appears inside article title/slug
      if (
        cleanSlugPhrase.length >= 6 &&
        (artTitleLower.includes(cleanSlugPhrase) || artSlugLower.includes(target.slug))
      ) {
        score += 14;
        directSlugHits += 2;
      }

      for (const tok of domainTokens) {
        if (tok === 'ai' && !isAiTarget) continue;

        if (artTitleTokens.has(tok)) {
          if (slugTokens.has(tok)) {
            score += 6;
            directSlugHits += 1;
          } else {
            score += 4;
            directTitleHits += 1;
          }
        } else if (artBodyTokens.has(tok) && slugTokens.has(tok)) {
          score += 2;
        }
      }

      // Apply synonym match bonus (lifts morphological siblings like minifier -> minification)
      let synonymHits = 0;
      for (const tok of expandedTokens) {
        if (!domainTokens.has(tok) && artTitleTokens.has(tok)) {
          score += 3;
          synonymHits += 1;
        }
      }

      return { article, score, directSlugHits, directTitleHits, synonymHits };
    })
    .filter(
      (item) =>
        item.score >= 8 ||
        (item.score >= 6 &&
          (item.directSlugHits >= 1 || item.directTitleHits >= 2 || item.synonymHits >= 2))
    )
    .sort((a, b) => b.score - a.score);

  return scored.slice(0, limit).map((s) => s.article);
}
