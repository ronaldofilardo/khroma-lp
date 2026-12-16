import {
  KHROMA_CORE_CIRCLE,
  KHROMA_GOLD_PETALS,
  KHROMA_PURPLE_PETALS,
} from './brand-symbol-paths';

interface BrandWatermarkProps {
  tone?: 'light' | 'dark';
  className?: string;
}

export function BrandWatermark({
  tone = 'light',
  className = 'pointer-events-none absolute -right-24 -top-16 h-[28rem] w-[28rem] opacity-[0.14]',
}: BrandWatermarkProps) {
  const strokeColor = tone === 'light' ? 'var(--ink-inverse)' : 'var(--ink-primary)';
  const allPetals = [...KHROMA_PURPLE_PETALS, ...KHROMA_GOLD_PETALS];

  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {allPetals.map((petalPath, index) => (
        <path
          key={`wm-${index}`}
          d={petalPath}
          stroke={strokeColor}
          strokeWidth="0.65"
          vectorEffect="non-scaling-stroke"
        />
      ))}
      <circle
        cx={KHROMA_CORE_CIRCLE.cx}
        cy={KHROMA_CORE_CIRCLE.cy}
        r={KHROMA_CORE_CIRCLE.radius}
        stroke={strokeColor}
        strokeWidth="0.65"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
