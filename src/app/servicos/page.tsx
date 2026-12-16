import { KNOWLEDGE_TEASERS } from '@/content/knowledge-teasers-content';
import {
  CRM_BASE_PRODUCT,
  SERVICE_CATEGORIES,
} from '@/content/services-catalog-content';
import { ActionLink, BrandWatermark, Container, Section } from '@/design-system';
import { CatalogDualCta } from '@/modules/catalog/components/CatalogDualCta';
import { CatalogGridSection } from '@/modules/catalog/components/CatalogGridSection';
import { CatalogSummaryTable } from '@/modules/catalog/components/CatalogSummaryTable';
import { KnowledgeTeaserSection } from '@/modules/landing/components/KnowledgeTeaserSection';
import { JsonLdScript } from '@/modules/seo/JsonLdScript';
import { buildServicesGraph } from '@/modules/seo/graph-catalog-builder';
import { buildPageMetadata } from '@/modules/seo/metadata-builder';

export const dynamic = 'force-static';

export const metadata = buildPageMetadata({
  title: 'Serviços KHROMA & Co. | Portaria, LPR, Biometria e IA',
  description:
    'Conheça os serviços de portaria inteligente, LPR, biometria facial, vigilância colaborativa e analíticos de IA via integradores KHROMA.',
  routePath: '/servicos',
  indexable: true,
});

export default function ServicesCatalogPage() {
  const allEntries = SERVICE_CATEGORIES.flatMap((group) =>
    group.entries.map((entry) => ({
      code: entry.code,
      name: entry.name,
      primaryColumn: group.title,
      secondaryColumn: entry.audience,
    })),
  );

  return (
    <>
      <JsonLdScript graph={buildServicesGraph()} />
      <Section tone="dark" ariaLabel="Catálogo de serviços">
        <BrandWatermark tone="light" />
        <Container>
          <div className="relative z-10 max-w-3xl space-y-5">
            <p className="text-xs font-normal uppercase tracking-[0.16em]" style={{ color: 'var(--brand-gold)' }}>
              Portfólio de Serviços · Para Clientes e Parceiros &gt;&gt;
            </p>
            <h1 className="text-3xl font-medium tracking-tight sm:text-4xl" style={{ color: 'var(--ink-inverse)' }}>
              Serviços de portaria, visão computacional e vigilância para condomínios, empresas, indústrias e residências
            </h1>
            <p className="text-base leading-relaxed sm:text-lg" style={{ color: 'var(--ink-inverse-muted)' }}>
              O <strong>{CRM_BASE_PRODUCT.name}</strong> ({CRM_BASE_PRODUCT.code}) habilita os parceiros regionais a
              implantarem serviços com áudio, vídeo e analíticos de IA, com preços definidos por cada integrador
              conforme o projeto da unidade.
            </p>
            <div>
              <ActionLink href="/solucoes" variant="secondary" surface="dark">
                Ver visão por segmento na KHROMA ONE
              </ActionLink>
            </div>
          </div>
        </Container>
      </Section>

      {SERVICE_CATEGORIES.map((group, index) => (
        <CatalogGridSection
          key={group.id}
          id={group.id}
          title={group.title}
          subtitle={group.subtitle}
          tone={index % 2 === 0 ? 'muted' : 'default'}
          entries={group.entries.map((entry) => ({
            code: entry.code,
            name: entry.name,
            badge: entry.audience,
            summary: entry.summary,
            detailLabel: 'Execução',
            detailValue: entry.mediaNote,
          }))}
        />
      ))}

      <CatalogSummaryTable
        id="resumo-servicos"
        title="Matriz consolidada de serviços e públicos atendidos"
        subtitle="Visão estruturada dos serviços disponíveis via integradores credenciados KHROMA."
        headers={['Código', 'Serviço', 'Categoria', 'Público']}
        rows={allEntries}
      />

      <CatalogDualCta />
      <KnowledgeTeaserSection tone="muted" content={KNOWLEDGE_TEASERS.servicos} />
    </>
  );
}
