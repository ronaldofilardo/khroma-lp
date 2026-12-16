import { SITE_CONFIG } from '@/lib/site-config';
import { buildDefinedTermSetNode } from './defined-terms-data';
import {
  ORGANIZATION_ID,
  WEBSITE_ID,
  buildOrganizationNode,
  buildWebSiteNode,
} from './graph-base-entities';
import type { FaqEntry } from './graph-b2b-builder';

export function buildHomeHubGraph(faqEntries: readonly FaqEntry[] = []) {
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
        name: 'KHROMA & Co. | Ecossistema de Tecnologia e Automação',
        description:
          'Ecossistema de tecnologia que desenvolve soluções inteligentes, equipamentos e oportunidades de negócios para diferentes segmentos do mercado.',
        inLanguage: SITE_CONFIG.locale,
        mainEntityOfPage: { '@id': webpageId },
        isPartOf: { '@id': WEBSITE_ID },
        about: { '@id': ORGANIZATION_ID },
      },
      buildDefinedTermSetNode(),
      ...(faqEntries.length > 0
        ? [{
            '@type': 'FAQPage',
            '@id': `${SITE_CONFIG.canonicalUrl}/#faq-home`,
            isPartOf: { '@id': webpageId },
            mainEntity: faqEntries.map((entry) => ({
              '@type': 'Question',
              name: entry.question,
              acceptedAnswer: { '@type': 'Answer', text: entry.answer },
            })),
          }]
        : []),
    ],
  };
}
