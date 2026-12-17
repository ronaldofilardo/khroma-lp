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

export function buildB2bJsonLdGraph(
  faqEntries: readonly FaqEntry[] = [],
  howTo?: HowItWorksContent,
) {
  const pageUrl = buildCanonicalUrl('/para-integradores');
  const webpageId = `${pageUrl}/#webpage`;
  const breadcrumbId = `${pageUrl}/#breadcrumb`;

  const nodes: Record<string, unknown>[] = [
    buildOrganizationNode(),
    buildWebSiteNode(),
    {
      '@type': 'WebPage',
      '@id': webpageId,
      url: pageUrl,
      name: 'KHROMA para Integradores | Rede ORBITAL e Licenciamento 1:1',
      description:
        'Implante soluções de portaria, vigilância e IA com equipamentos por comercialização, locação ou comodato, autonomia de preço e licenciamento 1:1.',
      inLanguage: SITE_CONFIG.locale,
      breadcrumb: { '@id': breadcrumbId },
      isPartOf: { '@id': WEBSITE_ID },
      about: { '@id': ORGANIZATION_ID },
    },
    buildBreadcrumbNode(breadcrumbId, [
      { name: 'KHROMA & Co.', routePath: '/' },
      { name: 'Parceiros ORBITAL', routePath: '/parceiros' },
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
      url: pageUrl,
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
