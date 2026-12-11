import {
  COMODATO_TERMS_LABEL,
  HARDWARE_CATALOG_ENTRIES,
} from '@/content/hardware-catalog-content';
import { Container, Section } from '@/design-system';
import { CatalogDualCta } from '@/modules/catalog/components/CatalogDualCta';
import { CatalogGridSection } from '@/modules/catalog/components/CatalogGridSection';
import { CatalogSummaryTable } from '@/modules/catalog/components/CatalogSummaryTable';
import { JsonLdScript } from '@/modules/seo/JsonLdScript';
import { buildHardwareGraph } from '@/modules/seo/graph-catalog-builder';
import { buildPageMetadata } from '@/modules/seo/metadata-builder';

export const dynamic = 'force-static';

export const metadata = buildPageMetadata({
  title: 'Equipamentos em Comodato | Totens, Câmera e 4G Khroma',
  description:
    'Totens, câmera IP 2MP e 4G em comodato (24, 36 ou 48 meses) para integradores ofertarem a clientes por licença de uso mensal, com rastreio por S/N.',
  routePath: '/equipamentos',
  indexable: true,
});

export default function HardwareCatalogPage() {
  return (
    <>
      <JsonLdScript graph={buildHardwareGraph()} />
      <Section ariaLabel="Equipamentos em comodato Khroma">
        <Container>
          <div className="max-w-3xl space-y-5">
            <p className="text-sm font-semibold uppercase tracking-wide" style={{ color: 'var(--surface-accent)' }}>
              Hardware Homologado · Comodato de {COMODATO_TERMS_LABEL}
            </p>
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl" style={{ color: 'var(--ink-primary)' }}>
              Equipamentos em comodato para implantar sem comprar hardware
            </h1>
            <p className="text-base leading-relaxed sm:text-lg" style={{ color: 'var(--ink-secondary)' }}>
              Totens, câmera IP 2MP e conectividade 4G operam em comodato B2B de <strong>{COMODATO_TERMS_LABEL}</strong>{' '}
              com o integrador regional — que disponibiliza a solução ao cliente final por licença de uso mensal sem
              compra de hardware, com aproveitamento de dispositivos compatíveis e valores definidos pelo integrador.
            </p>
          </div>
        </Container>
      </Section>

      <CatalogGridSection
        id="equipamentos-comodato"
        title="Linha completa de hardware e conectividade"
        subtitle="Equipamentos fornecidos em comodato com manutenção, substituição ágil e logística reversa."
        tone="muted"
        entries={HARDWARE_CATALOG_ENTRIES.map((entry) => ({
          code: entry.code,
          name: entry.name,
          badge: `${entry.category} · ${entry.comodatoMonths}`,
          summary: entry.summary,
          detailLabel: 'Serviço vinculado',
          detailValue: entry.mandatoryServices,
        }))}
      />

      <CatalogSummaryTable
        id="matriz-equipamentos"
        title="Compatibilidade de equipamentos e serviços"
        subtitle="Relação entre equipamentos em comodato, prazos disponíveis e serviços compatíveis."
        headers={['Código', 'Equipamento', 'Vínculo obrigatório', 'Serviços compatíveis']}
        rows={HARDWARE_CATALOG_ENTRIES.map((entry) => ({
          code: entry.code,
          name: entry.name,
          primaryColumn: entry.mandatoryServices,
          secondaryColumn: entry.optionalCompatibility,
        }))}
      />

      <CatalogDualCta />
    </>
  );
}
