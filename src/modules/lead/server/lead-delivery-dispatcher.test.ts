import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { CrmLeadPayload } from '../domain/lead-payload-rules';
import type { LeadSubmissionInput } from '../domain/lead-schema-rules';

const sendLeadToCrmMock = vi.fn();
const sendLeadByResendEmailMock = vi.fn();

vi.mock('./crm-ingest-client', () => ({
  sendLeadToCrm: (...args: unknown[]) => sendLeadToCrmMock(...args),
}));

vi.mock('./resend-lead-client', () => ({
  sendLeadByResendEmail: (...args: unknown[]) => sendLeadByResendEmailMock(...args),
}));

import { deliverLead, resolveLeadDeliveryMode } from './lead-delivery-dispatcher';

const sampleSubmission: LeadSubmissionInput = {
  name: 'Marina Silva',
  email: 'marina@empresa.com.br',
  phone: '(21) 99999-1111',
  audienceProfile: 'CONSUMER_CLIENT',
  formVariant: 'consumer',
  organizationName: '',
  cityState: 'Rio de Janeiro/RJ',
  taxId: '',
  targetRegion: '',
  experienceSummary: '',
  notes: 'Contato comercial',
  lgpdAccepted: true,
  companyWebsite: '',
  sourcePage: '/para-clientes',
  utmSummary: '',
};

const samplePayload: CrmLeadPayload = {
  name: 'Marina Silva',
  email: 'marina@empresa.com.br',
  phone: '(21) 99999-1111',
  origin: 'LANDING_EXTERNAL',
  message: '[Perfil: Cliente Final] Contato comercial',
};

describe('lead-delivery-dispatcher', () => {
  const originalMode = process.env.LEAD_DELIVERY_MODE;
  const originalCrmUrl = process.env.KHROMA_CRM_URL;
  const originalResendKey = process.env.RESEND_API_KEY;

  beforeEach(() => {
    sendLeadToCrmMock.mockReset().mockResolvedValue({ ok: true, correlationId: 'crm-1' });
    sendLeadByResendEmailMock.mockReset().mockResolvedValue({ ok: true, correlationId: 'email-1' });
    delete process.env.LEAD_DELIVERY_MODE;
    delete process.env.KHROMA_CRM_URL;
    delete process.env.RESEND_API_KEY;
  });

  afterEach(() => {
    process.env.LEAD_DELIVERY_MODE = originalMode;
    process.env.KHROMA_CRM_URL = originalCrmUrl;
    process.env.RESEND_API_KEY = originalResendKey;
  });

  it('usa resend quando LEAD_DELIVERY_MODE=email', async () => {
    process.env.LEAD_DELIVERY_MODE = 'email';

    const outcome = await deliverLead(sampleSubmission, samplePayload, '198.51.100.1');

    expect(outcome.correlationId).toBe('email-1');
    expect(sendLeadByResendEmailMock).toHaveBeenCalledWith(sampleSubmission, samplePayload);
    expect(sendLeadToCrmMock).not.toHaveBeenCalled();
  });

  it('usa crm quando LEAD_DELIVERY_MODE=crm', async () => {
    process.env.LEAD_DELIVERY_MODE = 'crm';

    const outcome = await deliverLead(sampleSubmission, samplePayload, '198.51.100.1');

    expect(outcome.correlationId).toBe('crm-1');
    expect(sendLeadToCrmMock).toHaveBeenCalledWith(samplePayload, '198.51.100.1');
    expect(sendLeadByResendEmailMock).not.toHaveBeenCalled();
  });

  it('seleciona email automaticamente quando apenas RESEND_API_KEY esta definida', () => {
    process.env.RESEND_API_KEY = 're_test_key';
    expect(resolveLeadDeliveryMode()).toBe('email');
  });

  it('mantem crm como fallback padrao quando nenhuma variavel esta definida', () => {
    expect(resolveLeadDeliveryMode()).toBe('crm');
  });
});
