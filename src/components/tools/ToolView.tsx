import Link from 'next/link';
import { ChevronRight, CheckCircle2, ArrowRight } from 'lucide-react';
import { ToolDefinition } from '@/lib/tools/types';
import { getToolGuide } from '@/lib/tools/toolGuides';
import { Workbench } from './Workbench';

interface ToolViewProps {
  tool: ToolDefinition;
  seoContent?: string | null;
  relatedTools?: ToolDefinition[];
}

export function ToolView({ tool, seoContent, relatedTools = [] }: ToolViewProps) {
  const guide = getToolGuide(tool.slug);

  return (
    <div className="w-full">
      {/* ── Breadcrumbs ── */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-4 overflow-x-auto no-scrollbar whitespace-nowrap">
        <Link href="/" className="hover:text-slate-900 dark:hover:text-white transition-colors">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5 text-slate-300 dark:text-slate-700 shrink-0" />
        <Link href="/tools" className="hover:text-slate-900 dark:hover:text-white transition-colors">
          Tools
        </Link>
        <ChevronRight className="h-3.5 w-3.5 text-slate-300 dark:text-slate-700 shrink-0" />
        <span className="text-slate-900 dark:text-slate-100 font-medium truncate">
          {tool.name}
        </span>
      </nav>

      {/* ── Compact Above-the-Fold Tool Header ── */}
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 mb-6">
        <div className="max-w-3xl">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-950 dark:text-white tracking-[-0.03em] leading-[1.15]">
            {tool.name}
          </h1>
          <p className="mt-2 text-[15px] sm:text-base text-slate-600 dark:text-slate-300 font-normal leading-relaxed">
            {tool.description}
          </p>
          {guide?.headerNote && (
            <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400 font-normal leading-relaxed">
              {guide.headerNote}
            </p>
          )}
        </div>

        <Link
          href="/tools"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-brand transition-colors shrink-0 self-start lg:self-end"
        >
          <span>All tools</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {/* ── Interactive Split-Pane Workbench (Visible Above the Fold) ── */}
      <div className="mb-14">
        <Workbench key={tool.slug} tool={tool} />
      </div>

      {/* ── Editorial Reference Grid ── */}
      <section className="pt-10 border-t border-slate-200 dark:border-slate-800">
        {seoContent ? (
          <div className="max-w-[68ch]">
            <div
              className="prose prose-slate max-w-none dark:prose-invert prose-headings:font-bold prose-headings:tracking-tight prose-a:text-brand prose-a:underline prose-pre:bg-slate-950 prose-pre:border prose-pre:border-slate-800"
              dangerouslySetInnerHTML={{ __html: seoContent }}
            />
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Column: Guide, Steps & Questions */}
            <div className="lg:col-span-7 space-y-10">
              {guide && (
                <div className="space-y-8">
                  <div className="space-y-3.5 max-w-[68ch]">
                    <h2 className="text-xl sm:text-2xl font-bold tracking-[-0.02em] text-slate-900 dark:text-white">
                      {guide.overviewTitle}
                    </h2>
                    {guide.overviewParagraphs.map((para, idx) => (
                      <p
                        key={idx}
                        className="text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 font-normal leading-relaxed"
                      >
                        {para}
                      </p>
                    ))}
                  </div>

                  {guide.useCases.length > 0 && (
                    <div>
                      <h2 className="text-xl sm:text-2xl font-bold tracking-[-0.02em] text-slate-900 dark:text-white mb-4">
                        {guide.useCasesTitle}
                      </h2>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {guide.useCases.map((uc, idx) => (
                          <div
                            key={idx}
                            className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/30 p-4 space-y-1.5"
                          >
                            <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                              {uc.title}
                            </h3>
                            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                              {uc.detail}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {guide.edgeCases.length > 0 && (
                    <div className="space-y-3 max-w-[68ch]">
                      <h2 className="text-lg sm:text-xl font-bold tracking-[-0.02em] text-slate-900 dark:text-white">
                        {guide.edgeCasesTitle}
                      </h2>
                      <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed list-disc pl-5">
                        {guide.edgeCases.map((item, idx) => (
                          <li key={idx}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}

              {tool.howToSteps && tool.howToSteps.length > 0 && (
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold tracking-[-0.02em] text-slate-900 dark:text-white mb-5">
                    How to use {tool.name}
                  </h2>
                  <ol className="divide-y divide-slate-200/80 dark:divide-slate-800 border-y border-slate-200/80 dark:border-slate-800">
                    {tool.howToSteps.map((step, idx) => (
                      <li key={idx} className="py-4 flex items-start gap-4">
                        <span className="text-sm font-bold text-brand tabular-nums shrink-0 mt-0.5">
                          {idx + 1}.
                        </span>
                        <div>
                          <h3 className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white">
                            {step.title}
                          </h3>
                          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300 font-normal leading-relaxed">
                            {step.description}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              )}

              {(tool.faqs?.length > 0 || (guide?.extraFaqs && guide.extraFaqs.length > 0)) && (
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold tracking-[-0.02em] text-slate-900 dark:text-white mb-4">
                    Common questions
                  </h2>
                  <div className="divide-y divide-slate-200/80 dark:divide-slate-800 border-y border-slate-200/80 dark:border-slate-800">
                    {[...(tool.faqs || []), ...(guide?.extraFaqs || [])].map((faq, idx) => (
                      <div key={idx} className="py-4">
                        <h3 className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white">
                          {faq.question}
                        </h3>
                        <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300 font-normal leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right Column: Capabilities & Related Tools */}
            <aside className="lg:col-span-5 space-y-8">
              {tool.features && tool.features.length > 0 && (
                <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/40 p-6">
                  <h2 className="text-base sm:text-lg font-bold tracking-[-0.01em] text-slate-900 dark:text-white mb-4">
                    What this tool handles
                  </h2>
                  <ul className="space-y-3">
                    {tool.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300 font-normal leading-relaxed">
                        <CheckCircle2 className="h-4 w-4 text-brand shrink-0 mt-1" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {relatedTools.length > 0 && (
                <div>
                  <h2 className="text-base font-bold text-slate-900 dark:text-white mb-3">
                    Related tools
                  </h2>
                  <div className="divide-y divide-slate-200/80 dark:divide-slate-800 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/30">
                    {relatedTools.map((rel) => (
                      <Link
                        key={rel.slug}
                        href={`/tools/${rel.slug}`}
                        className="group flex items-start justify-between gap-3 p-4 hover:bg-slate-50/80 dark:hover:bg-slate-900/60 transition-colors duration-150"
                      >
                        <div className="min-w-0">
                          <div className="text-sm font-semibold text-slate-900 dark:text-white group-hover:text-brand transition-colors">
                            {rel.name}
                          </div>
                          <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-1">
                            {rel.tagline}
                          </div>
                        </div>
                        <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-brand shrink-0 mt-0.5 transition-colors" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </aside>
          </div>
        )}
      </section>
    </div>
  );
}
