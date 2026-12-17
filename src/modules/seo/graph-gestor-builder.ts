import type { HowItWorksContent } from '@/content/how-it-works-b2b-content';
import { SITE_CONFIG, buildCanonicalUrl } from '@/lib/site-config';
import {
  ORGANIZATION_ID,
  WEBSITE_ID,
  buildBreadcrumbNode,
  buildHowToNode,
  buildOrganizationNode,
  buildWebSiteNode,
} from './graph-base-entities';
import type { FaqEntry } from './graph-b2b-builder';

export function buildGestorJsonLdGraph(
  faqEntries: readonly FaqEntry[],
  howTo: HowItWorksContent,
) {
  const pageUrl = buildCanonicalUrl('/para-gestores');
  const webpageId = `${pageUrl}/#webpage`;
  const breadcrumbId = `${pageUrl}/#breadcrumb`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      buildOrganizationNode(),
      buildWebSiteNode(),
      {
        '@type': 'WebPage',
        '@id': webpageId,
        url: pageUrl,
        name: 'KHROMA para Master e Distribuidores Regionais',
        description:
          'Lidere carteira regional de integradores, opere Estoque de Distribuição e participe da apuração sem split bancário com custódia nativa.',
        inLanguage: SITE_CONFIG.locale,
        breadcrumb: { '@id': breadcrumbId },
        isPartOf: { '@id': WEBSITE_ID },
        about: { '@id': ORGANIZATION_ID },
      },
      {
        '@type': 'Service',
        '@id': `${pageUrl}/#service`,
        name: 'Desenvolvimento regional de mercados e distribuição autorizada KHROMA',
        serviceType: 'Gestão comercial de rede B2B e distribuição regional de hardware',
        areaServed: 'BR',
        mainEntityOfPage: { '@id': webpageId },
        provider: { '@id': ORGANIZATION_ID },
      },
      buildBreadcrumbNode(breadcrumbId, [
        { name: 'KHROMA & Co.', routePath: '/' },
        { name: 'Parceiros ORBITAL', routePath: '/parceiros' },
        { name: 'Para Master e Distribuidores', routePath: '/para-gestores' },
      ]),
      buildHowToNode(`${pageUrl}/#howto`, howTo.questionHeading, howTo.directAnswer, howTo.steps),
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}/#faq-gestores`,
        url: pageUrl,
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
