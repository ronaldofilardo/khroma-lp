import { Container, Section } from '@/design-system';

export interface CatalogCardEntry {
  code: string;
  name: string;
  badge: string;
  summary: string;
  detailLabel: string;
  detailValue: string;
}

interface CatalogGridSectionProps {
  id?: string;
  title: string;
  subtitle: string;
  tone?: 'default' | 'muted';
  entries: readonly CatalogCardEntry[];
}

export function CatalogGridSection({
  id,
  title,
  subtitle,
  tone = 'default',
  entries,
}: CatalogGridSectionProps) {
  return (
    <Section id={id} tone={tone} ariaLabel={title}>
      <Container>
        <div className="space-y-8">
          <div className="max-w-3xl space-y-2">
            <h2 className="text-2xl font-bold sm:text-3xl" style={{ color: 'var(--ink-primary)' }}>
              {title}
            </h2>
            <p className="text-base leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
              {subtitle}
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {entries.map((entry) => (
              <article
                key={entry.code}
                className="flex flex-col justify-between border p-6"
                style={{
                  backgroundColor: 'var(--surface-card)',
                  borderColor: 'var(--border-subtle)',
                  borderRadius: 'var(--radius-md)',
                }}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                    <span style={{ color: 'var(--surface-accent)' }}>{entry.code}</span>
                    <span
                      className="px-2 py-0.5"
                      style={{
                        backgroundColor: 'var(--surface-muted)',
                        color: 'var(--ink-secondary)',
                        borderRadius: 'var(--radius-sm)',
                      }}
                    >
                      {entry.badge}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold" style={{ color: 'var(--ink-primary)' }}>
                    {entry.name}
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                    {entry.summary}
                  </p>
                </div>
                <p className="mt-4 border-t pt-3 text-xs" style={{ borderColor: 'var(--border-subtle)', color: 'var(--ink-secondary)' }}>
                  <strong style={{ color: 'var(--ink-primary)' }}>{entry.detailLabel}:</strong> {entry.detailValue}
                </p>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
