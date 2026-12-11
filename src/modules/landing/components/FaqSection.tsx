import type { FaqEntry } from '@/modules/seo/graph-b2b-builder';
import { Container, Section } from '@/design-system';

interface FaqSectionProps {
  id?: string;
  title: string;
  entries: readonly FaqEntry[];
}

export function FaqSection({ id, title, entries }: FaqSectionProps) {
  return (
    <Section id={id} ariaLabel={title}>
      <Container>
        <div className="mx-auto max-w-3xl space-y-6">
          <h2 className="text-2xl font-bold sm:text-3xl" style={{ color: 'var(--ink-primary)' }}>
            {title}
          </h2>
          <div className="space-y-4">
            {entries.map((entry) => (
              <details
                key={entry.question}
                open
                className="group border p-5"
                style={{
                  backgroundColor: 'var(--surface-card)',
                  borderColor: 'var(--border-subtle)',
                  borderRadius: 'var(--radius-md)',
                }}
              >
                <summary
                  className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold"
                  style={{ color: 'var(--ink-primary)' }}
                >
                  <span>{entry.question}</span>
                  <span
                    aria-hidden="true"
                    className="shrink-0 text-sm transition-transform group-open:rotate-180"
                    style={{ color: 'var(--surface-accent)' }}
                  >
                    ▾
                  </span>
                </summary>
                <p className="mt-3 text-base leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                  {entry.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
