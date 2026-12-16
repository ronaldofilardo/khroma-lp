import { describe, expect, it } from 'vitest';
import { buildLeadEmailMessage, resolveLeadChannelLabel, sanitizeHeaderValue } from './lead-email-rules';
import { buildCrmLeadPayload } from './lead-payload-rules';
import type { LeadSubmissionInput } from './lead-schema-rules';

const baseSubmission: LeadSubmissionInput = {
  name: 'Marina Silva',
  email: 'marina@empresa.com.br',
  phone: '(11) 98888-7777',
  audienceProfile: 'CONSUMER_CLIENT',
  consumerUnitType: 'CONDOMINIO',
  formVariant: 'consumer',
  organizationName: '',
  cityState: 'São Paulo/SP',
  taxId: '',
  targetRegion: '',
  experienceSummary: '',
  notes: 'Interesse comercial',
  lgpdAccepted: true,
  companyWebsite: '',
  sourcePage: '/para-clientes',
  utmSummary: 'utm_source=google',
};

describe('lead-email-rules', () => {
  it('resolve canal Comercial para cliente final', () => {
    expect(resolveLeadChannelLabel(baseSubmission)).toBe('Comercial');
  });

  it('resolve canal Integrador para parceiro B2B integrador fora da variante orbital', () => {
    const submission: LeadSubmissionInput = {
      ...baseSubmission,
      audienceProfile: 'PARTNER_B2B',
      partnerProfile: 'INTEGRADOR',
      formVariant: 'default',
    };
    expect(resolveLeadChannelLabel(submission)).toBe('Integrador');
  });

  it('resolve canal Master para GESTOR e DISTRIBUIDOR fora da variante orbital', () => {
    const gestor: LeadSubmissionInput = {
      ...baseSubmission,
      audienceProfile: 'PARTNER_B2B',
      partnerProfile: 'GESTOR',
      formVariant: 'default',
    };
    const distribuidor: LeadSubmissionInput = { ...gestor, partnerProfile: 'DISTRIBUIDOR' };

    expect(resolveLeadChannelLabel(gestor)).toBe('Master');
    expect(resolveLeadChannelLabel(distribuidor)).toBe('Master');
  });

  it('resolve canal ORBITAL para variante orbital', () => {
    const orbital: LeadSubmissionInput = {
      ...baseSubmission,
      audienceProfile: 'PARTNER_B2B',
      partnerProfile: 'GESTOR',
      formVariant: 'orbital',
    };
    expect(resolveLeadChannelLabel(orbital)).toBe('ORBITAL');
  });

  it('sanitiza quebras de linha em cabecalhos', () => {
    expect(sanitizeHeaderValue("Ana\r\nBcc: evil@example.com")).toBe('Ana Bcc: evil@example.com');
  });

  it('monta assunto diferenciado, replyTo e bloco JSON estruturado no corpo do e-mail', () => {
    const integradorSubmission: LeadSubmissionInput = {
      ...baseSubmission,
      name: "Carlos\r\nSouza",
      email: "carlos@integrador.com.br\n",
      audienceProfile: 'PARTNER_B2B',
      partnerProfile: 'INTEGRADOR',
      formVariant: 'default',
    };
    const crmPayload = buildCrmLeadPayload(integradorSubmission);
    const emailMessage = buildLeadEmailMessage(integradorSubmission, crmPayload, 'corr-123');

    expect(emailMessage.subject).toBe('[Khroma Lead | Integrador] Carlos Souza');
    expect(emailMessage.replyTo).toBe('carlos@integrador.com.br');
    expect(emailMessage.text).toContain('Canal: Integrador');
    expect(emailMessage.text).toContain('--- JSON CRM ---');
    expect(emailMessage.text).toContain('"correlationId": "corr-123"');
    expect(emailMessage.text).toContain('"origin": "LANDING_EXTERNAL"');
  });
});
