import { beforeEach, describe, expect, it, vi } from 'vitest';

const deliverLeadMock = vi.fn();

vi.mock('next/headers', () => ({
  headers: vi.fn().mockResolvedValue(new Headers({ 'x-forwarded-for': '198.51.100.7' })),
}));

vi.mock('./lead-delivery-dispatcher', () => ({
  deliverLead: (...args: unknown[]) => deliverLeadMock(...args),
}));

import { resetRateLimiter } from './rate-limiter';
import { submitLeadAction } from './submit-lead-action';

const validSubmission = {
  name: 'Roberto Almeida',
  email: 'roberto@condominio.com.br',
  phone: '(31) 99123-4567',
  audienceProfile: 'PARTNER_B2B' as const,
  partnerProfile: 'INTEGRADOR' as const,
  notes: 'Belo Horizonte/MG',
  lgpdAccepted: true as const,
  companyWebsite: '',
};

describe('submit-lead-action', () => {
  beforeEach(() => {
    resetRateLimiter();
    deliverLeadMock.mockReset();
    deliverLeadMock.mockResolvedValue({ ok: true, correlationId: 'corr-1' });
  });

  it('retorna erro de validacao sem chamar o CRM quando payload e invalido', async () => {
    const outcome = await submitLeadAction({
      ...validSubmission,
      phone: '99123',
    });

    expect(outcome.status).toBe('error');
    expect(deliverLeadMock).not.toHaveBeenCalled();
  });

  it('retorna sucesso silencioso sem enviar ao CRM quando honeypot e preenchido', async () => {
    const outcome = await submitLeadAction({
      ...validSubmission,
      companyWebsite: 'https://bot.example',
    });

    expect(outcome.status).toBe('success');
    expect(deliverLeadMock).not.toHaveBeenCalled();
  });

  it('delega ao CRM com IP extraido quando validacao passa', async () => {
    const outcome = await submitLeadAction(validSubmission);

    expect(outcome.status).toBe('success');
    expect(deliverLeadMock).toHaveBeenCalledWith(
      expect.objectContaining({
        name: 'Roberto Almeida',
      }),
      expect.objectContaining({
        origin: 'LANDING_EXTERNAL',
        name: 'Roberto Almeida',
      }),
      '198.51.100.7',
    );
  });

  it('bloqueia o sexto envio consecutivo do mesmo IP por rate limit', async () => {
    await submitLeadAction(validSubmission);
    await submitLeadAction(validSubmission);
    await submitLeadAction(validSubmission);
    await submitLeadAction(validSubmission);
    await submitLeadAction(validSubmission);

    const sixthAttempt = await submitLeadAction(validSubmission);

    expect(sixthAttempt.status).toBe('error');
    expect(deliverLeadMock).toHaveBeenCalledTimes(5);
  });
});
