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
  if (submission.sourcePage) {
    tags.push(`[Origem: ${submission.sourcePage}]`);
  }
  if (submission.utmSummary) {
    tags.push(`[UTM: ${submission.utmSummary}]`);
  }
  return tags.join(' ');
}

export function buildCrmLeadPayload(submission: LeadSubmissionInput): CrmLeadPayload {
  const prefix = buildProfilePrefix(submission);
  const trackingTags = buildMetadataTags(submission);
  const trimmedNotes = submission.notes.trim();
  const segments = [prefix, trackingTags, trimmedNotes].filter((part) => part.length > 0);
  const combinedMessage = segments.join(' ');

  return {
    name: submission.name.trim(),
    email: submission.email.trim(),
    phone: submission.phone.trim(),
    origin: 'LANDING_EXTERNAL',
    message: combinedMessage.slice(0, 1000),
  };
}
