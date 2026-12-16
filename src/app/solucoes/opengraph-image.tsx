import { ImageResponse } from 'next/og';

export const dynamic = 'force-static';
export const alt = 'KHROMA ONE — Soluções inteligentes para residencial, corporativo, agropecuário e vigilância colaborativa';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function SolucoesOpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#0f3d5e',
          color: '#ffffff',
          padding: '64px 72px',
          fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ fontSize: 36, fontWeight: 700, letterSpacing: '-0.02em' }}>
            KHROMA &amp; Co.
          </span>
          <span
            style={{
              fontSize: 20,
              fontWeight: 600,
              backgroundColor: '#f4f6f8',
              color: '#0f3d5e',
              padding: '10px 20px',
              borderRadius: 8,
            }}
          >
            Soluções · KHROMA ONE
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div style={{ fontSize: 52, fontWeight: 700, lineHeight: 1.15, letterSpacing: '-0.02em', maxWidth: 1000 }}>
            KHROMA ONE: a inteligência por trás das soluções
          </div>
          <div style={{ fontSize: 26, color: '#e2e8f0', lineHeight: 1.35 }}>
            Residencial · Corporativo · Agropecuário · Vigilância colaborativa
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
