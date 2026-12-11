import { HARDWARE_CATALOG_ENTRIES } from '@/content/hardware-catalog-content';
import { SERVICE_CATEGORIES } from '@/content/services-catalog-content';
import { SITE_CONFIG, buildCanonicalUrl } from '@/lib/site-config';
import { buildDefinedTermSetNode } from './defined-terms-data';
import {
  ORGANIZATION_ID,
  WEBSITE_ID,
  buildBreadcrumbNode,
  buildOrganizationNode,
  buildWebSiteNode,
} from './graph-base-entities';

interface KnowledgeDocGraphInput { slug: string; title: string; description: string; dateModified: string }

function buildGraphWithPage(
  routePath: string,
  name: string,
  description: string,
  extraNodes: Record<string, unknown>[],
  crumbLabel: string,
  pageType = 'WebPage',
) {
  const pageUrl = buildCanonicalUrl(routePath);
  const webpageId = `${pageUrl}/#webpage`;
  const pageNode = {
    '@type': pageType, '@id': webpageId, url: pageUrl, name, description,
    inLanguage: SITE_CONFIG.locale, mainEntityOfPage: { '@id': webpageId },
    isPartOf: { '@id': WEBSITE_ID }, about: { '@id': ORGANIZATION_ID },
  };
  const crumbNode = buildBreadcrumbNode(`${pageUrl}/#breadcrumb`, [
    { name: 'Khroma', routePath: '/' },
    { name: crumbLabel, routePath },
  ]);
  return { '@context': 'https://schema.org', '@graph': [buildOrganizationNode(), buildWebSiteNode(), pageNode, ...extraNodes, crumbNode] };
}

export function buildServicesGraph() {
  const serviceOffers = SERVICE_CATEGORIES.flatMap((group) =>
    group.entries.map((entry) => ({
      '@type': 'Offer', areaServed: 'BR',
      itemOffered: { '@type': 'Service', name: `${entry.code} — ${entry.name}`, description: entry.summary, provider: { '@id': ORGANIZATION_ID } },
    })),
  );
  return buildGraphWithPage(
    '/servicos', 'Serviços Khroma | Portaria, LPR, Biometria e IA',
    'Catálogo completo dos serviços gerenciados pelo CRM Khroma e executados por parceiros.',
    [{ '@type': 'OfferCatalog', '@id': `${buildCanonicalUrl('/servicos')}/#catalog`, name: 'Catálogo de Serviços Khroma', itemListElement: serviceOffers }],
    'Serviços',
  );
}

export function buildHardwareGraph() {
  const productEntries = HARDWARE_CATALOG_ENTRIES.map((entry, index) => ({
    '@type': 'ListItem', position: index + 1,
    ['item']: { '@type': 'Product', name: `${entry.code} — ${entry.name}`, category: entry.category, description: `${entry.summary} Comodato de ${entry.comodatoMonths}.`, brand: { '@id': ORGANIZATION_ID } },
  }));
  return buildGraphWithPage(
    '/equipamentos', 'Equipamentos em Comodato | Totens, Câmera e 4G Khroma',
    'Equipamentos em comodato de 24, 36 ou 48 meses com rastreio por S/N.',
    [{ '@type': 'ItemList', '@id': `${buildCanonicalUrl('/equipamentos')}/#hardware`, itemListElement: productEntries }],
    'Equipamentos em Comodato',
  );
}

export function buildKnowledgeHubGraph() {
  return buildGraphWithPage(
    '/conhecimento', 'Base de Conhecimento Técnica | Khroma',
    'Módulos técnicos sobre operação, comodato, segurança LGPD, serviços e equipamentos.',
    [], 'Base de Conhecimento', 'CollectionPage',
  );
}

export function buildKnowledgeDocGraph(docMeta: KnowledgeDocGraphInput) {
  const pageUrl = buildCanonicalUrl(`/conhecimento/${docMeta.slug}`);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      buildOrganizationNode(), buildWebSiteNode(),
      {
        '@type': 'TechArticle', '@id': `${pageUrl}/#techarticle`, headline: docMeta.title,
        description: docMeta.description, url: pageUrl, mainEntityOfPage: { '@id': pageUrl },
        dateModified: docMeta.dateModified, inLanguage: SITE_CONFIG.locale,
        isPartOf: { '@id': WEBSITE_ID }, publisher: { '@id': ORGANIZATION_ID },
      },
      buildBreadcrumbNode(`${pageUrl}/#breadcrumb`, [
        { name: 'Khroma', routePath: '/' },
        { name: 'Base de Conhecimento', routePath: '/conhecimento' },
        { name: docMeta.title, routePath: `/conhecimento/${docMeta.slug}` },
      ]),
    ],
  };
}

export function buildGlossaryGraph() {
  return buildGraphWithPage(
    '/glossario', 'Glossário Técnico | Khroma',
    'Definições oficiais de comodato, Direito de Uso, Custódia de Carteira, Portaria Inteligente, LPR e Biometria Facial.',
    [buildDefinedTermSetNode()], 'Glossário Técnico',
  );
}
