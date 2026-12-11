import type { ComparisonTableContent } from '@/content/pillars-b2b-content';
import { ActionLink, Container, Section } from '@/design-system';

interface ComparisonTableSectionProps {
  id?: string;
  tableContent: ComparisonTableContent;
  cta?: { label: string; href: string };
}

export function ComparisonTableSection({ id, tableContent, cta }: ComparisonTableSectionProps) {
  return (
    <Section id={id} tone="muted" ariaLabel={tableContent.title}>
      <Container>
        <div className="space-y-6">
          <div className="max-w-3xl space-y-2">
            <h2 className="text-2xl font-bold sm:text-3xl" style={{ color: 'var(--ink-primary)' }}>
              {tableContent.title}
            </h2>
            <p className="text-base" style={{ color: 'var(--ink-secondary)' }}>
              {tableContent.subtitle}
            </p>
          </div>
          <div
            className="overflow-x-auto border"
            style={{
              backgroundColor: 'var(--surface-card)',
              borderColor: 'var(--border-subtle)',
              borderRadius: 'var(--radius-md)',
            }}
          >
            <table className="w-full border-collapse text-left text-sm sm:text-base">
              <thead>
                <tr className="border-b" style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--surface-muted)' }}>
                  {tableContent.headers.map((headerLabel) => (
                    <th key={headerLabel} scope="col" className="px-4 py-3 font-semibold" style={{ color: 'var(--ink-primary)' }}>
                      {headerLabel}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {tableContent.rows.map((row) => (
                  <tr key={row.criterion} className="border-b last:border-b-0" style={{ borderColor: 'var(--border-subtle)' }}>
                    <th scope="row" className="px-4 py-3 font-medium" style={{ color: 'var(--ink-primary)' }}>
                      {row.criterion}
                    </th>
                    <td className="px-4 py-3" style={{ color: 'var(--ink-secondary)' }}>
                      {row.traditional}
                    </td>
                    <td className="px-4 py-3 font-medium" style={{ color: 'var(--ink-primary)' }}>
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
