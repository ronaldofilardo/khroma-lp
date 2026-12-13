import {
  KHROMA_ONE_PILLARS,
  KHROMA_ONE_SEGMENTS,
} from '@/content/khroma-one-solutions-content';
import { KNOWLEDGE_TEASERS } from '@/content/knowledge-teasers-content';
import { ActionLink, Container, Section } from '@/design-system';
import { KnowledgeTeaserSection } from '@/modules/landing/components/KnowledgeTeaserSection';
import { JsonLdScript } from '@/modules/seo/JsonLdScript';
import { buildSolucoesGraph } from '@/modules/seo/graph-orbital-solutions-builders';
import { buildPageMetadata } from '@/modules/seo/metadata-builder';

export const dynamic = 'force-static';

export const metadata = buildPageMetadata({
  title: 'Soluções KHROMA One | Automação e Segurança por Segmento',
  description:
    'Soluções KHROMA One de automação e controle de acesso para segmentos residencial, corporativo, agropecuário e vigilância colaborativa.',
  routePath: '/solucoes',
  indexable: true,
  ogImagePath: '/solucoes/opengraph-image',
});

export default function SolucoesPage() {
  return (
    <>
      <JsonLdScript graph={buildSolucoesGraph()} />
      <Section ariaLabel="KHROMA One — Soluções">
        <Container>
          <div className="max-w-3xl space-y-5">
            <p className="text-sm font-semibold uppercase tracking-wide" style={{ color: 'var(--surface-accent)' }}>
              KHROMA One · Tecnologia e Soluções
            </p>
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl" style={{ color: 'var(--ink-primary)' }}>
              KHROMA One: a inteligência por trás das soluções
            </h1>
            <p className="text-base leading-relaxed sm:text-lg" style={{ color: 'var(--ink-secondary)' }}>
              Explica o que a tecnologia faz, quais problemas resolve e como se aplica a cada segmento com linguagem
              comercial objetiva. Os equipamentos físicos ficam dedicados à página KHROMA Indústria.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              {KHROMA_ONE_PILLARS.map((pillarName) => (
                <span
                  key={pillarName}
                  className="border px-3 py-1.5 text-xs font-semibold uppercase tracking-wider"
                  style={{
                    backgroundColor: 'var(--surface-muted)',
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--ink-primary)',
                    borderRadius: 'var(--radius-sm)',
                  }}
                >
                  {pillarName}
                </span>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <Section id="segmentos-solucoes" tone="muted" ariaLabel="Aplicações por segmento">
        <Container>
          <div className="grid gap-6 md:grid-cols-2">
            {KHROMA_ONE_SEGMENTS.map((segmentGroup) => (
              <article
                key={segmentGroup.id}
                id={segmentGroup.id}
                className="border p-6"
                style={{
                  backgroundColor: 'var(--surface-card)',
                  borderColor: 'var(--border-subtle)',
                  borderRadius: 'var(--radius-md)',
                }}
              >
                <h2 className="text-xl font-bold" style={{ color: 'var(--ink-primary)' }}>
                  {segmentGroup.title}
                </h2>
                <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm" style={{ color: 'var(--ink-secondary)' }}>
                  {segmentGroup.entries.map((solutionLabel) => (
                    <li key={solutionLabel}>{solutionLabel}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-4">
            <ActionLink href="/para-clientes#formulario" variant="primary">
              Quero conhecer as soluções
            </ActionLink>
            <ActionLink href="/servicos" variant="secondary">
              Ver catálogo técnico de serviços
            </ActionLink>
          </div>
        </Container>
      </Section>

      <KnowledgeTeaserSection content={KNOWLEDGE_TEASERS.solucoes} />
    </>
  );
}
