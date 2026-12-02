'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { Menu, X, ChevronDown } from 'lucide-react';
import { ThemeToggle } from '@/components/theme/ThemeToggle';
import { BrandLogo } from '@/components/brand/BrandLogo';

export { BrandLogo as AiLogo };

const DesktopMegaMenu = dynamic(
  () => import('./DesktopMegaMenu').then((mod) => mod.DesktopMegaMenu),
  { ssr: false }
);

const MobileDrawer = dynamic(
  () => import('./MobileDrawer').then((mod) => mod.MobileDrawer),
  { ssr: false }
);

const NAV_TRIGGERS = [
  { key: 'code-converters', label: 'Code Converters', href: '/tools' },
  { key: 'calculators', label: 'Calculators', href: '/calculators/scientific' },
  { key: 'finance', label: 'Finance', href: '/calculators/finance' },
  { key: 'dev-web', label: 'Dev & Web', href: '/tools?category=seo' },
  { key: 'text-utilities', label: 'Text & Utilities', href: '/tools' },
  { key: 'resources', label: 'Resources', href: '/blog' },
];

export function Navbar() {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const navRef = useRef<HTMLDivElement>(null);

  const clearDebounce = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, []);

  const handleTriggerEnter = useCallback(
    (menuKey: string) => {
      clearDebounce();
      setActiveDropdown(menuKey);
    },
    [clearDebounce]
  );

  const handleNavLeave = useCallback(() => {
    clearDebounce();
    timeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 150);
  }, [clearDebounce]);

  const handleNavEnter = useCallback(() => {
    clearDebounce();
  }, [clearDebounce]);

  const handleToggle = useCallback(
    (menuKey: string) => {
      clearDebounce();
      setActiveDropdown((prev) => (prev === menuKey ? null : menuKey));
    },
    [clearDebounce]
  );

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setActiveDropdown(null);
        setIsMobileMenuOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveDropdown(null);
        setIsMobileMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
      clearDebounce();
    };
  }, [clearDebounce]);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full px-4 sm:px-6 pt-3 sm:pt-4 pointer-events-none h-[64px] sm:h-[72px]">
      <div className="max-w-[1440px] mx-auto flex items-center justify-between" ref={navRef}>
        <nav
          className="relative z-50 w-full bg-white/95 dark:bg-[#080d1a]/95 backdrop-blur-md border border-slate-200/90 dark:border-slate-800 shadow-[0_6px_24px_rgba(0,0,0,0.05)] dark:shadow-[0_6px_24px_rgba(0,0,0,0.45)] rounded-full px-4 sm:px-6 py-2 flex items-center justify-between pointer-events-auto transition-colors min-h-[52px] sm:min-h-[56px]"
          onMouseEnter={handleNavEnter}
          onMouseLeave={handleNavLeave}
        >
          <div className="flex items-center shrink-0">
            <Link
              href="/"
              onClick={() => setActiveDropdown(null)}
              className="flex items-center hover:opacity-90 transition-opacity"
            >
              <BrandLogo />
            </Link>
          </div>

          <div className="hidden lg:flex items-center gap-1 xl:gap-1.5">
            {NAV_TRIGGERS.map((menu) => {
              const isOpen = activeDropdown === menu.key;
              return (
                <button
                  key={menu.key}
                  type="button"
                  onClick={() => handleToggle(menu.key)}
                  onMouseEnter={() => handleTriggerEnter(menu.key)}
                  onFocus={() => handleTriggerEnter(menu.key)}
                  className={`inline-flex items-center gap-1 text-[13px] font-semibold px-3 py-1.5 rounded-full transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                    isOpen
                      ? 'text-slate-950 dark:text-white bg-slate-100 dark:bg-slate-800'
                      : 'text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:bg-slate-100/80 dark:hover:bg-slate-800/60'
                  }`}
                  aria-expanded={isOpen}
                  aria-haspopup="true"
                >
                  <span>{menu.label}</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-150 ${
                      isOpen ? 'rotate-180 text-[#FF8A00]' : ''
                    }`}
                  />
                </button>
              );
            })}

            <Link
              href="/blog"
              onClick={() => setActiveDropdown(null)}
              className="inline-flex items-center text-[13px] font-semibold px-3 py-1.5 rounded-full text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:bg-slate-100/80 dark:hover:bg-slate-800/60 transition-colors duration-150 whitespace-nowrap"
            >
              Blog
            </Link>
          </div>

          {activeDropdown && (
            <DesktopMegaMenu
              menuKey={activeDropdown}
              onMouseEnter={handleNavEnter}
              onMouseLeave={handleNavLeave}
              onClose={() => {
                clearDebounce();
                setActiveDropdown(null);
              }}
            />
          )}

          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <Link
              href="/tools"
              onClick={() => setActiveDropdown(null)}
              className="hidden sm:inline-flex min-h-[40px] px-4 py-2 rounded-full text-xs font-bold text-slate-950 bg-[#FF8A00] hover:bg-[#ff9e2e] active:scale-95 transition-colors items-center cursor-pointer"
            >
              All Tools
            </Link>

            <ThemeToggle />

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden min-h-[44px] min-w-[44px] flex items-center justify-center p-2 rounded-full border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              aria-label={isMobileMenuOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </nav>
      </div>

      {isMobileMenuOpen && (
        <MobileDrawer
          isOpen={isMobileMenuOpen}
          onClose={() => setIsMobileMenuOpen(false)}
        />
      )}
    </header>
  );
}

export default Navbar;
