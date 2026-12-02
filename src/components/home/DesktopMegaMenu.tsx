'use client';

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
      className="absolute top-full left-1/2 -translate-x-1/2 pt-2.5 z-50 w-[560px] max-w-[calc(100vw-32px)] animate-fadeIn pointer-events-auto"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <div className="bg-white dark:bg-[#080d1a] border border-slate-200 dark:border-slate-800 shadow-xl shadow-slate-200/50 dark:shadow-black/70 rounded-2xl p-4 sm:p-5 overflow-hidden">
        <div className="grid grid-cols-2 gap-x-4 gap-y-1">
          {activeMenu.items.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              onClick={onClose}
              className="group block px-3 py-2 rounded-xl hover:bg-slate-100/80 dark:hover:bg-slate-800/60 transition-colors"
            >
              <span className="block text-sm font-medium text-slate-800 dark:text-slate-100 group-hover:text-[#FF8A00] transition-colors truncate">
                {item.name}
              </span>
            </Link>
          ))}
        </div>

        <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between px-3">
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
