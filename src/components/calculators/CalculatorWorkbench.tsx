'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  RotateCcw,
  Copy,
  Check,
  ChevronRight,
} from 'lucide-react';
import { CALCULATORS_REGISTRY, type CalculatorDefinition } from '@/lib/config/calculators';
import { getCalculatorGuide } from '@/lib/config/calculatorGuides';

interface CalculatorWorkbenchProps {
  slug: string;
  calculator?: CalculatorDefinition;
}

export function CalculatorWorkbench({ slug, calculator: propCalc }: CalculatorWorkbenchProps) {
  const calculator = propCalc || CALCULATORS_REGISTRY[slug];
  const guide = calculator ? getCalculatorGuide(calculator.slug) : undefined;

  const initialInputs = useMemo(() => {
    if (!calculator) return {};
    const map: Record<string, any> = {};
    calculator.fields.forEach((f) => {
      map[f.id] = f.defaultValue;
    });
    return map;
  }, [calculator]);

  const [inputs, setInputs] = useState<Record<string, any>>(initialInputs);
  const [copied, setCopied] = useState(false);

  const result = useMemo(() => {
    if (!calculator) {
      return {
        primaryValue: 'Calculation Pending',
        primaryLabel: 'Result',
        primarySubtext: 'Please adjust input fields',
        summary: [],
        breakdown: [],
      };
    }
    try {
      return calculator.calculate(inputs);
    } catch {
      return {
        primaryValue: 'Calculation Pending',
        primaryLabel: 'Result',
        primarySubtext: 'Please adjust input fields',
        summary: [],
        breakdown: [],
      };
    }
  }, [calculator, inputs]);

  if (!calculator) {
    return (
      <div className="py-20 text-center">
        <h2 className="text-xl font-bold">Calculator not found</h2>
        <Link href="/calculators" className="text-brand hover:underline mt-2 inline-block">
          Return to calculators directory
        </Link>
      </div>
    );
  }

  const handleChange = (id: string, value: any) => {
    setInputs((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  const handleReset = () => {
    setInputs(initialInputs);
  };

  const handleCopySummary = async () => {
    const lines = [
      `${calculator.title} Summary`,
      `${result.primaryLabel}: ${result.primaryValue}`,
      result.primarySubtext ? result.primarySubtext : '',
      '',
      ...result.summary.map((s) => `${s.label}: ${s.value}`),
      '',
      `Calculated on TOOLty (${window.location.href})`,
    ].filter(Boolean);

    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback
    }
  };

  return (
    <div className="w-full">
      {/* Top Breadcrumb Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <Link
          href="/calculators"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-brand dark:text-slate-400 transition-colors duration-150"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>All calculators</span>
        </Link>

        <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
          {calculator.categoryLabel}
        </span>
      </div>

      {/* Header */}
      <header className="mb-10 max-w-3xl">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] leading-[1.12] text-slate-950 dark:text-white">
          {calculator.title}
        </h1>
        <p className="mt-3 text-[15px] sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
          {calculator.description}
        </p>
        {guide?.headerNote && (
          <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
            {guide.headerNote}
          </p>
        )}
      </header>

      {/* Main Two-Column Grid: Mobile (Inputs -> Summary -> Reference) | Desktop (Inputs + Reference left | Sticky Result Summary right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Left Row 1: Inputs */}
        <div className="lg:col-span-6 xl:col-span-7 lg:col-start-1 lg:row-start-1 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-surface p-6 sm:p-7">
          <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800 mb-6">
            <h2 className="text-base font-bold text-slate-950 dark:text-white">
              Inputs
            </h2>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors duration-150 cursor-pointer"
              title="Reset fields to defaults"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset</span>
            </button>
          </div>

          <div className="space-y-6">
            {calculator.fields.map((field) => {
              const val = inputs[field.id] ?? field.defaultValue;

              return (
                <div key={field.id} className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <label
                      htmlFor={field.id}
                      className="text-sm font-semibold text-slate-900 dark:text-slate-200"
                    >
                      {field.label}
                    </label>
                    {field.type === 'slider' && (
                      <span className="font-mono text-xs font-semibold text-slate-800 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded tabular-nums">
                        {val} {field.unit}
                      </span>
                    )}
                  </div>

                  {field.type === 'slider' ? (
                    <div className="space-y-1.5">
                      <input
                        id={field.id}
                        type="range"
                        min={field.min}
                        max={field.max}
                        step={field.step || 1}
                        value={val}
                        onChange={(e) => handleChange(field.id, Number(e.target.value))}
                        className="w-full h-2 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-brand"
                      />
                      <div className="flex justify-between text-[11px] font-mono text-slate-400 dark:text-slate-500 tabular-nums">
                        <span>{field.min} {field.unit}</span>
                        <span>{field.max} {field.unit}</span>
                      </div>
                    </div>
                  ) : field.type === 'select' ? (
                    <select
                      id={field.id}
                      value={val}
                      onChange={(e) => handleChange(field.id, e.target.value)}
                      className="w-full min-h-[44px] rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-canvas px-4 py-2.5 text-sm font-medium text-slate-900 dark:text-white outline-none focus:border-brand cursor-pointer"
                    >
                      {field.options?.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <div className="relative flex items-center">
                      <input
                        id={field.id}
                        type={typeof field.defaultValue === 'number' ? 'number' : 'text'}
                        value={val}
                        min={field.min}
                        max={field.max}
                        step={field.step}
                        onChange={(e) =>
                          handleChange(
                            field.id,
                            typeof field.defaultValue === 'number' ? Number(e.target.value) : e.target.value
                          )
                        }
                        className="w-full min-h-[44px] rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-canvas px-4 py-2.5 text-sm font-mono font-medium text-slate-900 dark:text-white placeholder-slate-400 outline-none focus:border-brand tabular-nums"
                      />
                      {field.unit && (
                        <span className="absolute right-3.5 text-xs font-mono font-medium text-slate-400 dark:text-slate-500">
                          {field.unit}
                        </span>
                      )}
                    </div>
                  )}

                  {field.description && (
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                      {field.description}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column (Spans Input + Reference Height): Sticky Result Summary */}
        <aside className="lg:col-span-6 xl:col-span-5 lg:col-start-7 xl:col-start-8 lg:row-start-1 lg:row-span-2 lg:sticky lg:top-24 space-y-6">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-surface p-6 sm:p-7 space-y-6">
            <div>
              <span className="text-sm font-medium text-slate-600 dark:text-slate-300">
                {result.primaryLabel}
              </span>
              <div className="mt-1.5 text-4xl sm:text-[42px] font-extrabold font-mono tracking-tight text-slate-950 dark:text-white tabular-nums leading-tight">
                {result.primaryValue}
              </div>
              {result.primarySubtext && (
                <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                  {result.primarySubtext}
                </p>
              )}
            </div>

            {result.breakdown && result.breakdown.length > 0 && (
              <div className="pt-5 border-t border-slate-200 dark:border-slate-800 space-y-3">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
                  <span>Breakdown</span>
                  <span className="font-mono text-slate-500 tabular-nums">100%</span>
                </div>

                <div className="flex h-2.5 w-full rounded-full overflow-hidden bg-slate-200 dark:bg-slate-800">
                  {result.breakdown.map((item, idx) => (
                    <div
                      key={idx}
                      style={{ width: `${Math.max(4, item.percentage)}%` }}
                      className={`h-full ${item.color || 'bg-brand'} transition-colors duration-150`}
                      title={`${item.label}: ${item.percentage}%`}
                    />
                  ))}
                </div>

                <div className="flex flex-wrap gap-3 text-xs text-slate-600 dark:text-slate-400">
                  {result.breakdown.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-1.5">
                      <span className={`h-2.5 w-2.5 rounded-full ${item.color || 'bg-brand'}`} />
                      <span>{item.label}:</span>
                      <strong className="font-mono text-slate-900 dark:text-slate-200 tabular-nums">
                        {item.amount || `${item.percentage}%`}
                      </strong>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {result.summary && result.summary.length > 0 && (
              <div className="pt-5 border-t border-slate-200 dark:border-slate-800">
                <h3 className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-3">
                  Summary details
                </h3>
                <div className="divide-y divide-slate-200/80 dark:divide-slate-800">
                  {result.summary.map((row, idx) => (
                    <div key={idx} className="py-2.5 flex items-center justify-between text-xs sm:text-sm gap-4">
                      <span className="text-slate-600 dark:text-slate-400">{row.label}</span>
                      <span className="font-mono font-semibold text-slate-950 dark:text-white text-right tabular-nums">
                        {row.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={handleCopySummary}
              className="w-full min-h-[42px] inline-flex items-center justify-center gap-2 rounded-xl bg-slate-950 hover:bg-slate-800 dark:bg-brand dark:hover:bg-brand-hover text-white dark:text-slate-950 px-4 py-2.5 text-xs font-bold transition-colors duration-150 cursor-pointer whitespace-nowrap"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 shrink-0" />
                  <span className="whitespace-nowrap">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 shrink-0" />
                  <span className="whitespace-nowrap">Copy summary</span>
                </>
              )}
            </button>
          </div>

          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-surface p-5 flex items-center justify-between gap-4">
            <div className="space-y-0.5">
              <p className="text-xs font-semibold text-slate-900 dark:text-white">
                Explore more calculators
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Finance, health, math, and science tools.
              </p>
            </div>
            <Link
              href="/calculators"
              className="shrink-0 inline-flex items-center gap-1 text-xs font-semibold text-brand hover:underline"
            >
              <span>All calculators</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </aside>

        {/* Left Row 2: Overview, Formulas, Usage & FAQs */}
        <div className="lg:col-span-6 xl:col-span-7 lg:col-start-1 lg:row-start-2 pt-8 border-t border-slate-200 dark:border-slate-800 space-y-12">
          {guide && (
            <section className="space-y-6 max-w-[68ch]">
              <div className="space-y-3.5">
                <h2 className="text-xl font-bold tracking-[-0.02em] text-slate-900 dark:text-white">
                  {guide.overviewTitle}
                </h2>
                {guide.overviewParagraphs.map((paragraph, idx) => (
                  <p key={idx} className="text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </div>

              {guide.practicalNotes.length > 0 && (
                <div className="space-y-2.5">
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    {guide.notesTitle}
                  </h3>
                  <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed list-disc pl-5">
                    {guide.practicalNotes.map((note, idx) => (
                      <li key={idx}>{note}</li>
                    ))}
                  </ul>
                </div>
              )}
            </section>
          )}

          {/* Calculation Steps & Formulas */}
          <section className="space-y-4">
            <h2 className="text-xl font-bold tracking-[-0.02em] text-slate-900 dark:text-white">
              Formulas and calculation steps
            </h2>
            <div className="divide-y divide-slate-200 dark:divide-slate-800 border-t border-b border-slate-200 dark:border-slate-800 max-w-[68ch]">
              {calculator.formulaSteps.map((fStep) => (
                <div key={fStep.step} className="py-5 space-y-2">
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-mono text-xs font-bold text-brand tabular-nums">
                      {fStep.step}.
                    </span>
                    <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                      {fStep.title}
                    </h3>
                  </div>
                  <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 px-3.5 py-2 font-mono text-xs text-slate-800 dark:text-slate-200 overflow-x-auto">
                    <code>{fStep.formula}</code>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {fStep.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* How to Use */}
          {calculator.usageGuide.length > 0 && (
            <section className="space-y-4">
              <h2 className="text-xl font-bold tracking-[-0.02em] text-slate-900 dark:text-white">
                How to use this calculator
              </h2>
              <ol className="space-y-4 max-w-[68ch]">
                {calculator.usageGuide.map((uStep) => (
                  <li
                    key={uStep.step}
                    className="flex items-start gap-4 pb-4 border-b border-slate-100 dark:border-slate-800/70 last:border-b-0 last:pb-0"
                  >
                    <span className="shrink-0 w-7 h-7 rounded-lg bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-200 text-xs font-bold flex items-center justify-center tabular-nums">
                      {uStep.step}
                    </span>
                    <div className="space-y-1">
                      <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                        {uStep.title}
                      </h3>
                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {uStep.text}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {/* Frequently Asked Questions */}
          {(calculator.faqs.length > 0 || (guide?.extraFaqs && guide.extraFaqs.length > 0)) && (
            <section className="space-y-4">
              <h2 className="text-xl font-bold tracking-[-0.02em] text-slate-900 dark:text-white">
                Common questions
              </h2>
              <div className="divide-y divide-slate-200 dark:divide-slate-800 border-t border-b border-slate-200 dark:border-slate-800 max-w-[68ch]">
                {[...calculator.faqs, ...(guide?.extraFaqs || [])].map((faq, idx) => (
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
      </div>
    </div>
  );
}
