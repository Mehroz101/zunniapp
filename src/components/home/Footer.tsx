import React from 'react';
import Link from 'next/link';
import { Lock, ArrowUpRight } from 'lucide-react';
import { BrandLogo } from '@/components/brand/BrandLogo';
import { FooterNewsletter } from './FooterNewsletter';

export function Footer() {
  return (
    <footer className="relative bg-white dark:bg-[#05070c] text-slate-600 dark:text-slate-400 transition-colors duration-200">
      <div className="h-[1px] w-full bg-slate-200 dark:bg-slate-800" />

      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 pt-14 sm:pt-16">
        {/* Newsletter Band */}
        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/40 p-6 sm:p-10 mb-14">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-950 dark:text-white leading-[1.2]">
                Stay updated on new tools
              </h3>
              <p className="mt-2.5 max-w-xl text-sm sm:text-base text-slate-600 dark:text-slate-300 font-normal leading-relaxed">
                Get occasional email updates when we add new utilities, calculators, and articles to the site.
              </p>
            </div>

            <div className="lg:col-span-5">
              <FooterNewsletter />
            </div>
          </div>
        </div>

        {/* Footer Links Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10 lg:gap-8 pb-14">
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="inline-flex items-center">
              <BrandLogo size={30} />
            </Link>
            <p className="max-w-sm text-xs sm:text-[13px] leading-relaxed text-slate-500 dark:text-slate-400 font-normal">
              TOOLty offers free online developer tools, format converters, SEO checkers, and calculators that run directly in your browser without requiring an account.
            </p>
          </div>

          <div>
            <h4 className="mb-4 text-xs font-bold text-slate-900 dark:text-slate-100">
              Tools &amp; Converters
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link href="/tools/html-to-python-ast" className="text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">
                  HTML to Python Converter
                </Link>
              </li>
              <li>
                <Link href="/tools/json-to-yaml" className="text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">
                  JSON to YAML Converter
                </Link>
              </li>
              <li>
                <Link href="/tools/sql-to-schema-orm" className="text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">
                  SQL to Schema ORM
                </Link>
              </li>
              <li>
                <Link href="/tools/js-to-ts" className="text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">
                  JS to TypeScript
                </Link>
              </li>
              <li>
                <Link href="/tools/css-to-html" className="text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">
                  CSS to HTML
                </Link>
              </li>
              <li>
                <Link href="/tools/base64-to-text" className="text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">
                  Base64 Decoder
                </Link>
              </li>
              <li>
                <Link href="/tools/ascii-to-hex" className="text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">
                  ASCII to Hex Converter
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-xs font-bold text-slate-900 dark:text-slate-100">
              Calculators &amp; Categories
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link href="/calculators/finance" className="text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">
                  Financial Calculators
                </Link>
              </li>
              <li>
                <Link href="/calculators/scientific" className="text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">
                  Scientific Calculators
                </Link>
              </li>
              <li>
                <Link href="/calculators" className="text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">
                  All Calculators
                </Link>
              </li>
              <li>
                <Link href="/tools" className="text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">
                  Developer &amp; SEO Tools
                </Link>
              </li>
              <li>
                <Link href="/tools" className="font-semibold text-[#FF8A00] hover:underline inline-block pt-1">
                  Browse All Tools
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-xs font-bold text-slate-900 dark:text-slate-100">
              Blog &amp; Reference
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link href="/blog" className="text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/news" className="text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">
                  News &amp; Updates
                </Link>
              </li>
              <li>
                <Link href="/glossary" className="text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">
                  Glossary
                </Link>
              </li>
              <li>
                <Link href="/compare" className="text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">
                  Tool Comparisons
                </Link>
              </li>
              <li>
                <Link href="/sitemap.xml" className="text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">
                  Sitemap
                </Link>
              </li>
              <li>
                <Link href="/rss.xml" className="text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">
                  RSS Feed
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-xs font-bold text-slate-900 dark:text-slate-100">
              Company
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link href="/privacy" className="text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <a
                  href="mailto:contact@toolty.online"
                  className="text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
                >
                  Contact Support
                </a>
              </li>
              <li className="pt-2">
                <a
                  href="https://aiiseverythingdashboard.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800/80 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 transition-colors text-[11px] font-medium"
                >
                  <Lock className="w-3 h-3 text-[#FF8A00]" />
                  <span>Admin Panel</span>
                  <ArrowUpRight className="w-3 h-3 text-slate-400" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-200 dark:border-slate-800 py-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <p>© {new Date().getFullYear()} TOOLty. Free online tools and calculators.</p>

          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-slate-900 dark:hover:text-white transition-colors">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-slate-900 dark:hover:text-white transition-colors">
              Terms
            </Link>
            <Link href="/sitemap.xml" className="hover:text-slate-900 dark:hover:text-white transition-colors">
              Sitemap
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TOOLty on X (Twitter)"
              className="min-h-[44px] min-w-[44px] flex items-center justify-center p-2 rounded-lg text-slate-500 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/80 transition-colors"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>

            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TOOLty on GitHub"
              className="min-h-[44px] min-w-[44px] flex items-center justify-center p-2 rounded-lg text-slate-500 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/80 transition-colors"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
              </svg>
            </a>

            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TOOLty on LinkedIn"
              className="min-h-[44px] min-w-[44px] flex items-center justify-center p-2 rounded-lg text-slate-500 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/80 transition-colors"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.45a1.63 1.63 0 1 0 1.63 1.63c0-.9-.73-1.63-1.63-1.63z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
