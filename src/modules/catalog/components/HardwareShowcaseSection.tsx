import {
  HARDWARE_PDF_GROUPS,
  HARDWARE_SHOWCASE_ELEMENTS,
} from '@/content/hardware-catalog-groups';
import { Container, Section } from '@/design-system';

export function HardwareShowcaseSection() {
  return (
    <>
      <Section id="grupos-industria" ariaLabel="Grupos de equipamentos KHROMA Indústria">
        <Container>
          <div className="space-y-6">
            <h2 className="text-2xl font-bold" style={{ color: 'var(--ink-primary)' }}>
              Linhas de produtos físicos KHROMA Indústria
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {HARDWARE_PDF_GROUPS.map((groupEntry) => (
                <article
                  key={groupEntry.title}
                  className="border p-4"
                  style={{
                    backgroundColor: 'var(--surface-card)',
                    borderColor: 'var(--border-subtle)',
                    borderRadius: 'var(--radius-md)',
                  }}
                >
                  <h3 className="text-sm font-semibold" style={{ color: 'var(--ink-primary)' }}>
                    {groupEntry.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                    {groupEntry.description}
                  </p>
                  {groupEntry.hasPendingSpecs ? (
                    <p className="mt-2 text-xs font-medium" style={{ color: 'var(--surface-accent)' }} data-nosnippet>
                      Novas estruturas: [ a preencher ]
                    </p>
                  ) : null}
                </article>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <Section id="documentacao-tecnica" tone="muted" ariaLabel="Material técnico e de fabricação">
        <Container>
          <div className="space-y-6">
            <div className="max-w-3xl space-y-2">
              <h2 className="text-2xl font-bold" style={{ color: 'var(--ink-primary)' }}>
                Documentação visual e especificações confirmadas
              </h2>
              <p className="text-sm" style={{ color: 'var(--ink-secondary)' }}>
                Espaços reservados para publicação apenas com fotografias e fichas técnicas oficiais da KHROMA Indústria.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" data-nosnippet>
              {HARDWARE_SHOWCASE_ELEMENTS.map((elementEntry) => (
                <div
                  key={elementEntry.title}
                  className="border border-dashed p-4"
                  style={{
                    backgroundColor: 'var(--surface-card)',
                    borderColor: 'var(--border-subtle)',
                    borderRadius: 'var(--radius-md)',
                  }}
                >
                  <p className="text-xs font-semibold" style={{ color: 'var(--surface-accent)' }}>
                    {elementEntry.statusLabel}
                  </p>
                  <p className="mt-1 text-sm font-semibold" style={{ color: 'var(--ink-primary)' }}>
                    {elementEntry.title}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
