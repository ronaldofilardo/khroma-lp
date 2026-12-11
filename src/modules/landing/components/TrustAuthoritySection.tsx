import type { TrustPillar } from '@/content/how-it-works-b2b-content';
import { Container, Section } from '@/design-system';

interface TrustAuthoritySectionProps {
  title: string;
  pillars: readonly TrustPillar[];
}

export function TrustAuthoritySection({ title, pillars }: TrustAuthoritySectionProps) {
  return (
    <Section tone="muted" ariaLabel={title}>
      <Container>
        <div className="space-y-8">
          <h2 className="text-2xl font-bold sm:text-3xl" style={{ color: 'var(--ink-primary)' }}>
            {title}
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((pillar) => (
              <article
                key={pillar.title}
                className="border p-5"
                style={{
                  backgroundColor: 'var(--surface-card)',
                  borderColor: 'var(--border-subtle)',
                  borderRadius: 'var(--radius-md)',
                }}
              >
                <h3 className="text-base font-semibold" style={{ color: 'var(--ink-primary)' }}>
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                  {pillar.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
