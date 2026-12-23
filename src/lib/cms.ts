import { cache } from 'react';
import http from 'node:http';
import https from 'node:https';
import { prisma } from './prisma';
import { connectToDatabase } from './db/mongodb';
import { Article } from '@/models/Article';
import { slugify } from './utils';
import { withSwrCache, getSwrCachePeek, invalidateSwrCache } from './swrCache';

interface NativeFetchOptions {
  method?: 'GET' | 'POST';
  headers?: Record<string, string>;
  body?: string;
  timeoutMs?: number;
}

/**
 * Native Node HTTP/HTTPS JSON requester that bypasses Next.js fetch patching
 * so ISR routes are never tainted as dynamic and >2MB payloads never hit Next Data Cache errors.
 */
async function fetchJsonNative<T = any>(
  rawUrl: string,
  options: NativeFetchOptions = {}
): Promise<T | null> {
  const timeoutMs = options.timeoutMs ?? 6000;
  return new Promise((resolve) => {
    let urlObj: URL;
    try {
      urlObj = new URL(rawUrl);
    } catch {
      resolve(null);
      return;
    }

    const client = urlObj.protocol === 'http:' ? http : https;
    const req = client.request(
      urlObj,
      {
        method: options.method || 'GET',
        headers: {
          Accept: 'application/json',
          ...(options.headers || {}),
          ...(options.body ? { 'Content-Length': Buffer.byteLength(options.body).toString() } : {}),
        },
        timeout: timeoutMs,
      },
      (res) => {
        if (!res.statusCode || res.statusCode < 200 || res.statusCode >= 300) {
          res.resume();
          resolve(null);
          return;
        }
        const chunks: Buffer[] = [];
        res.on('data', (chunk) => chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk)));
        res.on('end', () => {
          try {
            const text = Buffer.concat(chunks).toString('utf8');
            resolve(JSON.parse(text) as T);
          } catch {
            resolve(null);
          }
        });
      }
    );

    req.on('timeout', () => {
      req.destroy();
      resolve(null);
    });
    req.on('error', () => {
      resolve(null);
    });
    if (options.body) {
      req.write(options.body);
    }
    req.end();
  });
}

export type CmsContentType = 'BLOG';

export interface CmsArticle {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage?: string | null;
  categoryName: string;
  categoryId?: string | null;
  authorName: string;
  contentType: CmsContentType;
  readingTimeMins: number;
  viewCount: number;
  tags: string[];
  canonicalUrl?: string | null;
  schemaMarkup?: Record<string, any> | null;
  seoMeta: {
    title?: string;
    description?: string;
    canonical?: string;
    ogImage?: string;
    keywords?: string[];
  };
  publishedAt: string;
  createdAt: string;
  updatedAt: string;
}

export function getArticlePublicPath(slug: string, _contentType?: string | null): string {
  return `/blog/${slug}`;
}

function getDashboardApiBase(): string {
  return (
    process.env.DASHBOARD_API_URL ||
    process.env.NEXT_PUBLIC_DASHBOARD_URL ||
    'https://aiiseverythingdashboard.vercel.app'
  ).replace(/\/$/, '');
}

async function queryD1Direct<T = Record<string, any>>(
  sql: string,
  params: (string | number | boolean | null)[] = []
): Promise<T[] | null> {
  const accountId = process.env.CLOUDFLARE_ACCOUNT_ID;
  const databaseId = process.env.CLOUDFLARE_D1_DATABASE_ID;
  const token = process.env.CLOUDFLARE_D1_API_TOKEN;
  if (!accountId || !databaseId || !token) return null;

  try {
    const json = await fetchJsonNative<{ success?: boolean; result?: Array<{ results?: T[] }> }>(
      `https://api.cloudflare.com/client/v4/accounts/${accountId}/d1/database/${databaseId}/query`,
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ sql, params }),
        timeoutMs: 4000,
      }
    );
    if (!json?.success) return null;
    return json.result?.[0]?.results || [];
  } catch {
    return null;
  }
}

function parseTagsField(rawTags: unknown): string[] {
  if (Array.isArray(rawTags)) {
    return rawTags.map((t: any) => (typeof t === 'string' ? t.trim() : String(t?.name || '').trim())).filter(Boolean);
  }
  if (typeof rawTags === 'string' && rawTags.trim()) {
    try {
      const parsed = JSON.parse(rawTags);
      if (Array.isArray(parsed)) {
        return parsed.map((t: any) => String(t).trim()).filter(Boolean);
      }
    } catch {
      return rawTags.split(',').map((t) => t.trim()).filter(Boolean);
    }
  }
  return [];
}

