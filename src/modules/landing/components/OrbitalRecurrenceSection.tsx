import { ORBITAL_RECURRENCE_CYCLE } from '@/content/orbital-partner-content';
import { Container, Section } from '@/design-system';

export function OrbitalRecurrenceSection() {
  return (
    <Section id="recorrencia-crm" ariaLabel="Recorrência e estrutura operacional CRM">
      <Container>
        <div className="space-y-8">
          <div className="space-y-3">
            <h2 className="text-2xl font-medium tracking-tight" style={{ color: 'var(--ink-primary)' }}>
              Recorrência, CRM e convite à parceria
            </h2>
            <div className="flex flex-wrap gap-3">
              {ORBITAL_RECURRENCE_CYCLE.map((stageName) => (
                <span
                  key={stageName}
                  className="border px-4 py-2 text-sm font-semibold"
                  style={{
                    backgroundColor: 'var(--surface-muted)',
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--ink-primary)',
                    borderRadius: 'var(--radius-sm)',
                  }}
                >
                  {stageName}
                </span>
              ))}
            </div>
            <p className="text-sm" style={{ color: 'var(--ink-secondary)' }}>
              O ciclo se renova a cada cliente atendido.
            </p>
          </div>

          <article
            className="border p-6"
            style={{
              backgroundColor: 'var(--surface-card)',
              borderColor: 'var(--border-subtle)',
              borderRadius: 'var(--radius-md)',
            }}
          >
            <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--ink-accent)' }}>
              CRM · Parte da estrutura operacional
            </p>
            <h3 className="mt-1 text-lg font-medium tracking-tight" style={{ color: 'var(--ink-primary)' }}>
              O CRM integra o pacote de parceria ORBITAL
            </h3>
            <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
              O CRM faz parte da estrutura operacional do pacote de parceria ORBITAL para gestão de carteira, estoque e
              licenças, não sendo apresentado como produto isolado.
            </p>
          </article>
        </div>
      </Container>
    </Section>
  );
}
