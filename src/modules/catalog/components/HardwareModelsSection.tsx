import { COMMERCIAL_MODELS_SUMMARY } from '@/content/hardware-catalog-groups';
import { ActionLink, Container, Section } from '@/design-system';

export function HardwareModelsSection() {
  return (
    <Section id="contato-industrial" reveal ariaLabel="Modelos comerciais e contato industrial">
      <Container>
        <div className="space-y-6">
          <div className="max-w-3xl space-y-2">
            <h2 className="text-2xl font-medium tracking-tight sm:text-3xl" style={{ color: 'var(--ink-primary)' }}>
              Modelos comerciais (quando aplicável; variam por equipamento)
            </h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {COMMERCIAL_MODELS_SUMMARY.map((modelEntry, index) => (
              <article
                key={modelEntry.key}
                className="p-5"
                style={{
                  backgroundColor: 'var(--surface-card)',
                  border: 'var(--border-frame) solid var(--border-subtle)',
                  borderRadius: 'var(--radius-md)',
                }}
              >
                <p className="text-xs font-normal uppercase tracking-[0.16em]" style={{ color: 'var(--ink-accent)' }}>
                  0{index + 1} &gt;&gt;
                </p>
                <h3 className="mt-1.5 text-base font-semibold" style={{ color: 'var(--ink-primary)' }}>
                  {modelEntry.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                  {modelEntry.description}
                </p>
              </article>
            ))}
          </div>
          <div className="flex flex-wrap gap-4 pt-2">
            <ActionLink href="/para-clientes#formulario" variant="primary">
              Falar com a área industrial
            </ActionLink>
            <ActionLink href="/parceiros#formulario" variant="secondary">
              Quero ser parceiro ORBITAL
            </ActionLink>
          </div>
        </div>
      </Container>
    </Section>
  );
}
