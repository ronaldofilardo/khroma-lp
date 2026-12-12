import { SITE_CONFIG, buildCanonicalUrl } from '@/lib/site-config';
import { KNOWLEDGE_MODULES } from '@/modules/knowledge/knowledge-registry';
import { buildDefinedTermSetNode } from './defined-terms-data';
import {
  ORGANIZATION_ID,
  WEBSITE_ID,
  buildBreadcrumbNode,
  buildOrganizationNode,
  buildWebSiteNode,
} from './graph-base-entities';
import type { FaqEntry } from './graph-b2b-builder';

interface KnowledgeDocGraphInput {
  slug: string;
  title: string;
  description: string;
  dateModified?: string;
  faqs?: readonly FaqEntry[];
}

export function buildGraphWithPage(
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
    { name: 'KHROMA & Co.', routePath: '/' },
    { name: crumbLabel, routePath },
  ]);
  return { '@context': 'https://schema.org', '@graph': [buildOrganizationNode(), buildWebSiteNode(), pageNode, ...extraNodes, crumbNode] };
}

export function buildKnowledgeHubGraph() {
  const guideEntries = KNOWLEDGE_MODULES.map((guide, index) => ({
    '@type': 'ListItem', position: index + 1, name: guide.title, url: buildCanonicalUrl(`/conhecimento/${guide.slug}`),
  }));
  return buildGraphWithPage(
    '/conhecimento', 'Base de Conhecimento Técnica | KHROMA & Co.',
    'Módulos técnicos sobre operação, comodato, segurança LGPD, soluções e equipamentos.',
    [{ '@type': 'ItemList', '@id': `${buildCanonicalUrl('/conhecimento')}/#guides`, itemListElement: guideEntries }],
    'Base de Conhecimento', 'CollectionPage',
  );
}

export function buildKnowledgeDocGraph(docMeta: KnowledgeDocGraphInput) {
  const pageUrl = buildCanonicalUrl(`/conhecimento/${docMeta.slug}`);
  const webpageId = `${pageUrl}/#webpage`;
  const dateFields = docMeta.dateModified
    ? { datePublished: docMeta.dateModified, dateModified: docMeta.dateModified }
    : {};
  const faqNodes = docMeta.faqs && docMeta.faqs.length > 0
    ? [{
        '@type': 'FAQPage', '@id': `${pageUrl}/#faq`, isPartOf: { '@id': webpageId },
        mainEntity: docMeta.faqs.map((entry) => ({
          '@type': 'Question', name: entry.question, acceptedAnswer: { '@type': 'Answer', text: entry.answer },
        })),
      }]
    : [];

  return {
    '@context': 'https://schema.org',
    '@graph': [
      buildOrganizationNode(), buildWebSiteNode(),
      { '@type': 'WebPage', '@id': webpageId, url: pageUrl, name: docMeta.title, description: docMeta.description, inLanguage: SITE_CONFIG.locale, isPartOf: { '@id': WEBSITE_ID } },
      {
        '@type': 'TechArticle', '@id': `${pageUrl}/#techarticle`, headline: docMeta.title,
        description: docMeta.description, url: pageUrl, mainEntityOfPage: { '@id': webpageId },
        ...dateFields, image: buildCanonicalUrl('/opengraph-image'), inLanguage: SITE_CONFIG.locale,
        isPartOf: { '@id': WEBSITE_ID }, author: { '@id': ORGANIZATION_ID }, publisher: { '@id': ORGANIZATION_ID },
      },
      ...faqNodes,
      buildBreadcrumbNode(`${pageUrl}/#breadcrumb`, [
        { name: 'KHROMA & Co.', routePath: '/' },
        { name: 'Base de Conhecimento', routePath: '/conhecimento' },
        { name: docMeta.title, routePath: `/conhecimento/${docMeta.slug}` },
      ]),
    ],
  };
}

export function buildGlossaryGraph() {
  return buildGraphWithPage(
    '/glossario', 'Glossário Técnico | KHROMA & Co.',
    'Definições oficiais de ORBITAL, Master, KHROMA One, KHROMA Indústria, comodato, Direito de Uso e Custódia de Carteira.',
    [buildDefinedTermSetNode()], 'Glossário Técnico',
  );
}
