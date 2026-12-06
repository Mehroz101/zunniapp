import { lookup } from 'node:dns/promises';
import net from 'node:net';
import { ToolExecutionResult } from '../types';

// ── Shared SEO Helpers ──
function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/'/g, '&apos;')
    .replace(/"/g, '&quot;')
    .replace(/>/g, '&gt;')
    .replace(/</g, '&lt;');
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
    .replace(/>/g, '&gt;')
    .replace(/</g, '&lt;');
}

function decodeHtmlEntities(value: string): string {
  return value
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&#(\d+);/g, (_, num) => {
      const code = Number(num);
      return Number.isFinite(code) ? String.fromCodePoint(code) : _;
    })
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => {
      const code = parseInt(hex, 16);
      return Number.isFinite(code) ? String.fromCodePoint(code) : _;
    });
}

function normalizeHttpUrl(rawInput: string, fallbackBase?: string): URL | null {
  const raw = rawInput.trim();
  if (!raw || /\s/.test(raw)) return null;

  if (/^[a-z][a-z0-9+.-]*:/i.test(raw) && !/^https?:\/\//i.test(raw)) {
    return null;
  }

  let candidate = raw;
  if (candidate.startsWith('//')) {
    candidate = `https:${candidate}`;
  } else if (candidate.startsWith('/')) {
    if (!fallbackBase) return null;
    try {
      const resolved = new URL(candidate, fallbackBase);
      return resolved.protocol === 'http:' || resolved.protocol === 'https:' ? resolved : null;
    } catch {
      return null;
    }
  } else if (!/^https?:\/\//i.test(candidate)) {
    if (!/^[a-z0-9.-]+(:\d+)?(\/.*)?$/i.test(candidate)) {
      return null;
    }
    candidate = `https://${candidate}`;
  }

  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return null;
    if (!parsed.hostname || (!parsed.hostname.includes('.') && parsed.hostname !== 'localhost')) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function parseStructuredInput(input: string): { json: unknown | null; fields: Record<string, string> } {
  const trimmed = input.trim();
  const fields: Record<string, string> = {};
  if (!trimmed) return { json: null, fields };

  if (trimmed.startsWith('{') || trimmed.startsWith('[')) {
    try {
      const parsed = JSON.parse(trimmed);
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        for (const [k, v] of Object.entries(parsed as Record<string, unknown>)) {
          if (typeof v === 'string' || typeof v === 'number' || typeof v === 'boolean') {
            fields[k.trim().toLowerCase()] = String(v);
          }
        }
      }
      return { json: parsed, fields };
    } catch {
      // Fall through to key-value parser
    }
  }

  for (const line of input.split(/\r?\n/)) {
    const clean = line.trim();
    if (!clean || /^https?:\/\//i.test(clean)) continue;
    const idx = clean.indexOf(':');
    if (idx > 0) {
      const key = clean.slice(0, idx).trim().toLowerCase();
      if (/^[a-z0-9_.\-\s]{1,40}$/i.test(key)) {
        fields[key] = clean.slice(idx + 1).trim();
      }
    }
  }

  return { json: null, fields };
}

function pickField(
  fields: Record<string, string>,
  jsonObj: Record<string, any> | null,
  keys: string[],
  fallback = ''
): string {
  for (const k of keys) {
    if (jsonObj && jsonObj[k] !== undefined && jsonObj[k] !== null && typeof jsonObj[k] !== 'object') {
      const val = String(jsonObj[k]).trim();
      if (val) return val;
    }
    const lower = fields[k.toLowerCase()];
    if (lower !== undefined && lower.trim()) return lower.trim();
  }
  return fallback;
}

function safeJsonLdStringify(schemaObj: Record<string, any>): string {
  return JSON.stringify(schemaObj, null, 2).replace(/</g, '\\u003c');
}

// ── Stopwords list for keyword density analyzer ──
const STOP_WORDS = new Set([
  'a', 'about', 'above', 'after', 'again', 'against', 'all', 'am', 'an', 'and', 'any', 'are', 'aren\'t',
  'as', 'at', 'be', 'because', 'been', 'before', 'being', 'below', 'between', 'both', 'but', 'by', 'can',
  'can\'t', 'cannot', 'could', 'couldn\'t', 'did', 'didn\'t', 'do', 'does', 'doesn\'t', 'doing', 'don\'t',
  'down', 'during', 'each', 'few', 'for', 'from', 'further', 'had', 'hadn\'t', 'has', 'hasn\'t', 'have',
  'haven\'t', 'having', 'he', 'he\'d', 'he\'ll', 'he\'s', 'her', 'here', 'here\'s', 'hers', 'herself',
  'him', 'himself', 'his', 'how', 'how\'s', 'i', 'i\'d', 'i\'ll', 'i\'m', 'i\'ve', 'if', 'in', 'into',
  'is', 'isn\'t', 'it', 'it\'s', 'its', 'itself', 'let\'s', 'me', 'more', 'most', 'mustn\'t', 'my', 'myself',
  'no', 'nor', 'not', 'of', 'off', 'on', 'once', 'only', 'or', 'other', 'ought', 'our', 'ours', 'ourselves',
  'out', 'over', 'own', 'same', 'shan\'t', 'she', 'she\'d', 'she\'ll', 'she\'s', 'should', 'shouldn\'t',
  'so', 'some', 'such', 'than', 'that', 'that\'s', 'the', 'their', 'theirs', 'them', 'themselves', 'then',
  'there', 'there\'s', 'these', 'they', 'they\'d', 'they\'ll', 'they\'re', 'they\'ve', 'this', 'those',
  'through', 'to', 'too', 'under', 'until', 'up', 'very', 'was', 'wasn\'t', 'we', 'we\'d', 'we\'ll', 'we\'re',
  'we\'ve', 'were', 'weren\'t', 'what', 'what\'s', 'when', 'when\'s', 'where', 'where\'s', 'which', 'while',
  'who', 'who\'s', 'whom', 'why', 'why\'s', 'with', 'won\'t', 'would', 'wouldn\'t', 'you', 'you\'d',
  'you\'ll', 'you\'re', 'you\'ve', 'your', 'yours', 'yourself', 'yourselves'
]);

// ── 1. Robots.txt Generator & Directives Validator ──
export function runRobotsTxtGenerator(input: string, options?: Record<string, any>): ToolExecutionResult {
  const startTime = performance.now();
  const warnings: string[] = [];

  const rawDomain = String(options?.domain || 'https://example.com').trim();
  const parsedDomain = normalizeHttpUrl(rawDomain);
  const canonicalOrigin = parsedDomain ? parsedDomain.origin : 'https://example.com';
  if (rawDomain && !parsedDomain) {
    warnings.push(`Invalid domain "${rawDomain}" — defaulted to https://example.com.`);
  }

  const rawSitemap = String(options?.sitemap || '').trim();
  const parsedOptionSitemap = rawSitemap ? normalizeHttpUrl(rawSitemap, canonicalOrigin) : null;
  const primarySitemap = parsedOptionSitemap ? parsedOptionSitemap.toString() : `${canonicalOrigin}/sitemap.xml`;
  if (rawSitemap && !parsedOptionSitemap) {
    warnings.push(`Invalid Sitemap option "${rawSitemap}" — defaulted to ${canonicalOrigin}/sitemap.xml.`);
  }

  const allowAiCrawlers = options?.allowAiCrawlers !== false;
  const crawlDelayRaw = String(options?.crawlDelay ?? '0').trim();
  const parsedDelay = crawlDelayRaw === '' || crawlDelayRaw.toLowerCase() === 'none' ? 0 : Number(crawlDelayRaw);
  let crawlDelay = 0;
  if (Number.isFinite(parsedDelay) && parsedDelay > 0) {
    crawlDelay = Math.min(Math.round(parsedDelay), 120);
    if (parsedDelay > 120) warnings.push(`Crawl-delay ${parsedDelay}s clamped to 120s.`);
  } else if (crawlDelayRaw !== '' && crawlDelayRaw !== '0' && crawlDelayRaw.toLowerCase() !== 'none') {
    warnings.push(`Ignored invalid Crawl-delay value "${crawlDelayRaw}" (expected non-negative number).`);
  }

  type AgentGroup = { agent: string; allow: string[]; disallow: string[]; hasExplicitEmptyDisallow: boolean };
  const groups = new Map<string, AgentGroup>();
  const getGroup = (agent: string): AgentGroup => {
    if (!groups.has(agent)) {
      groups.set(agent, { agent, allow: [], disallow: [], hasExplicitEmptyDisallow: false });
    }
    return groups.get(agent)!;
  };

  let currentAgent = '*';
  const customSitemaps = new Set<string>([primarySitemap]);
  let sawAnyRule = false;

  for (const rawLine of input.split(/\r?\n/)) {
    const clean = rawLine.replace(/\s+#.*$/, '').trim();
    if (!clean || clean.startsWith('#')) continue;

    const lower = clean.toLowerCase();
    if (lower.startsWith('user-agent:')) {
      const agentName = clean.slice(11).trim() || '*';
      currentAgent = agentName;
      getGroup(agentName);
      sawAnyRule = true;
    } else if (lower.startsWith('disallow:')) {
      const pathVal = clean.slice(9).trim();
      const grp = getGroup(currentAgent);
      sawAnyRule = true;
      if (!pathVal) {
        grp.hasExplicitEmptyDisallow = true;
      } else {
        const normalizedPath = pathVal.startsWith('/') ? pathVal : `/${pathVal}`;
        if (normalizedPath !== pathVal) {
          warnings.push(`Normalized Disallow path "${pathVal}" -> "${normalizedPath}".`);
        }
        if (!grp.disallow.includes(normalizedPath)) grp.disallow.push(normalizedPath);
      }
    } else if (lower.startsWith('allow:')) {
      const pathVal = clean.slice(6).trim();
      const grp = getGroup(currentAgent);
      sawAnyRule = true;
      if (pathVal) {
        const normalizedPath = pathVal.startsWith('/') ? pathVal : `/${pathVal}`;
        if (!grp.allow.includes(normalizedPath)) grp.allow.push(normalizedPath);
      }
    } else if (lower.startsWith('sitemap:')) {
      const smVal = clean.slice(8).trim();
      const smUrl = normalizeHttpUrl(smVal, canonicalOrigin);
      if (smUrl) customSitemaps.add(smUrl.toString());
      else warnings.push(`Skipped invalid Sitemap URL "${smVal}".`);
    } else if (lower.startsWith('crawl-delay:')) {
      const d = Number(clean.slice(12).trim());
      if (Number.isFinite(d) && d > 0) crawlDelay = Math.min(Math.round(d), 120);
    } else if (!clean.includes(':') && !/\s/.test(clean)) {
      const grp = getGroup(currentAgent);
      const normalizedPath = clean.startsWith('/') ? clean : `/${clean}`;
      sawAnyRule = true;
      if (!grp.disallow.includes(normalizedPath)) grp.disallow.push(normalizedPath);
    } else {
      warnings.push(`Unrecognized line skipped: "${clean}"`);
    }
  }

  const wildcardGroup = getGroup('*');
  if (!sawAnyRule) {
    wildcardGroup.disallow.push('/admin/', '/api/private/', '/dashboard/settings/');
  }

  for (const grp of groups.values()) {
    for (const p of grp.allow) {
      if (grp.disallow.includes(p)) {
        warnings.push(`Conflicting directives under User-agent ${grp.agent}: "${p}" is in both Allow and Disallow.`);
      }
    }
  }

  let output = `# ====================================================================\n`;
  output += `# Robots.txt Generated by TOOLty Technical SEO Engine\n`;
  output += `# Origin: ${canonicalOrigin}\n`;
  output += `# Generated: ${new Date().toISOString().split('T')[0]}\n`;
  output += `# ====================================================================\n`;

  if (warnings.length > 0) {
    output += `# Validation Notices:\n`;
    warnings.forEach((w) => (output += `#   - ${w}\n`));
  }
  output += `\n`;

  output += `# Standard Search Engine Crawlers\n`;
  output += `User-agent: *\n`;
  if (wildcardGroup.allow.length > 0) {
    if (!wildcardGroup.allow.includes('/') && !wildcardGroup.disallow.includes('/')) {
      output += `Allow: /\n`;
    }
    wildcardGroup.allow.forEach((p) => (output += `Allow: ${p}\n`));
  } else if (!wildcardGroup.disallow.includes('/')) {
    output += `Allow: /\n`;
  }
  if (wildcardGroup.hasExplicitEmptyDisallow && wildcardGroup.disallow.length === 0) {
    output += `Disallow:\n`;
  } else {
    wildcardGroup.disallow.forEach((p) => (output += `Disallow: ${p}\n`));
  }
  if (crawlDelay > 0) output += `Crawl-delay: ${crawlDelay}\n`;
  output += `\n`;

  for (const [agentName, grp] of groups.entries()) {
    if (agentName === '*') continue;
    output += `User-agent: ${grp.agent}\n`;
    grp.allow.forEach((p) => (output += `Allow: ${p}\n`));
    if (grp.hasExplicitEmptyDisallow && grp.disallow.length === 0) {
      output += `Disallow:\n`;
    } else {
      grp.disallow.forEach((p) => (output += `Disallow: ${p}\n`));
    }
    output += `\n`;
  }

  output += `# Generative AI & LLM Crawlers\n`;
  const aiBots = ['GPTBot', 'OAI-SearchBot', 'ClaudeBot', 'PerplexityBot', 'CCBot', 'Google-Extended'];
  for (const bot of aiBots) {
    if (groups.has(bot)) continue;
    output += `User-agent: ${bot}\n`;
    if (allowAiCrawlers) {
      output += `Allow: /\n`;
      wildcardGroup.disallow.forEach((p) => (output += `Disallow: ${p}\n`));
    } else {
      output += `Disallow: /\n`;
    }
    output += `\n`;
  }

  output += `# Canonical XML Sitemaps\n`;
  customSitemaps.forEach((sm) => {
    output += `Sitemap: ${sm}\n`;
  });

  const executionTimeMs = Math.round((performance.now() - startTime) * 100) / 100;
  return {
    success: true,
    output,
    telemetry: {
      executionTimeMs,
      inputChars: input.length,
      outputChars: output.length,
    },
    meta: {
      domain: canonicalOrigin,
      sitemapUrl: primarySitemap,
      sitemaps: Array.from(customSitemaps),
      disallowedCount: wildcardGroup.disallow.length,
      allowedCount: wildcardGroup.allow.length,
      aiCrawlersAllowed: allowAiCrawlers,
      warnings,
    },
  };
}

// ── 2. XML Sitemap Generator & Tag Validator ──
export function runXmlSitemapGenerator(input: string, options?: Record<string, any>): ToolExecutionResult {
  const startTime = performance.now();
  const rawLines = input
    .split(/[\r\n,]+/)
    .map((u) => u.trim())
    .filter((u) => u && !u.startsWith('#'));

  if (rawLines.length === 0) {
    return {
      success: false,
      output: '',
      error: { message: 'Please provide at least one valid URL to generate an XML sitemap.' },
      telemetry: { executionTimeMs: 0, inputChars: 0, outputChars: 0 },
    };
  }

  const validChangefreqs = new Set(['always', 'hourly', 'daily', 'weekly', 'monthly', 'yearly', 'never']);
  const changefreq = validChangefreqs.has(String(options?.changefreq)) ? String(options?.changefreq) : 'weekly';
  const rawPriority = Number(options?.priority ?? '0.8');
  const priority =
    Number.isFinite(rawPriority) && rawPriority >= 0 && rawPriority <= 1
      ? rawPriority.toFixed(1)
      : '0.8';
  const defaultLastmod = new Date().toISOString().split('T')[0];

  const optionBase = options?.baseDomain ? normalizeHttpUrl(String(options.baseDomain)) : null;
  let inferredBase: string | undefined = optionBase?.origin;
  if (!inferredBase) {
    for (const line of rawLines) {
      const candidate = line.split(/\s*\|\s*/)[0].trim();
      if (!candidate.startsWith('/')) {
        const parsed = normalizeHttpUrl(candidate);
        if (parsed) {
          inferredBase = parsed.origin;
          break;
        }
      }
    }
  }

  interface SitemapEntry {
    loc: string;
    lastmod: string;
    changefreq: string;
    priority: string;
  }

  const seenUrls = new Set<string>();
  const validEntries: SitemapEntry[] = [];
  const invalidUrls: string[] = [];
  let duplicatesSkipped = 0;

  for (const raw of rawLines) {
    const parts = raw.split(/\s*\|\s*/).map((p) => p.trim());
    const rawUrl = parts[0];
    const parsed = normalizeHttpUrl(rawUrl, inferredBase);
    if (!parsed) {
      invalidUrls.push(rawUrl);
      continue;
    }

    const normalizedStr = parsed.toString();
    if (seenUrls.has(normalizedStr)) {
      duplicatesSkipped++;
      continue;
    }
    seenUrls.add(normalizedStr);

    const lineFreq = parts[1] && validChangefreqs.has(parts[1].toLowerCase()) ? parts[1].toLowerCase() : changefreq;
    const linePriorityNum = parts[2] ? Number(parts[2]) : NaN;
    const linePriority =
      Number.isFinite(linePriorityNum) && linePriorityNum >= 0 && linePriorityNum <= 1
        ? linePriorityNum.toFixed(1)
        : priority;
    const lineLastmod = parts[3] && /^\d{4}-\d{2}-\d{2}/.test(parts[3]) ? parts[3].slice(0, 10) : defaultLastmod;

    validEntries.push({
      loc: escapeXml(normalizedStr),
      lastmod: lineLastmod,
      changefreq: lineFreq,
      priority: linePriority,
    });
  }

  if (validEntries.length === 0) {
    return {
      success: false,
      output: '',
      error: {
        message: `No valid HTTP/HTTPS URLs found. Provide full URLs (e.g. https://toolty.online) or set Base Domain. Invalid entries: ${invalidUrls.slice(0, 5).join(', ')}`,
      },
      telemetry: { executionTimeMs: 0, inputChars: input.length, outputChars: 0 },
      meta: { totalParsed: rawLines.length, validUrlsCount: 0, invalidUrls },
    };
  }

  if (validEntries.length > 50000) {
    return {
      success: false,
      output: '',
      error: {
        message: `Sitemap exceeds the 50,000 URL protocol limit (${validEntries.length} URLs provided).`,
      },
      telemetry: { executionTimeMs: 0, inputChars: input.length, outputChars: 0 },
    };
  }

  let xml = `<?xml version="1.0" encoding="UTF-8"?>\n`;
  if (invalidUrls.length > 0) {
    xml += `<!-- Skipped ${invalidUrls.length} invalid entry/entries: ${escapeXml(invalidUrls.slice(0, 5).join(', '))} -->\n`;
  }
  xml += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n`;
  xml += `        xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"\n`;
  xml += `        xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9\n`;
  xml += `        http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd">\n`;

  for (const entry of validEntries) {
    xml += `  <url>\n`;
    xml += `    <loc>${entry.loc}</loc>\n`;
    xml += `    <lastmod>${entry.lastmod}</lastmod>\n`;
    xml += `    <changefreq>${entry.changefreq}</changefreq>\n`;
    xml += `    <priority>${entry.priority}</priority>\n`;
    xml += `  </url>\n`;
  }

  xml += `</urlset>`;

  const executionTimeMs = Math.round((performance.now() - startTime) * 100) / 100;
  return {
    success: true,
    output: xml,
    telemetry: {
      executionTimeMs,
      inputChars: input.length,
      outputChars: xml.length,
    },
    meta: {
      totalParsed: rawLines.length,
      validUrlsCount: validEntries.length,
      duplicatesSkipped,
      invalidUrls,
    },
  };
}

// ── 3. JSON-LD Schema Markup Builder & Validator ──
function extractFaqPairs(
  input: string,
  jsonData: unknown,
  fields: Record<string, string>
): Array<{ question: string; answer: string }> {
  const pairs: Array<{ question: string; answer: string }> = [];

  const pushPair = (q?: string, a?: string) => {
    const cleanQ = (q || '').trim();
    const cleanA = (a || '').trim();
    if (cleanQ && cleanA) pairs.push({ question: cleanQ, answer: cleanA });
  };

  if (Array.isArray(jsonData)) {
    for (const item of jsonData) {
      if (item && typeof item === 'object') {
        pushPair(item.question || item.name || item.q, item.answer || item.acceptedAnswer?.text || item.text || item.a);
      }
    }
    if (pairs.length > 0) return pairs;
  }

  if (jsonData && typeof jsonData === 'object') {
    const obj = jsonData as Record<string, any>;
    const list = Array.isArray(obj.mainEntity) ? obj.mainEntity : Array.isArray(obj.faqs) ? obj.faqs : null;
    if (list) {
      for (const item of list) {
        if (item && typeof item === 'object') {
          pushPair(item.question || item.name || item.q, item.answer || item.acceptedAnswer?.text || item.text || item.a);
        }
      }
      if (pairs.length > 0) return pairs;
    }
  }

  let pendingQ = '';
  for (const rawLine of input.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line) continue;

    if (line.includes('|')) {
      const [left, ...rest] = line.split('|');
      const right = rest.join('|');
      const q = left.trim().replace(/^(q\d*|question)\s*:\s*/i, '').trim();
      const a = right.trim().replace(/^(a\d*|answer)\s*:\s*/i, '').trim();
      if (q && a) {
        pushPair(q, a);
        pendingQ = '';
        continue;
      }
    }

    if (/^(q\d*|question)\s*:/i.test(line)) {
      pendingQ = line.replace(/^(q\d*|question)\s*:\s*/i, '').trim();
    } else if (/^(a\d*|answer)\s*:/i.test(line)) {
      const ans = line.replace(/^(a\d*|answer)\s*:\s*/i, '').trim();
      if (pendingQ && ans) {
        pushPair(pendingQ, ans);
        pendingQ = '';
      }
    }
  }

  if (pairs.length === 0 && fields.question && fields.answer) {
    pushPair(fields.question, fields.answer);
  }

  return pairs;
}

export function runSchemaMarkupGenerator(input: string, options?: Record<string, any>): ToolExecutionResult {
  const startTime = performance.now();
  const schemaType = options?.schemaType || 'Article';
  const { json, fields } = parseStructuredInput(input);
  const jsonObj = json && typeof json === 'object' && !Array.isArray(json) ? (json as Record<string, any>) : null;
  const today = new Date().toISOString().split('T')[0];

  const schemaObj: Record<string, any> = {
    '@context': 'https://schema.org',
  };

  switch (schemaType) {
    case 'Organization': {
      schemaObj['@type'] = 'Organization';
      schemaObj['name'] = pickField(fields, jsonObj, ['name', 'title', 'organization'], 'TOOLty');
      schemaObj['url'] = pickField(fields, jsonObj, ['url', 'website'], 'https://toolty.online');
      schemaObj['logo'] = pickField(fields, jsonObj, ['logo', 'image'], 'https://toolty.online/logo.png');
      schemaObj['description'] = pickField(
        fields,
        jsonObj,
        ['description', 'desc'],
        'Free browser-based developer converters, technical SEO tools, and calculators.'
      );
      const email = pickField(fields, jsonObj, ['email']);
      const telephone = pickField(fields, jsonObj, ['telephone', 'phone']);
      if (email) schemaObj['email'] = email;
      if (telephone) schemaObj['telephone'] = telephone;
      const rawSameAs = jsonObj?.sameAs ?? pickField(fields, jsonObj, ['sameAs', 'social']);
      if (Array.isArray(rawSameAs) && rawSameAs.length > 0) {
        schemaObj['sameAs'] = rawSameAs;
      } else if (typeof rawSameAs === 'string' && rawSameAs.trim()) {
        schemaObj['sameAs'] = rawSameAs
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean);
      }
      break;
    }

    case 'SoftwareApplication': {
      schemaObj['@type'] = 'SoftwareApplication';
      schemaObj['name'] = pickField(fields, jsonObj, ['name', 'title'], 'TOOLty Developer Toolkit');
      schemaObj['description'] = pickField(
        fields,
        jsonObj,
        ['description', 'desc'],
        'Fast, browser-based utilities for developers and technical SEO workflows.'
      );
      const appUrl = pickField(fields, jsonObj, ['url']);
      if (appUrl) schemaObj['url'] = appUrl;
      schemaObj['operatingSystem'] = pickField(fields, jsonObj, ['operatingSystem', 'os'], 'Web Browser');
      schemaObj['applicationCategory'] = pickField(
        fields,
        jsonObj,
        ['applicationCategory', 'category'],
        'DeveloperApplication'
      );
      schemaObj['offers'] = {
        '@type': 'Offer',
        price: pickField(fields, jsonObj, ['price'], '0'),
        priceCurrency: pickField(fields, jsonObj, ['priceCurrency', 'currency'], 'USD'),
      };
      const ratingValue = pickField(fields, jsonObj, ['ratingValue', 'rating']);
      const ratingCount = pickField(fields, jsonObj, ['ratingCount', 'reviews']);
      if (ratingValue || ratingCount) {
        schemaObj['aggregateRating'] = {
          '@type': 'AggregateRating',
          ratingValue: ratingValue || '4.9',
          ratingCount: ratingCount || '100',
        };
      }
      break;
    }

    case 'FAQPage': {
      schemaObj['@type'] = 'FAQPage';
      const faqPairs = extractFaqPairs(input, json, fields);
      const finalPairs =
        faqPairs.length > 0
          ? faqPairs
          : [
              {
                question: 'Is this SEO tool free to use?',
                answer: 'Yes, all utilities on TOOLty run online without mandatory account registration.',
              },
              {
                question: 'How does JSON-LD structured data help search engines?',
                answer:
                  'JSON-LD helps search engines understand page entities and qualify eligible pages for Google Rich Results.',
              },
            ];
      schemaObj['mainEntity'] = finalPairs.map((pair) => ({
        '@type': 'Question',
        name: pair.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: pair.answer,
        },
      }));
      break;
    }

    case 'LocalBusiness': {
      schemaObj['@type'] = 'LocalBusiness';
      schemaObj['name'] = pickField(fields, jsonObj, ['name', 'title'], 'Example Studio');
      const bizUrl = pickField(fields, jsonObj, ['url', 'website']);
      if (bizUrl) schemaObj['url'] = bizUrl;
      schemaObj['image'] = pickField(fields, jsonObj, ['image', 'logo'], 'https://toolty.online/og-default.png');
      schemaObj['telephone'] = pickField(fields, jsonObj, ['telephone', 'phone'], '+1-555-0199');
      schemaObj['address'] = {
        '@type': 'PostalAddress',
        streetAddress: pickField(fields, jsonObj, ['streetAddress', 'street', 'address'], '100 Main Street'),
        addressLocality: pickField(fields, jsonObj, ['addressLocality', 'city'], 'New York'),
        addressRegion: pickField(fields, jsonObj, ['addressRegion', 'state', 'region'], 'NY'),
        postalCode: pickField(fields, jsonObj, ['postalCode', 'zip'], '10001'),
        addressCountry: pickField(fields, jsonObj, ['addressCountry', 'country'], 'US'),
      };
      schemaObj['priceRange'] = pickField(fields, jsonObj, ['priceRange'], '$$');
      const hours = pickField(fields, jsonObj, ['openingHours', 'hours']);
      if (hours) schemaObj['openingHours'] = hours;
      break;
    }

    case 'Product': {
      schemaObj['@type'] = 'Product';
      schemaObj['name'] = pickField(fields, jsonObj, ['name', 'title'], 'Product Title');
      schemaObj['image'] = pickField(fields, jsonObj, ['image', 'img'], 'https://toolty.online/og-default.png');
      schemaObj['description'] = pickField(
        fields,
        jsonObj,
        ['description', 'desc'],
        'Detailed product overview and key specifications.'
      );
      const sku = pickField(fields, jsonObj, ['sku']);
      if (sku) schemaObj['sku'] = sku;
      schemaObj['brand'] = {
        '@type': 'Brand',
        name: pickField(fields, jsonObj, ['brand'], 'TOOLty'),
      };
      const rawAvailability = pickField(fields, jsonObj, ['availability'], 'https://schema.org/InStock');
      const availability = rawAvailability.startsWith('http')
        ? rawAvailability
        : `https://schema.org/${rawAvailability}`;
      schemaObj['offers'] = {
        '@type': 'Offer',
        url: pickField(fields, jsonObj, ['url'], 'https://toolty.online/tools'),
        priceCurrency: pickField(fields, jsonObj, ['priceCurrency', 'currency'], 'USD'),
        price: pickField(fields, jsonObj, ['price'], '0'),
        availability,
      };
      const pRating = pickField(fields, jsonObj, ['ratingValue', 'rating']);
      const pCount = pickField(fields, jsonObj, ['ratingCount', 'reviews']);
      if (pRating || pCount) {
        schemaObj['aggregateRating'] = {
          '@type': 'AggregateRating',
          ratingValue: pRating || '4.8',
          ratingCount: pCount || '50',
        };
      }
      break;
    }

    case 'Article':
    default: {
      const articleType = pickField(fields, jsonObj, ['@type', 'type'], 'Article');
      schemaObj['@type'] = ['Article', 'BlogPosting', 'NewsArticle', 'TechArticle'].includes(articleType)
        ? articleType
        : 'Article';
      schemaObj['headline'] = pickField(fields, jsonObj, ['headline', 'title', 'name'], 'Article Headline');
      schemaObj['description'] = pickField(
        fields,
        jsonObj,
        ['description', 'desc'],
        'Concise summary of the article for search engines and readers.'
      );
      schemaObj['image'] = pickField(fields, jsonObj, ['image'], 'https://toolty.online/og-default.png');
      const articleUrl = pickField(fields, jsonObj, ['url', 'mainEntityOfPage']);
      if (articleUrl) {
        schemaObj['mainEntityOfPage'] = {
          '@type': 'WebPage',
          '@id': articleUrl,
        };
      }
      schemaObj['author'] = {
        '@type': 'Person',
        name: pickField(fields, jsonObj, ['author'], 'TOOLty Editorial Team'),
      };
      schemaObj['publisher'] = {
        '@type': 'Organization',
        name: pickField(fields, jsonObj, ['publisher', 'publisherName'], 'TOOLty'),
        logo: {
          '@type': 'ImageObject',
          url: pickField(fields, jsonObj, ['publisherLogo', 'logo'], 'https://toolty.online/logo.png'),
        },
      };
      schemaObj['datePublished'] = pickField(fields, jsonObj, ['datePublished', 'published'], today);
      schemaObj['dateModified'] = pickField(fields, jsonObj, ['dateModified', 'modified'], today);
      break;
    }
  }

  const jsonLd = safeJsonLdStringify(schemaObj);
  const output = `<script type="application/ld+json">\n${jsonLd}\n</script>`;
  const executionTimeMs = Math.round((performance.now() - startTime) * 100) / 100;

  return {
    success: true,
    output,
    telemetry: { executionTimeMs, inputChars: input.length, outputChars: output.length },
    meta: { schemaType, schemaObj },
  };
}

