import { HARDWARE_CATALOG_ENTRIES } from '@/content/hardware-catalog-content';
import { Container, Section } from '@/design-system';

const HARDWARE_COMPATIBILITY_FAMILIES = [
  {
    category: 'Totem',
    title: 'Totens e Estruturas de Monitoramento',
    mandatoryServices: 'Vigilância Colaborativa + 7 Dias + Botão S.O.S. (KMS-0104)',
    compatibility: '11 serviços opcionais (APP, S.O.S., LPR, Facial e Analíticos IA)',
  },
  {
    category: 'Monitoramento',
    title: 'Monitoramento e Captura de Imagem',
    mandatoryServices: 'Portaria Inteligente (KMS-0102) e Vigilância Colaborativa (KMS-0104)',
    compatibility: '11 serviços opcionais de vídeo, LPR, facial e proteção perimetral',
  },
  {
    category: 'Conectividade',
    title: 'Conectividade 4G',
    mandatoryServices: 'Sem serviço obrigatório fixo (telemetria, dados móveis e infraestrutura de link)',
    compatibility: 'Compatível com os serviços de portaria, vigilância e IA',
  },
] as const;

export function HardwareCompatibilitySection() {
  return (
    <Section id="matriz-equipamentos" tone="muted" reveal ariaLabel="Compatibilidade de equipamentos e especificações">
      <Container>
        <div className="space-y-8">
          <div className="max-w-3xl space-y-2">
            <h2 className="text-2xl font-medium tracking-tight sm:text-3xl" style={{ color: 'var(--ink-primary)' }}>
              Compatibilidade de equipamentos e especificações
            </h2>
            <p className="text-base" style={{ color: 'var(--ink-secondary)' }}>
              Agrupamento por família operacional KHROMA Indústria, vínculo obrigatório e compatibilidade com serviços.
            </p>
          </div>
          <div className="space-y-5">
            {HARDWARE_COMPATIBILITY_FAMILIES.map((family) => {
              const members = HARDWARE_CATALOG_ENTRIES.filter((entry) => entry.category === family.category);
              return (
                <article
                  key={family.category}
                  className="khroma-card-interactive space-y-4 p-6"
                  style={{
                    backgroundColor: 'var(--surface-card)',
                    borderRadius: 'var(--radius-md)',
                  }}
                >
                  <div className="space-y-3">
                    <h3 className="text-lg font-semibold" style={{ color: 'var(--ink-primary)' }}>
                      {family.title} <span style={{ color: 'var(--ink-accent)' }}>&gt;&gt;</span>
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {members.map((member) => (
                        <span
                          key={member.code}
                          className="inline-flex items-center gap-2 px-3 py-1 text-xs"
                          style={{
                            backgroundColor: 'var(--surface-muted)',
                            border: 'var(--border-frame) solid var(--border-subtle)',
                            borderRadius: 'var(--radius-pill)',
                            color: 'var(--ink-primary)',
                          }}
                        >
                          <span className="whitespace-nowrap font-mono font-semibold" style={{ color: 'var(--ink-accent)' }}>
                            {member.code}
                          </span>
                          <span>{member.name}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                  <div
                    className="grid gap-4 border-t pt-4 text-sm md:grid-cols-2"
                    style={{ borderColor: 'var(--border-subtle)' }}
                  >
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--ink-secondary)' }}>
                        Vínculo operacional
                      </p>
                      <p className="mt-1" style={{ color: 'var(--ink-primary)' }}>{family.mandatoryServices}</p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--ink-secondary)' }}>
                        Compatibilidade
                      </p>
                      <p className="mt-1" style={{ color: 'var(--ink-primary)' }}>{family.compatibility}</p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </Container>
    </Section>
  );
}
