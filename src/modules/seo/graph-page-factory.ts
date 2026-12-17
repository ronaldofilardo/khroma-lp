import { SITE_CONFIG, buildCanonicalUrl } from '@/lib/site-config';
import {
  ORGANIZATION_ID,
  WEBSITE_ID,
  buildBreadcrumbNode,
  buildOrganizationNode,
  buildWebSiteNode,
} from './graph-base-entities';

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
  const breadcrumbId = `${pageUrl}/#breadcrumb`;
  const pageNode = {
    '@type': pageType,
    '@id': webpageId,
    url: pageUrl,
    name,
    description,
    inLanguage: SITE_CONFIG.locale,
    breadcrumb: { '@id': breadcrumbId },
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': ORGANIZATION_ID },
  };
  const crumbNode = buildBreadcrumbNode(breadcrumbId, [
    { name: 'KHROMA & Co.', routePath: '/' },
    { name: crumbLabel, routePath },
  ]);
  return {
    '@context': 'https://schema.org',
    '@graph': [buildOrganizationNode(), buildWebSiteNode(), pageNode, ...extraNodes, crumbNode],
  };
}
