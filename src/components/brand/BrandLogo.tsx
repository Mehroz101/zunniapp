/* eslint-disable @next/next/no-img-element */
'use client';

interface BrandLogoProps {
  className?: string;
  markOnly?: boolean;
  size?: number;
}

export function BrandLogo({ className = '', markOnly = false, size = 26 }: BrandLogoProps) {
  const markSize = Math.max(28, Math.round(size * 1.4));
  const wordHeight = Math.max(15, Math.round(size * 0.72));
  const wordWidth = Math.round(wordHeight * (874 / 153));

  return (
    <div className={`inline-flex items-center gap-2.5 select-none group cursor-pointer ${className}`}>
      <img
        src="/logo-mark.png"
        alt="TOOLty mark"
        width={markSize}
        height={markSize}
        style={{ height: `${markSize}px`, width: `${markSize}px` }}
        className="shrink-0 object-contain transition-transform duration-200 group-hover:scale-105"
      />

      {!markOnly && (
        <img
          src="/logo-wordmark.png"
          alt="TOOLty"
          width={wordWidth}
          height={wordHeight}
          style={{ height: `${wordHeight}px`, width: 'auto' }}
          className="shrink-0 object-contain"
        />
      )}
    </div>
  );
}

export const AiLogo = BrandLogo;
export default BrandLogo;