// ── 4. Open Graph & Twitter Card Social Previewer ──
export function runOpenGraphGenerator(input: string, options?: Record<string, any>): ToolExecutionResult {
  const startTime = performance.now();
  const { json, fields } = parseStructuredInput(input);
  const jsonObj = json && typeof json === 'object' && !Array.isArray(json) ? (json as Record<string, any>) : null;

  const title = pickField(
    fields,
    jsonObj,
    ['title', 'og:title'],
    options?.title || 'TOOLty — Online Developer Tools & Calculators'
  );
  const description = pickField(
    fields,
    jsonObj,
    ['description', 'desc', 'og:description'],
    options?.description || 'Free browser-based code converters, technical SEO tools, financial calculators, and guides.'
  );
  const url = pickField(fields, jsonObj, ['url', 'og:url'], options?.url || 'https://toolty.online');
  const imageUrl = pickField(
    fields,
    jsonObj,
    ['image', 'ogimage', 'og:image'],
    options?.image || 'https://toolty.online/og-default.png'
  );
  const siteName = pickField(fields, jsonObj, ['sitename', 'site_name', 'og:site_name'], options?.siteName || 'TOOLty');
  const rawTwitter = pickField(fields, jsonObj, ['twitter', 'twitterhandle'], options?.twitter || '@tooltyonline');
  const twitterHandle = rawTwitter ? (rawTwitter.startsWith('@') ? rawTwitter : `@${rawTwitter}`) : '@tooltyonline';
  const ogType = pickField(fields, jsonObj, ['type', 'ogtype'], options?.ogType || 'website');
  const twitterCard = pickField(
    fields,
    jsonObj,
    ['twittercard', 'card'],
    options?.twitterCard || 'summary_large_image'
  );

  const eTitle = escapeHtml(title);
  const eDesc = escapeHtml(description);
  const eUrl = escapeHtml(url);
  const eImage = escapeHtml(imageUrl);
  const eSite = escapeHtml(siteName);
  const eTwitter = escapeHtml(twitterHandle);
  const eOgType = escapeHtml(ogType);
  const eCard = escapeHtml(twitterCard);

  let tags = `<!-- Primary Meta Tags -->\n`;
  tags += `<title>${eTitle}</title>\n`;
  tags += `<meta name="title" content="${eTitle}" />\n`;
  tags += `<meta name="description" content="${eDesc}" />\n\n`;

  tags += `<!-- Open Graph / Facebook / LinkedIn -->\n`;
  tags += `<meta property="og:type" content="${eOgType}" />\n`;
  tags += `<meta property="og:url" content="${eUrl}" />\n`;
  tags += `<meta property="og:site_name" content="${eSite}" />\n`;
  tags += `<meta property="og:title" content="${eTitle}" />\n`;
  tags += `<meta property="og:description" content="${eDesc}" />\n`;
  tags += `<meta property="og:image" content="${eImage}" />\n`;
  tags += `<meta property="og:image:width" content="1200" />\n`;
  tags += `<meta property="og:image:height" content="630" />\n\n`;

  tags += `<!-- X (Twitter) Card -->\n`;
  tags += `<meta name="twitter:card" content="${eCard}" />\n`;
  tags += `<meta name="twitter:url" content="${eUrl}" />\n`;
  tags += `<meta name="twitter:site" content="${eTwitter}" />\n`;
  tags += `<meta name="twitter:creator" content="${eTwitter}" />\n`;
  tags += `<meta name="twitter:title" content="${eTitle}" />\n`;
  tags += `<meta name="twitter:description" content="${eDesc}" />\n`;
  tags += `<meta name="twitter:image" content="${eImage}" />\n`;

  const executionTimeMs = Math.round((performance.now() - startTime) * 100) / 100;
  return {
    success: true,
    output: tags,
    telemetry: { executionTimeMs, inputChars: input.length, outputChars: tags.length },
    meta: {
      title,
      description,
      url,
      imageUrl,
      siteName,
      ogType,
      twitterCard,
      twitterHandle,
      titleLength: title.length,
      descriptionLength: description.length,
    },
  };
}

