import type { HeroContent } from '@/content/hero-b2b-content';
import { ActionLink, Container, Section } from '@/design-system';

interface HeroSectionProps {
  content: HeroContent;
}

export function HeroSection({ content }: HeroSectionProps) {
  return (
    <Section ariaLabel="Apresentação principal">
      <Container>
        <div className="max-w-3xl space-y-6">
          <p
            className="text-sm font-semibold uppercase tracking-wide"
            style={{ color: 'var(--surface-accent)' }}
          >
            {content.eyebrow}
          </p>
          <h1
            className="text-3xl font-bold leading-tight tracking-tight sm:text-5xl"
            style={{ color: 'var(--ink-primary)' }}
          >
            {content.headline}
          </h1>
          <p className="text-lg leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
            {content.subtitle}
          </p>
          {(content.primaryCta || content.secondaryCta) && (
            <div className="flex flex-wrap gap-4 pt-2">
              {content.primaryCta && (
                <ActionLink href={content.primaryCta.href} variant="primary">
                  {content.primaryCta.label}
                </ActionLink>
              )}
              {content.secondaryCta && (
                <ActionLink href={content.secondaryCta.href} variant="secondary">
                  {content.secondaryCta.label}
                </ActionLink>
              )}
            </div>
          )}
          <p className="text-sm" style={{ color: 'var(--ink-secondary)' }}>
            {content.trustNote}
          </p>
        </div>
      </Container>
    </Section>
  );
}
