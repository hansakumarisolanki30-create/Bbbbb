import { useId } from 'react';

interface BrandMarkProps {
  size?: number;
  variant?: 'tile' | 'plain' | 'monochrome';
  className?: string;
}

/**
 * Bespoke geometric emblem for BharatGyanPath (Light Warm Porcelain + Forest Teal & Saffron theme):
 * - Open book wings = Gyan (Knowledge)
 * - Perspective ascending golden-saffron pathway = Path (Progress) + Bharat (Warmth)
 * - Guiding beacon = North Star of exam excellence
 */
export function BrandMark({
  size = 36,
  variant = 'tile',
  className = '',
}: BrandMarkProps) {
  const uid = useId().replace(/:/g, '');
  const tileGradId = `bgp-tile-${uid}`;
  const pathGradId = `bgp-path-${uid}`;
  const arcGradId = `bgp-arc-${uid}`;

  const isTile = variant === 'tile';
  const isMono = variant === 'monochrome';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <defs>
        <linearGradient id={tileGradId} x1="4" y1="2" x2="44" y2="46" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0D4A42" />
          <stop offset="52%" stopColor="#0F766E" />
          <stop offset="100%" stopColor="#14B8A6" />
        </linearGradient>
        <linearGradient id={pathGradId} x1="24" y1="8" x2="24" y2="35" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="45%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#EA580C" />
        </linearGradient>
        <linearGradient id={arcGradId} x1="10" y1="37" x2="38" y2="37" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F59E0B" />
          <stop offset="55%" stopColor="#FB923C" />
          <stop offset="100%" stopColor="#99F6E4" />
        </linearGradient>
      </defs>

      {isTile && (
        <>
          <rect x="1" y="1" width="46" height="46" rx="12" fill={`url(#${tileGradId})`} />
          <rect
            x="1.75"
            y="1.75"
            width="44.5"
            height="44.5"
            rx="11.25"
            stroke="rgba(255,255,255,0.22)"
            strokeWidth="1.2"
          />
          <path
            d="M13 1.75 H35 C41.2 1.75 46.25 6.8 46.25 13 V17 C36 12.2 12 12.2 1.75 17 V13 C1.75 6.8 6.8 1.75 13 1.75 Z"
            fill="rgba(255,255,255,0.1)"
          />
        </>
      )}

      {/* Left Book Wing (Gyan) */}
      <path
        d="M21.4 33.4 C17.9 30.8 13.4 29.9 9.5 30.6 C8.7 30.7 8 30.1 8 29.3 L8.8 17.5 C8.9 16.8 9.4 16.3 10.1 16.2 C14.6 15.7 19.2 17.4 22.1 21.1 Z"
        fill={isMono ? 'currentColor' : isTile ? '#FFFFFF' : '#0F5C52'}
        opacity={isMono ? 0.92 : 1}
      />

      {/* Right Book Wing (Fold Depth) */}
      <path
        d="M26.6 33.4 C30.1 30.8 34.6 29.9 38.5 30.6 C39.3 30.7 40 30.1 40 29.3 L39.2 17.5 C39.1 16.8 38.6 16.3 37.9 16.2 C33.4 15.7 28.8 17.4 25.9 21.1 Z"
        fill={isMono ? 'currentColor' : isTile ? '#CCFBF1' : '#0D9488'}
        opacity={isMono ? 0.72 : 1}
      />

      {/* Perspective Rising Pathway / Flame Nib (Path + Bharat) */}
      <path
        d="M24 10.5 L28.2 19 C26.6 18.6 25.4 18.5 24.9 19.8 C24.4 21.3 25.4 28.5 26.8 33.6 H21.2 C22.6 28.5 23.6 21.3 23.1 19.8 C22.6 18.5 21.4 18.6 19.8 19 Z"
        fill={isMono ? 'currentColor' : `url(#${pathGradId})`}
      />

      {/* Guiding Beacon Star */}
      <circle
        cx="24"
        cy="7.4"
        r="2.25"
        fill={isMono ? 'currentColor' : isTile ? '#FEF08A' : '#D97706'}
      />

      {/* Grounding Horizon Arc */}
      <path
        d="M11 36.2 C17.8 39.4 30.2 39.4 37 36.2"
        stroke={isMono ? 'currentColor' : `url(#${arcGradId})`}
        strokeWidth="2.3"
        strokeLinecap="round"
        opacity={isMono ? 0.65 : 1}
      />
    </svg>
  );
}

interface BrandWordmarkProps {
  size?: 'sm' | 'md' | 'lg';
  suffix?: string;
  inverted?: boolean;
  className?: string;
}

export function BrandWordmark({
  size = 'md',
  suffix,
  inverted = false,
  className = '',
}: BrandWordmarkProps) {
  const sizeClass =
    size === 'lg'
      ? 'text-[22px] sm:text-[24px]'
      : size === 'sm'
        ? 'text-[15.5px]'
        : 'text-[17.5px] sm:text-[18.5px]';

  const baseColor = inverted ? 'text-white' : 'text-stone-900';
  const accentColor = inverted ? 'text-amber-300' : 'text-[#0F766E]';

  return (
    <span
      className={`font-extrabold tracking-[-0.03em] leading-none whitespace-nowrap ${sizeClass} ${baseColor} ${className}`}
    >
      Bharat<span className={accentColor}>Gyan</span>Path
      {suffix ? (
        <span className={inverted ? 'text-teal-50/90 font-bold' : 'text-stone-600 font-bold'}>
          {' '}
          {suffix}
        </span>
      ) : null}
    </span>
  );
}
