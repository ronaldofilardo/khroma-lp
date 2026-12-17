import { ImageResponse } from 'next/og';
import {
  KHROMA_CORE_CIRCLE,
  KHROMA_GOLD_PETALS,
  KHROMA_PURPLE_PETALS,
} from '@/design-system/brand-symbol-paths';
import { BRAND_OG_PALETTE } from '@/lib/brand-og-palette';

export const dynamic = 'force-static';
export const size = { width: 192, height: 192 };
export const contentType = 'image/png';

const PURPLE_STEPS = ['#7564cf', '#b474e1', '#ea84f2'] as const;
const GOLD_STEPS = ['#e8c8a2', '#b98f6e', '#89553a'] as const;

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: BRAND_OG_PALETTE.obsidian,
          borderRadius: 96,
          border: `3px solid ${BRAND_OG_PALETTE.canvas}`,
        }}
      >
        <svg width="136" height="136" viewBox="0 0 100 100" fill="none">
          {KHROMA_PURPLE_PETALS.map((petalPath, index) => (
            <path key={`p-${index}`} d={petalPath} fill={PURPLE_STEPS[index]} />
          ))}
          {KHROMA_GOLD_PETALS.map((petalPath, index) => (
            <path key={`g-${index}`} d={petalPath} fill={GOLD_STEPS[index]} />
          ))}
          <circle
            cx={KHROMA_CORE_CIRCLE.cx}
            cy={KHROMA_CORE_CIRCLE.cy}
            r={KHROMA_CORE_CIRCLE.radius}
            fill={BRAND_OG_PALETTE.canvas}
            stroke={BRAND_OG_PALETTE.frameBorder}
            strokeWidth="2"
          />
        </svg>
      </div>
    ),
    {
      ...size,
    },
  );
}
