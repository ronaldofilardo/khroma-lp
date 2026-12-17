'use client';

import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';

interface RevealOnScrollProps {
  children: ReactNode;
}

export function RevealOnScroll({ children }: RevealOnScrollProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isHidden, setIsHidden] = useState(false);
  const [animateTransition, setAnimateTransition] = useState(false);

  useEffect(() => {
    const element = containerRef.current;
    if (!element) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }
    const isBelowFold = element.getBoundingClientRect().top > window.innerHeight * 0.95;
    if (!isBelowFold) {
      return undefined;
    }
    setIsHidden(true);
    setAnimateTransition(true);
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry?.isIntersecting) return;
        setIsHidden(false);
        observer.unobserve(element);
      },
      { threshold: 0.01, rootMargin: '0px 0px -24px 0px' },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      style={{
        opacity: isHidden ? 0 : 1,
        transform: isHidden ? 'translate3d(0, 14px, 0)' : 'translate3d(0, 0, 0)',
        transition: animateTransition
          ? 'opacity 450ms var(--motion-ease-out), transform 450ms var(--motion-ease-out)'
          : 'none',
      }}
    >
      {children}
    </div>
  );
}
