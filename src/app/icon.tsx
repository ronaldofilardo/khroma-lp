import { ImageResponse } from 'next/og';

export const dynamic = 'force-static';
export const size = { width: 192, height: 192 };
export const contentType = 'image/png';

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
          backgroundColor: '#0f3d5e',
          color: '#ffffff',
          borderRadius: 36,
          fontSize: 112,
          fontWeight: 700,
          letterSpacing: '-0.04em',
        }}
      >
        K
      </div>
    ),
    {
      ...size,
    },
  );
}
