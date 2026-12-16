import type { CrmLeadPayload } from '../domain/lead-payload-rules';

export const REQUEST_TIMEOUT_MS = 5_000;

export function pauseExecution(durationMs: number): Promise<void> {
  if (durationMs <= 0) {
    return Promise.resolve();
  }
  return new Promise((resolve) => setTimeout(resolve, durationMs));
}

export function buildRequestHeaders(secret: string, clientIp?: string): Record<string, string> {
  const requestHeaders: Record<string, string> = {
    'content-type': 'application/json',
    'x-khroma-lead-secret': secret,
  };
  if (clientIp && clientIp !== 'unknown') {
    requestHeaders['x-forwarded-for'] = clientIp;
  }
  return requestHeaders;
}

export async function attemptSingleIngest(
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
