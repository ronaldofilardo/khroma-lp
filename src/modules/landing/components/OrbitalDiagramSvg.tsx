import Image from 'next/image';
import { useId } from 'react';

export function OrbitalDiagramSvg() {
  const ringGradId = `orbital-core-ring-${useId()}`;

  return (
    <div
      role="img"
      aria-label="Diagrama orbital concêntrico ORBITAL 3D: KHROMA no núcleo, Master na órbita interna, Integrador na intermediária e Cliente na órbita externa"
      className="relative flex aspect-square w-full items-center justify-center overflow-hidden md:aspect-auto md:h-full"
      style={{
        backgroundColor: 'var(--surface-obsidian)',
        border: 'var(--border-frame) solid var(--border-obsidian)',
        borderRadius: 'var(--radius-md)',
      }}
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <Image
          src="/images/khroma-orbital-3d.webp"
          alt=""
          fill
          priority
          sizes="(min-width: 768px) 50vw, 100vw"
          className="khroma-fins-bg object-contain opacity-95"
        />
        <div
          className="khroma-fins-sheen absolute inset-0"
          style={{
            background:
              'linear-gradient(120deg, transparent 34%, rgba(234, 132, 242, 0.12) 48%, rgba(232, 200, 162, 0.14) 53%, transparent 66%)',
          }}
        />
      </div>

      <svg viewBox="0 0 360 360" className="relative z-10 h-full w-full max-h-full max-w-full" aria-hidden="true">
        <defs>
          <linearGradient id={ringGradId} x1="138" y1="138" x2="222" y2="222" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="var(--brand-lilac)" />
            <stop offset="50%" stopColor="var(--brand-violet)" />
            <stop offset="100%" stopColor="var(--brand-gold)" />
          </linearGradient>
        </defs>
        <g className="khroma-orbit-cw">
          <circle
            cx="180"
            cy="180"
            r="96"
            fill="none"
            stroke="var(--brand-lilac)"
            strokeOpacity="0.45"
            strokeWidth="1"
            strokeDasharray="6 8"
          />
          <circle cx="276" cy="180" r="4.5" fill="var(--brand-lilac)" />
        </g>
        <g className="khroma-orbit-ccw">
          <circle
            cx="180"
            cy="180"
            r="142"
            fill="none"
            stroke="var(--brand-gold)"
            strokeOpacity="0.4"
            strokeWidth="1"
            strokeDasharray="8 10"
          />
          <circle cx="180" cy="38" r="4" fill="var(--brand-gold)" />
        </g>
        <circle
          cx="180"
          cy="180"
          r="42"
          fill="rgba(0, 0, 0, 0.72)"
          stroke={`url(#${ringGradId})`}
          strokeWidth="1.5"
        />
      </svg>

      <span
        className="pointer-events-none absolute z-20 text-xs font-semibold tracking-[0.16em]"
        style={{ color: 'var(--ink-inverse)' }}
      >
        KHROMA
      </span>
    </div>
  );
}
