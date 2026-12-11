import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { CrmLeadPayload } from '../domain/lead-payload-rules';
import { sendLeadToCrm } from './crm-ingest-client';

const samplePayload: CrmLeadPayload = {
  name: 'Marina Silva',
  email: 'marina@empresa.com.br',
  phone: '(21) 99999-1111',
  origin: 'LANDING_EXTERNAL',
  message: '[Perfil: Parceiro B2B - INTEGRADOR] Rio de Janeiro/RJ',
};

describe('crm-ingest-client', () => {
  const originalCrmUrl = process.env.KHROMA_CRM_URL;
  const originalSecret = process.env.KHROMA_LEAD_INGESTION_SECRET;

  beforeEach(() => {
    process.env.KHROMA_CRM_URL = 'https://app.khroma.com.br';
    process.env.KHROMA_LEAD_INGESTION_SECRET = 'segredo-teste';
  });

  afterEach(() => {
    process.env.KHROMA_CRM_URL = originalCrmUrl;
    process.env.KHROMA_LEAD_INGESTION_SECRET = originalSecret;
  });

  it('atua fail-closed quando variaveis de ambiente estao ausentes', async () => {
    delete process.env.KHROMA_LEAD_INGESTION_SECRET;
    const fetchMock = vi.fn<typeof fetch>();

    const outcome = await sendLeadToCrm(samplePayload, '203.0.113.10', {
      fetchFn: fetchMock,
      baseBackoffMs: 0,
    });

    expect(outcome.ok).toBe(false);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('envia headers obrigatorios incluindo x-forwarded-for e retorna sucesso 202', async () => {
    const fetchMock = vi.fn<typeof fetch>().mockResolvedValue(
      new Response(JSON.stringify({ success: true }), { status: 202 }),
    );

    const outcome = await sendLeadToCrm(samplePayload, '203.0.113.10', {
      fetchFn: fetchMock,
      baseBackoffMs: 0,
    });

    expect(outcome.ok).toBe(true);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(fetchMock).toHaveBeenCalledWith(
      'https://app.khroma.com.br/api/leads/ingest',
      expect.objectContaining({
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          'x-khroma-lead-secret': 'segredo-teste',
          'x-forwarded-for': '203.0.113.10',
        },
      }),
    );
  });

  it('realiza retry em erro 503 e conclui com sucesso na segunda tentativa', async () => {
    const fetchMock = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(new Response(null, { status: 503 }))
      .mockResolvedValueOnce(new Response(JSON.stringify({ success: true }), { status: 202 }));

    const outcome = await sendLeadToCrm(samplePayload, '203.0.113.10', {
      fetchFn: fetchMock,
      baseBackoffMs: 0,
    });

    expect(outcome.ok).toBe(true);
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it('aborta apos 3 falhas transitorias ou timeout', async () => {
    const fetchMock = vi.fn<typeof fetch>().mockRejectedValue(new Error('TimeoutError'));

    const outcome = await sendLeadToCrm(samplePayload, '203.0.113.10', {
      fetchFn: fetchMock,
      baseBackoffMs: 0,
    });

    expect(outcome.ok).toBe(false);
    expect(fetchMock).toHaveBeenCalledTimes(3);
  });
});
