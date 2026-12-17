'use client';

import { useEffect, useRef, useState } from 'react';
import { ReactLenis, useLenis } from 'lenis/react';

export function SmoothScrollProvider() {
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const [anchorOffset, setAnchorOffset] = useState(-112);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 1024px)');
    const syncOffset = () => setAnchorOffset(mediaQuery.matches ? -88 : -112);
    syncOffset();
    mediaQuery.addEventListener('change', syncOffset);
    return () => mediaQuery.removeEventListener('change', syncOffset);
  }, []);

  useLenis(({ progress }) => {
    const bar = progressBarRef.current;
    if (!bar) return;
    bar.style.transform = `scaleX(${progress.toFixed(4)})`;
  });

  return (
    <>
      <ReactLenis
        root
        options={{
          lerp: 0.09,
          smoothWheel: true,
          anchors: { offset: anchorOffset },
          respectReducedMotion: true,
        }}
      />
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
