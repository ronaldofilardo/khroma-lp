import {
  HARDWARE_CATALOG_ENTRIES,
  formatCommercialModelsLabel,
} from '@/content/hardware-catalog-content';
import { SERVICE_CATEGORIES } from '@/content/services-catalog-content';
import { buildCanonicalUrl } from '@/lib/site-config';
import { ORGANIZATION_ID } from './graph-base-entities';
import {
  buildGlossaryGraph,
  buildKnowledgeDocGraph,
  buildKnowledgeHubGraph,
} from './graph-knowledge-builder';
import { buildGraphWithPage } from './graph-page-factory';

export { buildGlossaryGraph, buildKnowledgeDocGraph, buildKnowledgeHubGraph };

export function buildServicesGraph() {
  const serviceOffers = SERVICE_CATEGORIES.flatMap((group) =>
    group.entries.map((entry) => ({
      '@type': 'Offer',
      areaServed: 'BR',
      itemOffered: {
        '@type': 'Service',
        name: `${entry.code} — ${entry.name}`,
        description: entry.summary,
        provider: { '@id': ORGANIZATION_ID },
      },
    })),
  );
  return buildGraphWithPage(
    '/servicos',
    'Serviços KHROMA | Portaria, LPR, Biometria e IA',
    'Catálogo completo dos serviços gerenciados pelo CRM KHROMA e executados por parceiros.',
    [{ '@type': 'OfferCatalog', '@id': `${buildCanonicalUrl('/servicos')}/#catalog`, name: 'Catálogo de Serviços KHROMA', itemListElement: serviceOffers }],
    'Serviços',
  );
}

export function buildHardwareGraph() {
  const productImage = buildCanonicalUrl('/equipamentos/opengraph-image');
  const productEntries = HARDWARE_CATALOG_ENTRIES.map((entry, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    ['item']: {
      '@type': 'Product',
      sku: entry.code,
      name: `${entry.code} — ${entry.name}`,
      category: entry.pdfGroup,
      image: productImage,
      description: `${entry.summary} Modelos: ${formatCommercialModelsLabel(entry.commercialModels)}.`,
      brand: { '@id': ORGANIZATION_ID },
      offers: {
        '@type': 'Offer',
        availability: 'https://schema.org/InStock',
        areaServed: 'BR',
        businessFunction: entry.commercialModels.includes('comercializacao')
          ? 'http://purl.org/goodrelations/v1#Sell'
          : 'http://purl.org/goodrelations/v1#LeaseOut',
        priceSpecification: {
          '@type': 'PriceSpecification',
          priceCurrency: 'BRL',
          description: 'Valor definido sob proposta comercial via parceiro credenciado.',
        },
      },
    },
  }));
  return buildGraphWithPage(
    '/equipamentos',
    'Equipamentos | KHROMA Indústria',
    'Equipamentos físicos desenvolvidos e fornecidos pela KHROMA Indústria em comercialização, locação ou comodato.',
    [{ '@type': 'ItemList', '@id': `${buildCanonicalUrl('/equipamentos')}/#hardware`, itemListElement: productEntries }],
    'Equipamentos (KHROMA Indústria)',
  );
}
