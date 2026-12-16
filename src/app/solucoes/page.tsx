import Image from 'next/image';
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
      <Section tone="dark" ariaLabel="KHROMA ONE — Soluções">
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <Image
            src="/images/khroma-liquid-chrome.webp"
            alt=""
            fill
            priority
            sizes="100vw"
            className="khroma-fins-bg object-cover object-right opacity-75"
          />
          <div
            className="khroma-fins-sheen absolute inset-0"
            style={{
              background:
                'linear-gradient(115deg, transparent 32%, rgba(234, 132, 242, 0.14) 48%, rgba(232, 200, 162, 0.16) 53%, transparent 68%)',
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, #000000 0%, rgba(0, 0, 0, 0.9) 45%, rgba(0, 0, 0, 0.42) 78%, rgba(0, 0, 0, 0.22) 100%)',
            }}
          />
        </div>
        <Container>
          <div className="relative z-10 max-w-3xl space-y-5">
            <p className="text-xs font-normal uppercase tracking-[0.16em]" style={{ color: 'var(--brand-gold)' }}>
              KHROMA ONE · Tecnologia e Soluções &gt;&gt;
            </p>
            <h1 className="text-3xl font-medium tracking-tight sm:text-4xl" style={{ color: 'var(--ink-inverse)' }}>
              KHROMA ONE: a inteligência por trás das soluções
            </h1>
            <p className="text-base leading-relaxed sm:text-lg" style={{ color: 'var(--ink-inverse-muted)' }}>
              Explica o que a tecnologia faz, quais problemas resolve e como se aplica a cada segmento com linguagem
              comercial objetiva. Os equipamentos físicos ficam dedicados à página KHROMA Indústria.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              {KHROMA_ONE_PILLARS.map((pillarName) => (
                <span
                  key={pillarName}
                  className="px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider"
                  style={{
                    backgroundColor: 'var(--surface-obsidian-elevated)',
                    border: 'var(--border-frame) solid var(--border-obsidian)',
                    color: 'var(--brand-lilac)',
                    borderRadius: 'var(--radius-pill)',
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
