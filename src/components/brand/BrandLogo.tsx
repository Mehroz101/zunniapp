/* eslint-disable @next/next/no-img-element */
'use client';

interface BrandLogoProps {
  className?: string;
  markOnly?: boolean;
  size?: number;
}

export function BrandLogo({ className = '', markOnly = false, size = 26 }: BrandLogoProps) {
  const markSize = Math.max(28, Math.round(size * 1.4));
  const fontSize = Math.max(18, Math.round(size * 0.78));

  return (
    <div className={`inline-flex items-center gap-2.5 select-none group cursor-pointer ${className}`}>
      <img
        src="/logo-mark.png"
        alt="Toolty mark"
        width={markSize}
        height={markSize}
        style={{ height: `${markSize}px`, width: `${markSize}px` }}
        className="shrink-0 object-contain transition-transform duration-150 group-hover:scale-105"
      />

      {!markOnly && (
        <span
          style={{ fontSize: `${fontSize}px` }}
          className="font-sans font-extrabold tracking-[-0.035em] leading-none text-slate-950 dark:text-white"
        >
          Toolty
        </span>
      )}
    </div>
  );
}

export const AiLogo = BrandLogo;
export default BrandLogo;
