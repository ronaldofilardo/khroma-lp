import { ImageResponse } from 'next/og';
import {
  KHROMA_CORE_CIRCLE,
  KHROMA_GOLD_PETALS,
  KHROMA_PURPLE_PETALS,
} from '@/design-system/brand-symbol-paths';
import { BRAND_OG_PALETTE } from '@/lib/brand-og-palette';

export const dynamic = 'force-static';

const PURPLE_STEPS = ['#7564cf', '#b474e1', '#ea84f2'] as const;
const GOLD_STEPS = ['#e8c8a2', '#b98f6e', '#89553a'] as const;
const ICON_SIZE = 32;

function wrapPngAsIco(pngBytes: Uint8Array): Uint8Array {
  const headerSize = 22;
  const icoBuffer = new ArrayBuffer(headerSize + pngBytes.byteLength);
  const view = new DataView(icoBuffer);
  view.setUint16(0, 0, true);
  view.setUint16(2, 1, true);
  view.setUint16(4, 1, true);
  view.setUint8(6, ICON_SIZE);
  view.setUint8(7, ICON_SIZE);
  view.setUint8(8, 0);
  view.setUint8(9, 0);
  view.setUint16(10, 1, true);
  view.setUint16(12, 32, true);
  view.setUint32(14, pngBytes.byteLength, true);
  view.setUint32(18, headerSize, true);
  new Uint8Array(icoBuffer, headerSize).set(pngBytes);
  return new Uint8Array(icoBuffer);
}

export async function GET() {
  const pngResponse = new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: BRAND_OG_PALETTE.obsidian,
          borderRadius: 16,
        }}
      >
        <svg width="24" height="24" viewBox="0 0 100 100" fill="none">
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
    { width: ICON_SIZE, height: ICON_SIZE },
  );

  const pngBytes = new Uint8Array(await pngResponse.arrayBuffer());
  const icoBytes = wrapPngAsIco(pngBytes);

  return new Response(Buffer.from(icoBytes), {
    headers: {
      'Content-Type': 'image/x-icon',
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
}
