import type { ReactNode } from 'react';

type SectionTone = 'default' | 'muted';

interface SectionProps {
  id?: string;
  tone?: SectionTone;
  ariaLabel?: string;
  children: ReactNode;
}

export function Section({ id, tone = 'default', ariaLabel, children }: SectionProps) {
  const backgroundToken = tone === 'muted' ? 'var(--surface-muted)' : 'var(--surface-canvas)';

  return (
    <section
      id={id}
      aria-label={ariaLabel}
      style={{
        backgroundColor: backgroundToken,
        paddingBlock: 'var(--space-section-y)',
      }}
    >
      {children}
    </section>
  );
}
