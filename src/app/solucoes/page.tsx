import { KHROMA_ONE_PILLARS } from '@/content/khroma-one-solutions-content';
import { KNOWLEDGE_TEASERS } from '@/content/knowledge-teasers-content';
import { Container, Section } from '@/design-system';
import { KhromaOneSegmentsSection } from '@/modules/landing/components/KhromaOneSegmentsSection';
import { KnowledgeTeaserSection } from '@/modules/landing/components/KnowledgeTeaserSection';
import { JsonLdScript } from '@/modules/seo/JsonLdScript';
import { buildSolucoesGraph } from '@/modules/seo/graph-orbital-solutions-builders';
import { buildPageMetadata } from '@/modules/seo/metadata-builder';

export const dynamic = 'force-static';

export const metadata = buildPageMetadata({
  title: 'Soluções KHROMA ONE | Automação e Segurança por Segmento',
  description:
    'Soluções KHROMA ONE de automação e controle de acesso para segmentos residencial, corporativo, agropecuário e vigilância colaborativa.',
  routePath: '/solucoes',
  indexable: true,
  ogImagePath: '/solucoes/opengraph-image',
});

export default function SolucoesPage() {
  return (
    <>
      <JsonLdScript graph={buildSolucoesGraph()} />
      <Section ariaLabel="KHROMA ONE — Soluções">
        <Container>
          <div className="max-w-3xl space-y-5">
            <p className="text-sm font-semibold uppercase tracking-wide" style={{ color: 'var(--surface-accent)' }}>
              KHROMA ONE · Tecnologia e Soluções
            </p>
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl" style={{ color: 'var(--ink-primary)' }}>
              KHROMA ONE: a inteligência por trás das soluções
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

      <KhromaOneSegmentsSection />
      <KnowledgeTeaserSection content={KNOWLEDGE_TEASERS.solucoes} />
    </>
  );
}
