'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  Trash2,
  Copy,
  Check,
  TrendingUp,
  TrendingDown,
  ChevronRight,
} from 'lucide-react';
import { getCalculatorGuide } from '@/lib/config/calculatorGuides';

export interface CmsCalculatorData {
  title?: string;
  description?: string;
  articleContent?: string;
  faqItems?: Array<{ question: string; answer: string }>;
}

interface AutoLoanTradeInWorkbenchProps {
  cmsData?: CmsCalculatorData | null;
}

export function AutoLoanTradeInWorkbench({ cmsData }: AutoLoanTradeInWorkbenchProps) {
  const [tradeValue, setTradeValue] = useState<number>(15000);
  const [loanPayoff, setLoanPayoff] = useState<number>(11000);
  const [newPrice, setNewPrice] = useState<number>(32000);
  const [taxRate, setTaxRate] = useState<number>(6);
  const [downPayment, setDownPayment] = useState<number>(1000);

  const [copied, setCopied] = useState<boolean>(false);
  const guide = getCalculatorGuide('auto-loan-trade-in-equity-calculator');

  const math = useMemo(() => {
    const vTrade = Math.max(0, Number(tradeValue) || 0);
    const bLoan = Math.max(0, Number(loanPayoff) || 0);
    const pNew = Math.max(0, Number(newPrice) || 0);
    const tRate = Math.max(0, Number(taxRate) || 0);
    const dCash = Math.max(0, Number(downPayment) || 0);

    const eNet = vTrade - bLoan;
    const isPositiveEquity = eNet >= 0;
    const pTaxable = Math.max(0, pNew - vTrade);
    const tNet = pTaxable * (tRate / 100);
    const tSaved = Math.min(pNew, vTrade) * (tRate / 100);
    const pFinanced = Math.max(0, pNew + tNet - eNet - dCash);

    return {
      vTrade,
      bLoan,
      pNew,
      tRate,
      dCash,
      eNet,
      isPositiveEquity,
      pTaxable,
      tNet,
      tSaved,
      pFinanced,
    };
  }, [tradeValue, loanPayoff, newPrice, taxRate, downPayment]);

  const handleReset = () => {
    setTradeValue(15000);
    setLoanPayoff(11000);
    setNewPrice(32000);
    setTaxRate(6);
    setDownPayment(1000);
  };

  const handleCopyResult = async () => {
    const lines = [
      'Auto Loan Trade-In Equity Calculator Result',
      `Final Net Financed Principal: $${math.pFinanced.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      `Net Trade-In Equity: ${math.isPositiveEquity ? '+' : '-'}$${Math.abs(math.eNet).toLocaleString('en-US', { minimumFractionDigits: 2 })} (${math.isPositiveEquity ? 'Positive Equity' : 'Negative Equity Rollover'})`,
      `Sales Tax Saved: $${math.tSaved.toLocaleString('en-US', { minimumFractionDigits: 2 })}`,
      `Net Sales Tax Owed: $${math.tNet.toLocaleString('en-US', { minimumFractionDigits: 2 })}`,
      `Taxable Base Price: $${math.pTaxable.toLocaleString('en-US', { minimumFractionDigits: 2 })}`,
      `Dealer Trade-In Value: $${math.vTrade.toLocaleString('en-US', { minimumFractionDigits: 2 })}`,
      `Current Loan Payoff: $${math.bLoan.toLocaleString('en-US', { minimumFractionDigits: 2 })}`,
      `New Vehicle Price: $${math.pNew.toLocaleString('en-US', { minimumFractionDigits: 2 })}`,
      `Cash Down Payment: $${math.dCash.toLocaleString('en-US', { minimumFractionDigits: 2 })}`,
      '',
      `Calculated via TOOLty (${typeof window !== 'undefined' ? window.location.href : 'https://toolty.online'})`,
    ];

    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback
    }
  };

  const defaultFaqs = [
    {
      question: 'What is the difference between positive and negative equity on a trade-in?',
      answer:
        'Positive equity occurs when your dealer trade-in offer is higher than your remaining loan balance, acting like an extra down payment. Negative equity means you owe more than the trade-in value, so the remaining difference either comes out of pocket or gets rolled into your next loan.',
    },
    {
      question: 'How does the state sales tax trade-in credit work?',
      answer:
        'In most US states (over 42 states), sales tax applies only to the difference between the new vehicle price and your trade-in allowance (P_new - V_trade). On a $32,000 car with a $15,000 trade-in at 6% tax, you pay tax on $17,000 ($1,020) rather than $32,000 ($1,920), saving $900.',
    },
    {
      question: 'Can I trade in a vehicle if I owe more than it is worth?',
      answer:
        'Yes. Dealerships regularly roll negative equity into new financing within lender Loan-to-Value caps (often 120% to 140%). Just keep in mind that rolling debt increases interest charges and loan-to-value risk early in the loan.',
    },
    {
      question: 'How do I find my exact auto loan payoff amount?',
      answer:
        'Sign in to your lender portal or call customer support to request a 10-day payoff quote. It includes the remaining principal plus daily interest accrued while the dealer clears the lien.',
    },
    {
      question: 'Should I trade in or sell privately?',
      answer:
        'Private buyers often pay 10% to 20% more than dealer trade-in offers, but trading in handles loan payoff and title release immediately and qualifies for state sales tax savings that often narrow the net gap.',
    },
  ];

  const activeFaqs = cmsData?.faqItems && cmsData.faqItems.length > 0 ? cmsData.faqItems : defaultFaqs;

  return (
    <div className="w-full">
      {/* Breadcrumbs & Header */}
      <div className="mb-10 max-w-3xl">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-6">
          <Link href="/" className="hover:text-brand transition-colors duration-150">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <Link href="/calculators/finance" className="hover:text-brand transition-colors duration-150">
            Finance calculators
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <span className="text-slate-900 dark:text-slate-100 font-medium truncate">
            Auto Loan Trade-In Equity Calculator
          </span>
        </nav>

        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] leading-[1.12] text-slate-950 dark:text-white">
          Auto Loan Trade-In Equity Calculator
        </h1>
        <p className="mt-3 text-[15px] sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
          Calculate your net trade-in equity, state sales tax credit savings, and final amount to finance before heading to the dealership.
        </p>
        {guide?.headerNote && (
          <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
            {guide.headerNote}
          </p>
        )}
      </div>

      {/* Two-Column Calculator Workspace: Mobile (Inputs -> Summary -> Reference) | Desktop (Inputs + Reference left | Sticky Result Summary right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Left Row 1: Input Form */}
        <div className="lg:col-span-6 lg:col-start-1 lg:row-start-1 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-surface p-6 sm:p-7">
          <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800 mb-6">
            <h2 className="text-base font-bold text-slate-950 dark:text-white">
              Vehicle &amp; loan inputs
            </h2>

            <button
              type="button"
              onClick={handleReset}
              className="p-2 rounded-lg text-slate-400 hover:text-slate-700 dark:text-slate-500 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 active:scale-[0.98] disabled:opacity-50 transition-colors duration-150 cursor-pointer"
              title="Reset inputs to defaults"
              aria-label="Reset inputs"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-5">
            <div className="space-y-1.5">
              <label htmlFor="vTrade" className="block text-sm font-semibold text-slate-800 dark:text-slate-200">
                Dealer Trade-In Market Value ($)
              </label>
              <input
                id="vTrade"
                type="number"
                min="0"
                step="500"
                value={tradeValue}
                onChange={(e) => setTradeValue(Number(e.target.value))}
                placeholder="15000"
                className="w-full min-h-[44px] rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-canvas px-4 py-2.5 text-sm font-mono font-medium text-slate-900 dark:text-white placeholder-slate-400 outline-none focus:border-brand tabular-nums"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="bLoan" className="block text-sm font-semibold text-slate-800 dark:text-slate-200">
                Current Auto Loan Payoff Balance ($)
              </label>
              <input
                id="bLoan"
                type="number"
                min="0"
                step="500"
                value={loanPayoff}
                onChange={(e) => setLoanPayoff(Number(e.target.value))}
                placeholder="11000"
                className="w-full min-h-[44px] rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-canvas px-4 py-2.5 text-sm font-mono font-medium text-slate-900 dark:text-white placeholder-slate-400 outline-none focus:border-brand tabular-nums"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="pNew" className="block text-sm font-semibold text-slate-800 dark:text-slate-200">
                New Vehicle Purchase Price ($)
              </label>
              <input
                id="pNew"
                type="number"
                min="0"
                step="500"
                value={newPrice}
                onChange={(e) => setNewPrice(Number(e.target.value))}
                placeholder="32000"
                className="w-full min-h-[44px] rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-canvas px-4 py-2.5 text-sm font-mono font-medium text-slate-900 dark:text-white placeholder-slate-400 outline-none focus:border-brand tabular-nums"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="tRate" className="block text-sm font-semibold text-slate-800 dark:text-slate-200">
                State Sales Tax Rate (%)
              </label>
              <input
                id="tRate"
                type="number"
                min="0"
                max="25"
                step="0.1"
                value={taxRate}
                onChange={(e) => setTaxRate(Number(e.target.value))}
                placeholder="6"
                className="w-full min-h-[44px] rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-canvas px-4 py-2.5 text-sm font-mono font-medium text-slate-900 dark:text-white placeholder-slate-400 outline-none focus:border-brand tabular-nums"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="dCash" className="block text-sm font-semibold text-slate-800 dark:text-slate-200">
                Additional Cash Down Payment ($)
              </label>
              <input
                id="dCash"
                type="number"
                min="0"
                step="100"
                value={downPayment}
                onChange={(e) => setDownPayment(Number(e.target.value))}
                placeholder="1000"
                className="w-full min-h-[44px] rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-canvas px-4 py-2.5 text-sm font-mono font-medium text-slate-900 dark:text-white placeholder-slate-400 outline-none focus:border-brand tabular-nums"
              />
            </div>
          </div>
        </div>

        {/* Right Pane (Spans Input + Reference Height): Sticky Result Card */}
        <aside className="lg:col-span-6 lg:col-start-7 lg:row-start-1 lg:row-span-2 lg:sticky lg:top-24 space-y-6">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-surface p-6 sm:p-7 space-y-6">
          <div className="flex items-center justify-between gap-2 pb-4 border-b border-slate-200 dark:border-slate-800">
            <h2 className="text-base font-bold text-slate-950 dark:text-white">
              Financing summary
            </h2>

            <button
              type="button"
              onClick={handleCopyResult}
              className="px-3.5 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 dark:bg-brand dark:hover:bg-brand-hover text-white dark:text-slate-950 text-xs font-semibold transition-colors duration-150 inline-flex items-center gap-1.5 cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy result'}</span>
            </button>
          </div>

          <div>
            <span className="text-sm font-medium text-slate-600 dark:text-slate-300">
              Final net amount to finance
            </span>
            <div className="mt-1.5 text-4xl sm:text-[42px] font-extrabold font-mono text-slate-950 dark:text-white tracking-tight tabular-nums leading-tight">
              ${math.pFinanced.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </div>
            <div className="mt-3">
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold font-mono tabular-nums border ${
                  math.isPositiveEquity
                    ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800/60'
                    : 'bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-400 border-rose-200 dark:border-rose-800/60'
                }`}
              >
                {math.isPositiveEquity ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
                <span>
                  {math.isPositiveEquity ? '+' : '-'}${Math.abs(math.eNet).toLocaleString('en-US', { minimumFractionDigits: 2 })} (
                  {math.isPositiveEquity ? 'Positive equity applied' : 'Negative equity rolled in'})
                </span>
              </span>
            </div>
          </div>

          {/* 4 Key Metrics */}
          <div className="grid grid-cols-2 gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
            <div className="p-3.5 rounded-xl bg-white dark:bg-canvas border border-slate-200 dark:border-slate-800">
              <span className="text-xs text-slate-500 dark:text-slate-400 block">
                Sales tax saved
              </span>
              <span className="text-sm font-bold text-emerald-600 dark:text-emerald-400 font-mono tabular-nums mt-0.5 block">
                ${math.tSaved.toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </span>
            </div>

            <div className="p-3.5 rounded-xl bg-white dark:bg-canvas border border-slate-200 dark:border-slate-800">
              <span className="text-xs text-slate-500 dark:text-slate-400 block">
                Net sales tax owed
              </span>
              <span className="text-sm font-bold text-slate-900 dark:text-slate-100 font-mono tabular-nums mt-0.5 block">
                ${math.tNet.toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </span>
            </div>

            <div className="p-3.5 rounded-xl bg-white dark:bg-canvas border border-slate-200 dark:border-slate-800">
              <span className="text-xs text-slate-500 dark:text-slate-400 block">
                Taxable base price
              </span>
              <span className="text-sm font-bold text-slate-900 dark:text-slate-100 font-mono tabular-nums mt-0.5 block">
                ${math.pTaxable.toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </span>
            </div>

            <div className="p-3.5 rounded-xl bg-white dark:bg-canvas border border-slate-200 dark:border-slate-800">
              <span className="text-xs text-slate-500 dark:text-slate-400 block">
                Cash down payment
              </span>
              <span className="text-sm font-bold text-slate-900 dark:text-slate-100 font-mono tabular-nums mt-0.5 block">
                -${math.dCash.toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </span>
            </div>
          </div>

          {/* Detailed Itemized Ledger Table */}
          <div className="divide-y divide-slate-200/80 dark:divide-slate-800 text-xs font-mono tabular-nums pt-2">
            <div className="flex justify-between py-2 text-slate-600 dark:text-slate-400">
              <span className="font-sans">New vehicle purchase price</span>
              <span className="font-semibold text-slate-900 dark:text-slate-200">${math.pNew.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
            </div>
            <div className="flex justify-between py-2 text-slate-600 dark:text-slate-400">
              <span className="font-sans">Less trade-in market credit</span>
              <span className="font-semibold text-slate-900 dark:text-slate-200">-${math.vTrade.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
            </div>
            <div className="flex justify-between py-2 text-slate-600 dark:text-slate-400">
              <span className="font-sans">Current loan payoff balance</span>
              <span className="font-semibold text-slate-900 dark:text-slate-200">+${math.bLoan.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
            </div>
            <div className="flex justify-between py-2 text-slate-600 dark:text-slate-400">
              <span className="font-sans">Net sales tax (after trade credit)</span>
              <span className="font-semibold text-slate-900 dark:text-slate-200">+${math.tNet.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
            </div>
            <div className="flex justify-between py-2 text-slate-600 dark:text-slate-400">
              <span className="font-sans">Cash down payment applied</span>
              <span className="font-semibold text-slate-900 dark:text-slate-200">-${math.dCash.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
            </div>
            <div className="flex justify-between pt-3 font-bold text-sm text-slate-950 dark:text-white">
              <span className="font-sans">Total amount to finance</span>
              <span className="text-brand">${math.pFinanced.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
            </div>
          </div>
          </div>

          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-surface p-5 space-y-3">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              Related calculators
            </h3>
            <ul className="divide-y divide-slate-200/80 dark:divide-slate-800">
              <li>
                <Link
                  href="/calculators/loan-calculator"
                  className="group flex items-center justify-between py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-brand transition-colors duration-150"
                >
                  <span>Loan &amp; EMI Calculator</span>
                  <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-brand" />
                </Link>
              </li>
              <li>
                <Link
                  href="/calculators/mathematics-calculator"
                  className="group flex items-center justify-between py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-brand transition-colors duration-150"
                >
                  <span>Percentage &amp; Math Calculator</span>
                  <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-brand" />
                </Link>
              </li>
              <li>
                <Link
                  href="/calculators"
                  className="group flex items-center justify-between py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-brand transition-colors duration-150"
                >
                  <span>Browse all calculators</span>
                  <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-brand" />
                </Link>
              </li>
            </ul>
          </div>
        </aside>

        {/* Left Row 2: Reference Guide */}
        <section className="lg:col-span-6 lg:col-start-1 lg:row-start-2 pt-8 border-t border-slate-200 dark:border-slate-800 space-y-12">
          {cmsData?.articleContent ? (
            <div
              className="prose prose-slate dark:prose-invert max-w-[68ch] text-slate-700 dark:text-slate-300 leading-relaxed font-normal"
              dangerouslySetInnerHTML={{ __html: cmsData.articleContent }}
            />
          ) : (
            <div className="space-y-12">
              <div className="space-y-4 max-w-[68ch]">
                <h2 className="text-xl font-bold tracking-[-0.02em] text-slate-950 dark:text-white">
                  How auto loan trade-in equity works
                </h2>
                <p className="text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed">
                  Trading in a financed vehicle settles your existing loan payoff while applying any remaining allowance toward the next car. Positive equity lowers what you need to borrow, while negative equity rolls the payoff shortfall into your new loan.
                </p>
                <p className="text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed">
                  Once you know your estimated principal, run the numbers through the{' '}
                  <Link href="/calculators/loan-calculator" className="font-semibold text-brand underline hover:opacity-80">
                    Loan &amp; EMI Calculator
                  </Link>{' '}
                  to check monthly payments and interest over the loan term.
                </p>
              </div>

              <div className="space-y-4 max-w-[68ch]">
                <h2 className="text-xl font-bold tracking-[-0.02em] text-slate-950 dark:text-white">
                  State sales tax trade-in credit
                </h2>
                <p className="text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed">
                  In over 42 US states, sales tax is charged only on the difference between the new vehicle price (<code className="font-mono text-xs bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded">P_new</code>) and the trade-in allowance (<code className="font-mono text-xs bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded">V_trade</code>), leaving a taxable base (<code className="font-mono text-xs bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded">P_taxable</code>):
                </p>
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 font-mono text-xs text-slate-900 dark:text-slate-100">
                  P_taxable = max(0, P_new - V_trade)
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  For example, on a $32,000 car with a $15,000 trade-in and 6.0% tax rate, sales tax is assessed on $17,000 ($1,020) rather than $32,000 ($1,920), saving $900 directly in sales tax.
                </p>
              </div>

              <div className="space-y-4 max-w-[68ch]">
                <h2 className="text-xl font-bold tracking-[-0.02em] text-slate-950 dark:text-white">
                  Calculation formulas
                </h2>
                <div className="divide-y divide-slate-200 dark:divide-slate-800 border-t border-b border-slate-200 dark:border-slate-800">
                  {[
                    {
                      title: 'Net trade equity',
                      formula: 'E_net = V_trade - B_loan',
                      note: 'Positive equity lowers the new loan principal; negative equity increases it.',
                    },
                    {
                      title: 'Net sales tax owed',
                      formula: 'T_net = max(0, P_new - V_trade) * (Tax_rate / 100)',
                      note: 'Tax calculated after deducting your trade-in allowance.',
                    },
                    {
                      title: 'Sales tax saved',
                      formula: 'T_saved = min(P_new, V_trade) * (Tax_rate / 100)',
                      note: 'Tax reduction generated by the state trade-in allowance credit.',
                    },
                    {
                      title: 'Final financed principal',
                      formula: 'P_financed = (P_new + T_net) - E_net - D_cash',
                      note: 'Total balance financed after trade-in equity, tax, and cash down.',
                    },
                  ].map((item, idx) => (
                    <div key={idx} className="py-4 space-y-1.5">
                      <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                        {idx + 1}. {item.title}
                      </h3>
                      <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 px-3 py-2 font-mono text-xs text-slate-800 dark:text-slate-200">
                        <code>{item.formula}</code>
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {item.note}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <h2 className="text-xl font-bold tracking-[-0.02em] text-slate-950 dark:text-white">
                  Dealer trade-in vs. private sale
                </h2>
                <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
                  <table className="w-full text-left text-xs sm:text-sm border-collapse">
                    <thead className="bg-slate-50 dark:bg-slate-900/60 text-slate-900 dark:text-white font-semibold border-b border-slate-200 dark:border-slate-800">
                      <tr>
                        <th className="p-3 sm:p-4">Factor</th>
                        <th className="p-3 sm:p-4">Dealer trade-in</th>
                        <th className="p-3 sm:p-4">Private sale</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                      <tr>
                        <td className="p-3 sm:p-4 font-semibold text-slate-900 dark:text-slate-200">Sale price</td>
                        <td className="p-3 sm:p-4 text-slate-600 dark:text-slate-400">Wholesale offer (10-15% lower)</td>
                        <td className="p-3 sm:p-4 text-emerald-600 dark:text-emerald-400 font-medium">Retail value (10-15% higher)</td>
                      </tr>
                      <tr>
                        <td className="p-3 sm:p-4 font-semibold text-slate-900 dark:text-slate-200">Sales tax credit</td>
                        <td className="p-3 sm:p-4 text-emerald-600 dark:text-emerald-400 font-medium">Available in most states</td>
                        <td className="p-3 sm:p-4 text-slate-600 dark:text-slate-400">No sales tax credit</td>
                      </tr>
                      <tr>
                        <td className="p-3 sm:p-4 font-semibold text-slate-900 dark:text-slate-200">Loan payoff</td>
                        <td className="p-3 sm:p-4 text-emerald-600 dark:text-emerald-400 font-medium">Dealer settles lender balance directly</td>
                        <td className="p-3 sm:p-4 text-slate-600 dark:text-slate-400">Seller handles lien release</td>
                      </tr>
                      <tr>
                        <td className="p-3 sm:p-4 font-semibold text-slate-900 dark:text-slate-200">Time to close</td>
                        <td className="p-3 sm:p-4 text-emerald-600 dark:text-emerald-400 font-medium">Same day</td>
                        <td className="p-3 sm:p-4 text-slate-600 dark:text-slate-400">2 to 6 weeks on average</td>
                      </tr>
                      <tr>
                        <td className="p-3 sm:p-4 font-semibold text-slate-900 dark:text-slate-200">Negative equity</td>
                        <td className="p-3 sm:p-4 text-slate-600 dark:text-slate-400">Can roll into new loan</td>
                        <td className="p-3 sm:p-4 text-rose-600 dark:text-rose-400">Requires cash out of pocket</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {guide && (
            <div className="space-y-5 max-w-[68ch]">
              <div className="space-y-3">
                <h2 className="text-xl font-bold tracking-[-0.02em] text-slate-950 dark:text-white">
                  {guide.overviewTitle}
                </h2>
                {guide.overviewParagraphs.map((paragraph, idx) => (
                  <p key={idx} className="text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </div>
              {guide.practicalNotes.length > 0 && (
                <div className="space-y-2">
                  <h3 className="text-base font-bold text-slate-950 dark:text-white">
                    {guide.notesTitle}
                  </h3>
                  <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed list-disc pl-5">
                    {guide.practicalNotes.map((note, idx) => (
                      <li key={idx}>{note}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {/* FAQ List */}
          <div className="space-y-4">
            <h2 className="text-xl font-bold tracking-[-0.02em] text-slate-950 dark:text-white">
              Common questions
            </h2>
            <div className="divide-y divide-slate-200 dark:divide-slate-800 border-t border-b border-slate-200 dark:border-slate-800 max-w-[68ch]">
              {activeFaqs.map((faq, idx) => (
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
          </div>
        </section>
      </div>
    </div>
  );
}