function parseSchemaField(rawSchema: unknown): Record<string, any> | null {
  if (!rawSchema) return null;
  if (typeof rawSchema === 'object' && !Array.isArray(rawSchema)) {
    return rawSchema as Record<string, any>;
  }
  if (typeof rawSchema === 'string' && rawSchema.trim()) {
    try {
      const parsed = JSON.parse(rawSchema);
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        return parsed as Record<string, any>;
      }
    } catch {}
  }
  return null;
}

// Maps retired or mismatched internal blog slugs inside CMS article content to live destinations
const LEGACY_INTERNAL_LINK_REWRITES: Array<[RegExp, string]> = [
  [
    /https:\/\/toolty\.online\/blog\/automated-api-contract-testing-tools-for-microservices-architecture/gi,
    'https://toolty.online/blog/automated-grpc-contract-testing-tools-for-microservices-communication',
  ],
  [
    /https:\/\/toolty\.online\/blog\/ai-powered-api-workflow-automation-developer-saas/gi,
    'https://toolty.online/blog/ai-powered-workflow-automation-tools-for-developers',
  ],
  [
    /https:\/\/toolty\.online\/blog\/ai-powered-api-testing-workflows-modern-saas/gi,
    'https://toolty.online/blog/rest-api-testing-and-debugging-workflows-2026',
  ],
  [
    /https:\/\/toolty\.online\/blog\/ai-driven-developer-workflow-optimization/gi,
    'https://toolty.online/blog/ai-powered-saas-workflow-automation-best-practices',
  ],
];

function sanitizeArticleContentLinks(rawHtml: string): string {
  let out = rawHtml;
  for (const [pattern, replacement] of LEGACY_INTERNAL_LINK_REWRITES) {
    out = out.replace(pattern, replacement);
  }
  return out;
}

function mapRawArticle(raw: Record<string, any>): CmsArticle {
  const rawContent = String(raw.content || raw.contentHtml || raw.contentMd || '');
  const content = sanitizeArticleContentLinks(rawContent);
  const plainText = content.replace(/<[^>]*>/g, ' ').trim();
  const title = String(raw.title || 'Untitled Article');
  const excerpt =
    String(raw.excerpt || '').trim() ||
    (plainText.length > 155 ? `${plainText.slice(0, 155)}...` : plainText) ||
    title;

  const categoryName =
    (typeof raw.category === 'string' && raw.category) ||
    raw.categoryName ||
    raw.contentCategory?.name ||
    (Array.isArray(raw.categories) && raw.categories[0]) ||
    'General';

  const coverImage = raw.coverImage || raw.coverImageUrl || raw.ogImage || raw.featuredImage || null;
  const wordCount = plainText.split(/\s+/).filter(Boolean).length;
  const readingTimeMins =
    Number(raw.readingTimeMins || raw.readingTime) > 0
      ? Number(raw.readingTimeMins || raw.readingTime)
      : Math.max(1, Math.ceil(wordCount / 200));

  const createdAt = raw.createdAt ? new Date(raw.createdAt).toISOString() : new Date().toISOString();
  const publishedAt = raw.publishedAt ? new Date(raw.publishedAt).toISOString() : createdAt;
  const updatedAt = raw.updatedAt ? new Date(raw.updatedAt).toISOString() : publishedAt;

  const tags = parseTagsField(raw.tags);
  const schemaMarkup = parseSchemaField(raw.schemaMarkup || raw.structuredData);
  const seoRaw = (raw.seoMeta || raw.seo || {}) as Record<string, any>;

  return {
    id: String(raw.id || raw._id?.toString?.() || raw.slug || ''),
    title,
    slug: String(raw.slug || ''),
    excerpt,
    content,
    coverImage,
    categoryName: String(categoryName),
    categoryId: raw.categoryId ? String(raw.categoryId) : null,
    authorName: raw.author?.name || raw.authorName || 'TOOLty Editorial',
    contentType: 'BLOG',
    readingTimeMins,
    viewCount: Number(raw.viewCount) || 0,
    tags,
    canonicalUrl: raw.canonicalUrl || seoRaw.canonicalUrl || seoRaw.canonical || null,
    schemaMarkup,
    seoMeta: {
      title: seoRaw.metaTitle || seoRaw.title || raw.metaTitle,
      description: seoRaw.metaDescription || seoRaw.description || raw.metaDescription,
      canonical: seoRaw.canonicalUrl || seoRaw.canonical || raw.canonicalUrl,
      ogImage: seoRaw.ogImage || coverImage || undefined,
      keywords: Array.isArray(seoRaw.keywords) ? seoRaw.keywords : undefined,
    },
    publishedAt,
    createdAt,
    updatedAt,
  };
}

