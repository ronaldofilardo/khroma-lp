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

export function buildConsumerJsonLdGraph(
  faqEntries: readonly FaqEntry[],
  howTo?: HowItWorksContent,
) {
  const pageUrl = buildCanonicalUrl('/para-clientes');
  const webpageId = `${pageUrl}/#webpage`;
  const breadcrumbId = `${pageUrl}/#breadcrumb`;

  const nodes: Record<string, unknown>[] = [
    buildOrganizationNode(),
    buildWebSiteNode(),
    {
      '@type': 'WebPage',
      '@id': webpageId,
      url: pageUrl,
      name: 'KHROMA & Co. | Atendimento para Clientes Finais',
      description:
        'Atualize equipamentos pagando licença de uso mensal ao integrador regional e melhore vigilância, identificação, fluxo de pessoal e comportamento (CPF/CNPJ).',
      inLanguage: SITE_CONFIG.locale,
      breadcrumb: { '@id': breadcrumbId },
      isPartOf: { '@id': WEBSITE_ID },
      about: { '@id': ORGANIZATION_ID },
    },
    {
      '@type': 'Service',
      '@id': `${pageUrl}/#service`,
      name: 'Automação, vigilância e equipamentos por licença de uso mensal KHROMA',
      serviceType: 'Licença de uso mensal de equipamentos e serviços de segurança',
      areaServed: 'BR',
      mainEntityOfPage: { '@id': webpageId },
      provider: { '@id': ORGANIZATION_ID },
    },
    buildBreadcrumbNode(breadcrumbId, [
      { name: 'KHROMA & Co.', routePath: '/' },
      { name: 'Clientes', routePath: '/para-clientes' },
    ]),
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

  nodes.push({
    '@type': 'FAQPage',
    '@id': `${pageUrl}/#faq-clientes`,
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

  return {
    '@context': 'https://schema.org',
    '@graph': nodes,
  };
}
