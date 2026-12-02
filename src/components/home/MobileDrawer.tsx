'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { X, ChevronDown } from 'lucide-react';
import { MEGA_MENUS } from './navData';
import { BrandLogo } from '@/components/brand/BrandLogo';

interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileDrawer({ isOpen, onClose }: MobileDrawerProps) {
  const [expandedSection, setExpandedSection] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden pointer-events-auto">
      <div
        className="fixed inset-0 bg-black/60 dark:bg-black/80 backdrop-blur-sm transition-opacity duration-300"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="fixed top-0 right-0 bottom-0 w-[88vw] max-w-[380px] bg-white dark:bg-[#080d1a] border-l border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col z-50 animate-fadeIn overflow-x-hidden">
        <div className="flex items-center justify-between p-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#060a14]">
          <BrandLogo />
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            aria-label="Close Navigation Menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          <div className="grid grid-cols-2 gap-2">
            <Link
              href="/blog"
              onClick={onClose}
              className="min-h-[44px] flex items-center justify-center p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 font-semibold text-xs hover:border-orange-500/40"
            >
              Blog
            </Link>
            <Link
              href="/calculators"
              onClick={onClose}
              className="min-h-[44px] flex items-center justify-center p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 font-semibold text-xs hover:border-orange-500/40"
            >
              Calculators
            </Link>
          </div>

          <div className="space-y-1">
            {MEGA_MENUS.map((menu) => {
              const isExpanded = expandedSection === menu.key;
              return (
                <div key={menu.key} className="border-b border-slate-100 dark:border-slate-800/80 pb-2">
                  <div className="flex items-center justify-between">
                    <Link
                      href={menu.href}
                      onClick={onClose}
                      className="min-h-[44px] flex items-center flex-1 text-sm font-semibold text-slate-900 dark:text-slate-100 hover:text-[#FF8A00]"
                    >
                      {menu.label}
                    </Link>
                    <button
                      type="button"
                      onClick={() => setExpandedSection(isExpanded ? null : menu.key)}
                      className="min-h-[44px] min-w-[44px] flex items-center justify-center text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
                      aria-label={`Toggle ${menu.label} subcategories`}
                      aria-expanded={isExpanded}
                    >
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-150 ${isExpanded ? 'rotate-180 text-[#FF8A00]' : ''}`}
                      />
                    </button>
                  </div>

                  {isExpanded && (
                    <div className="mt-1 pl-2 space-y-3 pt-2 border-t border-slate-100 dark:border-slate-800/50 animate-fadeIn">
                      {menu.categories.map((category) => (
                        <div key={category.title} className="space-y-1">
                          <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                            {category.title}
                          </div>
                          <div className="space-y-0.5">
                            {category.items.map((item) => (
                              <Link
                                key={item.name}
                                href={item.href}
                                onClick={onClose}
                                className="min-h-[38px] flex items-center px-2 py-1.5 rounded-lg text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/60 hover:text-[#FF8A00] transition-colors"
                              >
                                <span className="truncate">{item.name}</span>
                              </Link>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="pt-2">
            <Link
              href="/tools"
              onClick={onClose}
              className="min-h-[44px] w-full rounded-xl text-xs font-bold text-slate-950 bg-[#FF8A00] hover:bg-[#ff9e2e] flex items-center justify-center"
            >
              Browse All Tools
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
