'use client';

import { useState } from 'react';
import { Globe, Monitor, Smartphone, AlertTriangle, CheckCircle2, Share2 } from 'lucide-react';

interface ToolPreviewPanelProps {
  toolSlug: string;
  meta: Record<string, any> | null;
}

function formatSerpBreadcrumb(rawUrl: string): { origin: string; trail: string } {
  try {
    const parsed = new URL(rawUrl.startsWith('http') ? rawUrl : `https://${rawUrl}`);
    const segments = parsed.pathname.split('/').filter(Boolean);
    const trail = segments.length > 0 ? `${parsed.host} › ${segments.join(' › ')}` : parsed.host;
    return { origin: parsed.origin, trail };
  } catch {
    return { origin: 'https://toolty.online', trail: rawUrl || 'toolty.online' };
  }
}

export function ToolPreviewPanel({ toolSlug, meta }: ToolPreviewPanelProps) {
  const [socialPlatform, setSocialPlatform] = useState<'og' | 'twitter'>('og');
  const [failedImageUrl, setFailedImageUrl] = useState<string | null>(null);

  if (!meta) return null;

  if (toolSlug === 'serp-simulator') {
    const { origin, trail } = formatSerpBreadcrumb(String(meta.url || ''));
    const isMobile = meta.device === 'mobile';
    const titlePct = Math.min(100, Math.round(((meta.titlePx || 0) / (meta.titleCeiling || 600)) * 100));
    const descPct = Math.min(100, Math.round(((meta.descPx || 0) / (meta.descCeiling || 960)) * 100));

    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-surface-well p-4 space-y-3">
        <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-slate-600 dark:text-slate-300">
          <span className="inline-flex items-center gap-1.5">
            {isMobile ? <Smartphone className="h-3.5 w-3.5 text-orange-500" /> : <Monitor className="h-3.5 w-3.5 text-orange-500" />}
            Live Google SERP Preview ({isMobile ? 'Mobile' : 'Desktop'})
          </span>
          <span className="font-mono text-[10px] text-slate-400">
            Title {meta.titlePx}/{meta.titleCeiling}px · Desc {meta.descPx}/{meta.descCeiling}px
          </span>
        </div>

        {/* Google Result Card */}
        <div
          className={`rounded-lg border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-surface-card p-4 shadow-2xs ${
            isMobile ? 'max-w-[360px]' : 'w-full'
          }`}
        >
          <div className="flex items-center gap-2 mb-1">
            <span className="h-5 w-5 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center shrink-0">
              <Globe className="h-3 w-3 text-slate-500" />
            </span>
            <div className="min-w-0 leading-tight">
              <div className="text-[11px] font-medium text-slate-700 dark:text-slate-300 truncate">{origin}</div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">{trail}</div>
            </div>
          </div>
          <div className="text-[17px] leading-snug font-medium text-serp-link dark:text-serp-link-dark break-words">
            {meta.previewTitle || meta.title}
          </div>
          <p className="mt-1 text-[13px] leading-relaxed text-serp-snippet dark:text-slate-300 break-words">
            {meta.previewDescription || meta.description}
          </p>
        </div>

        {/* Pixel Bars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[11px]">
          <div>
            <div className="flex justify-between mb-1">
              <span className="text-slate-500 dark:text-slate-400">Title Pixel Width</span>
              <span className={meta.titleTruncated ? 'font-semibold text-amber-600 dark:text-amber-400' : 'font-semibold text-emerald-600 dark:text-emerald-400'}>
                {meta.titlePx}px / {meta.titleCeiling}px
              </span>
            </div>
            <div className="h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <div
                className={`h-full rounded-full transition-colors duration-150 ${meta.titleTruncated ? 'bg-amber-500' : 'bg-emerald-500'}`}
                style={{ width: `${titlePct}%` }}
              />
            </div>
          </div>
          <div>
            <div className="flex justify-between mb-1">
              <span className="text-slate-500 dark:text-slate-400">Description Pixel Width</span>
              <span className={meta.descTruncated ? 'font-semibold text-amber-600 dark:text-amber-400' : 'font-semibold text-emerald-600 dark:text-emerald-400'}>
                {meta.descPx}px / {meta.descCeiling}px
              </span>
            </div>
            <div className="h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <div
                className={`h-full rounded-full transition-colors duration-150 ${meta.descTruncated ? 'bg-amber-500' : 'bg-emerald-500'}`}
                style={{ width: `${descPct}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (toolSlug === 'open-graph-generator') {
    let domainLabel = 'toolty.online';
    try {
      domainLabel = new URL(String(meta.url || 'https://toolty.online')).hostname;
    } catch {
      domainLabel = 'toolty.online';
    }
    const isSummarySmall = socialPlatform === 'twitter' && meta.twitterCard === 'summary';

    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-surface-well p-4 space-y-3">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-600 dark:text-slate-300">
            <Share2 className="h-3.5 w-3.5 text-orange-500" />
            Live Social Share Card Preview
          </span>
          <div className="inline-flex rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-0.5 text-[11px]">
            <button
              type="button"
              onClick={() => setSocialPlatform('og')}
              className={`px-2.5 py-0.5 rounded-md font-medium transition cursor-pointer ${
                socialPlatform === 'og'
                  ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-950'
                  : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              Facebook / LinkedIn
            </button>
            <button
              type="button"
              onClick={() => setSocialPlatform('twitter')}
              className={`px-2.5 py-0.5 rounded-md font-medium transition cursor-pointer ${
                socialPlatform === 'twitter'
                  ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-950'
                  : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              X (Twitter)
            </button>
          </div>
        </div>

        <div
          className={`overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-surface-card ${
            isSummarySmall ? 'flex items-stretch' : ''
          }`}
        >
          {meta.imageUrl && failedImageUrl !== meta.imageUrl ? (
            <img
              key={meta.imageUrl}
              src={meta.imageUrl}
              alt={meta.title || 'Social preview'}
              referrerPolicy="no-referrer"
              onError={() => setFailedImageUrl(String(meta.imageUrl))}
              className={
                isSummarySmall
                  ? 'w-28 h-28 object-contain shrink-0 bg-slate-50 dark:bg-slate-900 p-1'
                  : 'w-full h-40 object-contain bg-slate-50 dark:bg-slate-900 p-2'
              }
            />
          ) : (
            <div
              className={`flex items-center justify-center bg-slate-100 dark:bg-slate-800 text-xs text-slate-400 ${
                isSummarySmall ? 'w-28 h-28 shrink-0' : 'w-full h-32'
              }`}
            >
              OG Image (1200x630)
            </div>
          )}
          <div className="p-3 min-w-0 flex-1">
            <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400 truncate">
              {socialPlatform === 'twitter' ? `${domainLabel} (${meta.twitterHandle || '@toolty'})` : `${domainLabel} (${meta.siteName || 'TOOLty'})`}
            </div>
            <div className="mt-0.5 text-sm font-bold text-slate-900 dark:text-white line-clamp-2">
              {meta.title}
            </div>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-300 line-clamp-2">
              {meta.description}
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (toolSlug === 'meta-tag-analyzer' && typeof meta.score === 'number') {
    const score = meta.score as number;
    const scoreTone =
      score >= 85
        ? 'text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 border-emerald-500/20'
        : score >= 60
        ? 'text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/40 border-amber-500/20'
        : 'text-rose-700 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/40 border-rose-500/20';

    return (
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-surface-well px-4 py-2.5 text-xs">
        <div className="flex items-center gap-2">
          <span className={`font-mono font-bold px-2.5 py-0.5 rounded-full border ${scoreTone}`}>
            SEO Score: {score}/100
          </span>
          <span className="text-slate-500 dark:text-slate-400">
            {meta.sourceType === 'url' ? `Fetched HTTP ${meta.httpStatus}` : 'HTML Audit'}
          </span>
        </div>
        <div className="flex items-center gap-3 font-mono text-[11px]">
          <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
            <CheckCircle2 className="h-3.5 w-3.5" />
            {(meta.passes || []).length} passed
          </span>
          <span className="inline-flex items-center gap-1 text-amber-600 dark:text-amber-400">
            <AlertTriangle className="h-3.5 w-3.5" />
            {(meta.issues || []).length} issues
          </span>
        </div>
      </div>
    );
  }

  if (toolSlug === 'xml-sitemap-generator' && typeof meta.validUrlsCount === 'number') {
    return (
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-surface-well px-4 py-2 text-xs">
        <span className="font-semibold text-emerald-700 dark:text-emerald-400">
          ✓ {meta.validUrlsCount} valid URL{meta.validUrlsCount === 1 ? '' : 's'} included
        </span>
        <div className="flex items-center gap-3 text-[11px] font-mono text-slate-500 dark:text-slate-400">
          {meta.duplicatesSkipped > 0 && <span>{meta.duplicatesSkipped} duplicate(s) removed</span>}
          {Array.isArray(meta.invalidUrls) && meta.invalidUrls.length > 0 && (
            <span className="text-amber-600 dark:text-amber-400">
              {meta.invalidUrls.length} invalid skipped
            </span>
          )}
        </div>
      </div>
    );
  }

  if (toolSlug === 'robots-txt-generator' && meta.sitemapUrl) {
    return (
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-surface-well px-4 py-2 text-xs">
        <span className="font-medium text-slate-700 dark:text-slate-300 truncate">
          Sitemap: <span className="font-mono text-orange-600 dark:text-orange-400">{meta.sitemapUrl}</span>
        </span>
        {Array.isArray(meta.warnings) && meta.warnings.length > 0 ? (
          <span className="text-amber-600 dark:text-amber-400 font-semibold">
            {meta.warnings.length} validation notice{meta.warnings.length === 1 ? '' : 's'}
          </span>
        ) : (
          <span className="text-emerald-600 dark:text-emerald-400 font-semibold">✓ RFC Compliant</span>
        )}
      </div>
    );
  }

  return null;
}
