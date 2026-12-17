import { KHROMA_ONE_SEGMENTS } from '@/content/khroma-one-solutions-content';
import { SITE_CONFIG, buildCanonicalUrl } from '@/lib/site-config';
import { ORGANIZATION_ID } from './graph-base-entities';
import { buildGraphWithPage } from './graph-page-factory';

const ORBITAL_CRM_FEATURES = [
  'Estrutura operacional integrada ao pacote de parceria ORBITAL (não ofertada como produto isolado)',
  'Gestão de carteira regional para Master e Integradores',
  'Controle de estoque por S/N, licenças 1:1 e apurações',
  'Criptografia AES-256-GCM e auditoria append-only LGPD',
] as const;

export function buildParceirosGraph() {
  const pageUrl = buildCanonicalUrl('/parceiros');
  return buildGraphWithPage(
    '/parceiros',
    'Parceiros ORBITAL | Ecossistema KHROMA & Co.',
    'Arquitetura ORBITAL de parceria para Master e Integradores com recorrência e CRM integrado à estrutura operacional.',
    [
      {
        '@type': 'SoftwareApplication',
        '@id': `${SITE_CONFIG.canonicalUrl}/#platform`,
        name: 'CRM KHROMA (Pacote ORBITAL)',
        description: 'CRM integrante da estrutura operacional do pacote de parceria ORBITAL, sem oferta como produto isolado.',
        url: pageUrl,
        mainEntityOfPage: { '@id': `${pageUrl}/#webpage` },
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web',
        featureList: [...ORBITAL_CRM_FEATURES],
        offers: {
          '@type': 'Offer',
          description: 'Cobrança recorrente mensal conforme as licenças ativas, definida na proposta comercial do pacote ORBITAL.',
          priceSpecification: {
            '@type': 'PriceSpecification',
            priceCurrency: 'BRL',
            description: 'Cobrança recorrente mensal conforme licenças ativas no pacote ORBITAL.',
          },
        },
        publisher: { '@id': ORGANIZATION_ID },
      },
    ],
    'Parceiros ORBITAL',
  );
}

export function buildSolucoesGraph() {
  const pageUrl = buildCanonicalUrl('/solucoes');
  const offerItems = KHROMA_ONE_SEGMENTS.flatMap((group) =>
    group.entries.map((solutionName) => ({
      '@type': 'Offer',
      areaServed: 'BR',
      itemOffered: { '@type': 'Service', name: `${group.title} — ${solutionName}`, provider: { '@id': ORGANIZATION_ID } },
    })),
  );

  return buildGraphWithPage(
    '/solucoes',
    'Soluções KHROMA ONE | Tecnologia e Inteligência',
    'Aplicações KHROMA ONE para os segmentos residencial, corporativo, agropecuário e vigilância colaborativa.',
    [{ '@type': 'OfferCatalog', '@id': `${pageUrl}/#khroma-one`, name: 'Portfólio KHROMA ONE', itemListElement: offerItems }],
    'Soluções KHROMA ONE',
  );
}
