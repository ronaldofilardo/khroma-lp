import type { HowItWorksContent } from '@/content/how-it-works-b2b-content';
import { SITE_CONFIG, buildCanonicalUrl } from '@/lib/site-config';
import { buildDefinedTermSetNode } from './defined-terms-data';
import {
  ORGANIZATION_ID,
  WEBSITE_ID,
  buildBreadcrumbNode,
  buildHowToNode,
  buildOrganizationNode,
  buildWebSiteNode,
} from './graph-base-entities';

export interface FaqEntry {
  question: string;
  answer: string;
}

const SOFTWARE_FEATURES = [
  'Comodato de hardware homologado em 24, 36 ou 48 meses rastreado por número de série (S/N)',
  'Licenciamento 1:1 sem saldo pré-pago: 1ª licença cheia, 2ª com acerto pró-rata e recorrência mensal da 3ª em diante',
  'Integração nativa com gateway Asaas para gestão de cobrança de cada cliente (ou Canal Próprio)',
  'Isolamento entre gestão no CRM (sinais lógicos) e execução de serviços de vídeo/IA pelos parceiros',
  'Custódia nativa de carteira, criptografia AES-256-GCM e auditoria append-only LGPD',
] as const;

export function buildB2bJsonLdGraph(
  faqEntries: readonly FaqEntry[] = [],
  howTo?: HowItWorksContent,
) {
  const pageUrl = buildCanonicalUrl('/para-integradores');
  const webpageId = `${pageUrl}/#webpage`;

  const nodes: Record<string, unknown>[] = [
    buildOrganizationNode(),
    buildWebSiteNode(),
    {
      '@type': 'WebPage',
      '@id': webpageId,
      url: pageUrl,
      name: 'Khroma para Integradores | Comodato e Licenciamento 1:1',
      description:
        'Implante serviços de portaria, vigilância e IA com equipamentos em comodato de 24, 36 ou 48 meses, autonomia de preço e licenciamento 1:1.',
      inLanguage: SITE_CONFIG.locale,
      mainEntityOfPage: { '@id': webpageId },
      isPartOf: { '@id': WEBSITE_ID },
      about: { '@id': ORGANIZATION_ID },
    },
    {
      '@type': 'SoftwareApplication',
      '@id': `${SITE_CONFIG.canonicalUrl}/#platform`,
      name: 'Khroma CRM',
      description:
        'CRM completo para integradores gerirem do cadastro do cliente à instalação final: estoque por S/N, licenças 1:1, comodato e cobrança via gateway Asaas.',
      url: pageUrl,
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      featureList: [...SOFTWARE_FEATURES],
      publisher: { '@id': ORGANIZATION_ID },
    },
    buildBreadcrumbNode(`${pageUrl}/#breadcrumb`, [
      { name: 'Khroma', routePath: '/' },
      { name: 'Para Integradores', routePath: '/para-integradores' },
    ]),
    buildDefinedTermSetNode(),
  ];

  if (howTo) {
    nodes.push(
      buildHowToNode(
        `${pageUrl}/#howto`,
        howTo.questionHeading,
        howTo.directAnswer,
        howTo.steps,
      ),
    );
  }

  if (faqEntries.length > 0) {
    nodes.push({
      '@type': 'FAQPage',
      '@id': `${pageUrl}/#faq-integradores`,
      isPartOf: { '@id': webpageId },
      mainEntity: faqEntries.map((entry) => ({
        '@type': 'Question',
        name: entry.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: entry.answer,
        },
      })),
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': nodes,
  };
}
