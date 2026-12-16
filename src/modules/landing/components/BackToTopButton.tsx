'use client';

import { useEffect, useState } from 'react';
import { useLenis } from 'lenis/react';

export function BackToTopButton() {
  const [isVisible, setIsVisible] = useState(false);
  const lenis = useLenis();

  useEffect(() => {
    const sentinel = document.getElementById('top-scroll-sentinel');
    if (!sentinel) return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        setIsVisible(!entry.isIntersecting);
      },
      { threshold: 0 },
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  if (!isVisible) return null;

  function scrollToTop() {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (lenis && !reducedMotion) {
      lenis.scrollTo(0);
      return;
    }
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
  }

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Voltar ao topo"
      className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[var(--border-obsidian)] transition-colors hover:border-[var(--brand-violet)] active:scale-[0.98]"
      style={{
        backgroundColor: 'var(--surface-obsidian)',
        color: 'var(--ink-inverse)',
        transitionDuration: 'var(--motion-duration-fast)',
        transitionTimingFunction: 'var(--motion-ease-out)',
      }}
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 18V6m0 0l-5 5m5-5l5 5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}
