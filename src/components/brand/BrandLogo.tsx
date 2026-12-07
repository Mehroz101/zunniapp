'use client';

interface BrandLogoProps {
  className?: string;
  markOnly?: boolean;
  size?: number;
}

export function BrandLogo({ className = '', markOnly = false, size = 26 }: BrandLogoProps) {
  const iconSize = Math.max(26, Math.round(size * 1.15));
  const fontSize = Math.max(18, Math.round(size * 0.78));

  return (
    <div className={`inline-flex items-center gap-2.5 select-none group cursor-pointer ${className}`}>
      <span
        aria-hidden="true"
        style={{ width: `${iconSize}px`, height: `${iconSize}px` }}
        className="inline-flex shrink-0 items-center justify-center rounded-lg bg-slate-950 dark:bg-white text-white dark:text-slate-950 transition-transform duration-150 group-hover:scale-[1.03]"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="w-[58%] h-[58%]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M4.5 6.25H19.5V9.25H13.6V19.25H10.4V9.25H4.5V6.25Z"
            fill="currentColor"
          />
          <rect x="15.75" y="15.25" width="3.75" height="3.75" rx="0.9" fill="#FF8A00" />
        </svg>
      </span>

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
