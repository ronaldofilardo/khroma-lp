import {
  HARDWARE_CATALOG_ENTRIES,
  formatCommercialModelsLabel,
} from '@/content/hardware-catalog-content';
import { KNOWLEDGE_TEASERS } from '@/content/knowledge-teasers-content';
import { Container, Section } from '@/design-system';
import { CatalogGridSection } from '@/modules/catalog/components/CatalogGridSection';
import { CatalogSummaryTable } from '@/modules/catalog/components/CatalogSummaryTable';
import { HardwareModelsSection } from '@/modules/catalog/components/HardwareModelsSection';
import { HardwareShowcaseSection } from '@/modules/catalog/components/HardwareShowcaseSection';
import { KnowledgeTeaserSection } from '@/modules/landing/components/KnowledgeTeaserSection';
import { JsonLdScript } from '@/modules/seo/JsonLdScript';
import { buildHardwareGraph } from '@/modules/seo/graph-catalog-builder';
import { buildPageMetadata } from '@/modules/seo/metadata-builder';

export const dynamic = 'force-static';

export const metadata = buildPageMetadata({
  title: 'Equipamentos em Comodato, Locação e Venda | KHROMA Indústria',
  description:
    'Totens, estruturas de monitoramento, câmeras IP e conectividade 4G da KHROMA Indústria em comercialização, locação ou comodato B2B.',
  routePath: '/equipamentos',
  indexable: true,
  ogImagePath: '/equipamentos/opengraph-image',
});

export default function HardwareCatalogPage() {
  return (
    <>
      <JsonLdScript graph={buildHardwareGraph()} />
      <Section ariaLabel="KHROMA Indústria — Equipamentos">
        <Container>
          <div className="max-w-3xl space-y-5">
            <p className="text-sm font-semibold uppercase tracking-wide" style={{ color: 'var(--surface-accent)' }}>
              KHROMA Indústria · Desenvolvimento, Fabricação e Fornecimento
            </p>
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl" style={{ color: 'var(--ink-primary)' }}>
              Equipamentos físicos desenvolvidos e fabricados pela KHROMA Indústria
            </h1>
            <p className="text-base leading-relaxed sm:text-lg" style={{ color: 'var(--ink-secondary)' }}>
              Esta página apresenta os equipamentos físicos produzidos e fornecidos pela KHROMA Indústria — totens,
              estruturas de monitoramento, câmeras e conectividade. As funcionalidades de inteligência e software ficam
              dedicadas à página KHROMA One.
            </p>
          </div>
        </Container>
      </Section>

      <CatalogGridSection
        id="equipamentos-industria"
        title="Equipamentos comercializados e fornecidos pela KHROMA"
        subtitle="Modelos comerciais (comercialização, locação e comodato) aplicados conforme cada equipamento."
        tone="muted"
        entries={HARDWARE_CATALOG_ENTRIES.map((entry) => ({
          code: entry.code,
          name: entry.name,
          badge: `${entry.pdfGroup}`,
          summary: entry.summary,
          detailLabel: 'Modelos aplicáveis',
          detailValue: formatCommercialModelsLabel(entry.commercialModels),
        }))}
      />

      <HardwareShowcaseSection />
      <HardwareModelsSection />

      <CatalogSummaryTable
        id="matriz-equipamentos"
        title="Compatibilidade de equipamentos e especificações"
        subtitle="Relação entre grupo KHROMA Indústria, modelos comerciais e integração com serviços."
        headers={['Código', 'Equipamento', 'Vínculo operacional', 'Compatibilidade']}
        rows={HARDWARE_CATALOG_ENTRIES.map((entry) => ({
          code: entry.code,
          name: entry.name,
          primaryColumn: entry.mandatoryServices,
          secondaryColumn: entry.optionalCompatibility,
        }))}
      />

      <KnowledgeTeaserSection content={KNOWLEDGE_TEASERS.equipamentos} />
    </>
  );
}
