import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { CrmLeadPayload } from '../domain/lead-payload-rules';
import type { LeadSubmissionInput } from '../domain/lead-schema-rules';
import { sendLeadByResendEmail } from './resend-lead-client';

const sampleSubmission: LeadSubmissionInput = {
  name: 'Marina Silva',
  email: 'marina@empresa.com.br',
  phone: '(21) 99999-1111',
  audienceProfile: 'PARTNER_B2B',
  partnerProfile: 'INTEGRADOR',
  formVariant: 'orbital',
  organizationName: 'Khroma Parceira',
  cityState: 'Rio de Janeiro/RJ',
  taxId: '12345678000199',
  targetRegion: 'Sudeste',
  experienceSummary: '5 anos',
  notes: 'Contato ORBITAL',
  lgpdAccepted: true,
  companyWebsite: '',
  sourcePage: '/parceiros',
  utmSummary: '',
};

const samplePayload: CrmLeadPayload = {
  name: 'Marina Silva',
  email: 'marina@empresa.com.br',
  phone: '(21) 99999-1111',
  origin: 'LANDING_EXTERNAL',
  message: '[Perfil: Parceiro B2B - INTEGRADOR] Contato ORBITAL',
};

describe('resend-lead-client', () => {
  const originalApiKey = process.env.RESEND_API_KEY;
  const originalNotifyEmail = process.env.LEAD_NOTIFY_EMAIL;
  const originalFromEmail = process.env.RESEND_FROM_EMAIL;

  beforeEach(() => {
    process.env.RESEND_API_KEY = 're_test_key';
    process.env.LEAD_NOTIFY_EMAIL = 'destino@example.com';
    delete process.env.RESEND_FROM_EMAIL;
  });

  afterEach(() => {
    process.env.RESEND_API_KEY = originalApiKey;
    process.env.LEAD_NOTIFY_EMAIL = originalNotifyEmail;
    process.env.RESEND_FROM_EMAIL = originalFromEmail;
  });

  it('atua fail-closed quando variaveis da Resend estao ausentes', async () => {
    delete process.env.RESEND_API_KEY;
    const fetchMock = vi.fn<typeof fetch>();

    const outcome = await sendLeadByResendEmail(sampleSubmission, samplePayload, {
      fetchFn: fetchMock,
      baseBackoffMs: 0,
    });

    expect(outcome.ok).toBe(false);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('envia POST para api.resend.com com onboarding@resend.dev por padrao', async () => {
    const fetchMock = vi.fn<typeof fetch>().mockResolvedValue(
      new Response(JSON.stringify({ id: 'email-1' }), { status: 200 }),
    );

    const outcome = await sendLeadByResendEmail(sampleSubmission, samplePayload, {
      fetchFn: fetchMock,
      baseBackoffMs: 0,
    });

    expect(outcome.ok).toBe(true);
    expect(fetchMock).toHaveBeenCalledWith(
      'https://api.resend.com/emails',
      expect.objectContaining({
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          authorization: 'Bearer re_test_key',
        },
        body: expect.stringContaining('onboarding@resend.dev'),
      }),
    );
  });

  it('realiza retry em erro 503 e conclui na segunda tentativa', async () => {
    const fetchMock = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(new Response(null, { status: 503 }))
      .mockResolvedValueOnce(new Response(JSON.stringify({ id: 'email-2' }), { status: 200 }));

    const outcome = await sendLeadByResendEmail(sampleSubmission, samplePayload, {
      fetchFn: fetchMock,
      baseBackoffMs: 0,
    });

    expect(outcome.ok).toBe(true);
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it('aborta apos 3 falhas de rede ou timeout', async () => {
    const fetchMock = vi.fn<typeof fetch>().mockRejectedValue(new Error('TimeoutError'));

    const outcome = await sendLeadByResendEmail(sampleSubmission, samplePayload, {
      fetchFn: fetchMock,
      baseBackoffMs: 0,
    });

    expect(outcome.ok).toBe(false);
    expect(fetchMock).toHaveBeenCalledTimes(3);
  });
});
