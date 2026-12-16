import { randomUUID } from 'node:crypto';
import type { CrmLeadPayload } from '../domain/lead-payload-rules';
import {
  attemptSingleIngest,
  buildRequestHeaders,
  pauseExecution,
} from './crm-ingest-transport';

export type CrmIngestResult =
  | { ok: true; correlationId: string }
  | { ok: false; code: string; message: string; correlationId: string };

export interface CrmIngestClientOptions {
  fetchFn?: typeof fetch;
  baseBackoffMs?: number;
}

const MAX_ATTEMPTS = 3;
const DEFAULT_BACKOFF_MS = 250;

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
