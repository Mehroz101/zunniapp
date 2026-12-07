import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

export interface GuideStep {
  title: string;
  description: string;
}

export interface GuideFaq {
  question: string;
  answer: string;
}

export interface GuideReferenceTable {
  title: string;
  headers: string[];
  rows: string[][];
}

export interface GuideRelatedLink {
  href: string;
  label: string;
}

interface ConverterGuideSectionProps {
  aboutTitle: string;
  aboutParagraphs: string[];
  stepsTitle?: string;
  steps: GuideStep[];
  faqs: GuideFaq[];
  referenceTable?: GuideReferenceTable;
  relatedLinks?: GuideRelatedLink[];
}

export function ConverterGuideSection({
  aboutTitle,
  aboutParagraphs,
  stepsTitle = 'How to use this converter',
  steps,
  faqs,
  referenceTable,
  relatedLinks = [],
}: ConverterGuideSectionProps) {
  return (
    <div className="mt-14 pt-10 border-t border-slate-200 dark:border-slate-800 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
      {/* Main Reference Column */}
      <div className="lg:col-span-8 space-y-12">
        <section className="space-y-4">
          <h2 className="text-xl font-bold tracking-[-0.02em] text-slate-900 dark:text-white">
            {aboutTitle}
          </h2>
          <div className="space-y-4 max-w-[68ch] text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">
            {aboutParagraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </section>

        {steps.length > 0 && (
          <section className="space-y-4">
            <h2 className="text-xl font-bold tracking-[-0.02em] text-slate-900 dark:text-white">
              {stepsTitle}
            </h2>
            <ol className="space-y-4 max-w-[68ch]">
              {steps.map((step, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-4 pb-4 border-b border-slate-100 dark:border-slate-800/70 last:border-b-0 last:pb-0"
                >
                  <span className="shrink-0 w-7 h-7 rounded-lg bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-200 text-xs font-bold flex items-center justify-center tabular-nums">
                    {idx + 1}
                  </span>
                  <div className="space-y-1">
                    <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                      {step.title}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        )}

        {referenceTable && referenceTable.rows.length > 0 && (
          <section className="space-y-4">
            <h2 className="text-xl font-bold tracking-[-0.02em] text-slate-900 dark:text-white">
              {referenceTable.title}
            </h2>
            <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60">
                    {referenceTable.headers.map((header, i) => (
                      <th
                        key={i}
                        className="px-4 py-3 font-semibold text-slate-800 dark:text-slate-200"
                      >
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {referenceTable.rows.map((row, rowIdx) => (
                    <tr
                      key={rowIdx}
                      className="hover:bg-slate-50/70 dark:hover:bg-slate-900/40 transition-colors duration-150"
                    >
                      {row.map((cell, cellIdx) => (
                        <td
                          key={cellIdx}
                          className={`px-4 py-2.5 text-slate-600 dark:text-slate-300 ${
                            cellIdx > 0 ? 'font-mono text-xs tabular-nums' : 'font-medium text-slate-900 dark:text-slate-100'
                          }`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {faqs.length > 0 && (
          <section className="space-y-4">
            <h2 className="text-xl font-bold tracking-[-0.02em] text-slate-900 dark:text-white">
              Common questions
            </h2>
            <div className="divide-y divide-slate-200 dark:divide-slate-800 border-t border-b border-slate-200 dark:border-slate-800 max-w-[68ch]">
              {faqs.map((faq, idx) => (
                <div key={idx} className="py-5 space-y-1.5">
                  <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                    {faq.question}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Sidebar Column */}
      <aside className="lg:col-span-4 space-y-8">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/40 p-6 space-y-3">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">
            Browser processing
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Encoding and conversion run locally inside your browser tab without storing or transmitting your input.
          </p>
        </div>

        {relatedLinks.length > 0 && (
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-surface p-6 space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              Related converters
            </h3>
            <ul className="divide-y divide-slate-100 dark:divide-slate-800/80">
              {relatedLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group flex items-center justify-between py-2.5 text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-brand active:opacity-80 transition-colors duration-150"
                  >
                    <span>{item.label}</span>
                    <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-brand transition-colors duration-150 shrink-0" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </aside>
    </div>
  );
}
