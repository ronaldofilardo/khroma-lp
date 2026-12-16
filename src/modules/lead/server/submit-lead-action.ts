'use server';

import { headers } from 'next/headers';
import {
  buildCrmLeadPayload,
  isHoneypotTriggered,
} from '../domain/lead-payload-rules';
import {
  leadSubmissionSchema,
  type LeadSubmissionRawInput,
} from '../domain/lead-schema-rules';
import { deliverLead } from './lead-delivery-dispatcher';
import { checkIpRateLimit } from './rate-limiter';

export type SubmitLeadActionResult =
  | { status: 'success'; message: string }
  | { status: 'error'; message: string; fieldErrors?: Record<string, string> };

async function extractClientIp(): Promise<string> {
  try {
    const headerStore = await headers();
    const forwarded = headerStore.get('x-forwarded-for');
    if (forwarded) {
      return forwarded.split(',')[0]?.trim() || 'unknown';
    }
    return headerStore.get('x-real-ip')?.trim() || 'unknown';
  } catch {
    return 'unknown';
  }
}

function collectFieldErrors(
  issues: readonly { path: PropertyKey[]; message: string }[],
): Record<string, string> {
  const mappedErrors: Record<string, string> = {};
  for (const issue of issues) {
    const fieldName = String(issue.path[0] ?? 'form');
    if (!mappedErrors[fieldName]) {
      mappedErrors[fieldName] = issue.message;
    }
  }
  return mappedErrors;
}

export async function submitLeadAction(
  rawSubmission: LeadSubmissionRawInput,
): Promise<SubmitLeadActionResult> {
  if (isHoneypotTriggered(rawSubmission.companyWebsite)) {
    console.warn('[lead-action] honeypot_triggered');
    return {
      status: 'success',
      message: 'Solicitação recebida com sucesso. Nossa equipe entrará em contato.',
    };
  }

  const parsed = leadSubmissionSchema.safeParse(rawSubmission);
  if (!parsed.success) {
    return {
      status: 'error',
      message: 'Revise os campos destacados antes de enviar.',
      fieldErrors: collectFieldErrors(parsed.error.issues),
    };
  }

  const clientIp = await extractClientIp();
  const rateDecision = checkIpRateLimit(clientIp);
  if (!rateDecision.allowed) {
    return {
      status: 'error',
      message: `Muitas tentativas em sequência. Aguarde ${rateDecision.retryAfterSeconds}s e tente novamente.`,
    };
  }

  const crmPayload = buildCrmLeadPayload(parsed.data);
  const deliveryOutcome = await deliverLead(parsed.data, crmPayload, clientIp);
  if (!deliveryOutcome.ok) {
    return { status: 'error', message: deliveryOutcome.message };
  }

  return {
    status: 'success',
    message: 'Solicitação enviada com sucesso. Nossa equipe regional fará contato em breve.',
  };
}