/**
 * Fetches a single published blog article by slug (or ID) from:
 * 1) Direct Cloudflare D1 (if credentials present in runtime env)
 * 2) Vercel Dashboard public D1 feed (/api/public/posts/[slug])
 * 3) Local MongoDB (Prisma Post + Mongoose Article)
 * 4) Legacy backend API fallback
 */
export function invalidateCmsCache(slug?: string): void {
  invalidateSwrCache('cms:all');
  if (slug) {
    invalidateSwrCache(`cms:slug:${decodeURIComponent(slug).trim().toLowerCase()}`);
  } else {
    invalidateSwrCache('cms:slug:');
  }
}

async function fetchCmsArticleBySlugUncached(cleanSlug: string): Promise<CmsArticle | null> {
  // 1. Direct Cloudflare D1 (if configured)
  const d1Rows = await queryD1Direct<Record<string, any>>(
    `SELECT a.*, c.name as categoryName
     FROM Article a
     LEFT JOIN Category c ON a.categoryId = c.id
     WHERE (LOWER(a.slug) = LOWER(?) OR a.id = ?) AND UPPER(a.status) = 'PUBLISHED'
     LIMIT 1;`,
    [cleanSlug, cleanSlug]
  );
  if (d1Rows && d1Rows.length > 0) {
    return mapRawArticle(d1Rows[0]);
  }

  // 2. Dashboard Public D1 Feed
  try {
    const json = await fetchJsonNative<{ success?: boolean; data?: Record<string, any> }>(
      `${getDashboardApiBase()}/api/public/posts/${encodeURIComponent(cleanSlug)}`,
      { timeoutMs: 4500 }
    );
    if (json?.success && json.data) {
      return mapRawArticle(json.data);
    }
  } catch (err) {
    console.warn('[CMS] Dashboard public post fetch failed:', (err as Error)?.message);
  }

  // 3. MongoDB Prisma Post fallback
  try {
    const prismaPost =
      (await prisma.post.findFirst({
        where: {
          status: 'PUBLISHED',
          OR: [{ slug: cleanSlug }, { slug: cleanSlug.toLowerCase() }],
        },
        include: { contentCategory: true, author: true },
      })) ||
      (await prisma.post
        .findUnique({
          where: { id: cleanSlug },
          include: { contentCategory: true, author: true },
        })
        .catch(() => null));

    if (prismaPost && prismaPost.status === 'PUBLISHED') {
      return mapRawArticle(prismaPost as unknown as Record<string, any>);
    }
  } catch {
    // Non-fatal fallback
  }

  // 4. MongoDB Mongoose Article fallback
  try {
    await connectToDatabase();
    const doc = (await Article.findOne({
      slug: cleanSlug.toLowerCase(),
      status: 'published',
    }).lean()) as Record<string, any> | null;
    if (doc) {
      return mapRawArticle(doc);
    }
  } catch {
    // Non-fatal fallback
  }

  // 5. Legacy backend API fallback
  if (process.env.NEXT_PUBLIC_API_URL) {
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL.replace(/\/$/, '');
      const json = await fetchJsonNative<{ success?: boolean; data?: Record<string, any> }>(
        `${apiUrl}/posts/${encodeURIComponent(cleanSlug)}`,
        { timeoutMs: 3000 }
      );
      if (json?.success && json.data && (!json.data.status || String(json.data.status).toUpperCase() === 'PUBLISHED')) {
        return mapRawArticle(json.data);
      }
    } catch {
      // Non-fatal
    }
  }

  return null;
}

/**
 * Fetches a single published blog article by slug (or ID), hitting the warm SWR RAM cache first.
 */
export const getCmsArticleBySlug = cache(async function getCmsArticleBySlug(
  slug: string
): Promise<CmsArticle | null> {
  const cleanSlug = decodeURIComponent(slug).trim();
  const normalized = cleanSlug.toLowerCase();

  // Fast RAM hit from master article list if already warmed and includes body content
  const cachedAll = getSwrCachePeek<CmsArticle[]>('cms:all');
  if (cachedAll) {
    const match = cachedAll.find(
      (item) => item.slug.toLowerCase() === normalized || item.id === cleanSlug
    );
    if (match && match.content.trim().length > 0) {
      return match;
    }
  }

  return withSwrCache(
    `cms:slug:${normalized}`,
    () => fetchCmsArticleBySlugUncached(cleanSlug),
    { freshMs: 120_000, staleMs: 30 * 60_000 }
  );
});

