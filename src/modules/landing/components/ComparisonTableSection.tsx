import type { ComparisonTableContent } from '@/content/pillars-b2b-content';
import { ActionLink, Container, Section } from '@/design-system';

interface ComparisonTableSectionProps {
  id?: string;
  tableContent: ComparisonTableContent;
  cta?: { label: string; href: string };
}

export function ComparisonTableSection({ id, tableContent, cta }: ComparisonTableSectionProps) {
  return (
    <Section id={id} tone="muted" reveal ariaLabel={tableContent.title}>
      <Container>
        <div className="space-y-6">
          <div className="max-w-3xl space-y-2">
            <h2 className="text-2xl font-medium tracking-tight sm:text-3xl" style={{ color: 'var(--ink-primary)' }}>
              {tableContent.title}
            </h2>
            <p className="text-base" style={{ color: 'var(--ink-secondary)' }}>
              {tableContent.subtitle}
            </p>
          </div>
          <div className="space-y-3 md:hidden">
            {tableContent.rows.map((row) => (
              <article
                key={row.criterion}
                className="space-y-2.5 border p-4"
                style={{ backgroundColor: 'var(--surface-card)', borderColor: 'var(--border-subtle)', borderRadius: 'var(--radius-md)' }}
              >
                <h3 className="text-sm font-semibold" style={{ color: 'var(--ink-primary)' }}>{row.criterion}</h3>
                <div className="space-y-0.5 text-xs">
                  <p className="font-medium" style={{ color: 'var(--ink-secondary)' }}>{tableContent.headers[1]}</p>
                  <p className="text-sm" style={{ color: 'var(--ink-secondary)' }}>{row.traditional}</p>
                </div>
                <div className="space-y-0.5 rounded-md p-2.5 text-xs" style={{ backgroundColor: 'var(--surface-muted)' }}>
                  <p className="font-semibold" style={{ color: 'var(--ink-accent)' }}>{tableContent.headers[2]}</p>
                  <p className="text-sm font-medium" style={{ color: 'var(--ink-primary)' }}>{row.khroma}</p>
                </div>
              </article>
            ))}
          </div>
          <div
            className="hidden overflow-x-auto md:block"
            style={{
              backgroundColor: 'var(--surface-card)',
              border: 'var(--border-frame) solid var(--border-subtle)',
              borderRadius: 'var(--radius-md)',
            }}
          >
            <table className="w-full border-collapse text-left text-sm sm:text-base">
              <thead>
                <tr className="border-b" style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--surface-muted)' }}>
                  {tableContent.headers.map((headerLabel, index) => (
                    <th
                      key={headerLabel}
                      scope="col"
                      className="px-4 py-3.5 font-semibold"
                      style={{
                        color: index === 2 ? 'var(--ink-accent)' : 'var(--ink-primary)',
                      }}
                    >
                      {headerLabel}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {tableContent.rows.map((row) => (
                  <tr key={row.criterion} className="border-b last:border-b-0" style={{ borderColor: 'var(--border-subtle)' }}>
                    <th scope="row" className="px-4 py-3.5 font-medium" style={{ color: 'var(--ink-primary)' }}>
                      {row.criterion}
                    </th>
                    <td className="px-4 py-3.5" style={{ color: 'var(--ink-secondary)' }}>
                      {row.traditional}
                    </td>
                    <td
                      className="px-4 py-3.5 font-medium"
                      style={{
                        backgroundColor: 'var(--surface-muted)',
                        color: 'var(--ink-primary)',
                      }}
                    >
                      {row.khroma}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {cta ? (
            <div className="pt-2">
              <ActionLink href={cta.href} variant="primary">
                {cta.label}
              </ActionLink>
            </div>
          ) : null}
        </div>
      </Container>
    </Section>
  );
}
