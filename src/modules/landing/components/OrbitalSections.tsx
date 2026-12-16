import { Fragment } from 'react';
import {
  ORBITAL_PARTNER_FRONTS,
  ORBITAL_VALUE_CHAIN,
} from '@/content/orbital-partner-content';
import { ActionLink, Container, Section } from '@/design-system';

export function OrbitalSections() {
  return (
    <Section id="cadeia-valor" tone="muted" reveal ariaLabel="Cadeia de valor Master e Integrador">
      <Container>
        <div className="space-y-8">
          <div className="space-y-4">
            <h2 className="text-2xl font-medium tracking-tight sm:text-3xl" style={{ color: 'var(--ink-primary)' }}>
              Quem faz parte: Master e Integrador
            </h2>
            <div className="flex flex-wrap items-center gap-2.5">
              {ORBITAL_VALUE_CHAIN.map((stepName, index) => (
                <Fragment key={stepName}>
                  {index > 0 && (
                    <span aria-hidden="true" className="text-xs font-semibold" style={{ color: 'var(--ink-accent)' }}>
                      &gt;&gt;
                    </span>
                  )}
                  <span
                    className="px-4 py-2 text-sm font-semibold"
                    style={{
                      backgroundColor: 'var(--surface-obsidian)',
                      border: 'var(--border-frame) solid var(--brand-violet)',
                      color: 'var(--ink-inverse)',
                      borderRadius: 'var(--radius-pill)',
                    }}
                  >
                    {stepName}
                  </span>
                </Fragment>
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
                className="khroma-card-interactive flex flex-col justify-between p-6"
                style={{
                  backgroundColor: 'var(--surface-card)',
                  borderRadius: 'var(--radius-md)',
                }}
              >
                <div className="space-y-2">
                  <p className="text-xs font-normal uppercase tracking-[0.16em]" style={{ color: 'var(--ink-accent)' }}>
                    {frontCard.eyebrow} &gt;&gt;
                  </p>
                  <h3 className="text-xl font-semibold" style={{ color: 'var(--ink-primary)' }}>
                    {frontCard.title}
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                    {frontCard.description}
                  </p>
                </div>
                <div className="mt-6">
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
