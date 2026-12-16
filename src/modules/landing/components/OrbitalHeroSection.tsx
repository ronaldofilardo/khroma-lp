import { ORBITAL_ROLES } from '@/content/orbital-partner-content';
import { Container, Section } from '@/design-system';
import { OrbitalDiagramSvg } from './OrbitalDiagramSvg';

export function OrbitalHeroSection() {
  return (
    <Section ariaLabel="ORBITAL: arquitetura do ecossistema">
      <Container>
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div className="space-y-5">
            <p className="text-sm font-semibold uppercase tracking-wide" style={{ color: 'var(--surface-accent)' }}>
              Parceiros · Ecossistema ORBITAL
            </p>
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl" style={{ color: 'var(--ink-primary)' }}>
              ORBITAL: arquitetura do ecossistema
            </h1>
            <p className="text-base italic" style={{ color: 'var(--ink-secondary)' }}>
              &ldquo;Ecossistemas fortes não crescem por imposição. Crescem por atração.&rdquo;
            </p>
            <div className="space-y-3 pt-2">
              {ORBITAL_ROLES.map((roleCard) => (
                <div
                  key={roleCard.id}
                  className="border p-4"
                  style={{
                    backgroundColor: 'var(--surface-card)',
                    borderColor: 'var(--border-subtle)',
                    borderRadius: 'var(--radius-sm)',
                  }}
                >
                  <p className="text-sm font-bold" style={{ color: 'var(--ink-primary)' }}>
                    {roleCard.roleLabel} · {roleCard.orbitLabel}
                  </p>
                  <p className="mt-1 text-sm" style={{ color: 'var(--ink-secondary)' }}>
                    {roleCard.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <OrbitalDiagramSvg />
        </div>
      </Container>
    </Section>
  );
}
