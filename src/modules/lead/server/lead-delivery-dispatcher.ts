import type { CrmLeadPayload } from '../domain/lead-payload-rules';
import type { LeadSubmissionInput } from '../domain/lead-schema-rules';
import { sendLeadToCrm, type CrmIngestResult } from './crm-ingest-client';
import { sendLeadByResendEmail } from './resend-lead-client';

export type LeadDeliveryMode = 'crm' | 'email';

export function resolveLeadDeliveryMode(): LeadDeliveryMode {
  const configuredMode = process.env.LEAD_DELIVERY_MODE?.trim().toLowerCase();
  if (configuredMode === 'email') {
    return 'email';
  }
  if (configuredMode === 'crm') {
    return 'crm';
  }
  if (process.env.KHROMA_CRM_URL?.trim()) {
    return 'crm';
  }
  if (process.env.RESEND_API_KEY?.trim()) {
    return 'email';
  }
  return 'crm';
}

export async function deliverLead(
  submission: LeadSubmissionInput,
  crmPayload: CrmLeadPayload,
  clientIp?: string,
): Promise<CrmIngestResult> {
  if (resolveLeadDeliveryMode() === 'email') {
    return sendLeadByResendEmail(submission, crmPayload);
  }
  return sendLeadToCrm(crmPayload, clientIp);
}