async function fetchAllCmsArticlesUncached(): Promise<CmsArticle[]> {
  const results = new Map<string, CmsArticle>();
  const addItem = (item: CmsArticle) => {
    const key = item.slug.toLowerCase();
    if (key && !results.has(key)) {
      results.set(key, item);
    }
  };

  // Run primary D1/Dashboard feed alongside MongoDB fallbacks in parallel instead of serially
  const primaryTask = (async () => {
    const d1Sql =
      "SELECT a.*, c.name as categoryName FROM Article a LEFT JOIN Category c ON a.categoryId = c.id WHERE UPPER(a.status) = 'PUBLISHED' ORDER BY COALESCE(a.publishedAt, a.createdAt) DESC;";
    const d1Rows = await queryD1Direct<Record<string, any>>(d1Sql, []);
    if (d1Rows) {
      return d1Rows.map((r) => mapRawArticle(r));
    }

    try {
      const json = await fetchJsonNative<{ success?: boolean; data?: Array<Record<string, any>> }>(
        `${getDashboardApiBase()}/api/public/posts?limit=all`,
        { timeoutMs: 8000 }
      );
      if (json?.success && Array.isArray(json.data)) {
        return json.data.map((r) => mapRawArticle(r));
      }
    } catch {
      // Non-fatal
    }
    return [] as CmsArticle[];
  })();

  const prismaTask = prisma.post
    .findMany({
      where: { status: 'PUBLISHED' },
      include: { contentCategory: true, author: true },
      orderBy: [{ publishedAt: 'desc' }, { createdAt: 'desc' }],
    })
    .then((rows) => rows.map((p) => mapRawArticle(p as unknown as Record<string, any>)))
    .catch(() => [] as CmsArticle[]);

  const mongooseTask = (async () => {
    await connectToDatabase();
    const docs = (await Article.find({ status: 'published' })
      .sort({ createdAt: -1 })
      .lean()) as Array<Record<string, any>>;
    return docs.map((d) => mapRawArticle(d));
  })().catch(() => [] as CmsArticle[]);

  const [primaryItems, prismaItems, mongooseItems] = await Promise.all([
    primaryTask,
    prismaTask,
    mongooseTask,
  ]);

  primaryItems.forEach(addItem);
  prismaItems.forEach(addItem);
  mongooseItems.forEach(addItem);

  return Array.from(results.values());
}

/**
 * Fetches published blog articles across D1/Dashboard and MongoDB via shared SWR RAM cache.
 */
export const getCmsArticles = cache(async function getCmsArticles(
  _contentType: CmsContentType | 'ALL' = 'ALL',
  limit: number | null = 60
): Promise<CmsArticle[]> {
  const effectiveLimit = typeof limit === 'number' && limit > 0 ? limit : null;
  const allItems = await withSwrCache('cms:all', fetchAllCmsArticlesUncached, {
    freshMs: 120_000,
    staleMs: 30 * 60_000,
  });
  return effectiveLimit !== null ? allItems.slice(0, effectiveLimit) : allItems;
});

/**
 * Extracts Markdown (`##`) and HTML (`<h2>`, `<h3>`) headings for Table of Contents.
 */
export function extractArticleHeadings(content: string): Array<{ id: string; text: string; level: number }> {
  const items: Array<{ id: string; text: string; level: number }> = [];
  const seen = new Set<string>();

  const mdRegex = /^(#{2,3})\s+(.+)$/gm;
  let match: RegExpExecArray | null;
  while ((match = mdRegex.exec(content)) !== null) {
    const level = match[1].length;
    const text = match[2].replace(/[*_`]/g, '').trim();
    const id = slugify(text);
    if (id && !seen.has(id)) {
      seen.add(id);
      items.push({ id, text, level });
    }
  }

  const htmlRegex = /<h([23])[^>]*>(.*?)<\/h\1>/gi;
  while ((match = htmlRegex.exec(content)) !== null) {
    const level = Number(match[1]);
    const text = match[2].replace(/<[^>]*>/g, '').trim();
    const id = slugify(text);
    if (id && !seen.has(id)) {
      seen.add(id);
      items.push({ id, text, level });
    }
  }

  return items;
}
