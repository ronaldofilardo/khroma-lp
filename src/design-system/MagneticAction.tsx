'use client';

import { useRef } from 'react';
import type { MouseEvent, ReactNode } from 'react';

interface MagneticActionProps {
  children: ReactNode;
}

function clampOffset(value: number, limit: number): number {
  return Math.max(-limit, Math.min(limit, value));
}

export function MagneticAction({ children }: MagneticActionProps) {
  const wrapperRef = useRef<HTMLSpanElement | null>(null);

  function onMouseMove(event: MouseEvent<HTMLSpanElement>) {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;
    if (
      !window.matchMedia('(hover: hover) and (pointer: fine)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const rect = wrapper.getBoundingClientRect();
    const offsetX = clampOffset((event.clientX - rect.left - rect.width / 2) * 0.14, 5);
    const offsetY = clampOffset((event.clientY - rect.top - rect.height / 2) * 0.14, 5);
    wrapper.style.transform = `translate3d(${offsetX.toFixed(1)}px, ${offsetY.toFixed(1)}px, 0)`;
  }

  function onMouseLeave() {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;
    wrapper.style.transform = 'translate3d(0, 0, 0)';
  }

  return (
    <span
      ref={wrapperRef}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className="inline-flex transition-transform"
      style={{
        transitionDuration: 'var(--motion-duration-fast)',
        transitionTimingFunction: 'var(--motion-ease-out)',
      }}
    >
      {children}
    </span>
  );
}