// ── 5. Canonical & International Hreflang Constructor ──
export function runCanonicalHreflangGenerator(input: string, options?: Record<string, any>): ToolExecutionResult {
  const startTime = performance.now();
  const baseUrl = (options?.baseUrl || 'https://example.com').trim().replace(/\/+$/, '');

  const localeMap: Record<string, string> = {
    'en': `${baseUrl}/`,
    'es': `${baseUrl}/es/`,
    'fr': `${baseUrl}/fr/`,
    'de': `${baseUrl}/de/`,
    'ja': `${baseUrl}/ja/`,
    'x-default': `${baseUrl}/`,
  };

  if (input.trim()) {
    input.split('\n').forEach((l) => {
      const trimmed = l.trim();
      if (!trimmed) return;
      const match = trimmed.match(/^([a-zA-Z-]+)\s*(?:[:=]|\s)\s*(.+)$/);
      if (match) {
        const lang = match[1].toLowerCase().trim();
        const rawUrl = match[2].trim();
        if (lang && rawUrl) {
          localeMap[lang] = rawUrl;
        }
      }
    });
  }

  let tags = `<!-- Canonical Link -->\n`;
  tags += `<link rel="canonical" href="${localeMap['en'] || localeMap['x-default'] || baseUrl}" />\n\n`;
  tags += `<!-- Multi-Regional / Multi-Lingual Hreflang Clusters -->\n`;

  for (const [lang, url] of Object.entries(localeMap)) {
    tags += `<link rel="alternate" hreflang="${lang}" href="${url}" />\n`;
  }

  const executionTimeMs = Math.round((performance.now() - startTime) * 100) / 100;
  return {
    success: true,
    output: tags,
    telemetry: { executionTimeMs, inputChars: input.length, outputChars: tags.length },
    meta: { localeMap, totalLocales: Object.keys(localeMap).length },
  };
}

