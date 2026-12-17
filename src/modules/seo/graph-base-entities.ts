import {
  SITE_CONFIG,
  buildCanonicalUrl,
  buildOptionalOrganizationFields,
} from '@/lib/site-config';

export const ORGANIZATION_ID = `${SITE_CONFIG.canonicalUrl}/#organization`;
export const WEBSITE_ID = `${SITE_CONFIG.canonicalUrl}/#website`;
export const TERMSET_ID = `${SITE_CONFIG.canonicalUrl}/glossario/#termset`;

export interface HowToStepInput {
  title: string;
  description: string;
}

export interface BreadcrumbEntryInput {
  name: string;
  routePath: string;
}

export function buildOrganizationNode() {
  return {
    '@type': 'Organization',
    '@id': ORGANIZATION_ID,
    name: SITE_CONFIG.brandName,
    description:
      'Ecossistema KHROMA & Co.: soluções inteligentes KHROMA ONE, equipamentos KHROMA Indústria, rede de parceiros ORBITAL e atendimento a clientes.',
    url: SITE_CONFIG.canonicalUrl,
    logo: {
      '@type': 'ImageObject',
      url: buildCanonicalUrl('/icon'),
      width: 192,
      height: 192,
    },
    areaServed: 'BR',
    ...buildOptionalOrganizationFields(),
    knowsAbout: [
      'Comodato e Comercialização de Hardware',
      'Controle de Acesso',
      'Portaria Inteligente',
      'Visão Computacional (LPR e Biometria Facial)',
      'Indústria 5.0',
      'Comércio Inteligente',
      'Monitoramento Agropecuário',
      'Vigilância Colaborativa',
      'Licenciamento B2B',
      'LGPD',
    ],
  };
}

export function buildWebSiteNode() {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    name: SITE_CONFIG.brandName,
    description:
      'Ecossistema KHROMA & Co.: soluções inteligentes KHROMA ONE, equipamentos KHROMA Indústria, rede de parceiros ORBITAL e atendimento a clientes.',
    url: SITE_CONFIG.canonicalUrl,
    inLanguage: SITE_CONFIG.locale,
    publisher: { '@id': ORGANIZATION_ID },
  };
}

export function buildHowToNode(
  howToId: string,
  name: string,
  description: string,
  steps: readonly HowToStepInput[],
) {
  return {
    '@type': 'HowTo',
    '@id': howToId,
    name,
    description,
    step: steps.map((stepEntry, index) => ({
      '@type': 'HowToStep',
      position: index + 1,
      name: stepEntry.title,
      text: stepEntry.description,
    })),
  };
}

export function buildBreadcrumbNode(
  breadcrumbId: string,
  entries: readonly BreadcrumbEntryInput[],
) {
  return {
    '@type': 'BreadcrumbList',
    '@id': breadcrumbId,
    itemListElement: entries.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      ['item']: buildCanonicalUrl(crumb.routePath),
    })),
  };
}
