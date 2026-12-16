import type { FaqEntry } from '@/modules/seo/graph-b2b-builder';
import { Container, Section } from '@/design-system';

interface FaqSectionProps {
  id?: string;
  title: string;
  entries: readonly FaqEntry[];
}

export function FaqSection({ id, title, entries }: FaqSectionProps) {
  return (
    <Section id={id} reveal ariaLabel={title}>
      <Container>
        <div className="mx-auto max-w-3xl space-y-6">
          <h2 className="text-2xl font-medium tracking-tight sm:text-3xl" style={{ color: 'var(--ink-primary)' }}>
            {title}
          </h2>
          <div className="space-y-4">
            {entries.map((entry) => (
              <details
                key={entry.question}
                open
                className="group p-5"
                style={{
                  backgroundColor: 'var(--surface-card)',
                  border: 'var(--border-frame) solid var(--border-subtle)',
                  borderRadius: 'var(--radius-md)',
                }}
              >
                <summary
                  className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold"
                  style={{ color: 'var(--ink-primary)' }}
                >
                  <span>{entry.question}</span>
                  <span
                    aria-hidden="true"
                    className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-transform group-open:rotate-180"
                    style={{
                      border: 'var(--border-frame) solid var(--border-subtle)',
                      color: 'var(--ink-accent)',
                      transitionDuration: 'var(--motion-duration-fast)',
                    }}
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M6 9l6 6 6-6"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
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
