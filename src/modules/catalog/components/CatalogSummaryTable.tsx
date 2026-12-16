import { Container, Section } from '@/design-system';

export interface CatalogTableRow {
  code: string;
  name: string;
  primaryColumn: string;
  secondaryColumn: string;
}

interface CatalogSummaryTableProps {
  id?: string;
  title: string;
  subtitle: string;
  headers: readonly [string, string, string, string];
  rows: readonly CatalogTableRow[];
}

export function CatalogSummaryTable({
  id,
  title,
  subtitle,
  headers,
  rows,
}: CatalogSummaryTableProps) {
  return (
    <Section id={id} tone="muted" ariaLabel={title}>
      <Container>
        <div className="space-y-6">
          <div className="max-w-3xl space-y-2">
            <h2 className="text-2xl font-medium tracking-tight sm:text-3xl" style={{ color: 'var(--ink-primary)' }}>
              {title}
            </h2>
            <p className="text-base" style={{ color: 'var(--ink-secondary)' }}>
              {subtitle}
            </p>
          </div>
          <div className="space-y-3 md:hidden">
            {rows.map((row) => (
              <article
                key={row.code}
                className="space-y-2.5 border p-4"
                style={{ backgroundColor: 'var(--surface-card)', borderColor: 'var(--border-subtle)', borderRadius: 'var(--radius-md)' }}
              >
                <span className="inline-block font-mono text-xs font-semibold" style={{ color: 'var(--ink-accent)' }}>{row.code}</span>
                <h3 className="text-sm font-semibold" style={{ color: 'var(--ink-primary)' }}>{row.name}</h3>
                <dl className="space-y-1.5 border-t pt-2 text-xs" style={{ borderColor: 'var(--border-subtle)' }}>
                  <div><dt className="font-medium" style={{ color: 'var(--brand-gold)' }}>{headers[2]}</dt><dd className="mt-0.5 text-sm" style={{ color: 'var(--ink-secondary)' }}>{row.primaryColumn}</dd></div>
                  <div><dt className="font-medium" style={{ color: 'var(--ink-accent)' }}>{headers[3]}</dt><dd className="mt-0.5 text-sm" style={{ color: 'var(--ink-secondary)' }}>{row.secondaryColumn}</dd></div>
                </dl>
              </article>
            ))}
          </div>
          <div className="hidden overflow-x-auto border md:block" style={{ borderColor: 'var(--border-subtle)', borderRadius: 'var(--radius-md)' }}>
            <table className="w-full border-collapse text-left text-sm" style={{ backgroundColor: 'var(--surface-card)' }}>
              <thead
                className="border-b"
                style={{
                  backgroundColor: 'var(--surface-obsidian-elevated)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--brand-gold)',
                }}
              >
                <tr>
                  <th scope="col" className="px-4 py-3 font-semibold">{headers[0]}</th>
                  <th scope="col" className="px-4 py-3 font-semibold">{headers[1]}</th>
                  <th scope="col" className="px-4 py-3 font-semibold">{headers[2]}</th>
                  <th scope="col" className="px-4 py-3 font-semibold">{headers[3]}</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.code} className="border-t" style={{ borderColor: 'var(--border-subtle)' }}>
                    <th
                      scope="row"
                      className="whitespace-nowrap px-4 py-3 font-mono text-xs font-semibold"
                      style={{ color: 'var(--ink-accent)' }}
                    >
                      {row.code}
                    </th>
                    <td className="px-4 py-3 font-medium" style={{ color: 'var(--ink-primary)' }}>{row.name}</td>
                    <td className="px-4 py-3" style={{ color: 'var(--ink-secondary)' }}>{row.primaryColumn}</td>
                    <td className="px-4 py-3" style={{ color: 'var(--ink-secondary)' }}>{row.secondaryColumn}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Container>
    </Section>
  );
}
