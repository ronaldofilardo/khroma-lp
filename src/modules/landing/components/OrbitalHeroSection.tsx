import { ORBITAL_ROLES } from '@/content/orbital-partner-content';
import { BrandWatermark, Container, Section } from '@/design-system';
import { OrbitalDiagramSvg } from './OrbitalDiagramSvg';

export function OrbitalHeroSection() {
  return (
    <Section tone="dark" ariaLabel="ORBITAL: arquitetura do ecossistema">
      <BrandWatermark tone="light" />
      <Container>
        <div className="relative z-10 space-y-8">
          <div className="max-w-3xl space-y-4">
            <p
              className="text-xs font-normal uppercase tracking-[0.18em]"
              style={{ color: 'var(--brand-gold)' }}
            >
              Parceiros · Ecossistema ORBITAL &gt;&gt;
            </p>
            <h1
              className="text-3xl font-medium tracking-tight sm:text-4xl"
              style={{ color: 'var(--ink-inverse)' }}
            >
              ORBITAL: arquitetura do ecossistema
            </h1>
            <p className="text-base font-normal italic" style={{ color: 'var(--ink-inverse-muted)' }}>
              &ldquo;Ecossistemas fortes não crescem por imposição. Crescem por atração.&rdquo;
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 md:items-stretch">
            <div className="flex flex-col justify-between space-y-3">
              {ORBITAL_ROLES.map((roleCard) => (
                <div
                  key={roleCard.id}
                  className="p-4"
                  style={{
                    backgroundColor: 'var(--surface-obsidian-elevated)',
                    border: 'var(--border-frame) solid var(--border-obsidian)',
                    borderRadius: 'var(--radius-md)',
                  }}
                >
                  <p className="text-sm font-semibold" style={{ color: 'var(--ink-inverse)' }}>
                    {roleCard.roleLabel} <span style={{ color: 'var(--brand-lilac)' }}>&gt;&gt;</span>{' '}
                    {roleCard.orbitLabel}
                  </p>
                  <p className="mt-1 text-sm font-normal" style={{ color: 'var(--ink-inverse-muted)' }}>
                    {roleCard.description}
                  </p>
                </div>
              ))}
            </div>
            <div className="flex h-full">
              <OrbitalDiagramSvg />
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
