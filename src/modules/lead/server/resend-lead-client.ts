import { randomUUID } from 'node:crypto';
import { buildLeadEmailMessage } from '../domain/lead-email-rules';
import type { CrmLeadPayload } from '../domain/lead-payload-rules';
import type { LeadSubmissionInput } from '../domain/lead-schema-rules';
import type { CrmIngestClientOptions, CrmIngestResult } from './crm-ingest-client';
import { pauseExecution, REQUEST_TIMEOUT_MS } from './crm-ingest-transport';

const RESEND_API_URL = 'https://api.resend.com/emails';
const DEFAULT_FROM_EMAIL = 'Khroma Leads <onboarding@resend.dev>';
const MAX_ATTEMPTS = 3;
const DEFAULT_BACKOFF_MS = 250;

interface ResendAttemptOutcome {
  ok: boolean;
  retryable: boolean;
  statusCode: number;
  errorDetail: string;
}

async function attemptResendPost(
  apiKey: string,
  bodyPayload: Record<string, unknown>,
  fetchFn: typeof fetch,
): Promise<ResendAttemptOutcome> {
  try {
    const response = await fetchFn(RESEND_API_URL, {
      method: 'POST',
      headers: { 'content-type': 'application/json', authorization: `Bearer ${apiKey}` },
      body: JSON.stringify(bodyPayload),
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
    const rawDetail = response.ok ? '' : await response.text().catch(() => '');
    const errorDetail = rawDetail.replace(/[\r\n]+/g, ' ').slice(0, 200);
    return { ok: response.ok, retryable: response.status >= 500, statusCode: response.status, errorDetail };
  } catch {
    return { ok: false, retryable: true, statusCode: 0, errorDetail: 'network_or_timeout' };
  }
}

function buildFailureResult(correlationId: string, statusCode: number): CrmIngestResult {
  const unavailable = statusCode >= 500 || statusCode === 0;
  return {
    ok: false,
    code: unavailable ? 'RESEND_UNAVAILABLE' : 'RESEND_REJECTED',
    message: 'Não foi possível concluir o envio agora. Tente novamente em instantes.',
    correlationId,
  };
}

async function dispatchWithRetry(
  apiKey: string,
  bodyPayload: Record<string, unknown>,
  correlationId: string,
  options: CrmIngestClientOptions,
): Promise<CrmIngestResult> {
  const fetchFn = options.fetchFn ?? fetch;
  const baseBackoffMs = options.baseBackoffMs ?? DEFAULT_BACKOFF_MS;

  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt += 1) {
    const outcome = await attemptResendPost(apiKey, bodyPayload, fetchFn);
    if (outcome.ok) {
      console.info(`[lead-email] correlationId=${correlationId} status=${outcome.statusCode}`);
      return { ok: true, correlationId };
    }
    if (!outcome.retryable || attempt === MAX_ATTEMPTS) {
      console.error(
        `[lead-email] correlationId=${correlationId} code=RESEND_REJECTED status=${outcome.statusCode} detail=${outcome.errorDetail}`,
      );
      return buildFailureResult(correlationId, outcome.statusCode);
    }
    await pauseExecution(baseBackoffMs * attempt);
  }
  return buildFailureResult(correlationId, 0);
}

export async function sendLeadByResendEmail(
  submission: LeadSubmissionInput,
  crmPayload: CrmLeadPayload,
  options: CrmIngestClientOptions = {},
): Promise<CrmIngestResult> {
  const correlationId = randomUUID();
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const notifyEmail = process.env.LEAD_NOTIFY_EMAIL?.trim();
  if (!apiKey || !notifyEmail) {
    console.error(`[lead-email] correlationId=${correlationId} code=RESEND_CONFIG_MISSING`);
    return {
      ok: false,
      code: 'RESEND_CONFIG_MISSING',
      message: 'Serviço temporariamente indisponível. Tente novamente em instantes.',
      correlationId,
    };
  }

  const fromEmail = process.env.RESEND_FROM_EMAIL?.trim() || DEFAULT_FROM_EMAIL;
  const emailMessage = buildLeadEmailMessage(submission, crmPayload, correlationId);
  const bodyPayload = {
    from: fromEmail,
    to: [notifyEmail],
    reply_to: emailMessage.replyTo,
    subject: emailMessage.subject,
    text: emailMessage.text,
  };
  return dispatchWithRetry(apiKey, bodyPayload, correlationId, options);
}
