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
import type { FaqEntry } from './graph-b2b-builder';

export function buildHomeHubGraph() {
  const webpageId = `${SITE_CONFIG.canonicalUrl}/#webpage`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      buildOrganizationNode(),
      buildWebSiteNode(),
      {
        '@type': 'WebPage',
        '@id': webpageId,
        url: SITE_CONFIG.canonicalUrl,
        name: 'Khroma | Portaria Inteligente, Controle de Acesso e IA',
        description:
          'Plataforma de portaria inteligente, controle de acesso, câmeras e totens conectando Gestores, Integradores e clientes finais em todo o Brasil.',
        inLanguage: SITE_CONFIG.locale,
        mainEntityOfPage: { '@id': webpageId },
        isPartOf: { '@id': WEBSITE_ID },
        about: { '@id': ORGANIZATION_ID },
      },
      buildDefinedTermSetNode(),
    ],
  };
}

export function buildGestorJsonLdGraph(
  faqEntries: readonly FaqEntry[],
  howTo: HowItWorksContent,
) {
  const pageUrl = buildCanonicalUrl('/para-gestores');
  const webpageId = `${pageUrl}/#webpage`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      buildOrganizationNode(),
      buildWebSiteNode(),
      {
        '@type': 'WebPage',
        '@id': webpageId,
        url: pageUrl,
        name: 'Khroma para Gestores e Distribuidores Regionais',
        description:
          'Lidere carteira regional de integradores, opere Estoque de Distribuição e participe da apuração sem split bancário com custódia nativa.',
        inLanguage: SITE_CONFIG.locale,
        mainEntityOfPage: { '@id': webpageId },
        isPartOf: { '@id': WEBSITE_ID },
        about: { '@id': ORGANIZATION_ID },
      },
      {
        '@type': 'Service',
        '@id': `${pageUrl}/#service`,
        name: 'Gestão regional de carteira e distribuição autorizada Khroma',
        serviceType: 'Gestão comercial de rede B2B e distribuição regional de hardware',
        areaServed: 'BR',
        provider: { '@id': ORGANIZATION_ID },
      },
      buildBreadcrumbNode(`${pageUrl}/#breadcrumb`, [
        { name: 'Khroma', routePath: '/' },
        { name: 'Para Gestores e Distribuidores', routePath: '/para-gestores' },
      ]),
      buildHowToNode(`${pageUrl}/#howto`, howTo.questionHeading, howTo.directAnswer, howTo.steps),
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}/#faq-gestores`,
        isPartOf: { '@id': webpageId },
        mainEntity: faqEntries.map((entry) => ({
          '@type': 'Question',
          name: entry.question,
          acceptedAnswer: { '@type': 'Answer', text: entry.answer },
        })),
      },
    ],
  };
}
