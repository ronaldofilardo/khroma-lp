export const SITE_CONFIG = {
  brandName: 'KHROMA & Co.',
  tagline: 'Ecossistema de Tecnologia e Automação',
  canonicalUrl: 'https://www.khroma.com.br',
  crmUrl: 'https://app.khroma.com.br',
  llmsUrl: 'https://www.khroma.com.br/llms.txt',
  locale: 'pt-BR',
} as const;

export function isPreviewStage(): boolean {
  return process.env.NEXT_PUBLIC_SITE_STAGE === 'preview' || process.env.VERCEL_ENV === 'preview';
}

export function getSiteEntityProfile() {
  const sameAsRaw = process.env.NEXT_PUBLIC_ORG_SAME_AS ?? '';
  return {
    legalName: process.env.NEXT_PUBLIC_ORG_LEGAL_NAME?.trim() || null,
    taxId: process.env.NEXT_PUBLIC_ORG_TAX_ID?.trim() || null,
    address: process.env.NEXT_PUBLIC_ORG_ADDRESS?.trim() || null,
    dpoContact: process.env.NEXT_PUBLIC_ORG_DPO_EMAIL?.trim() || null,
    contactPhone: process.env.NEXT_PUBLIC_ORG_PHONE?.trim() || null,
    sameAs: sameAsRaw.split(',').map((url) => url.trim()).filter(Boolean),
  };
}

export function buildOptionalOrganizationFields(): Record<string, unknown> {
  const profile = getSiteEntityProfile();
  const fields: Record<string, unknown> = {};
  if (profile.legalName) fields.legalName = profile.legalName;
  if (profile.taxId) fields.taxID = profile.taxId;
  if (profile.address) {
    fields.address = { '@type': 'PostalAddress', streetAddress: profile.address, addressCountry: 'BR' };
  }
  if (profile.dpoContact || profile.contactPhone) {
    fields.contactPoint = {
      '@type': 'ContactPoint',
      contactType: 'customer support',
      areaServed: 'BR',
      availableLanguage: 'Portuguese',
      ...(profile.dpoContact ? { email: profile.dpoContact } : {}),
      ...(profile.contactPhone ? { telephone: profile.contactPhone } : {}),
    };
  }
  if (profile.sameAs.length > 0) fields.sameAs = profile.sameAs;
  return fields;
}

export function buildCanonicalUrl(routePath: string): string {
  const normalizedRoute = routePath.startsWith('/') ? routePath : `/${routePath}`;
  if (normalizedRoute === '/') {
    return SITE_CONFIG.canonicalUrl;
  }
  return `${SITE_CONFIG.canonicalUrl}${normalizedRoute}`;
}