// ── 6. SERP Snippet & Pixel Width Calculator ──
function measurePixelWidth(text: string, charScale: number): number {
  let px = 0;
  for (const ch of text) {
    if (/[ilI1.,;:'!|]/.test(ch)) px += 4 * charScale;
    else if (/[wWmMOQG@]/.test(ch)) px += 11 * charScale;
    else if (/[A-Z]/.test(ch)) px += 9 * charScale;
    else if (/[fjt ]/.test(ch)) px += 5 * charScale;
    else px += 7 * charScale;
  }
  return Math.round(px);
}

function truncateByPixels(text: string, maxPx: number, charScale: number): string {
  if (measurePixelWidth(text, charScale) <= maxPx) return text;
  const words = text.split(/\s+/);
  let acc = '';
  for (const w of words) {
    const candidate = acc ? `${acc} ${w}` : w;
    if (measurePixelWidth(`${candidate} ...`, charScale) > maxPx) {
      break;
    }
    acc = candidate;
  }
  if (!acc) {
    let slice = '';
    for (const ch of text) {
      if (measurePixelWidth(`${slice}${ch}...`, charScale) > maxPx) break;
      slice += ch;
    }
    return `${slice}...`;
  }
  return `${acc} ...`;
}

export function runSerpSimulator(input: string, options?: Record<string, any>): ToolExecutionResult {
  const startTime = performance.now();
  const { json, fields } = parseStructuredInput(input);
  const jsonObj = json && typeof json === 'object' && !Array.isArray(json) ? (json as Record<string, any>) : null;

  const device = String(options?.device || 'desktop').toLowerCase() === 'mobile' ? 'mobile' : 'desktop';
  const title = pickField(fields, jsonObj, ['title'], options?.title || 'TOOLty — Free Online Developer Tools & Calculators');
  const url = pickField(fields, jsonObj, ['url'], options?.url || 'https://toolty.online/tools/serp-simulator');
  const description = pickField(
    fields,
    jsonObj,
    ['description', 'desc'],
    options?.description || 'Explore free browser-based code converters, SEO diagnostics, and web calculators with instant execution.'
  );

  const titlePx = measurePixelWidth(title, 1.25);
  const descPx = measurePixelWidth(description, 0.95);

  const titleCeiling = device === 'mobile' ? 560 : 600;
  const descCeiling = device === 'mobile' ? 680 : 960;

  const titleTruncated = titlePx > titleCeiling;
  const descTruncated = descPx > descCeiling;

  const previewTitle = truncateByPixels(title, titleCeiling, 1.25);
  const previewDescription = truncateByPixels(description, descCeiling, 0.95);

  let report = `====================================================\n`;
  report += `GOOGLE SERP SNIPPET AUDIT & PIXEL METRICS (${device.toUpperCase()})\n`;
  report += `====================================================\n\n`;

  report += `Title: "${title}"\n`;
  report += `• Length: ${title.length} characters\n`;
  report += `• Pixel Width: ${titlePx}px / ${titleCeiling}px max\n`;
  report += `• Status: ${titleTruncated ? `TRUNCATED BY GOOGLE (Exceeds ${titleCeiling}px ceiling)` : 'OPTIMAL FIT (Visible on SERP)'}\n\n`;

  report += `URL: ${url}\n\n`;

  report += `Meta Description:\n"${description}"\n`;
  report += `• Length: ${description.length} characters\n`;
  report += `• Pixel Width: ${descPx}px / ${descCeiling}px max\n`;
  report += `• Status: ${descTruncated ? `TRUNCATED BY GOOGLE (Exceeds ${descCeiling}px ceiling)` : 'OPTIMAL LENGTH (Full snippet display)'}\n\n`;

  report += `Generated HTML Meta Tags:\n`;
  report += `<title>${escapeHtml(title)}</title>\n`;
  report += `<meta name="description" content="${escapeHtml(description)}" />\n`;
  report += `<link rel="canonical" href="${escapeHtml(url)}" />\n`;

  const executionTimeMs = Math.round((performance.now() - startTime) * 100) / 100;
  return {
    success: true,
    output: report,
    telemetry: { executionTimeMs, inputChars: input.length, outputChars: report.length },
    meta: {
      device,
      title,
      url,
      description,
      previewTitle,
      previewDescription,
      titlePx,
      titleCeiling,
      descPx,
      descCeiling,
      titleTruncated,
      descTruncated,
    },
  };
}

// ── 7. Technical Meta Tag Inspector & Live URL Auditor ──
function isBlockedIpAddress(ip: string): boolean {
  let normalized = ip.trim().toLowerCase();
  if (normalized.startsWith('::ffff:')) {
    normalized = normalized.slice(7);
  }

  if (net.isIPv4(normalized)) {
    const parts = normalized.split('.').map(Number);
    const [a, b] = parts;
    if (a === 0 || a === 10 || a === 127) return true;
    if (a === 100 && b >= 64 && b <= 127) return true; // CGNAT 100.64.0.0/10
    if (a === 169 && b === 254) return true; // Link-local / cloud metadata
    if (a === 172 && b >= 16 && b <= 31) return true; // Private 172.16.0.0/12
    if (a === 192 && b === 168) return true; // Private 192.168.0.0/16
    if (a === 198 && (b === 18 || b === 19)) return true;
    if (a >= 224) return true; // Multicast & reserved
    return false;
  }

  if (net.isIPv6(normalized)) {
    const clean = normalized.split('%')[0];
    if (clean === '::' || clean === '::1' || clean === '0:0:0:0:0:0:0:1') return true;
    if (clean.startsWith('fc') || clean.startsWith('fd')) return true; // Unique local fc00::/7
    if (/^fe[89ab]/i.test(clean)) return true; // Link-local fe80::/10
    if (clean.startsWith('ff')) return true; // Multicast
    return false;
  }

  return true;
}

async function assertPublicTargetUrl(urlObj: URL): Promise<void> {
  if (urlObj.protocol !== 'http:' && urlObj.protocol !== 'https:') {
    throw new Error('Only http:// and https:// URLs are supported.');
  }
  if (urlObj.username || urlObj.password) {
    throw new Error('URLs with embedded credentials are not allowed.');
  }
  const host = urlObj.hostname.toLowerCase();
  if (host === 'localhost' || host.endsWith('.localhost') || host.endsWith('.local') || host.endsWith('.internal')) {
    throw new Error('Local or internal hostnames cannot be fetched.');
  }

  if (net.isIP(host)) {
    if (isBlockedIpAddress(host)) {
      throw new Error('Private or loopback IP addresses are blocked.');
    }
    return;
  }

  const records = await lookup(host, { all: true });
  if (!records.length) {
    throw new Error(`Could not resolve DNS for ${host}.`);
  }
  for (const rec of records) {
    if (isBlockedIpAddress(rec.address)) {
      throw new Error(`Target host ${host} resolves to a non-public IP address.`);
    }
  }
}

async function fetchHtmlSafely(initialUrl: URL): Promise<{ html: string; finalUrl: string; status: number; redirectCount: number }> {
  let currentUrl = initialUrl;
  let redirectCount = 0;
  const maxRedirects = 4;

  while (true) {
    await assertPublicTargetUrl(currentUrl);
    const response = await fetch(currentUrl.toString(), {
      method: 'GET',
      redirect: 'manual',
      signal: AbortSignal.timeout(8000),
      headers: {
        'User-Agent': 'TOOLty-MetaTagAnalyzer/1.0 (+https://toolty.online)',
        Accept: 'text/html,application/xhtml+xml;q=0.9,*/*;q=0.5',
      },
    });

    if (response.status >= 300 && response.status < 400) {
      const location = response.headers.get('location');
      if (!location || redirectCount >= maxRedirects) {
        throw new Error(`Too many redirects while fetching ${initialUrl.toString()}.`);
      }
      redirectCount++;
      currentUrl = new URL(location, currentUrl);
      continue;
    }

    if (!response.ok) {
      throw new Error(`Remote server returned HTTP ${response.status} (${response.statusText || 'Error'}) for ${currentUrl.toString()}.`);
    }

    const contentType = (response.headers.get('content-type') || '').toLowerCase();
    if (contentType && !contentType.includes('html') && !contentType.includes('xml') && !contentType.includes('text/plain')) {
      throw new Error(`URL did not return HTML content (Content-Type: ${contentType}).`);
    }

    const reader = response.body?.getReader();
    const maxBytes = 512 * 1024;
    if (!reader) {
      const text = await response.text();
      return { html: text.slice(0, maxBytes), finalUrl: currentUrl.toString(), status: response.status, redirectCount };
    }

    const chunks: string[] = [];
    const decoder = new TextDecoder('utf-8');
    let received = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (value) {
        const remaining = maxBytes - received;
        if (remaining <= 0) {
          await reader.cancel();
          break;
        }
        const slice = value.length > remaining ? value.subarray(0, remaining) : value;
        chunks.push(decoder.decode(slice, { stream: true }));
        received += slice.length;
        if (received >= maxBytes) {
          await reader.cancel();
          break;
        }
      }
    }
    chunks.push(decoder.decode());

    const html = chunks.join('');
    return { html, finalUrl: currentUrl.toString(), status: response.status, redirectCount };
  }
}

function parseAttributes(tagContent: string): Record<string, string> {
  const attrs: Record<string, string> = {};
  const attrRegex = /([a-zA-Z0-9_:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+))/g;
  let match: RegExpExecArray | null;
  while ((match = attrRegex.exec(tagContent)) !== null) {
    const key = match[1].toLowerCase();
    const val = decodeHtmlEntities((match[2] ?? match[3] ?? match[4] ?? '').trim());
    attrs[key] = val;
  }
  return attrs;
}

export async function runMetaTagAnalyzer(input: string, _options?: Record<string, any>): Promise<ToolExecutionResult> {
  const startTime = performance.now();
  const trimmed = input.trim();
  if (!trimmed) {
    return {
      success: false,
      output: '',
      error: { message: 'Paste HTML <head> markup or enter a live URL (e.g. https://toolty.online) to audit meta tags.' },
      telemetry: { executionTimeMs: 0, inputChars: 0, outputChars: 0 },
    };
  }

  let htmlToInspect = trimmed;
  let sourceType: 'url' | 'html' = 'html';
  let fetchedUrl: string | null = null;
  let httpStatus: number | null = null;
  let redirectCount = 0;

  // Detect live URL input (single line with no HTML brackets)
  const looksLikeUrl = !trimmed.includes('<') && !trimmed.includes('\n') && normalizeHttpUrl(trimmed) !== null;
  if (looksLikeUrl) {
    const targetUrl = normalizeHttpUrl(trimmed)!;
    sourceType = 'url';
    try {
      const fetched = await fetchHtmlSafely(targetUrl);
      htmlToInspect = fetched.html;
      fetchedUrl = fetched.finalUrl;
      httpStatus = fetched.status;
      redirectCount = fetched.redirectCount;
    } catch (err: any) {
      return {
        success: false,
        output: '',
        error: {
          message: `Failed to fetch URL (${targetUrl.toString()}): ${err?.message || 'Network error'}. You can also paste raw HTML <head> markup directly.`,
        },
        telemetry: {
          executionTimeMs: Math.round((performance.now() - startTime) * 100) / 100,
          inputChars: input.length,
          outputChars: 0,
        },
      };
    }
  }

  // Extract tags cleanly regardless of attribute order
  const htmlLangMatch = htmlToInspect.match(/<html\b[^>]*\blang\s*=\s*(?:"([^"]*)"|'([^']*)')/i);
  const htmlLang = htmlLangMatch ? (htmlLangMatch[1] || htmlLangMatch[2] || '').trim() : '';

  const titles: string[] = [];
  for (const m of htmlToInspect.matchAll(/<title\b[^>]*>([\s\S]*?)<\/title>/gi)) {
    const cleanTitle = decodeHtmlEntities(m[1].replace(/<[^>]+>/g, '').trim());
    if (cleanTitle) titles.push(cleanTitle);
  }

  const metaByName = new Map<string, string[]>();
  const metaByProp = new Map<string, string[]>();
  let hasCharset = false;

  for (const m of htmlToInspect.matchAll(/<meta\b([^>]*)>/gi)) {
    const attrs = parseAttributes(m[1]);
    if (attrs.charset || (attrs['http-equiv']?.toLowerCase() === 'content-type' && /charset=/i.test(attrs.content || ''))) {
      hasCharset = true;
    }
    if (attrs.name && attrs.content !== undefined) {
      const k = attrs.name.toLowerCase();
      metaByName.set(k, [...(metaByName.get(k) || []), attrs.content]);
    }
    if (attrs.property && attrs.content !== undefined) {
      const k = attrs.property.toLowerCase();
      metaByProp.set(k, [...(metaByProp.get(k) || []), attrs.content]);
    }
  }

  const canonicals: string[] = [];
  for (const m of htmlToInspect.matchAll(/<link\b([^>]*)>/gi)) {
    const attrs = parseAttributes(m[1]);
    if (attrs.rel && attrs.rel.toLowerCase().split(/\s+/).includes('canonical') && attrs.href) {
      canonicals.push(attrs.href);
    }
  }

  const h1Matches = [...htmlToInspect.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)];

  const issues: string[] = [];
  const passes: string[] = [];
  let score = 100;

  // Title audit
  const primaryTitle = titles[0] || '';
  if (primaryTitle) {
    const len = primaryTitle.length;
    if (len >= 30 && len <= 65) {
      passes.push(`Title tag is optimal length (${len} chars): "${primaryTitle}"`);
    } else {
      issues.push(`WARNING: Title tag length is ${len} chars ("${primaryTitle}"). Recommended: 30-65 chars.`);
      score -= 10;
    }
    if (titles.length > 1) {
      issues.push(`WARNING: Found ${titles.length} <title> tags. Keep exactly one unique <title> per page.`);
      score -= 5;
    }
  } else {
    issues.push('CRITICAL: <title> tag is missing or empty.');
    score -= 25;
  }

  // Meta description audit
  const descriptions = metaByName.get('description') || [];
  const primaryDesc = descriptions[0] || '';
  if (primaryDesc) {
    const len = primaryDesc.length;
    if (len >= 110 && len <= 165) {
      passes.push(`Meta description is optimal length (${len} chars).`);
    } else {
      issues.push(`WARNING: Meta description length is ${len} chars. Recommended range: 110-165 chars.`);
      score -= 10;
    }
    if (descriptions.length > 1) {
      issues.push(`WARNING: Multiple meta description tags detected (${descriptions.length}). Keep only one.`);
      score -= 5;
    }
  } else {
    issues.push('CRITICAL: <meta name="description"> tag is missing.');
    score -= 20;
  }

  // Canonical audit
  if (canonicals.length > 0) {
    passes.push(`Canonical link detected: ${canonicals[0]}`);
    if (canonicals.length > 1) {
      issues.push(`WARNING: Found ${canonicals.length} canonical tags. Avoid conflicting canonical declarations.`);
      score -= 5;
    }
  } else {
    issues.push('WARNING: Missing canonical link tag (<link rel="canonical" href="...">).');
    score -= 15;
  }

  // Viewport & charset & lang
  const viewport = (metaByName.get('viewport') || [])[0];
  if (viewport) {
    passes.push(`Mobile viewport tag configured: ${viewport}`);
  } else {
    issues.push('WARNING: Missing mobile viewport tag (<meta name="viewport" content="width=device-width, initial-scale=1">).');
    score -= 10;
  }

  if (hasCharset) {
    passes.push('Character encoding (<meta charset>) is declared.');
  } else {
    issues.push('NOTICE: Missing explicit <meta charset="utf-8"> declaration.');
    score -= 5;
  }

  if (htmlLang) {
    passes.push(`Document language attribute present: lang="${htmlLang}".`);
  } else {
    issues.push('NOTICE: Missing lang attribute on <html> element.');
    score -= 5;
  }

  // Robots directive
  const robotsDirectives = metaByName.get('robots') || [];
  if (robotsDirectives.length > 0) {
    const directivesJoined = robotsDirectives.join(', ');
    if (/noindex/i.test(directivesJoined)) {
      issues.push(`WARNING: Robots meta contains "noindex" (${directivesJoined}) — search engines will exclude this page.`);
      score -= 15;
    } else {
      passes.push(`Robots meta directive: ${directivesJoined}`);
    }
  }

  // Social tags (Open Graph + Twitter)
  const ogTitle = (metaByProp.get('og:title') || [])[0];
  const ogDesc = (metaByProp.get('og:description') || [])[0];
  const ogImage = (metaByProp.get('og:image') || [])[0];
  const twitterCard = (metaByName.get('twitter:card') || metaByProp.get('twitter:card') || [])[0];

  if (ogTitle && ogImage) {
    passes.push(`Open Graph tags detected (og:title${ogDesc ? ', og:description' : ''}, og:image).`);
  } else {
    issues.push('NOTICE: Incomplete Open Graph tags (missing og:title or og:image for social sharing).');
    score -= 10;
  }

  if (twitterCard) {
    passes.push(`Twitter / X card meta configured (${twitterCard}).`);
  } else {
    issues.push('NOTICE: Missing <meta name="twitter:card"> social card tag.');
    score -= 5;
  }

  // H1 check when full document present
  if (/<body\b/i.test(htmlToInspect)) {
    if (h1Matches.length === 1) {
      const h1Text = decodeHtmlEntities(h1Matches[0][1].replace(/<[^>]+>/g, '').trim());
      passes.push(`Single H1 heading found: "${h1Text.slice(0, 70)}"`);
    } else if (h1Matches.length === 0) {
      issues.push('WARNING: No <h1> heading found in document body.');
      score -= 5;
    } else {
      issues.push(`NOTICE: Multiple (${h1Matches.length}) <h1> headings found; one primary H1 is recommended.`);
      score -= 5;
    }
  }

  const finalScore = Math.max(0, Math.min(100, score));
  let out = `TECHNICAL SEO AUDIT REPORT (Score: ${finalScore}/100)\n`;
  out += `====================================================\n`;
  if (sourceType === 'url' && fetchedUrl) {
    out += `Source: Live URL Fetch (HTTP ${httpStatus}${redirectCount > 0 ? `, ${redirectCount} redirect(s)` : ''})\n`;
    out += `URL: ${fetchedUrl}\n`;
  } else {
    out += `Source: Direct HTML Markup Analysis\n`;
  }
  out += `====================================================\n\n`;

  out += `EXTRACTED METADATA SUMMARY:\n`;
  out += `• Title: ${primaryTitle ? `"${primaryTitle}" (${primaryTitle.length} chars)` : '(Missing)'}\n`;
  out += `• Description: ${primaryDesc ? `"${primaryDesc.slice(0, 110)}${primaryDesc.length > 110 ? '...' : ''}" (${primaryDesc.length} chars)` : '(Missing)'}\n`;
  out += `• Canonical: ${canonicals[0] || '(Missing)'}\n`;
  out += `• OG Image: ${ogImage || '(Missing)'}\n`;
  out += `• Robots Meta: ${robotsDirectives[0] || '(Default: index, follow)'}\n\n`;

  out += `PASSED CHECKS (${passes.length}):\n`;
  passes.forEach((p) => (out += `✓ ${p}\n`));
  out += `\n`;

  out += `ISSUES & OPTIMIZATIONS FOUND (${issues.length}):\n`;
  if (issues.length === 0) {
    out += `✓ No technical meta tag issues detected.\n`;
  } else {
    issues.forEach((iss) => (out += `✗ ${iss}\n`));
  }

  const executionTimeMs = Math.round((performance.now() - startTime) * 100) / 100;
  return {
    success: true,
    output: out,
    telemetry: { executionTimeMs, inputChars: input.length, outputChars: out.length },
    meta: {
      sourceType,
      fetchedUrl,
      httpStatus,
      score: finalScore,
      title: primaryTitle,
      description: primaryDesc,
      canonical: canonicals[0] || '',
      ogImage: ogImage || '',
      passes,
      issues,
    },
  };
}

