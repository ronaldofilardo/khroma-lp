import { useId } from 'react';
import {
  BRAND_MARK_VARIANTS,
  KHROMA_CORE_CIRCLE,
  KHROMA_GOLD_PETALS,
  KHROMA_PURPLE_PETALS,
} from './brand-symbol-paths';
import type { BrandMarkVariant } from './brand-symbol-paths';

interface BrandMarkProps {
  variant?: BrandMarkVariant;
  showWordmark?: boolean;
  symbolSize?: number;
  className?: string;
}

export function BrandMark({
  variant = 'negative',
  showWordmark = true,
  symbolSize = 32,
  className = '',
}: BrandMarkProps) {
  const uniqueId = useId();
  const purpleId = `khroma-purple-${uniqueId}`;
  const goldId = `khroma-gold-${uniqueId}`;
  const palette = BRAND_MARK_VARIANTS[variant];
  const purpleFill = palette.isMono ? palette.wordmark : `url(#${purpleId})`;
  const goldFill = palette.isMono ? palette.wordmark : `url(#${goldId})`;

  return (
    <span
      className={`inline-flex items-center gap-2.5 ${showWordmark ? 'min-w-[120px]' : ''} ${className}`}
      style={{ color: palette.wordmark }}
    >
      <svg width={symbolSize} height={symbolSize} viewBox="0 0 100 100" fill="none" aria-hidden="true" className="shrink-0">
        {!palette.isMono && (
          <defs>
            <linearGradient id={purpleId} x1="6" y1="88" x2="64" y2="4" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="var(--brand-lilac)" />
              <stop offset="100%" stopColor="var(--brand-violet)" />
            </linearGradient>
            <linearGradient id={goldId} x1="36" y1="14" x2="96" y2="96" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="var(--brand-gold)" />
              <stop offset="100%" stopColor="var(--brand-bronze)" />
            </linearGradient>
          </defs>
        )}
        {KHROMA_PURPLE_PETALS.map((petalPath, index) => (
          <path key={`p-${index}`} d={petalPath} fill={purpleFill} />
        ))}
        {KHROMA_GOLD_PETALS.map((petalPath, index) => (
          <path key={`g-${index}`} d={petalPath} fill={goldFill} />
        ))}
        <circle
          cx={KHROMA_CORE_CIRCLE.cx}
          cy={KHROMA_CORE_CIRCLE.cy}
          r={KHROMA_CORE_CIRCLE.radius}
          fill={palette.core}
          stroke={palette.coreStroke}
          strokeWidth="1.2"
        />
      </svg>
      {showWordmark && (
        <span className="flex flex-col leading-none">
          <span className="text-lg font-semibold tracking-tight">KHROMA &amp; Co.</span>
          <span className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.12em]" style={{ color: palette.subtitle }}>
            Tecnologia e Automação
          </span>
        </span>
      )}
    </span>
  );
}
