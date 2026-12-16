import Image from 'next/image';
import {
  HARDWARE_CATALOG_ENTRIES,
  formatCommercialModelsLabel,
} from '@/content/hardware-catalog-content';
import { KNOWLEDGE_TEASERS } from '@/content/knowledge-teasers-content';
import { Container, Section } from '@/design-system';
import { HardwareCompatibilitySection } from '@/modules/catalog/components/HardwareCompatibilitySection';
import { HardwareFilingDeckSection } from '@/modules/catalog/components/HardwareFilingDeckSection';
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
      <Section tone="dark" ariaLabel="KHROMA Indústria — Equipamentos">
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <Image
            src="/images/khroma-premium-fins.webp"
            alt=""
            fill
            priority
            sizes="100vw"
            className="khroma-fins-bg object-cover object-right opacity-70"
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
                'linear-gradient(90deg, #000000 0%, rgba(0, 0, 0, 0.9) 45%, rgba(0, 0, 0, 0.42) 78%, rgba(0, 0, 0, 0.25) 100%)',
            }}
          />
        </div>
        <Container>
          <div className="relative z-10 max-w-3xl space-y-5">
            <p className="text-xs font-normal uppercase tracking-[0.16em]" style={{ color: 'var(--brand-gold)' }}>
              KHROMA Indústria · Desenvolvimento, Fabricação e Fornecimento &gt;&gt;
            </p>
            <h1 className="text-3xl font-medium tracking-tight sm:text-4xl" style={{ color: 'var(--ink-inverse)' }}>
              KHROMA Indústria: Equipamentos desenvolvidos e fabricados
            </h1>
            <p className="text-base leading-relaxed sm:text-lg" style={{ color: 'var(--ink-inverse-muted)' }}>
              Esta página apresenta os equipamentos físicos produzidos e fornecidos pela KHROMA Indústria — totens,
              estruturas de monitoramento, câmeras e conectividade. As funcionalidades de inteligência e software ficam
              dedicadas à página KHROMA ONE.
            </p>
          </div>
        </Container>
      </Section>

      <HardwareFilingDeckSection
        id="equipamentos-industria"
        title="Equipamentos comercializados e fornecidos pela KHROMA"
        subtitle="Todos os equipamentos operam em comercialização, locação e comodato — com exceção do Chip 4G, exclusivo em locação e comodato."
        entries={HARDWARE_CATALOG_ENTRIES.map((entry) => {
          const isRestrictedModel = entry.commercialModels.length < 3;
          return {
            code: entry.code,
            name: entry.name,
            badge: `${entry.pdfGroup}`,
            summary: entry.summary,
            detailLabel: isRestrictedModel ? 'Modelos aplicáveis' : undefined,
            detailValue: isRestrictedModel ? formatCommercialModelsLabel(entry.commercialModels) : undefined,
          };
        })}
      />

      <HardwareShowcaseSection />
      <HardwareModelsSection />
      <HardwareCompatibilitySection />
      <KnowledgeTeaserSection content={KNOWLEDGE_TEASERS.equipamentos} />
    </>
  );
}
