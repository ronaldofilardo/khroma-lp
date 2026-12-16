import { Container, Section } from '@/design-system';

interface KeyTakeawaysSectionProps {
  title: string;
  takeaways: readonly string[];
}

export function KeyTakeawaysSection({ title, takeaways }: KeyTakeawaysSectionProps) {
  return (
    <Section tone="muted" ariaLabel={title}>
      <Container>
        <div
          className="border p-6"
          style={{
            backgroundColor: 'var(--surface-card)',
            borderColor: 'var(--border-subtle)',
            borderRadius: 'var(--radius-md)',
          }}
        >
          <h2 className="text-xl font-medium tracking-tight sm:text-2xl" style={{ color: 'var(--ink-primary)' }}>
            {title}
          </h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-base leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
            {takeaways.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>
      </Container>
    </Section>
  );
}
