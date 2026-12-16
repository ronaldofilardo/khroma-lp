'use client';

import { useRef } from 'react';
import { ReactLenis, useLenis } from 'lenis/react';

const LENIS_OPTIONS = {
  lerp: 0.09,
  smoothWheel: true,
  anchors: { offset: -88 },
  respectReducedMotion: true,
} as const;

export function SmoothScrollProvider() {
  const progressBarRef = useRef<HTMLDivElement | null>(null);

  useLenis(({ progress }) => {
    const bar = progressBarRef.current;
    if (!bar) return;
    bar.style.transform = `scaleX(${progress.toFixed(4)})`;
  });

  return (
    <>
      <ReactLenis root options={LENIS_OPTIONS} />
      <div
        ref={progressBarRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-50 h-[2px] w-full origin-left"
        style={{
          background: 'var(--gradient-brand-purple)',
          transform: 'scaleX(0)',
        }}
      />
    </>
  );
}
