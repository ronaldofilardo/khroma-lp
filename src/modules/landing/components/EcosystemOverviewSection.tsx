import {
  HOME_BUSINESS_AREAS,
  HOME_ECOSYSTEM_FRONTS,
} from '@/content/home-hub-content';
import { ActionLink, Container, Section } from '@/design-system';

export function EcosystemOverviewSection() {
  return (
    <>
      <Section id="areas-atuacao" tone="muted" ariaLabel="Quatro áreas de atuação">
        <Container>
          <div className="space-y-8">
            <div className="max-w-3xl space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--surface-accent)' }}>
                Quem Somos · Quatro Áreas de Atuação
              </p>
              <h2 className="text-2xl font-bold sm:text-3xl" style={{ color: 'var(--ink-primary)' }}>
                Panorama de atuação e direcionamento no ecossistema
              </h2>
              <p className="text-base leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                A página institucional apresenta a dimensão da KHROMA &amp; Co. e direciona cada visitante para a frente
                especializada do seu projeto.
              </p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {HOME_BUSINESS_AREAS.map((areaEntry) => (
                <article
                  key={areaEntry.id}
                  className="flex flex-col justify-between border p-5"
                  style={{
                    backgroundColor: 'var(--surface-card)',
                    borderColor: 'var(--border-subtle)',
                    borderRadius: 'var(--radius-md)',
                  }}
                >
                  <div className="space-y-2">
                    <h3 className="text-lg font-bold" style={{ color: 'var(--ink-primary)' }}>
                      {areaEntry.title}
                    </h3>
                    <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                      {areaEntry.summary}
                    </p>
                  </div>
                  <div className="mt-5">
                    <ActionLink href={areaEntry.href} variant="secondary">
                      Ver frente
                    </ActionLink>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <Section id="frentes" ariaLabel="Três frentes do ecossistema KHROMA">
        <Container>
          <div className="space-y-8">
            <div className="max-w-3xl space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--surface-accent)' }}>
                A Lógica Central
              </p>
              <h2 className="text-2xl font-bold sm:text-3xl" style={{ color: 'var(--ink-primary)' }}>
                As frentes do ecossistema KHROMA &amp; Co.
              </h2>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {HOME_ECOSYSTEM_FRONTS.map((frontEntry) => (
                <article
                  key={frontEntry.id}
                  className="flex flex-col justify-between border p-6"
                  style={{
                    backgroundColor: 'var(--surface-card)',
                    borderColor: 'var(--border-subtle)',
                    borderRadius: 'var(--radius-md)',
                  }}
                >
                  <div className="space-y-2">
                    <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--surface-accent)' }}>
                      {frontEntry.pageLabel}
                    </p>
                    <h3 className="text-xl font-bold" style={{ color: 'var(--ink-primary)' }}>
                      {frontEntry.brand}
                    </h3>
                    <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                      {frontEntry.summary}
                    </p>
                  </div>
                  <div className="mt-6">
                    <ActionLink href={frontEntry.href} variant="primary">
                      {frontEntry.ctaLabel}
                    </ActionLink>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
