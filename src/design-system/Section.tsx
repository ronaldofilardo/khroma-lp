import type { ReactNode } from 'react';
import { RevealOnScroll } from './RevealOnScroll';

export type SectionTone = 'default' | 'muted' | 'dark' | 'gradient';

interface SectionProps {
  id?: string;
  tone?: SectionTone;
  ariaLabel?: string;
  reveal?: boolean;
  children: ReactNode;
}

const SECTION_STYLE_BY_TONE: Record<SectionTone, { background: string; color: string }> = {
  default: { background: 'var(--surface-canvas)', color: 'var(--ink-primary)' },
  muted: { background: 'var(--surface-muted)', color: 'var(--ink-primary)' },
  dark: { background: 'var(--surface-obsidian)', color: 'var(--ink-inverse)' },
  gradient: { background: 'var(--gradient-brand-purple)', color: 'var(--ink-on-gradient)' },
};

export function Section({ id, tone = 'default', ariaLabel, reveal = false, children }: SectionProps) {
  const toneStyle = SECTION_STYLE_BY_TONE[tone];

  return (
    <section
      id={id}
      aria-label={ariaLabel}
      className="relative overflow-x-clip"
      style={{
        background: toneStyle.background,
        color: toneStyle.color,
        paddingBlock: 'var(--space-section-y)',
      }}
    >
      {reveal ? <RevealOnScroll>{children}</RevealOnScroll> : children}
    </section>
  );
}
