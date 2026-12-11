import { randomUUID } from 'node:crypto';
import type { CrmLeadPayload } from '../domain/lead-payload-rules';

export type CrmIngestResult =
  | { ok: true; correlationId: string }
  | { ok: false; code: string; message: string; correlationId: string };

export interface CrmIngestClientOptions {
  fetchFn?: typeof fetch;
  baseBackoffMs?: number;
}

const REQUEST_TIMEOUT_MS = 5_000;
const MAX_ATTEMPTS = 3;
const DEFAULT_BACKOFF_MS = 250;

function pauseExecution(durationMs: number): Promise<void> {
  if (durationMs <= 0) {
    return Promise.resolve();
  }
  return new Promise((resolve) => setTimeout(resolve, durationMs));
}

function buildRequestHeaders(secret: string, clientIp?: string): Record<string, string> {
  const requestHeaders: Record<string, string> = {
    'content-type': 'application/json',
    'x-khroma-lead-secret': secret,
  };
  if (clientIp && clientIp !== 'unknown') {
    requestHeaders['x-forwarded-for'] = clientIp;
  }
  return requestHeaders;
}

async function attemptSingleIngest(
  endpointUrl: string,
  payload: CrmLeadPayload,
  requestHeaders: Record<string, string>,
  fetchFn: typeof fetch,
): Promise<{ ok: boolean; retryable: boolean; statusCode: number }> {
  try {
    const response = await fetchFn(endpointUrl, {
      method: 'POST',
      headers: requestHeaders,
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
    return {
      ok: response.ok,
      retryable: response.status >= 500,
      statusCode: response.status,
    };
  } catch {
    return { ok: false, retryable: true, statusCode: 0 };
  }
}

export async function sendLeadToCrm(
  payload: CrmLeadPayload,
  clientIp?: string,
  options: CrmIngestClientOptions = {},
): Promise<CrmIngestResult> {
  const correlationId = randomUUID();
  const crmBaseUrl = process.env.KHROMA_CRM_URL?.trim().replace(/\/+$/, '');
  const ingestionSecret = process.env.KHROMA_LEAD_INGESTION_SECRET?.trim();

  if (!crmBaseUrl || !ingestionSecret) {
    console.error(`[lead-ingest] correlationId=${correlationId} code=CRM_CONFIG_MISSING`);
    return {
      ok: false,
      code: 'CRM_CONFIG_MISSING',
      message: 'Serviço temporariamente indisponível. Tente novamente em instantes.',
      correlationId,
    };
  }

  const endpointUrl = `${crmBaseUrl}/api/leads/ingest`;
  const requestHeaders = buildRequestHeaders(ingestionSecret, clientIp);
  const fetchFn = options.fetchFn ?? fetch;
  const baseBackoffMs = options.baseBackoffMs ?? DEFAULT_BACKOFF_MS;

  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt += 1) {
    const outcome = await attemptSingleIngest(endpointUrl, payload, requestHeaders, fetchFn);
    if (outcome.ok) {
      console.info(`[lead-ingest] correlationId=${correlationId} status=${outcome.statusCode}`);
      return { ok: true, correlationId };
    }
    if (!outcome.retryable || attempt === MAX_ATTEMPTS) {
      console.error(
        `[lead-ingest] correlationId=${correlationId} code=CRM_REJECTED status=${outcome.statusCode}`,
      );
      return {
        ok: false,
        code: outcome.statusCode >= 500 || outcome.statusCode === 0 ? 'CRM_UNAVAILABLE' : 'CRM_REJECTED',
        message: 'Não foi possível concluir o envio agora. Tente novamente em instantes.',
        correlationId,
      };
    }
    await pauseExecution(baseBackoffMs * attempt);
  }

  return {
    ok: false,
    code: 'CRM_UNAVAILABLE',
    message: 'Não foi possível concluir o envio agora. Tente novamente em instantes.',
    correlationId,
  };
}
