import Image from 'next/image';
import type { HowItWorksContent } from '@/content/how-it-works-b2b-content';
import { Container, Section } from '@/design-system';
import { HowItWorksMarquee } from './HowItWorksMarquee';

interface HowItWorksSectionProps {
  id?: string;
  content: HowItWorksContent;
}

export function HowItWorksSection({ id, content }: HowItWorksSectionProps) {
  return (
    <Section id={id} reveal ariaLabel={content.questionHeading}>
      <Container>
        <div className="grid gap-6 lg:grid-cols-2 lg:items-stretch">
          <div
            className="relative flex min-h-[260px] flex-col justify-between overflow-hidden p-5 sm:min-h-[360px] sm:p-8"
            style={{
              backgroundColor: 'var(--surface-obsidian)',
              border: 'var(--border-frame) solid var(--border-obsidian)',
              borderRadius: 'var(--radius-md)',
            }}
          >
            <div className="pointer-events-none absolute inset-0" aria-hidden="true">
              <Image
                src="/images/khroma-steps-3d.webp"
                alt=""
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="khroma-fins-bg object-cover opacity-80"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(0, 0, 0, 0.88) 0%, rgba(0, 0, 0, 0.55) 55%, rgba(0, 0, 0, 0.9) 100%)',
                }}
              />
            </div>
            <div className="relative z-10 space-y-3">
              <p className="text-xs font-medium tracking-wide" style={{ color: 'var(--brand-gold)' }}>
                Fluxo de atendimento
              </p>
              <h2 className="text-2xl font-medium tracking-tight sm:text-3xl" style={{ color: 'var(--ink-inverse)' }}>
                {content.questionHeading}
              </h2>
            </div>
            <p className="relative z-10 mt-6 text-sm leading-relaxed sm:text-base" style={{ color: 'var(--ink-inverse-muted)' }}>
              {content.directAnswer}
            </p>
          </div>

          <HowItWorksMarquee steps={content.steps} />
        </div>
      </Container>
    </Section>
  );
}
