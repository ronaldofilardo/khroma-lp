import { Container, Section } from '@/design-system';

const CLIENT_AUDIENCES = [
  'Condomínios',
  'Residências',
  'Empresas',
  'Indústrias',
  'Comércios',
  'Propriedades rurais',
] as const;

const OFFICIAL_INDICATOR_SLOTS = [
  { label: 'Equipamentos instalados', value: '[ a preencher ]' },
  { label: 'Locais atendidos', value: '[ a preencher ]' },
  { label: 'Câmeras integradas', value: '[ a preencher ]' },
  { label: 'Clientes ou operações atendidas', value: '[ a preencher ]' },
] as const;

export function ClientAudiencesSection() {
  return (
    <Section id="publicos-indicadores" tone="muted" ariaLabel="Públicos atendidos e indicadores oficiais">
      <Container>
        <div className="space-y-10">
          <div className="space-y-4">
            <h2 className="text-2xl font-medium tracking-tight sm:text-3xl" style={{ color: 'var(--ink-primary)' }}>
              Públicos atendidos pela rede KHROMA
            </h2>
            <div className="flex flex-wrap gap-3">
              {CLIENT_AUDIENCES.map((audienceName) => (
                <span
                  key={audienceName}
                  className="border px-4 py-2 text-sm font-semibold"
                  style={{
                    backgroundColor: 'var(--surface-card)',
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--ink-primary)',
                    borderRadius: 'var(--radius-md)',
                  }}
                >
                  {audienceName}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <h2 className="text-xl font-medium tracking-tight sm:text-2xl" style={{ color: 'var(--ink-primary)' }}>
                Indicadores oficiais da operação
              </h2>
              <p className="mt-1 text-sm" style={{ color: 'var(--ink-secondary)' }}>
                Campos reservados para publicação exclusiva com dados oficiais verificados.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4" data-nosnippet>
              {OFFICIAL_INDICATOR_SLOTS.map((metricSlot) => (
                <article
                  key={metricSlot.label}
                  className="border border-dashed p-5"
                  style={{
                    backgroundColor: 'var(--surface-card)',
                    borderColor: 'var(--border-subtle)',
                    borderRadius: 'var(--radius-md)',
                  }}
                >
                  <p className="text-sm font-semibold" style={{ color: 'var(--ink-accent)' }}>
                    {metricSlot.value}
                  </p>
                  <p className="mt-1 text-sm font-medium" style={{ color: 'var(--ink-primary)' }}>
                    {metricSlot.label}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