// ── 8. Heading Hierarchy (H1-H6) Tree Analyzer ──
export function runHeadingStructureAnalyzer(input: string): ToolExecutionResult {
  const startTime = performance.now();
  if (!input.trim()) {
    return {
      success: false,
      output: '',
      error: { message: 'Paste HTML or Markdown to analyze the heading structure hierarchy.' },
      telemetry: { executionTimeMs: 0, inputChars: 0, outputChars: 0 },
    };
  }

  const headings: Array<{ level: number; text: string }> = [];

  // Match HTML headings
  const htmlRegex = /<(h[1-6])[^>]*>([\s\S]*?)<\/\1>/gi;
  let match;
  while ((match = htmlRegex.exec(input)) !== null) {
    const level = parseInt(match[1][1], 10);
    const text = match[2].replace(/<[^>]+>/g, '').trim();
    headings.push({ level, text });
  }

  // If no HTML headings found, match Markdown headings
  if (headings.length === 0) {
    const mdRegex = /^(#{1,6})\s+(.+)$/gm;
    while ((match = mdRegex.exec(input)) !== null) {
      headings.push({ level: match[1].length, text: match[2].trim() });
    }
  }

  if (headings.length === 0) {
    return {
      success: true,
      output: `No H1-H6 headings detected in the provided markup.`,
      telemetry: { executionTimeMs: 0, inputChars: input.length, outputChars: 50 },
    };
  }

  const warnings: string[] = [];
  const h1Count = headings.filter((h) => h.level === 1).length;

  if (h1Count === 0) {
    warnings.push(`CRITICAL: Page has 0 H1 tags. Exactly one H1 is recommended for primary topic relevance.`);
  } else if (h1Count > 1) {
    warnings.push(`WARNING: Page has ${h1Count} H1 tags. Recommended standard is a single unique H1.`);
  }

  let prevLevel = 1;
  headings.forEach((h, i) => {
    if (i > 0 && h.level > prevLevel + 1) {
      warnings.push(`SKIPPED LEVEL: Jumped from H${prevLevel} directly to H${h.level} ("${h.text}"). Recommended: sequential nesting.`);
    }
    prevLevel = h.level;
  });

  let tree = `HEADING HIERARCHY TREE\n`;
  tree += `====================================================\n\n`;

  headings.forEach((h) => {
    const indent = '  '.repeat(h.level - 1);
    tree += `${indent}[H${h.level}] ${h.text || '(Empty Heading)'}\n`;
  });

  tree += `\nAUDIT DIAGNOSTICS (${warnings.length} warnings):\n`;
  if (warnings.length === 0) {
    tree += `✓ Clean, perfectly ordered heading outline. No skipped levels.\n`;
  } else {
    warnings.forEach((w) => (tree += `• ${w}\n`));
  }

  const executionTimeMs = Math.round((performance.now() - startTime) * 100) / 100;
  return {
    success: true,
    output: tree,
    telemetry: { executionTimeMs, inputChars: input.length, outputChars: tree.length },
    meta: { totalHeadings: headings.length, h1Count, warnings, headings },
  };
}

// ── 9. Keyword Density & N-Gram Tokenizer ──
export function runKeywordDensityChecker(input: string): ToolExecutionResult {
  const startTime = performance.now();
  // Strip HTML
  const clean = input.replace(/<[^>]+>/g, ' ').replace(/[^\w\s-]/g, ' ').toLowerCase();
  const rawTokens = clean.split(/\s+/).filter((t) => t.length > 2);
  const totalWords = rawTokens.length;

  if (totalWords === 0) {
    return {
      success: false,
      output: '',
      error: { message: 'Provide text content to calculate keyword frequency and density.' },
      telemetry: { executionTimeMs: 0, inputChars: 0, outputChars: 0 },
    };
  }

  // Filter stop words
  const contentWords = rawTokens.filter((w) => !STOP_WORDS.has(w));

  // 1-gram
  const singleGramMap = new Map<string, number>();
  contentWords.forEach((w) => singleGramMap.set(w, (singleGramMap.get(w) || 0) + 1));

  // 2-gram
  const twoGramMap = new Map<string, number>();
  for (let i = 0; i < rawTokens.length - 1; i++) {
    const w1 = rawTokens[i];
    const w2 = rawTokens[i + 1];
    if (!STOP_WORDS.has(w1) || !STOP_WORDS.has(w2)) {
      const phrase = `${w1} ${w2}`;
      twoGramMap.set(phrase, (twoGramMap.get(phrase) || 0) + 1);
    }
  }

  const sortTop = (map: Map<string, number>, limit = 8) =>
    Array.from(map.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, limit);

  const top1 = sortTop(singleGramMap, 8);
  const top2 = sortTop(twoGramMap, 6);

  let out = `KEYWORD DENSITY & N-GRAM ANALYSIS REPORT\n`;
  out += `====================================================\n`;
  out += `Total Word Count: ${totalWords} words\n`;
  out += `Content Words (Excluding Stop Words): ${contentWords.length}\n\n`;

  out += `TOP 1-GRAM KEYWORDS:\n`;
  out += `Keyword               Count    Density    Risk\n`;
  out += `----------------------------------------------------\n`;
  top1.forEach(([k, count]) => {
    const density = ((count / totalWords) * 100).toFixed(2);
    const risk = Number(density) > 3.5 ? '⚠️ HIGH DENSITY' : '✓ Natural';
    out += `${k.padEnd(20)}  ${String(count).padEnd(6)}  ${density.padStart(5)}%     ${risk}\n`;
  });
  out += `\n`;

  out += `TOP 2-GRAM PHRASES:\n`;
  out += `Phrase                          Count    Density\n`;
  out += `----------------------------------------------------\n`;
  top2.forEach(([k, count]) => {
    const density = ((count / totalWords) * 100).toFixed(2);
    out += `${k.padEnd(30)}  ${String(count).padEnd(6)}  ${density.padStart(5)}%\n`;
  });

  const executionTimeMs = Math.round((performance.now() - startTime) * 100) / 100;
  return {
    success: true,
    output: out,
    telemetry: { executionTimeMs, inputChars: input.length, outputChars: out.length },
    meta: { totalWords, top1, top2 },
  };
}

// ── 10. URL Slug Sanitizer & Permanent Redirection Rule Builder ──
export function runSlugGenerator(input: string, options?: Record<string, any>): ToolExecutionResult {
  const startTime = performance.now();
  const delimiter = options?.delimiter || '-';
  const oldUrl = (options?.oldUrl || '/old-article-path').trim();

  const slug = input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // strip accents
    .replace(/[^\w\s-]/g, '')        // strip symbols
    .trim()
    .replace(/[\s_-]+/g, delimiter)  // replace spaces with delimiter
    .replace(new RegExp(`^\\${delimiter}+|\\${delimiter}+$`, 'g'), ''); // trim delimiters

  let out = `SANITIZED URL SLUG:\n${slug}\n\n`;
  out += `SERVER 301 PERMANENT REDIRECT DIRECTIVES:\n`;
  out += `----------------------------------------------------\n`;
  out += `# Apache .htaccess\n`;
  out += `RedirectMatch 301 ^${oldUrl}/?$ /${slug}\n\n`;
  out += `# NGINX Configuration\n`;
  out += `rewrite ^${oldUrl}/?$ /${slug} permanent;\n\n`;
  out += `# Next.js next.config.js redirects block\n`;
  out += `{\n`;
  out += `  source: '${oldUrl}',\n`;
  out += `  destination: '/${slug}',\n`;
  out += `  permanent: true,\n`;
  out += `}\n`;

  const executionTimeMs = Math.round((performance.now() - startTime) * 100) / 100;
  return {
    success: true,
    output: out,
    telemetry: { executionTimeMs, inputChars: input.length, outputChars: out.length },
    meta: { slug, oldUrl },
  };
}

// ── 11. Image Alt-Text Quality Inspector ──
export function runImageAltSeoHelper(input: string): ToolExecutionResult {
  const startTime = performance.now();
  const imgRegex = /<img\s+([^>]+)>/gi;
  const images: Array<{ tag: string; src: string; alt: string; issue?: string }> = [];

  let match;
  while ((match = imgRegex.exec(input)) !== null) {
    const attrs = match[1];
    const srcMatch = attrs.match(/src=["']([^"']+)["']/i);
    const altMatch = attrs.match(/alt=["']([^"']*)["']/i);

    const src = srcMatch ? srcMatch[1] : 'unknown-src';
    const alt = altMatch ? altMatch[1] : '';

    let issue = '';
    if (!altMatch) issue = 'Missing alt attribute entirely';
    else if (!alt.trim()) issue = 'Empty alt="" description';
    else if (/^(image|photo|pic|screenshot|logo|banner)$/i.test(alt.trim())) {
      issue = `Generic, low-value alt description: "${alt}"`;
    }

    images.push({ tag: match[0], src, alt, issue });
  }

  if (images.length === 0) {
    return {
      success: true,
      output: `No <img> elements found in the supplied HTML markup.`,
      telemetry: { executionTimeMs: 0, inputChars: input.length, outputChars: 45 },
    };
  }

  const issuesCount = images.filter((i) => i.issue).length;
  let out = `IMAGE ACCESSIBILITY & TECHNICAL SEO ALT AUDIT\n`;
  out += `====================================================\n`;
  out += `Total Images Scanned: ${images.length}\n`;
  out += `Images Requiring Optimization: ${issuesCount}\n\n`;

  images.forEach((img, idx) => {
    out += `[Image #${idx + 1}] Source: ${img.src}\n`;
    out += `• Current Alt: ${img.alt ? `"${img.alt}"` : '(None)'}\n`;
    if (img.issue) {
      out += `• Status: ⚠️ ${img.issue}\n`;
      // Generate clean context-aware alt suggestion from file basename
      const fileName = img.src.split('/').pop()?.split('.')[0]?.replace(/[-_]+/g, ' ') || 'product visual';
      out += `• Recommended Fix: alt="${fileName.charAt(0).toUpperCase() + fileName.slice(1)} diagram"\n`;
    } else {
      out += `• Status: ✓ Descriptive and valid\n`;
    }
    out += `\n`;
  });

  const executionTimeMs = Math.round((performance.now() - startTime) * 100) / 100;
  return {
    success: true,
    output: out,
    telemetry: { executionTimeMs, inputChars: input.length, outputChars: out.length },
    meta: { totalImages: images.length, issuesCount },
  };
}

// ── 12. Internal vs. External Link Extractor & Rel Auditor ──
export function runLinkExtractor(input: string, options?: Record<string, any>): ToolExecutionResult {
  const startTime = performance.now();
  const currentDomain = (options?.domain || 'toolty.online').replace(/^https?:\/\//, '').toLowerCase();

  const aRegex = /<a\s+([^>]+)>([\s\S]*?)<\/a>/gi;
  const links: Array<{
    href: string;
    text: string;
    type: 'INTERNAL' | 'EXTERNAL' | 'ANCHOR' | 'PROTOCOL';
    rel: string;
    target: string;
    securityWarning?: string;
  }> = [];

  let match;
  while ((match = aRegex.exec(input)) !== null) {
    const attrs = match[1];
    const text = match[2].replace(/<[^>]+>/g, '').trim();

    const hrefMatch = attrs.match(/href=["']([^"']*)["']/i);
    const relMatch = attrs.match(/rel=["']([^"']*)["']/i);
    const targetMatch = attrs.match(/target=["']([^"']*)["']/i);

    const href = hrefMatch ? hrefMatch[1].trim() : '';
    const rel = relMatch ? relMatch[1].trim() : '';
    const target = targetMatch ? targetMatch[1].trim() : '';

    let type: 'INTERNAL' | 'EXTERNAL' | 'ANCHOR' | 'PROTOCOL' = 'INTERNAL';
    if (href.startsWith('#')) type = 'ANCHOR';
    else if (/^(mailto:|tel:|javascript:)/i.test(href)) type = 'PROTOCOL';
    else if (/^https?:\/\//i.test(href)) {
      type = href.toLowerCase().includes(currentDomain) ? 'INTERNAL' : 'EXTERNAL';
    }

    let securityWarning = '';
    if (type === 'EXTERNAL' && target === '_blank' && !rel.includes('noopener')) {
      securityWarning = 'External link with target="_blank" is missing rel="noopener" (tabnabbing vulnerability)';
    }

    links.push({ href, text, type, rel, target, securityWarning });
  }

  const internalCount = links.filter((l) => l.type === 'INTERNAL').length;
  const externalCount = links.filter((l) => l.type === 'EXTERNAL').length;
  const warningsCount = links.filter((l) => l.securityWarning).length;

  let out = `LINK EXTRACTION & ATTRIBUTE AUDIT REPORT\n`;
  out += `====================================================\n`;
  out += `Total Links Extracted: ${links.length}\n`;
  out += `• Internal Links: ${internalCount}\n`;
  out += `• External Links: ${externalCount}\n`;
  out += `• Security Flags: ${warningsCount}\n\n`;

  links.forEach((l, idx) => {
    out += `[#${idx + 1}] [${l.type}] "${l.text || '(No anchor text)'}" → ${l.href}\n`;
    if (l.rel) out += `  rel: "${l.rel}" | target: "${l.target}"\n`;
    if (l.securityWarning) out += `  ⚠️ ${l.securityWarning}\n`;
  });

  const executionTimeMs = Math.round((performance.now() - startTime) * 100) / 100;
  return {
    success: true,
    output: out,
    telemetry: { executionTimeMs, inputChars: input.length, outputChars: out.length },
    meta: { total: links.length, internalCount, externalCount, warningsCount },
  };
}
