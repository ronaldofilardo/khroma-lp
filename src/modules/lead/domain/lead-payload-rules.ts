import type { LeadSubmissionInput } from './lead-schema-rules';

export interface CrmLeadPayload {
  name: string;
  email: string;
  phone: string;
  origin: 'LANDING_EXTERNAL';
  message: string;
}

export function isHoneypotTriggered(companyWebsite: string | undefined): boolean {
  return typeof companyWebsite === 'string' && companyWebsite.trim().length > 0;
}

export function buildProfilePrefix(submission: LeadSubmissionInput): string {
  if (submission.audienceProfile === 'PARTNER_B2B') {
    const selectedPartner = submission.partnerProfile ?? 'INTEGRADOR';
    return `[Perfil: Parceiro B2B - ${selectedPartner}]`;
  }
  if (submission.consumerUnitType) {
    return `[Perfil: Cliente Final - ${submission.consumerUnitType}]`;
  }
  return '[Perfil: Cliente Final]';
}

export function buildMetadataTags(submission: LeadSubmissionInput): string {
  const tags = ['[LGPD: aceito]'];
  if (submission.sourcePage) tags.push(`[Origem: ${submission.sourcePage}]`);
  if (submission.utmSummary) tags.push(`[UTM: ${submission.utmSummary}]`);
  return tags.join(' ');
}

export function buildContextTags(submission: LeadSubmissionInput): string {
  const entries: readonly [string, string][] = [
    ['Emp', submission.organizationName],
    ['Loc', submission.cityState],
    ['Doc', submission.taxId],
    ['Reg', submission.targetRegion],
    ['Exp', submission.experienceSummary],
  ];
  return entries
    .filter((pair) => pair[1].trim().length > 0)
    .map((pair) => `[${pair[0]}: ${pair[1].trim()}]`)
    .join(' ');
}

export function buildCrmLeadPayload(submission: LeadSubmissionInput): CrmLeadPayload {
  const segments = [
    buildProfilePrefix(submission),
    buildMetadataTags(submission),
    buildContextTags(submission),
    submission.notes.trim(),
  ].filter((part) => part.length > 0);

  return {
    name: submission.name.trim(),
    email: submission.email.trim(),
    phone: submission.phone.trim(),
    origin: 'LANDING_EXTERNAL',
    message: segments.join(' ').slice(0, 1000),
  };
}
