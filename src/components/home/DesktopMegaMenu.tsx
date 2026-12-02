'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { MEGA_MENUS } from './navData';

interface DesktopMegaMenuProps {
  menuKey: string;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
  onClose: () => void;
}

export function DesktopMegaMenu({
  menuKey,
  onMouseEnter,
  onMouseLeave,
  onClose,
}: DesktopMegaMenuProps) {
  const activeMenu = MEGA_MENUS.find((m) => m.key === menuKey);

  if (!activeMenu) return null;

  return (
    <div
      className="absolute top-full left-1/2 -translate-x-1/2 pt-2.5 z-50 w-[760px] max-w-[calc(100vw-32px)] animate-fadeIn pointer-events-auto"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <div className="bg-white dark:bg-[#080d1a] border border-slate-200 dark:border-slate-800 shadow-xl shadow-slate-200/50 dark:shadow-black/70 rounded-2xl p-6 overflow-hidden">
        <div className="mb-4 pb-3 border-b border-slate-100 dark:border-slate-800">
          <div className="text-sm font-bold text-slate-900 dark:text-white">
            {activeMenu.headline}
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            {activeMenu.subheadline}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6">
          {activeMenu.categories.map((category) => (
            <div key={category.title} className="space-y-2">
              <div className="px-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
                {category.title}
              </div>
              <div className="space-y-0.5">
                {category.items.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={onClose}
                    className="group block px-2.5 py-2 rounded-xl hover:bg-slate-100/80 dark:hover:bg-slate-800/60 transition-colors"
                  >
                    <div className="text-sm font-medium text-slate-900 dark:text-slate-100 group-hover:text-[#FF8A00] transition-colors truncate">
                      {item.name}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1 leading-snug mt-0.5">
                      {item.desc}
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between px-2">
          <Link
            href={activeMenu.footerHref}
            onClick={onClose}
            className="text-xs font-semibold text-[#FF8A00] hover:underline flex items-center gap-1.5"
          >
            <span>{activeMenu.footerText}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
