import { CREATOR_INFO } from '../data/content';

interface BrandMarkProps {
  size?: 'sm' | 'md' | 'lg';
  showWordmark?: boolean;
  className?: string;
}

const ICON_SIZES = {
  sm: 'h-7 w-7',
  md: 'h-9 w-9',
  lg: 'h-14 w-14',
} as const;

const TEXT_SIZES = {
  sm: 'text-lg tracking-wider',
  md: 'text-xl sm:text-2xl tracking-[0.14em]',
  lg: 'text-3xl sm:text-5xl tracking-[0.18em]',
} as const;

export function BrandMark({
  size = 'md',
  showWordmark = true,
  className = '',
}: BrandMarkProps) {
  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        className={`${ICON_SIZES[size]} shrink-0 drop-shadow-[0_0_14px_rgba(139,92,246,0.45)]`}
      >
        <defs>
          <linearGradient id="brand-prism-bg" x1="6" y1="6" x2="58" y2="58" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1B1536" />
            <stop offset="100%" stopColor="#090910" />
          </linearGradient>
          <linearGradient id="brand-prism-stroke" x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#C4B5FD" />
            <stop offset="55%" stopColor="#8B5CF6" />
            <stop offset="100%" stopColor="#F59E0B" />
          </linearGradient>
        </defs>
        <rect
          x="4"
          y="4"
          width="56"
          height="56"
          rx="16"
          fill="url(#brand-prism-bg)"
          stroke="url(#brand-prism-stroke)"
          strokeWidth="2.6"
        />
        <path
          d="M21 46V18H32.5C38.2 18 42 21.3 42 26.2C42 31.1 38.2 34.4 32.5 34.4H26.5V46H21ZM26.5 29.4H32C34.9 29.4 36.6 28.1 36.6 26.2C36.6 24.3 34.9 23 32 23H26.5V29.4Z"
          fill="#F8FAFC"
        />
        <path
          d="M47 16V24M43 20H51"
          stroke="#F59E0B"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>

      {showWordmark && (
        <span
          className={`font-[family-name:var(--font-display)] font-bold text-slate-50 ${TEXT_SIZES[size]}`}
        >
          {CREATOR_INFO.brandPrefix}
          <span className="bg-gradient-to-tr from-violet-400 via-violet-300 to-amber-400 bg-clip-text text-transparent">
            {CREATOR_INFO.brandSuffix}
          </span>
        </span>
      )}
    </div>
  );
}
