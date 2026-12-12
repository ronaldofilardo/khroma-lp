import { ActionLink, Container, Section } from '@/design-system';
import { DEFINED_TERMS } from '@/modules/seo/defined-terms-data';
import { JsonLdScript } from '@/modules/seo/JsonLdScript';
import { buildGlossaryGraph } from '@/modules/seo/graph-catalog-builder';
import { buildPageMetadata } from '@/modules/seo/metadata-builder';

export const dynamic = 'force-static';

export const metadata = buildPageMetadata({
  title: 'Glossário Técnico | KHROMA & Co.',
  description:
    'Definições de ORBITAL, Master, KHROMA One, KHROMA Indústria, comodato, Direito de Uso, Custódia de Carteira, Portaria, LPR e Biometria.',
  routePath: '/glossario',
  indexable: true,
});

export default function GlossaryPage() {
  return (
    <>
      <JsonLdScript graph={buildGlossaryGraph()} />
      <Section ariaLabel="Glossário Técnico KHROMA & Co.">
        <Container>
          <div className="mx-auto max-w-3xl space-y-8">
            <header className="space-y-4">
              <p className="text-sm font-semibold uppercase tracking-wide" style={{ color: 'var(--surface-accent)' }}>
                Glossário da operação KHROMA
              </p>
              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl" style={{ color: 'var(--ink-primary)' }}>
                Glossário Técnico KHROMA &amp; Co.
              </h1>
              <p className="text-base leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                Conceitos fundamentais sobre comodato, licenciamento 1:1, operação dos parceiros e conformidade LGPD.
              </p>
            </header>

            <dl className="space-y-4">
              {DEFINED_TERMS.map((term) => (
                <div
                  key={term.id}
                  id={term.id}
                  className="border p-5"
                  style={{
                    backgroundColor: 'var(--surface-card)',
                    borderColor: 'var(--border-subtle)',
                    borderRadius: 'var(--radius-md)',
                  }}
                >
                  <dt className="text-lg font-semibold" style={{ color: 'var(--ink-primary)' }}>
                    {term.name}
                  </dt>
                  <dd className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                    {term.description}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="flex flex-wrap gap-3">
              <ActionLink href="/solucoes" variant="secondary">
                Soluções KHROMA One
              </ActionLink>
              <ActionLink href="/equipamentos" variant="secondary">
                KHROMA Indústria
              </ActionLink>
              <ActionLink href="/parceiros" variant="secondary">
                Parceiros ORBITAL
              </ActionLink>
              <ActionLink href="/conhecimento" variant="secondary">
                Base de Conhecimento
              </ActionLink>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
