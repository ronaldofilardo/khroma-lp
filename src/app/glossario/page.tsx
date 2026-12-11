import { ActionLink, Container, Section } from '@/design-system';
import { DEFINED_TERMS } from '@/modules/seo/defined-terms-data';
import { JsonLdScript } from '@/modules/seo/JsonLdScript';
import { buildGlossaryGraph } from '@/modules/seo/graph-catalog-builder';
import { buildPageMetadata } from '@/modules/seo/metadata-builder';

export const dynamic = 'force-static';

export const metadata = buildPageMetadata({
  title: 'Glossário Técnico | Khroma',
  description:
    'Definições canônicas de comodato em 24, 36 ou 48 meses, Direito de Uso, Custódia de Carteira, Portaria Inteligente, LPR e Biometria Facial.',
  routePath: '/glossario',
  indexable: true,
});

export default function GlossaryPage() {
  return (
    <>
      <JsonLdScript graph={buildGlossaryGraph()} />
      <Section ariaLabel="Glossário Técnico Khroma">
        <Container>
          <div className="mx-auto max-w-3xl space-y-8">
            <header className="space-y-4">
              <p className="text-sm font-semibold uppercase tracking-wide" style={{ color: 'var(--surface-accent)' }}>
                Glossário Prático da Operação Khroma
              </p>
              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl" style={{ color: 'var(--ink-primary)' }}>
                Glossário Técnico Khroma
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
              <ActionLink href="/servicos" variant="secondary">
                Ver serviços
              </ActionLink>
              <ActionLink href="/equipamentos" variant="secondary">
                Ver equipamentos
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
