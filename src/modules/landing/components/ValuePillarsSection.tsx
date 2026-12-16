import type { ValuePillar } from '@/content/pillars-b2b-content';
import { Container, Section } from '@/design-system';

interface ValuePillarsSectionProps {
  title: string;
  pillars: readonly ValuePillar[];
}

export function ValuePillarsSection({ title, pillars }: ValuePillarsSectionProps) {
  return (
    <Section reveal ariaLabel={title}>
      <Container>
        <div className="space-y-8">
          <h2 className="text-2xl font-medium tracking-tight sm:text-3xl" style={{ color: 'var(--ink-primary)' }}>
            {title}
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            {pillars.map((pillar) => (
              <article
                key={pillar.title}
                className="border p-6"
                style={{
                  backgroundColor: 'var(--surface-card)',
                  borderColor: 'var(--border-subtle)',
                  borderRadius: 'var(--radius-md)',
                }}
              >
                <h3 className="text-lg font-semibold" style={{ color: 'var(--ink-primary)' }}>
                  {pillar.title}
                </h3>
                <p className="mt-2 text-base leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                  {pillar.summary}
                </p>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
