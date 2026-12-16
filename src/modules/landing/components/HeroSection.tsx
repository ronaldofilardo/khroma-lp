import type { HeroContent } from '@/content/hero-b2b-content';
import { ActionLink, Container, IntelligentNetworkCanvas, Section } from '@/design-system';
import { HeroBackgroundVideo } from './HeroBackgroundVideo';

interface HeroSectionProps {
  content: HeroContent;
  backgroundVideoSrc?: string;
}

export function HeroSection({ content, backgroundVideoSrc }: HeroSectionProps) {
  return (
    <Section tone="dark" ariaLabel="Apresentação principal">
      {backgroundVideoSrc ? (
        <HeroBackgroundVideo src={backgroundVideoSrc} />
      ) : (
        <div className="pointer-events-none absolute inset-0 opacity-45 lg:left-[26%] lg:opacity-95" aria-hidden="true">
          <IntelligentNetworkCanvas className="h-full w-full" />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, #000000 0%, rgba(0, 0, 0, 0.9) 34%, rgba(0, 0, 0, 0.25) 72%, rgba(0, 0, 0, 0) 100%)',
            }}
          />
        </div>
      )}
      <Container>
        <div className="relative z-10 max-w-3xl space-y-6">
          <p className="text-xs font-normal uppercase tracking-[0.18em]" style={{ color: 'var(--brand-gold)' }}>
            {content.eyebrow} &gt;&gt;
          </p>
          <h1 className="text-3xl font-medium leading-tight tracking-tight sm:text-5xl" style={{ color: 'var(--ink-inverse)' }}>
            {content.headline}
          </h1>
          {content.subtitle ? (
            <p className="max-w-[65ch] text-lg font-normal leading-relaxed" style={{ color: 'var(--ink-inverse-muted)' }}>
              {content.subtitle}
            </p>
          ) : null}
          {(content.primaryCta || content.secondaryCta) && (
            <div className="flex flex-wrap gap-4 pt-2">
              {content.primaryCta && (
                <ActionLink href={content.primaryCta.href} variant="primary" surface="dark" magnetic>
                  {content.primaryCta.label}
                </ActionLink>
              )}
              {content.secondaryCta && (
                <ActionLink href={content.secondaryCta.href} variant="secondary" surface="dark">
                  {content.secondaryCta.label}
                </ActionLink>
              )}
            </div>
          )}
          {content.trustNote ? (
            <div className="flex items-center gap-3 pt-1">
              <span aria-hidden="true" className="inline-block h-px w-8 shrink-0" style={{ background: 'var(--gradient-brand-gold)' }} />
              <p className="text-sm font-normal" style={{ color: 'var(--ink-inverse-muted)' }}>
                {content.trustNote}
              </p>
            </div>
          ) : null}
        </div>
      </Container>
    </Section>
  );
}
