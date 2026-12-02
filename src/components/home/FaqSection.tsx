'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface FaqItem {
  question: string;
  answer: string;
}

const FAQS: FaqItem[] = [
  {
    question: 'Do these tools upload my data to an external server?',
    answer:
      'Client-side utilities such as Base64 decoding, JWT inspection, regex testing, JSON formatting, and calculators run directly inside your browser so your inputs stay on your device.',
  },
  {
    question: 'Are the calculators and developer utilities free to use?',
    answer:
      'Yes. All converters, SEO checkers, financial calculators, and scientific calculators on TOOLty are free to use without subscriptions or paywalls.',
  },
  {
    question: 'Do I need to create an account or sign in?',
    answer:
      'No account or API key is required. You can open any page, run a calculation or conversion, and copy your output right away.',
  },
  {
    question: 'What types of tools and calculators are included?',
    answer:
      'You can switch between HTML, CSS, JSON, YAML, SVG, SQL, and TypeScript converters, SEO tools like robots.txt and XML sitemap generators, and 19+ financial, physics, health, and math calculators.',
  },
  {
    question: 'Can I read practical tutorials and updates alongside the tools?',
    answer:
      'Yes. Visit the Blog section in the top navigation for walkthroughs, comparisons, glossary definitions, and updates.',
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      className="bg-white dark:bg-[#05070c] border-t border-slate-200/80 dark:border-slate-800/80 px-4 sm:px-8 lg:px-12 py-16 sm:py-24 transition-colors duration-200"
      id="faqs"
    >
      <div className="mx-auto max-w-4xl">
        <div className="mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-slate-900 dark:text-slate-50">
            Frequently asked questions
          </h2>
          <p className="mt-2.5 text-slate-600 dark:text-slate-300 font-normal leading-relaxed text-[15px] sm:text-base">
            Common answers about privacy, accounts, and how the tools work.
          </p>
        </div>

        <div className="space-y-3">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={faq.question}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/40 overflow-hidden transition-colors"
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between p-5 sm:p-6 text-left cursor-pointer hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors"
                >
                  <span className="text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-100 pr-4">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#FF8A00] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 sm:px-6 sm:pb-6 text-sm leading-relaxed text-slate-600 dark:text-slate-400 border-t border-slate-100 dark:border-slate-800 pt-4">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
