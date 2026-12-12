import {
  ORBITAL_PARTNER_FRONTS,
  ORBITAL_VALUE_CHAIN,
} from '@/content/orbital-partner-content';
import { ActionLink, Container, Section } from '@/design-system';

export function OrbitalSections() {
  return (
    <Section id="cadeia-valor" tone="muted" ariaLabel="Cadeia de valor Master e Integrador">
      <Container>
        <div className="space-y-8">
          <div className="space-y-3">
            <h2 className="text-2xl font-bold" style={{ color: 'var(--ink-primary)' }}>
              Quem faz parte: Master e Integrador
            </h2>
            <div className="flex flex-wrap items-center gap-3">
              {ORBITAL_VALUE_CHAIN.map((stepName) => (
                <span
                  key={stepName}
                  className="border px-4 py-2 text-sm font-bold"
                  style={{
                    backgroundColor: 'var(--surface-accent)',
                    borderColor: 'var(--border-strong)',
                    color: 'var(--ink-inverse)',
                    borderRadius: 'var(--radius-sm)',
                  }}
                >
                  {stepName}
                </span>
              ))}
            </div>
            <p className="text-base font-medium" style={{ color: 'var(--ink-primary)' }}>
              A KHROMA serve ao Master. O Master serve ao Integrador. O Integrador serve ao Cliente.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {ORBITAL_PARTNER_FRONTS.map((frontCard) => (
              <article
                key={frontCard.id}
                className="flex flex-col justify-between border p-6"
                style={{
                  backgroundColor: 'var(--surface-card)',
                  borderColor: 'var(--border-subtle)',
                  borderRadius: 'var(--radius-md)',
                }}
              >
                <div className="space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--surface-accent)' }}>
                    {frontCard.eyebrow}
                  </p>
                  <h3 className="text-xl font-bold" style={{ color: 'var(--ink-primary)' }}>
                    {frontCard.title}
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                    {frontCard.description}
                  </p>
                </div>
                <div className="mt-5">
                  <ActionLink href={frontCard.href} variant="secondary">
                    {frontCard.ctaLabel}
                  </ActionLink>
                </div>
              </article>
            ))}
          </div>
          <p className="text-sm font-medium" style={{ color: 'var(--ink-secondary)' }}>
            Cada participante tem autonomia e desenvolve a sua própria operação empresarial.
          </p>
        </div>
      </Container>
    </Section>
  );
}
