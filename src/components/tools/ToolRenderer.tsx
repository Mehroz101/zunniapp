'use client';

import { ArrowUpRight, Check } from 'lucide-react';
import { type Tool } from '@/lib/api';

interface ToolRendererProps {
  tool: Tool;
}

export function ToolRenderer({ tool }: ToolRendererProps) {
  switch (tool.renderType) {
    case 'CLIENT_SIDE':
      return <ClientSideToolRenderer tool={tool} />;
    case 'API_POWERED':
      return <ApiPoweredToolRenderer tool={tool} />;
    case 'IFRAME_EMBED':
      return <IframeToolRenderer tool={tool} />;
    case 'EXTERNAL_LINK':
      return <ExternalToolRenderer tool={tool} />;
    default:
      return (
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-surface p-8 text-center">
          <p className="text-slate-600 dark:text-slate-400">This tool is not yet configured.</p>
        </div>
      );
  }
}

function ClientSideToolRenderer({ tool }: { tool: Tool }) {
  const config = tool.config as {
    inputs?: Array<{ id: string; label: string; type: string; placeholder?: string; language?: string }>;
    outputs?: Array<{ id: string; label: string; type: string; language?: string; copyable?: boolean }>;
  };

  return (
    <div className="space-y-6">
      {config.inputs?.map((input) => (
        <div key={input.id} className="space-y-2">
          <label className="block text-sm font-medium text-slate-800 dark:text-slate-200">{input.label}</label>
          {input.type === 'textarea' ? (
            <textarea
              id={input.id}
              placeholder={input.placeholder}
              rows={8}
              className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-canvas px-4 py-3 font-mono text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:border-brand focus:outline-none"
            />
          ) : (
            <input
              id={input.id}
              type={input.type}
              placeholder={input.placeholder}
              className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-canvas px-4 py-3 text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:border-brand focus:outline-none"
            />
          )}
        </div>
      ))}
      <button
        type="button"
        className="w-full rounded-xl bg-brand hover:bg-brand-hover px-6 py-3 text-sm font-bold text-slate-950 transition-colors duration-150 cursor-pointer whitespace-nowrap"
      >
        Run tool
      </button>
      {config.outputs?.map((output) => (
        <div key={output.id} className="space-y-2">
          <label className="block text-sm font-medium text-slate-800 dark:text-slate-200">{output.label}</label>
          <div className="relative">
            <pre className="min-h-[120px] w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-canvas px-4 py-3 font-mono text-sm text-slate-800 dark:text-slate-200">
              <code>Output will appear here…</code>
            </pre>
            {output.copyable && (
              <button
                type="button"
                className="absolute right-3 top-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-brand transition-colors duration-150 cursor-pointer"
              >
                Copy
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

function ApiPoweredToolRenderer({ tool }: { tool: Tool }) {
  const config = tool.config as {
    inputs?: Array<{ id: string; label: string; type: string; placeholder?: string }>;
    outputs?: Array<{ id: string; label: string; type: string; copyable?: boolean }>;
    endpoint?: string;
  };

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-surface-subtle px-4 py-3">
        <p className="text-xs font-medium text-slate-600 dark:text-slate-300">Server-side tool execution</p>
      </div>
      {config.inputs?.map((input) => (
        <div key={input.id} className="space-y-2">
          <label className="block text-sm font-medium text-slate-800 dark:text-slate-200">{input.label}</label>
          <textarea
            id={input.id}
            placeholder={input.placeholder}
            rows={6}
            className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-canvas px-4 py-3 text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:border-brand focus:outline-none"
          />
        </div>
      ))}
      <button
        type="button"
        className="w-full rounded-xl bg-brand hover:bg-brand-hover px-6 py-3 text-sm font-bold text-slate-950 transition-colors duration-150 cursor-pointer whitespace-nowrap"
      >
        Run tool
      </button>
    </div>
  );
}

function IframeToolRenderer({ tool }: { tool: Tool }) {
  const config = tool.config as { embedUrl?: string; height?: number; allowFullscreen?: boolean };

  if (!config.embedUrl) return null;

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800">
      <iframe
        src={config.embedUrl}
        height={config.height ?? 600}
        width="100%"
        title={tool.name}
        allowFullScreen={config.allowFullscreen ?? false}
        className="w-full"
      />
    </div>
  );
}

function ExternalToolRenderer({ tool }: { tool: Tool }) {
  const config = tool.config as {
    externalUrl?: string;
    cta?: string;
    pricing?: string;
    features?: string[];
  };

  return (
    <div className="space-y-6">
      {config.features && (
        <ul className="space-y-2">
          {config.features.map((feature) => (
            <li key={feature} className="flex items-center gap-3 text-sm text-slate-700 dark:text-slate-300">
              <Check className="h-4 w-4 shrink-0 text-brand" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      )}
      {config.pricing && (
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Pricing: <span className="capitalize text-slate-900 dark:text-slate-100 font-medium">{config.pricing}</span>
        </p>
      )}
      <a
        href={config.externalUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand hover:bg-brand-hover px-6 py-3 text-sm font-bold text-slate-950 transition-colors duration-150 whitespace-nowrap"
      >
        <span>{config.cta ?? 'Open tool'}</span>
        <ArrowUpRight className="h-4 w-4 shrink-0" />
      </a>
    </div>
  );
}
