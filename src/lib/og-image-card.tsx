import { ImageResponse } from 'next/og';
import {
  KHROMA_CORE_CIRCLE,
  KHROMA_GOLD_PETALS,
  KHROMA_PURPLE_PETALS,
} from '@/design-system/brand-symbol-paths';
import { BRAND_OG_PALETTE } from './brand-og-palette';

const OG_SIZE = { width: 1200, height: 630 } as const;
const PURPLE_STEPS = ['#7564cf', '#b474e1', '#ea84f2'] as const;
const GOLD_STEPS = ['#e8c8a2', '#b98f6e', '#89553a'] as const;

interface OgCardOptions {
  badge: string;
  headline: string;
  subtitle: string;
}

export function renderBrandOpenGraphImage({ badge, headline, subtitle }: OgCardOptions) {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          padding: 24,
          backgroundColor: BRAND_OG_PALETTE.obsidian,
          color: BRAND_OG_PALETTE.canvas,
          fontFamily: 'system-ui, -apple-system, Segoe UI, sans-serif',
        }}
      >
        <div
          style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            border: `1px solid ${BRAND_OG_PALETTE.frameBorder}`,
            padding: '48px 56px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
              <svg width="52" height="52" viewBox="0 0 100 100" fill="none">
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
                  fill={BRAND_OG_PALETTE.obsidian}
                  stroke={BRAND_OG_PALETTE.canvas}
                  strokeWidth="2"
                />
              </svg>
              <span style={{ fontSize: 34, fontWeight: 600, letterSpacing: '-0.02em' }}>KHROMA &amp; Co.</span>
            </div>
            <span
              style={{
                fontSize: 20,
                fontWeight: 600,
                backgroundImage: BRAND_OG_PALETTE.purpleGradient,
                color: BRAND_OG_PALETTE.obsidian,
                padding: '10px 22px',
                borderRadius: 9999,
              }}
            >
              {badge}
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div style={{ fontSize: 50, fontWeight: 300, lineHeight: 1.15, letterSpacing: '-0.02em', maxWidth: 980 }}>
              {headline}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <span style={{ width: 32, height: 2, backgroundColor: BRAND_OG_PALETTE.gold }} />
              <span style={{ fontSize: 24, color: BRAND_OG_PALETTE.mutedInverse, lineHeight: 1.35 }}>{subtitle}</span>
            </div>
          </div>
        </div>
      </div>
    ),
    { ...OG_SIZE },
  );
}
