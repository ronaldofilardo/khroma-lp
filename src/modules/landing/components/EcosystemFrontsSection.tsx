import { HOME_ECOSYSTEM_FRONTS } from '@/content/home-hub-content';
import { ActionLink, CircleIcon, Container, Section } from '@/design-system';
import type { CircleIconName } from '@/design-system';

const FRONT_ICONS: readonly CircleIconName[] = ['layers', 'building', 'network'];

export function EcosystemFrontsSection() {
  return (
    <Section id="frentes" reveal ariaLabel="Três frentes do ecossistema KHROMA">
      <Container>
        <div className="space-y-8">
          <div className="max-w-3xl space-y-2">
            <p className="text-xs font-normal uppercase tracking-[0.16em]" style={{ color: 'var(--ink-accent)' }}>
              A Lógica Central &gt;&gt;
            </p>
            <h2 className="text-2xl font-medium tracking-tight sm:text-3xl" style={{ color: 'var(--ink-primary)' }}>
              As três frentes do ecossistema
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {HOME_ECOSYSTEM_FRONTS.map((frontEntry, index) => (
              <article
                key={frontEntry.id}
                className="khroma-card-interactive flex flex-col justify-between p-6"
                style={{
                  backgroundColor: 'var(--surface-card)',
                  borderRadius: 'var(--radius-md)',
                }}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <p
                      className="text-xs font-normal uppercase tracking-[0.16em]"
                      style={{ color: 'var(--ink-accent)' }}
                    >
                      {frontEntry.pageLabel} &gt;&gt;
                    </p>
                    <CircleIcon name={FRONT_ICONS[index % FRONT_ICONS.length] ?? 'layers'} size={32} tone="dark" />
                  </div>
                  <h3 className="text-xl font-semibold" style={{ color: 'var(--ink-primary)' }}>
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
  );
}
