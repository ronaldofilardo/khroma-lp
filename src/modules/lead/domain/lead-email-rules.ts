import type { CrmLeadPayload } from './lead-payload-rules';
import type { LeadSubmissionInput } from './lead-schema-rules';

export type LeadChannelLabel = 'ORBITAL' | 'Integrador' | 'Master' | 'Comercial';

export interface LeadEmailMessage {
  subject: string;
  text: string;
  replyTo: string;
}

export function sanitizeHeaderValue(rawValue: string): string {
  return rawValue.replace(/[\r\n]+/g, ' ').trim();
}

export function resolveLeadChannelLabel(submission: LeadSubmissionInput): LeadChannelLabel {
  if (submission.formVariant === 'orbital') {
    return 'ORBITAL';
  }
  if (submission.audienceProfile === 'PARTNER_B2B') {
    const isMaster = submission.partnerProfile === 'GESTOR' || submission.partnerProfile === 'DISTRIBUIDOR';
    return isMaster ? 'Master' : 'Integrador';
  }
  return 'Comercial';
}

export function buildLeadEmailMessage(
  submission: LeadSubmissionInput,
  crmPayload: CrmLeadPayload,
  correlationId: string,
): LeadEmailMessage {
  const channelLabel = resolveLeadChannelLabel(submission);
  const subject = sanitizeHeaderValue(`[Khroma Lead | ${channelLabel}] ${crmPayload.name}`).slice(0, 140);
  const replyTo = sanitizeHeaderValue(crmPayload.email);

  const jsonSnapshot = JSON.stringify(
    {
      correlationId,
      channel: channelLabel,
      audienceProfile: submission.audienceProfile,
      formVariant: submission.formVariant,
      ...crmPayload,
    },
    null,
    2,
  );

  const lines = [
    `Canal: ${channelLabel}`,
    `Nome: ${crmPayload.name}`,
    `E-mail: ${crmPayload.email}`,
    `Telefone: ${crmPayload.phone}`,
    `Perfil: ${submission.audienceProfile}`,
    `Origem: ${submission.sourcePage || '/'}`,
    `UTM: ${submission.utmSummary || '-'}`,
    `Resumo: ${crmPayload.message}`,
    `Correlation ID: ${correlationId}`,
    '',
    '--- JSON CRM ---',
    jsonSnapshot,
  ];

  return { subject, text: lines.join('\n'), replyTo };
}
